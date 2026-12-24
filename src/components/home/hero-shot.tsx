"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ball, circ } from "@/lib/art/kit";
import { HERO, heroFront } from "@/lib/art/pictures";
import { pageFor } from "@/lib/simulations";

const { x: X0, y: Y0 } = HERO.cannon;
/** Where along the throw the ball waits, from 0 at the cannon to 1 at the ground. */
const REST = 0.6;
const PHONE = "(max-width: 767px)";

/** The markup never changes, so React has nothing to compare when the shot moves. */
const ART = {
  ball: { __html: circ(0, 0, 44, "transparent") + ball(0, 0, 28) },
  hill: { __html: heroFront.hill() },
  barrel: { __html: heroFront.barrel() },
  carriage: { __html: heroFront.carriage() },
  crew: { __html: heroFront.crew() },
};

/** A throw with fixed speed and no air, in the units of the hero picture. */
function flight(degrees: number, phone: boolean) {
  const angle = (degrees * Math.PI) / 180;
  const range = (phone ? 285 : 790) * Math.sin(2 * angle);
  return {
    range,
    height: (range * Math.tan(angle)) / 4,
    /** The share of the throw spent inside the barrel. */
    muzzle: (68 * Math.cos(angle)) / range,
    at: (u: number) => ({ x: X0 + range * u, y: Y0 - range * Math.tan(angle) * u * (1 - u) }),
  };
}

/** Everything that moves, `u` of the way through a throw, as SVG attributes. */
function pose(degrees: number, u: number, phone: boolean) {
  const { at, muzzle, range, height } = flight(degrees, phone);
  const point = (share: number) => {
    const { x, y } = at(share);
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  };
  let trail = "";
  for (let i = 0; i <= 40; i++) trail += (i ? "L" : "M") + point(muzzle + ((Math.max(u, muzzle) - muzzle) * i) / 40);
  // A line of no length with round ends is a dot.
  const gap = (phone ? 17 : 24) / Math.max(range, 2 * height);
  let dots = "";
  for (let share = u + gap * 2.2; share < 0.985; share += gap) dots += `M${point(share)}h0`;
  return { barrel: `rotate(${-degrees})`, trail, dots, ball: `translate(${point(u)}) scale(${phone ? 0.8 : 1})` };
}
/** What the server draws, until the browser knows its own size. */
const START = pose(70, REST, false);

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The cannon on the home page. Dragging the ball aims it and Fire shoots it.
 * The shot is drawn straight into the SVG, so React never renders a frame.
 */
export function HeroShot() {
  const art = useRef<SVGSVGElement>(null);
  const barrel = useRef<SVGGElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const dots = useRef<SVGPathElement>(null);
  const shot = useRef<SVGGElement>(null);
  const splash = useRef<SVGGElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const state = useRef({ u: REST, phone: false, frame: 0, dragging: false });
  const [angle, setAngle] = useState(70);
  const [landed, setLanded] = useState(false);

  const draw = useCallback(() => {
    const now = pose(angle, state.current.u, state.current.phone);
    barrel.current?.setAttribute("transform", now.barrel);
    trail.current?.setAttribute("d", now.trail);
    dots.current?.setAttribute("d", now.dots);
    shot.current?.setAttribute("transform", now.ball);
  }, [angle]);

  const stop = () => {
    cancelAnimationFrame(state.current.frame);
    splash.current?.setAttribute("opacity", "0");
  };

  // Keeps the Fire bar under the shot, however the picture is cropped.
  useEffect(() => {
    const place = () => {
      const matrix = art.current?.getScreenCTM();
      const box = art.current?.parentElement?.getBoundingClientRect();
      if (!matrix || !box || !bar.current) return;
      state.current.phone = matchMedia(PHONE).matches;
      bar.current.style.left = `${matrix.a * (state.current.phone ? 775 : 800) + matrix.e - box.left}px`;
      bar.current.style.visibility = "visible";
      draw();
    };
    place();
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [draw]);
  useEffect(() => {
    const { current } = state;
    return () => cancelAnimationFrame(current.frame);
  }, []);

  const aim = (degrees: number) => {
    stop();
    state.current.u = REST;
    setAngle(Math.round(Math.min(80, Math.max(state.current.phone ? 60 : 52, degrees))));
    // Needed when the angle is unchanged but the ball had flown off.
    draw();
  };

  const land = () => {
    state.current.u = 1;
    draw();
    setLanded(true);
    const { x, y } = flight(angle, state.current.phone).at(1);
    const rings = (k: number, opacity: number) => {
      splash.current?.setAttribute("transform", `translate(${x} ${y + 16}) scale(${0.4 + k})`);
      splash.current?.setAttribute("opacity", String(opacity));
    };
    if (still()) return rings(0.6, 1);
    const start = performance.now();
    const spread = (now: number) => {
      const k = Math.min(1, Math.max(0, now - start) / 900);
      rings(k, 1 - k * 0.75);
      if (k < 1) state.current.frame = requestAnimationFrame(spread);
    };
    state.current.frame = requestAnimationFrame(spread);
  };

  const fire = () => {
    stop();
    if (still()) return land();
    const start = performance.now();
    const time = 1900 * Math.sin((angle * Math.PI) / 180);
    const fly = (now: number) => {
      state.current.u = Math.max(0, (now - start) / time);
      if (state.current.u >= 1) return land();
      draw();
      state.current.frame = requestAnimationFrame(fly);
    };
    state.current.frame = requestAnimationFrame(fly);
  };

  const onPointerMove = (e: PointerEvent) => {
    const matrix = art.current?.getScreenCTM();
    if (!state.current.dragging || !matrix) return;
    const x = (e.clientX - matrix.e) / matrix.a - X0;
    const y = Y0 - (e.clientY - matrix.f) / matrix.d;
    // At its resting place the ball's height over distance is (1 - REST) tan(angle).
    aim(x <= 1 ? 90 : (Math.atan2(y / (1 - REST), x) * 180) / Math.PI);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowUp: 2, ArrowLeft: 2, ArrowDown: -2, ArrowRight: -2 }[e.key];
    if (!step) return;
    e.preventDefault();
    aim(angle + step);
  };
  const release = () => {
    state.current.dragging = false;
  };

  return (
    <>
      <svg ref={art} viewBox={`0 0 ${HERO.w} ${HERO.h}`} preserveAspectRatio="xMidYMax slice" className="hero-art">
        <g ref={splash} fill="none" stroke="#FFF9DF" strokeWidth="4" opacity="0">
          <ellipse rx="26" ry="6" />
          <ellipse rx="52" ry="11" />
        </g>
        <path ref={dots} d={START.dots} fill="none" stroke="#fff" strokeWidth="7.2" strokeLinecap="round" />
        <path ref={trail} d={START.trail} fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        <g
          ref={shot}
          transform={START.ball}
          tabIndex={0}
          role="slider"
          aria-label="Aim the cannon"
          aria-valuemin={52}
          aria-valuemax={80}
          aria-valuenow={angle}
          aria-valuetext={`${angle} degrees`}
          className="cursor-grab touch-none outline-none active:cursor-grabbing [&:focus-visible>circle:first-child]:stroke-white [&:focus-visible>circle:first-child]:stroke-[6px] [&:focus-visible>circle:nth-child(2)]:stroke-plate [&:focus-visible>circle:nth-child(2)]:stroke-[14px]"
          onPointerDown={(e) => {
            state.current.dragging = true;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={onPointerMove}
          onPointerUp={release}
          onPointerCancel={release}
          onKeyDown={onKeyDown}
          dangerouslySetInnerHTML={ART.ball}
        />
        <g dangerouslySetInnerHTML={ART.hill} />
        <g transform={`translate(${X0} ${Y0}) scale(1.45)`}>
          <g ref={barrel} transform={START.barrel} dangerouslySetInnerHTML={ART.barrel} />
          <g dangerouslySetInnerHTML={ART.carriage} />
        </g>
        <g dangerouslySetInnerHTML={ART.crew} />
      </svg>
      <div ref={bar} className="invisible absolute bottom-[52px] flex items-center rounded-2xl bg-plate p-[5px] font-semibold text-white md:bottom-[66px]">
        <button type="button" className="btn btn-primary px-[22px]" onClick={fire}>Fire</button>
        <span className="whitespace-nowrap pl-3.5 pr-4 text-base max-md:hidden">
          {landed
            ? <Link href={`/simulations/${pageFor("projectile").slug}`} className="inline-flex min-h-11 items-center underline underline-offset-4">Try the full experiment</Link>
            : "or drag the ball to aim"}
        </span>
      </div>
    </>
  );
}

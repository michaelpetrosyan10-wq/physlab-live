"use client";

import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/controls";
import { useCanvas, type Paint } from "@/lib/hooks/use-canvas";
import { fixed } from "@/lib/lab/format";
import { plate, stroke, type Point, type Theme } from "@/lib/render";
import { disc, paintBall } from "@/lib/render/shapes";
import { Board, Slider, Sliders, usePlaying, useTicks } from "./parts";
import { CYAN, GOLD, Task, WHITE } from "./picture-parts";
import { jiggle, liftChance, scattered } from "./pictures";

const TEETH = 12;
const TOOTH = (2 * Math.PI) / TEETH;
/** Seconds for one try, and the part of it in which a step is made. */
const TRY = 0.42;
const VANES = 4;
const SHAKES = [0.34, 0.12, 0.24, 0.42, 0.16];
/** Wheels are seen from the side of the axle, so they look narrow. */
const NARROW = 0.55;
const MOLECULES = 18;
const TOP = -Math.PI / 2;

/** From cold blue to hot red, as in the box of atoms. */
const glow = (kelvins: number) => {
  const heat = Math.max(0, Math.min(1, (kelvins - 200) / 200));
  return `rgb(${Math.round(70 + heat * 185)} ${Math.round(140 - heat * 50)} ${Math.round(255 - heat * 205)} / 0.32)`;
};

/** Molecules spread over the box, each with its own direction and its own share of the speed. */
const crowd = (shift: number) =>
  Array.from({ length: MOLECULES }, (_, i) => {
    const angle = (i + shift) * 2.399963;
    const share = 0.6 + (((i + shift) * 7) % 10) / 12;
    return { x: scattered(i + shift, 2), y: scattered(i + shift, 3), vx: Math.cos(angle) * share, vy: Math.sin(angle) * share };
  });

/** A point at `r` and `a` on a wheel whose axle lies across the picture. */
const onWheel = (c: Point, r: number, a: number): Point => ({ x: c.x + NARROW * r * Math.cos(a), y: c.y + r * Math.sin(a) });
/** Height of the slanted teeth above the wheel, from 0 to 1, at an angle measured on the wheel. */
const slope = (a: number) => (((a / TOOTH) % 1) + 1) % 1;
const eased = (t: number) => t * t * (3 - 2 * t);

interface Motion {
  /** Time within the try, from 0 to 1. */
  part: number;
  step: -1 | 0 | 1;
  /** Steps made before this try. */
  from: number;
  /** How far the wheel trembles in a try without a step, in teeth. */
  shake: number;
}

function paintMachine(ctx: CanvasRenderingContext2D, box: { width: number; height: number }, theme: Theme, { part, step, from, shake }: Motion, hot: number, cold: number, gas: ReturnType<typeof crowd>[]) {
  ctx.clearRect(0, 0, box.width, box.height);
  const compact = box.width < 520;
  const side = compact ? 10 : 24;
  const gap = compact ? 56 : Math.min(120, box.width * 0.16);
  const w = (box.width - 2 * side - gap) / 2;
  const [top, h] = [34, box.height - 46];
  const middle = top + h * 0.56;
  const r = Math.min(h * 0.33, w * 0.42);
  const left = { x: side + w / 2, y: middle };
  const right = { x: box.width - side - w / 2, y: middle };

  // A step turns the axle by one tooth. In between, the molecules only push a tooth part of the way under the catch.
  const move = step === 0 ? 0 : step * eased(Math.min(1, Math.max(0, (part - 0.2) / 0.6)));
  const tremble = step === 0 ? shake * Math.sin(part * Math.PI) ** 2 : 0;
  const turn = (from + move + tremble) * TOOTH;

  for (const [x, kelvins, atoms] of [[side, hot, gas[0]], [box.width - side - w, cold, gas[1]]] as const) {
    ctx.beginPath();
    ctx.roundRect(x, top, w, h, 16);
    ctx.fillStyle = glow(kelvins);
    ctx.fill();
    ctx.strokeStyle = WHITE;
    ctx.lineWidth = 4;
    ctx.stroke();
    for (const m of atoms) disc(ctx, { x: x + 10 + m.x * (w - 20), y: top + 10 + m.y * (h - 20) }, 4.5, "rgb(255 255 255 / 0.6)");
  }

  // The axle, with a stripe that shows it turning.
  ctx.fillStyle = "#D9E6EA";
  ctx.fillRect(left.x - 22, middle - 6, right.x - left.x + 44, 12);
  ctx.fillStyle = "#93A9B2";
  const stripe = Math.sin(turn);
  if (Math.cos(turn) > 0) ctx.fillRect(left.x - 22, middle - 1.5 + stripe * 4.5, right.x - left.x + 44, 3);

  // A thread on the axle with a speck of dust. It rises a little with every step forward.
  const drum = { x: box.width / 2, y: middle };
  const lift = Math.max(-1, Math.min(1, (from + move) / 40));
  const speck = { x: drum.x + 7, y: middle + (top + h - 14 - middle) * (0.56 - 0.38 * lift) };
  stroke(ctx, [{ x: speck.x, y: drum.y }, speck], WHITE, 2);
  ctx.fillStyle = "#93A9B2";
  ctx.fillRect(drum.x - 9, middle - 9, 18, 18);
  paintBall(ctx, speck, 9);

  // Vanes: flat plates on the axle, the far ones first.
  const deep = Math.min(26, w * 0.16);
  const vanes = Array.from({ length: VANES }, (_, i) => turn + 0.6 + (i * 2 * Math.PI) / VANES).sort((a, b) => Math.cos(a) - Math.cos(b));
  for (const a of vanes) {
    const tip = onWheel({ x: 0, y: 0 }, r, a);
    ctx.beginPath();
    for (const [x, k] of [[-deep, 0.12], [-deep, 1], [deep, 1], [deep, 0.12]]) ctx.lineTo(left.x + x + tip.x * k, left.y + tip.y * k);
    ctx.closePath();
    ctx.fillStyle = Math.cos(a) > 0 ? "#FFE39A" : "#D9A93A";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgb(0 0 0 / 0.45)";
    ctx.stroke();
  }

  // The ratchet: slanted teeth that slide under the catch one way and block it the other way.
  const [low, high] = [r * 0.72, r * 0.95];
  const rim: Point[] = [];
  for (let i = TEETH; i > 0; i--) {
    for (const k of [0, 0.34, 0.67, 0.999]) rim.push(onWheel(right, low + (high - low) * k, turn + (i - k) * TOOTH));
  }
  ctx.beginPath();
  // The wheel's thickness, seen behind its face.
  for (const p of rim) ctx.lineTo(p.x + 9, p.y);
  ctx.closePath();
  ctx.fillStyle = "#4F9FAE";
  ctx.fill();
  ctx.beginPath();
  for (const p of rim) ctx.lineTo(p.x, p.y);
  ctx.closePath();
  ctx.fillStyle = CYAN;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgb(0 0 0 / 0.45)";
  ctx.stroke();
  disc(ctx, onWheel(right, low * 0.72, turn + TOOTH / 2), 5, "#10282D");
  disc(ctx, right, 9, "#D9E6EA");

  // The catch rests on the tooth below it. For a step back it is thrown up first.
  const resting = low + (high - low) * slope(turn - TOP);
  const thrown = step === -1 ? Math.sin(Math.PI * Math.min(1, part / 0.95)) * 1.6 : 0;
  const tip = { x: right.x, y: right.y - Math.max(resting, low + (high - low) * thrown) - 3 };
  // Hinged on the side that the teeth slide away from, so that a tooth coming back pushes straight against it.
  const hinge = { x: right.x - Math.min(w * 0.36, r * 0.95), y: right.y - high - 16 };
  const hold = { x: (tip.x * 2 + hinge.x) / 3, y: top + 4 };
  const at = (tip.y * 2 + hinge.y) / 3;
  const spring = Array.from({ length: 9 }, (_, i) => ({ x: hold.x + (i === 0 || i === 8 ? 0 : i % 2 ? 7 : -7), y: hold.y + ((at - hold.y) * i) / 8 }));
  stroke(ctx, spring, "#D9E6EA", 2.5);
  stroke(ctx, [hinge, tip], "rgb(0 0 0 / 0.45)", 12);
  stroke(ctx, [hinge, tip], GOLD, 8);
  disc(ctx, hinge, 7, WHITE);
  disc(ctx, hinge, 3, "#10282D");

  const size = compact ? 13 : 15;
  plate(ctx, theme, "Vanes", side + w * 0.5, top + h - 10, { size });
  plate(ctx, theme, "Ratchet", right.x, top + h - 10, { size });
  plate(ctx, theme, "Catch", right.x + Math.min(w * 0.3, 74), top + 28, { size });
  if (!compact) plate(ctx, theme, "Axle", drum.x, middle - 20, { size });
  ctx.font = `700 15px ${theme.sans}`;
  ctx.fillStyle = theme.ink;
  ctx.textAlign = "center";
  ctx.fillText(`${hot} K`, left.x, 23);
  ctx.fillText(`${cold} K`, right.x, 23);
}

const START = { tries: 0, forward: 0, back: 0 };

/** Feynman's ratchet: vanes in one box, a ratchet and its catch in the other. */
export function Ratchet() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [hot, setHot] = useState(300);
  const [cold, setCold] = useState(300);
  const [count, setCount] = useState(START);
  const [playing, playButton] = usePlaying();
  const motion = useRef<Motion>({ part: 0, step: 0, from: 0, shake: SHAKES[0] });
  const gas = useRef([crowd(1), crowd(40)]);
  const paint = useCallback<Paint>((ctx, box, theme) => paintMachine(ctx, box, theme, motion.current, hot, cold, gas.current), [hot, cold]);
  const repaint = useCanvas(ref, paint);

  const add = (steps: readonly (-1 | 0 | 1)[]) =>
    setCount((old) => ({ tries: old.tries + steps.length, forward: old.forward + steps.filter((s) => s === 1).length, back: old.back + steps.filter((s) => s === -1).length }));
  /** Ends the step under way, so that the picture and the numbers agree. */
  const settle = (extra = 0) => {
    const now = motion.current;
    motion.current = { part: 0, step: 0, from: now.from + now.step + extra, shake: SHAKES[(SHAKES.indexOf(now.shake) + 1) % SHAKES.length] };
  };

  useTicks((dt) => {
    const now = motion.current;
    now.part += dt / TRY;
    if (now.part >= 1) {
      settle();
      const step = jiggle(hot, cold, Math.random);
      motion.current.step = step;
      add([step]);
    }
    // Speed grows with the square root of the temperature.
    gas.current.forEach((atoms, i) => {
      const pace = 0.42 * Math.sqrt((i === 0 ? hot : cold) / 300) * dt;
      for (const m of atoms) {
        m.x += m.vx * pace;
        m.y += m.vy * pace;
        if ((m.x < 0 && m.vx < 0) || (m.x > 1 && m.vx > 0)) m.vx = -m.vx;
        if ((m.y < 0 && m.vy < 0) || (m.y > 1 && m.vy > 0)) m.vy = -m.vy;
      }
    });
    repaint.current();
  }, playing);

  const skip = () => {
    const steps = Array.from({ length: 1000 }, () => jiggle(hot, cold, Math.random));
    settle(steps.reduce<number>((sum, s) => sum + s, 0));
    add(steps);
    repaint.current();
  };
  const heat = (set: (kelvins: number) => void) => (kelvins: number) => {
    set(kelvins);
    motion.current = { part: 0, step: 0, from: 0, shake: SHAKES[0] };
    setCount(START);
  };
  const net = count.forward - count.back;
  const chance = (kelvins: number) => `${fixed(100 * liftChance(kelvins), 1)}%`;

  return (
    <Board
      canvas={ref}
      label={`A machine in two boxes, joined by an axle. On the left, vanes in a gas at ${hot} kelvins. On the right, a ratchet with a springy catch at ${cold} kelvins. A speck of dust hangs from the axle on a thread. After ${count.tries} tries the wheel is ${net === 0 ? "back where it began" : `${Math.abs(net)} ${Math.abs(net) === 1 ? "step" : "steps"} ${net > 0 ? "forward" : "back"}`}.`}
      top={<Task>Let it run at one temperature. Does it get anywhere?</Task>}
      numbers={[["Tries", String(count.tries)], ["Steps forward", String(count.forward)], ["Steps back", String(count.back)], ["Forward minus back", fixed(net, 0)]]}
    >
      <Sliders>
        <Slider label="Temperature of the vanes" value={hot} min={200} max={400} step={20} show={`${hot} K`} onChange={heat(setHot)} />
        <Slider label="Temperature of the catch" value={cold} min={200} max={400} step={20} show={`${cold} K`} onChange={heat(setCold)} />
      </Sliders>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-3">
        <div className="flex flex-wrap gap-2.5">{playButton}<Button className="min-h-12" onClick={skip}>Skip 1,000 tries</Button></div>
        <p className="min-w-[220px] flex-1 text-[15px] leading-snug text-muted">In each try the vanes lift the catch with a chance of {chance(hot)}. The catch hops up by itself with a chance of {chance(cold)}.</p>
      </div>
    </Board>
  );
}

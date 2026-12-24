"use client";

import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/controls";
import { FLARE } from "@/lib/art/kit";
import { useCanvas, type Paint } from "@/lib/hooks/use-canvas";
import { fixed } from "@/lib/lab/format";
import {
  lorentzFactor, ROLLERS, rollingAcceleration, skaterInertia, skaterTurnsPerSecond, toRadians,
} from "@/lib/physics";
import { stroke, vector, type Point, type Theme } from "@/lib/render";
import { disc, paintBall, paintGlow } from "@/lib/render/shapes";
import { Board, Buttons, Slider, Sliders, usePlaying, useTicks } from "./parts";

const CYAN = "#8FE8F0";
const GOLD = "#FFD45E";
const FAINT = "rgb(255 255 255 / 0.14)";

const caption = (ctx: CanvasRenderingContext2D, theme: Theme, text: string, x: number, y: number) => {
  ctx.font = `700 16px ${theme.sans}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = theme.ink;
  ctx.fillText(text, x, y);
};

export function Vectors() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [a, setA] = useState({ size: 4, angle: 0 });
  const [b, setB] = useState({ size: 3, angle: 90 });
  const parts = (v: typeof a): Point => ({ x: v.size * Math.cos(toRadians(v.angle)), y: v.size * Math.sin(toRadians(v.angle)) });
  const pa = parts(a);
  const pb = parts(b);
  const sum = { x: pa.x + pb.x, y: pa.y + pb.y };
  const paint: Paint = (ctx, box, theme) => {
    ctx.clearRect(0, 0, box.width, box.height);
    // Centers the three corners, and steps back only when they would not fit.
    const [xs, ys] = [[0, pa.x, sum.x], [0, pa.y, sum.y]];
    const [left, right, low, high] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const scale = Math.min(box.width / 13, box.height / 7, (box.width - 130) / (right - left || 1), (box.height - 90) / (high - low || 1));
    const from = { x: box.width / 2 - ((left + right) / 2) * scale, y: box.height / 2 + ((low + high) / 2) * scale };
    const px = (v: Point) => ({ x: v.x * scale, y: -v.y * scale });
    ctx.strokeStyle = FAINT;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let x = from.x % scale; x < box.width; x += scale) { ctx.moveTo(x, 0); ctx.lineTo(x, box.height); }
    for (let y = from.y % scale; y < box.height; y += scale) { ctx.moveTo(0, y); ctx.lineTo(box.width, y); }
    ctx.stroke();
    const corner = { x: from.x + px(pa).x, y: from.y + px(pa).y };
    vector(ctx, box, theme, from, px(pa), "#FFFFFF", { symbol: "A" });
    vector(ctx, box, theme, corner, px(pb), CYAN, { symbol: "B" }, { x: 26, y: 26 });
    vector(ctx, box, theme, from, px(sum), FLARE, { symbol: "A + B" });
    disc(ctx, from, 6, "#FFFFFF");
  };
  useCanvas(ref, paint);
  return (
    <Board
      canvas={ref} label="Two arrows joined tip to tail, and their sum"
      numbers={[["Length of A", fixed(a.size, 1)], ["Length of B", fixed(b.size, 1)], ["Length of A + B", fixed(Math.hypot(sum.x, sum.y), 2)]]}
    >
      <Sliders>
        <Slider label="A, length" value={a.size} min={0} max={5} step={0.5} show={fixed(a.size, 1)} onChange={(n) => setA({ ...a, size: n })} />
        <Slider label="A, direction" value={a.angle} min={0} max={360} step={5} show={`${a.angle}°`} onChange={(n) => setA({ ...a, angle: n })} />
        <Slider label="B, length" value={b.size} min={0} max={5} step={0.5} show={fixed(b.size, 1)} onChange={(n) => setB({ ...b, size: n })} />
        <Slider label="B, direction" value={b.angle} min={0} max={360} step={5} show={`${b.angle}°`} onChange={(n) => setB({ ...b, angle: n })} />
      </Sliders>
    </Board>
  );
}

/** Light bouncing between mirrors, at rest and moving. One tick is one round trip. */
export function LightClock() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [beta, setBeta] = useState(0.8);
  const time = useRef(0);
  const [ticks, setTicks] = useState(0);
  const [playing, playButton] = usePlaying();
  const TICK = 1.6; // seconds of animation per round trip at rest
  const gamma = lorentzFactor(beta);

  const paint = useCallback<Paint>((ctx, box, theme) => {
    ctx.clearRect(0, 0, box.width, box.height);
    const gap = Math.min(150, box.height / 2 - 74);
    // Light covers 2 × gap in one tick at rest, which fixes its speed on screen.
    const light = (2 * gap) / TICK;
    const draw = (top: number, speed: number, title: string) => {
      const g = lorentzFactor(speed);
      const drift = speed * light;
      const lane = box.width - 160;
      // Restart the crossing at whole ticks, so the light never jumps mid-flight.
      const crossing = Math.max(1, Math.floor(lane / (drift * TICK * g || 1)));
      const total = time.current / (TICK * g);
      const phase = total % 1;
      const shown = speed === 0 ? 0 : total % crossing;
      const at = (n: number) => (speed === 0 ? box.width / 2 : 80 + n * TICK * g * drift);
      const height = (p: number) => top + gap * (1 - (p < 0.5 ? 2 * p : 2 - 2 * p));
      const x = at(shown);
      // The clock's case, then its two mirrors.
      ctx.fillStyle = "rgb(255 255 255 / 0.1)";
      ctx.beginPath();
      ctx.roundRect(x - 40, top - 14, 80, gap + 28, 14);
      ctx.fill();
      ctx.fillStyle = CYAN;
      for (const y of [top - 14, top + gap + 6]) {
        ctx.beginPath();
        ctx.roundRect(x - 32, y, 64, 8, 4);
        ctx.fill();
      }
      const path: Point[] = [];
      for (let n = Math.floor(shown); n <= shown; n += 0.02) path.push({ x: at(n), y: height(n % 1) });
      stroke(ctx, [...path, { x, y: height(phase) }], "#FFFFFF", 4);
      paintGlow(ctx, { x, y: height(phase) }, 9, FLARE);
      disc(ctx, { x, y: height(phase) }, 9, FLARE);
      caption(ctx, theme, title, box.width > 500 ? 28 : 16, top - 22);
    };
    draw(44, 0, "Clock standing still");
    draw(box.height / 2 + 44, beta, "Same clock, moving past you");
  }, [beta]);
  const repaint = useCanvas(ref, paint);
  useTicks((dt) => {
    time.current += dt;
    const whole = Math.floor(time.current / TICK);
    if (whole !== ticks) setTicks(whole);
    repaint.current();
  }, playing);

  return (
    <Board
      canvas={ref} label="Two light clocks, one still and one moving"
      numbers={[["Still clock, ticks", String(ticks)], ["Moving clock, ticks", String(Math.floor(ticks / gamma + 1e-9))], ["Runs slow by", `${fixed(gamma, 2)}×`]]}
    >
      <Sliders>
        <Slider
          label="Speed of the moving clock" value={beta} min={0.05} max={0.95} step={0.05} show={`${Math.round(beta * 100)}% of light speed`}
          onChange={(n) => { time.current = 0; setTicks(0); setBeta(n); }}
        />
      </Sliders>
      <Buttons>{playButton}</Buttons>
    </Board>
  );
}

export function Skater() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [reach, setReach] = useState(0.8);
  const [playing, playButton] = usePlaying();
  const angle = useRef(0);
  const turns = skaterTurnsPerSecond(reach);
  const paint = useCallback<Paint>((ctx, box, theme) => {
    ctx.clearRect(0, 0, box.width, box.height);
    const narrow = box.width < 500;
    // On a narrow board the ice stands clear of the words above it.
    const rink = box.height / 2 - (narrow ? 24 : 12);
    const c = { x: box.width / 2, y: box.height - rink - 12 };
    disc(ctx, c, rink, "#D3E7F4");
    ctx.lineCap = "round";
    ctx.strokeStyle = "#A9CDE6";
    ctx.lineWidth = 3;
    for (const [k, from, to] of [[0.9, 0.4, 1.7], [0.74, 3, 4.6], [0.56, 5, 6.1], [0.62, 1.9, 2.6], [0.88, 4.9, 5.7]]) {
      ctx.beginPath();
      ctx.arc(c.x, c.y, rink * k, from, to);
      ctx.stroke();
    }
    const arm = reach * ((rink - 22) / 0.8);
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(angle.current);
    ctx.lineWidth = 17;
    stroke(ctx, [{ x: -arm, y: 0 }, { x: arm, y: 0 }], "#6C5FC7", 17);
    for (const s of [1, -1]) {
      disc(ctx, { x: s * arm, y: 0 }, 10, "#8D5637");
      paintBall(ctx, { x: s * (arm + 6), y: 0 }, 15);
    }
    ctx.fillStyle = "#4A3E9E";
    ctx.beginPath();
    ctx.ellipse(0, 0, 40, 25, 0, 0, Math.PI * 2);
    ctx.fill();
    disc(ctx, { x: 0, y: 0 }, 20, "#1D1512");
    disc(ctx, { x: 0, y: 15 }, 6, "#8D5637");
    ctx.restore();
    caption(ctx, theme, "Seen from above", narrow ? 16 : 28, narrow ? 24 : 28);
  }, [reach]);
  const repaint = useCanvas(ref, paint);
  useTicks((dt) => {
    angle.current += turns * 2 * Math.PI * dt;
    repaint.current();
  }, playing);
  return (
    <Board
      canvas={ref} label="A skater spinning with weights in both hands"
      numbers={[["Spin", `${fixed(turns, 2)} turns a second`], ["Moment of inertia", `${fixed(skaterInertia(reach), 2)} kg·m²`], ["Angular momentum", `${fixed(skaterInertia(reach) * turns * 2 * Math.PI, 1)} kg·m²/s`]]}
    >
      <Sliders>
        <Slider label="Arms" value={reach} min={0.2} max={0.8} step={0.05} show={`${fixed(reach, 2)} m out`} onChange={setReach} />
      </Sliders>
      <Buttons>{playButton}</Buttons>
    </Board>
  );
}

const SLOPE = toRadians(14);
const RAMP = 6; // m
/** How much of its width each ramp drops on screen, so that three fit under each other. */
const DROP = 0.07;

export function RollingRace() {
  const ref = useRef<HTMLCanvasElement>(null);
  const time = useRef(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const longest = Math.sqrt((2 * RAMP) / rollingAcceleration(1, SLOPE));
  const paint = useCallback<Paint>((ctx, box, theme) => {
    ctx.clearRect(0, 0, box.width, box.height);
    const lane = box.height / 3;
    const r = Math.max(15, Math.min(28, lane * 0.23));
    const length = box.width - 2 * r - 32;
    ROLLERS.forEach(({ name, share }, i) => {
      const floor = lane * (i + 1) - 12 - box.width * DROP;
      const y = (x: number) => floor + x * DROP;
      ctx.fillStyle = "#F4FBFF";
      ctx.beginPath();
      for (const [px, py] of [[0, y(0)], [box.width, y(box.width)], [box.width, y(box.width) + 9], [0, y(0) + 9]]) ctx.lineTo(px, py);
      ctx.fill();
      const s = Math.min(RAMP, 0.5 * rollingAcceleration(share, SLOPE) * time.current ** 2);
      const x = 16 + r + (s / RAMP) * length;
      ctx.save();
      ctx.translate(x, y(x) - r);
      const turn = (s / RAMP) * (length / r);
      if (i === 0) paintBall(ctx, { x: 0, y: 0 }, r);
      ctx.rotate(turn);
      if (share === 1) {
        ctx.lineWidth = r * 0.34;
        ctx.strokeStyle = GOLD;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.83, 0, Math.PI * 2);
        ctx.stroke();
      } else if (i > 0) {
        disc(ctx, { x: 0, y: 0 }, r, CYAN);
        disc(ctx, { x: 0, y: 0 }, r * 0.2, theme.paper);
      }
      // A mark near the rim shows the turning.
      disc(ctx, { x: r * (share === 1 ? 0.83 : 0.66), y: 0 }, r * 0.13, theme.paper);
      ctx.restore();
      // At the far end, clear of the start.
      ctx.font = `700 16px ${theme.sans}`;
      ctx.textAlign = "right";
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = theme.ink;
      ctx.fillText(name, box.width - 16, y(0) - r * 1.1);
    });
  }, []);
  const repaint = useCanvas(ref, paint);
  useTicks((dt) => {
    time.current += dt;
    repaint.current();
    if (time.current > longest + 0.3) {
      setRunning(false);
      setDone(true);
    }
  }, running);
  return (
    <Board
      canvas={ref} label="A ball, a disc and a ring rolling down identical ramps"
      numbers={done ? ROLLERS.map(({ name, share }) => [name, `${fixed(Math.sqrt((2 * RAMP) / rollingAcceleration(share, SLOPE)), 2)} s`]) : undefined}
    >
      <Buttons>
        <Button variant="primary" className="min-h-12" disabled={running} onClick={() => { time.current = 0; setDone(false); setRunning(true); }}>
          {done ? "Race again" : "Start the race"}
        </Button>
      </Buttons>
    </Board>
  );
}

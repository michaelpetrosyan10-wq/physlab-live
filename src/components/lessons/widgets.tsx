"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/controls";
import { useCanvas, type Paint } from "@/lib/hooks/use-canvas";
import { fixed } from "@/lib/lab/format";
import {
  lorentzFactor, ROLLERS, rollingAcceleration, skaterInertia, skaterTurnsPerSecond, toRadians,
} from "@/lib/physics";
import { graphPaper, haloText, vector, type Point, type Theme } from "@/lib/render";

function Slider({ label, value, min, max, step, show, onChange }: {
  label: string; value: number; min: number; max: number; step: number; show: string; onChange: (value: number) => void;
}) {
  return (
    <label className="block text-sm">
      <span className="flex justify-between"><span>{label}</span><span className="font-semibold tabular-nums">{show}</span></span>
      <input
        type="range" className="slider" min={min} max={max} step={step} value={value}
        style={{ "--filled": `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

function Numbers({ items }: { items: [label: string, value: string][] }) {
  return (
    <dl className="flex min-h-16 flex-wrap items-center gap-x-8 gap-y-1 border-t border-line px-4 py-2">
      {items.map(([label, value]) => (
        <div key={label}><dt className="text-[13px] text-muted">{label}</dt><dd className="font-semibold tabular-nums">{value}</dd></div>
      ))}
    </dl>
  );
}

const words = (ctx: CanvasRenderingContext2D, theme: Theme, text: string, x: number, y: number, align: CanvasTextAlign = "center") => {
  ctx.font = `600 14px ${theme.sans}`;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  haloText(ctx, text, x, y, theme.ink, theme);
};

/** Calls `tick` on every display frame with the seconds since the last one. */
function useTicks(tick: (dt: number) => void, running = true) {
  const latest = useRef(tick);
  useEffect(() => {
    latest.current = tick;
  });
  useEffect(() => {
    if (!running) return;
    let last = 0;
    let request = requestAnimationFrame(function loop(now) {
      latest.current(last ? Math.min(now - last, 50) / 1000 : 0);
      last = now;
      request = requestAnimationFrame(loop);
    });
    return () => cancelAnimationFrame(request);
  }, [running]);
}

export function Vectors() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [a, setA] = useState({ size: 4, angle: 0 });
  const [b, setB] = useState({ size: 3, angle: 90 });
  const parts = (v: typeof a): Point => ({ x: v.size * Math.cos(toRadians(v.angle)), y: v.size * Math.sin(toRadians(v.angle)) });
  const pa = parts(a);
  const pb = parts(b);
  const sum = { x: pa.x + pb.x, y: pa.y + pb.y };
  const size = Math.hypot(sum.x, sum.y);
  const paint: Paint = (ctx, box, theme) => {
    const scale = Math.min(box.width / 22, box.height / 12);
    const from = { x: box.width / 2 - 2 * scale, y: box.height * 0.6 };
    const px = (v: Point) => ({ x: v.x * scale, y: -v.y * scale });
    graphPaper(ctx, box, theme, from, scale * 5);
    const corner = { x: from.x + px(pa).x, y: from.y + px(pa).y };
    vector(ctx, box, theme, from, px(pa), theme.motion, { symbol: "A" });
    vector(ctx, box, theme, corner, px(pb), theme.stored, { symbol: "B" }, { x: 26, y: 26 });
    vector(ctx, box, theme, from, px(sum), theme.heat, { symbol: "A + B" });
  };
  useCanvas(ref, paint);
  return (
    <>
      <canvas ref={ref} role="img" aria-label="Two arrows joined tip to tail, and their sum" className="block h-72 w-full" />
      <Numbers items={[["Length of A", fixed(a.size, 1)], ["Length of B", fixed(b.size, 1)], ["Length of A + B", fixed(size, 2)]]} />
      <div className="grid gap-x-8 gap-y-3 border-t border-line p-4 sm:grid-cols-2">
        <Slider label="A, length" value={a.size} min={0} max={5} step={0.5} show={fixed(a.size, 1)} onChange={(n) => setA({ ...a, size: n })} />
        <Slider label="A, direction" value={a.angle} min={0} max={360} step={5} show={`${a.angle}°`} onChange={(n) => setA({ ...a, angle: n })} />
        <Slider label="B, length" value={b.size} min={0} max={5} step={0.5} show={fixed(b.size, 1)} onChange={(n) => setB({ ...b, size: n })} />
        <Slider label="B, direction" value={b.angle} min={0} max={360} step={5} show={`${b.angle}°`} onChange={(n) => setB({ ...b, angle: n })} />
      </div>
    </>
  );
}

/** Light bouncing between mirrors, at rest and moving. One tick is one round trip. */
export function LightClock() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [beta, setBeta] = useState(0.8);
  const time = useRef(0);
  const [ticks, setTicks] = useState(0);
  const TICK = 1.6; // seconds of animation per round trip at rest
  const gamma = lorentzFactor(beta);

  const paint = useCallback<Paint>((ctx, box, theme) => {
    graphPaper(ctx, box, theme, { x: 0, y: box.height / 2 }, 80);
    const gap = box.height / 2 - 66;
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
      ctx.strokeStyle = theme.heat;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let n = Math.floor(shown); n <= shown; n += 0.02) ctx.lineTo(at(n), height(n % 1));
      ctx.lineTo(at(shown), height(phase));
      ctx.stroke();
      const x = at(shown);
      ctx.strokeStyle = theme.ink;
      ctx.lineWidth = 5;
      for (const y of [top - 6, top + gap + 6]) {
        ctx.beginPath();
        ctx.moveTo(x - 24, y);
        ctx.lineTo(x + 24, y);
        ctx.stroke();
      }
      ctx.fillStyle = theme.heat;
      ctx.beginPath();
      ctx.arc(x, height(phase), 6, 0, Math.PI * 2);
      ctx.fill();
      words(ctx, theme, title, 12, top - 16, "left");
    };
    draw(36, 0, "Clock standing still");
    draw(box.height / 2 + 36, beta, "Same clock, moving past you");
  }, [beta]);
  const repaint = useCanvas(ref, paint);
  useTicks((dt) => {
    time.current += dt;
    const whole = Math.floor(time.current / TICK);
    if (whole !== ticks) setTicks(whole);
    repaint.current();
  });

  return (
    <>
      <canvas ref={ref} role="img" aria-label="Two light clocks, one still and one moving" className="block h-80 w-full" />
      <Numbers items={[["Still clock, ticks", String(ticks)], ["Moving clock, ticks", String(Math.floor(ticks / gamma))], ["Runs slow by", `${fixed(gamma, 2)}×`]]} />
      <div className="border-t border-line p-4">
        <Slider
          label="Speed of the moving clock" value={beta} min={0.05} max={0.95} step={0.05} show={`${Math.round(beta * 100)}% of light speed`}
          onChange={(n) => { time.current = 0; setTicks(0); setBeta(n); }}
        />
      </div>
    </>
  );
}

export function Skater() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [reach, setReach] = useState(0.8);
  const angle = useRef(0);
  const turns = skaterTurnsPerSecond(reach);
  const paint = useCallback<Paint>((ctx, box, theme) => {
    const c = { x: box.width / 2, y: box.height / 2 };
    graphPaper(ctx, box, theme, c, 80);
    const scale = (box.height / 2 - 26) / 0.8;
    const dx = Math.cos(angle.current) * reach * scale;
    const dy = Math.sin(angle.current) * reach * scale;
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(c.x - dx, c.y - dy);
    ctx.lineTo(c.x + dx, c.y + dy);
    ctx.stroke();
    ctx.fillStyle = theme.heat;
    for (const s of [1, -1]) {
      ctx.beginPath();
      ctx.arc(c.x + s * dx, c.y + s * dy, 13, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = theme.motion;
    ctx.beginPath();
    ctx.arc(c.x, c.y, 24, 0, Math.PI * 2);
    ctx.fill();
    words(ctx, theme, "Seen from above", 12, 24, "left");
  }, [reach]);
  const repaint = useCanvas(ref, paint);
  useTicks((dt) => {
    angle.current += turns * 2 * Math.PI * dt;
    repaint.current();
  });
  return (
    <>
      <canvas ref={ref} role="img" aria-label="A skater spinning with weights in both hands" className="block h-72 w-full" />
      <Numbers items={[["Spin", `${fixed(turns, 2)} turns a second`], ["Moment of inertia", `${fixed(skaterInertia(reach), 2)} kg·m²`], ["Angular momentum", `${fixed(skaterInertia(reach) * turns * 2 * Math.PI, 1)} kg·m²/s`]]} />
      <div className="border-t border-line p-4">
        <Slider label="Arms" value={reach} min={0.2} max={0.8} step={0.05} show={`${fixed(reach, 2)} m out`} onChange={setReach} />
      </div>
    </>
  );
}

const SLOPE = toRadians(14);
const RAMP = 6; // m

export function RollingRace() {
  const ref = useRef<HTMLCanvasElement>(null);
  const time = useRef(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const longest = Math.sqrt((2 * RAMP) / rollingAcceleration(1, SLOPE));
  const paint = useCallback<Paint>((ctx, box, theme) => {
    graphPaper(ctx, box, theme, { x: 0, y: 0 }, 80);
    ROLLERS.forEach(({ name, share }, i) => {
      const y = box.height * (0.27 + i * 0.3);
      const r = 22;
      const s = Math.min(RAMP, 0.5 * rollingAcceleration(share, SLOPE) * time.current ** 2);
      const x = 30 + (s / RAMP) * (box.width - 60);
      ctx.strokeStyle = theme.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, y + r);
      ctx.lineTo(box.width, y + r);
      ctx.stroke();
      const turn = (s / RAMP) * ((box.width - 60) / r);
      ctx.beginPath();
      ctx.arc(x, y, share === 1 ? r - 4 : r, 0, Math.PI * 2);
      if (share === 1) {
        ctx.lineWidth = 8;
        ctx.strokeStyle = theme.heat;
        ctx.stroke();
      } else {
        ctx.fillStyle = i === 0 ? theme.motion : theme.stored;
        ctx.fill();
      }
      ctx.strokeStyle = theme.paper;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(turn) * r * 0.7, y + Math.sin(turn) * r * 0.7);
      ctx.lineTo(x + Math.cos(turn) * r, y + Math.sin(turn) * r);
      ctx.stroke();
      words(ctx, theme, name, 12, y - r - 8, "left");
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
    <>
      <canvas ref={ref} role="img" aria-label="A ball, a disc and a ring rolling down identical ramps" className="block h-72 w-full" />
      {done && <Numbers items={ROLLERS.map(({ name, share }) => [name, `${fixed(Math.sqrt((2 * RAMP) / rollingAcceleration(share, SLOPE)), 2)} s`])} />}
      <div className="border-t border-line p-4">
        <Button variant="primary" disabled={running} onClick={() => { time.current = 0; setDone(false); setRunning(true); }}>
          {done ? "Race again" : "Start the race"}
        </Button>
      </div>
    </>
  );
}

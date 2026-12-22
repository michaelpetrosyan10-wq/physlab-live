"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/controls";
import { useCanvas, type Paint } from "@/lib/hooks/use-canvas";
import { fixed } from "@/lib/lab/format";
import {
  lorentzFactor, ROLLERS, rollingAcceleration, skaterInertia, skaterTurnsPerSecond, toRadians,
} from "@/lib/physics";
import { graphPaper, haloText, vector, type Point, type Theme } from "@/lib/render";
import { Numbers, Slider } from "./parts";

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

/** Mixing red, green and blue light. */
export function Mixer() {
  const [c, setC] = useState({ Red: 255, Green: 255, Blue: 0 });
  const total = c.Red + c.Green + c.Blue;
  return (
    <>
      <div className="h-48" role="img" aria-label="The mixed color" style={{ background: `rgb(${c.Red} ${c.Green} ${c.Blue})` }} />
      <Numbers items={(["Red", "Green", "Blue"] as const).map((k) => [k, total ? `${Math.round((c[k] / total) * 100)}%` : "0%"])} />
      <div className="grid gap-x-8 gap-y-3 border-t border-line p-4 sm:grid-cols-3">
        {(["Red", "Green", "Blue"] as const).map((k) => (
          <Slider key={k} label={`${k} light`} value={c[k]} min={0} max={255} step={5} show={String(c[k])} onChange={(n) => setC({ ...c, [k]: n })} />
        ))}
      </div>
    </>
  );
}

/** Electrons landing one at a time behind two holes. */
export function Slits() {
  const ref = useRef<HTMLCanvasElement>(null);
  const hits = useRef<Point[]>([]);
  const [watching, setWatching] = useState(false);
  const [count, setCount] = useState(0);
  const paint = useCallback<Paint>((ctx, box, theme) => {
    ctx.fillStyle = theme.paper;
    ctx.fillRect(0, 0, box.width, box.height);
    ctx.fillStyle = theme.motion;
    for (const h of hits.current) ctx.fillRect(h.x * box.width - 1, h.y * (box.height - 10) + 5, 2.5, 2.5);
  }, []);
  const repaint = useCanvas(ref, paint);
  const fire = (n: number) => {
    for (let added = 0; added < n; ) {
      const x = Math.random();
      const u = (x - 0.5) * 6;
      const envelope = Math.exp(-u * u / 2.2);
      // Unwatched, the two ways interfere. Watched, their chances simply add.
      if (Math.random() < envelope * (watching ? 0.5 : Math.cos(u * 4.2) ** 2)) {
        hits.current.push({ x, y: Math.random() });
        added++;
      }
    }
    setCount(hits.current.length);
    repaint.current();
  };
  const clear = () => {
    hits.current = [];
    setCount(0);
    repaint.current();
  };
  return (
    <>
      <canvas ref={ref} role="img" aria-label="Marks where electrons landed" className="block h-56 w-full" />
      <Numbers items={[["Electrons landed", String(count)], ["Do we watch the holes?", watching ? "Yes" : "No"]]} />
      <div className="flex flex-wrap gap-2 border-t border-line p-4">
        <Button variant="primary" onClick={() => fire(1)}>Send one</Button>
        <Button onClick={() => fire(500)}>Send 500</Button>
        <Button aria-pressed={watching} onClick={() => { setWatching(!watching); clear(); }}>{watching ? "Stop watching" : "Watch the holes"}</Button>
        <Button disabled={!count} onClick={clear}>Clear</Button>
      </div>
    </>
  );
}

/** A grain knocked about in random directions. */
export function Walk() {
  const ref = useRef<HTMLCanvasElement>(null);
  const path = useRef<Point[]>([{ x: 0, y: 0 }]);
  const [steps, setSteps] = useState(0);
  const paint = useCallback<Paint>((ctx, box, theme) => {
    const c = { x: box.width / 2, y: box.height / 2 };
    graphPaper(ctx, box, theme, c, 80);
    ctx.strokeStyle = theme.motion;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (const q of path.current) ctx.lineTo(c.x + q.x * 3.5, c.y + q.y * 3.5);
    ctx.stroke();
    const end = path.current[path.current.length - 1];
    ctx.fillStyle = theme.heat;
    ctx.beginPath();
    ctx.arc(c.x + end.x * 3.5, c.y + end.y * 3.5, 6, 0, Math.PI * 2);
    ctx.fill();
  }, []);
  const repaint = useCanvas(ref, paint);
  const [away, setAway] = useState(0);
  const go = (n: number) => {
    for (let i = 0; i < n; i++) {
      const last = path.current[path.current.length - 1];
      const angle = Math.random() * 2 * Math.PI;
      path.current.push({ x: last.x + Math.cos(angle), y: last.y + Math.sin(angle) });
    }
    const end = path.current[path.current.length - 1];
    setSteps(path.current.length - 1);
    setAway(Math.hypot(end.x, end.y));
    repaint.current();
  };
  return (
    <>
      <canvas ref={ref} role="img" aria-label="The path of a random walk" className="block h-72 w-full" />
      <Numbers items={[["Steps", String(steps)], ["Distance from start", fixed(away, 1)], ["Typical distance, √steps", fixed(Math.sqrt(steps), 1)]]} />
      <div className="flex flex-wrap gap-2 border-t border-line p-4">
        <Button variant="primary" onClick={() => go(100)}>Take 100 steps</Button>
        <Button disabled={!steps} onClick={() => { path.current = [{ x: 0, y: 0 }]; go(0); }}>Start again</Button>
      </div>
    </>
  );
}

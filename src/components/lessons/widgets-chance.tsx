"use client";

import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/controls";
import { FLARE } from "@/lib/art/kit";
import { useCanvas, type Paint } from "@/lib/hooks/use-canvas";
import { fixed } from "@/lib/lab/format";
import { stroke, type Point } from "@/lib/render";
import { disc, paintBall, paintGlow } from "@/lib/render/shapes";
import { Board, Buttons, Slider, Sliders, usePlaying, useTicks } from "./parts";
import { scattered } from "./pictures";

const CYAN = "#8FE8F0";
const GOLD = "#FFD45E";
const MOST_ATOMS = 100;
const TRAIL = 44;

/** Positions are fractions of the box; each atom keeps its own share of the speed. The first few are spread as evenly as all of them. */
const startingAtoms = () =>
  Array.from({ length: MOST_ATOMS }, (_, i) => {
    const angle = i * 2.399963; // spreads directions evenly without randomness
    const share = 0.5 + ((i * 7) % 10) / 10;
    return { x: scattered(i + 1, 2) * 0.94 + 0.03, y: scattered(i + 1, 3) * 0.9 + 0.05, vx: Math.cos(angle) * share, vy: Math.sin(angle) * share };
  });

/** Moves every atom and turns back those at a wall. Returns how many hit one. */
function moveAtoms(atoms: ReturnType<typeof startingAtoms>, across: number, down: number): number {
  let hits = 0;
  for (const atom of atoms) {
    atom.x += atom.vx * across;
    atom.y += atom.vy * down;
    for (const [p, v] of [["x", "vx"], ["y", "vy"]] as const) {
      if ((atom[p] < 0.01 && atom[v] < 0) || (atom[p] > 0.99 && atom[v] > 0)) {
        atom[v] = -atom[v];
        hits++;
      }
    }
  }
  return hits;
}

/** Gas atoms in a box. Collisions with the walls are counted to show pressure. */
export function Atoms() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [temperature, setTemperature] = useState(300);
  const [number, setNumber] = useState(40);
  const [hits, setHits] = useState(0);
  const [playing, playButton] = usePlaying();
  const tally = useRef({ count: 0, since: 0, shown: 0 });
  const trail = useRef<Point[]>([]);
  const atoms = useRef(startingAtoms());
  const paint = useCallback<Paint>((ctx, size) => {
    ctx.clearRect(0, 0, size.width, size.height);
    const [left, top] = [Math.min(28, size.width * 0.05), 18];
    const box = { w: size.width - 2 * left, h: size.height - 30 };
    // The air in the box glows from cold blue to hot red.
    const heat = Math.min(1, (temperature - 73) / 1200);
    ctx.beginPath();
    ctx.roundRect(left, top, box.w, box.h, 16);
    ctx.fillStyle = `rgb(${Math.round(70 + heat * 185)} ${Math.round(140 - heat * 50)} ${Math.round(255 - heat * 205)} / 0.32)`;
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 5;
    ctx.stroke();
    const at = ({ x, y }: Point): Point => ({ x: left + 12 + x * (box.w - 24), y: top + 12 + y * (box.h - 24) });
    const [followed, ...others] = atoms.current.slice(0, number);
    for (const atom of others) disc(ctx, at(atom), 7, "#FFFFFF");
    // One atom is followed, so the eye has something to hold on to.
    stroke(ctx, trail.current.map(at), FLARE, 3, { dash: [0, 8] });
    paintBall(ctx, at(followed), 11);
  }, [temperature, number]);
  const repaint = useCanvas(ref, paint);

  useTicks((dt) => {
    // Average speed grows with the square root of absolute temperature.
    const speed = 0.35 * Math.sqrt(temperature / 300);
    const wide = (ref.current?.clientHeight ?? 1) / (ref.current?.clientWidth || 1);
    const now = tally.current;
    now.count += moveAtoms(atoms.current.slice(0, number), speed * dt * wide, speed * dt);
    const [{ x, y }] = atoms.current;
    trail.current = [...trail.current.slice(1 - TRAIL), { x, y }];
    now.since += dt;
    // The average since the last change, so that it settles down and two settings can be compared.
    if (now.since >= now.shown + 2) {
      setHits(Math.round(now.count / now.since));
      now.shown = now.since;
    }
    repaint.current();
  }, playing);
  const recount = () => {
    tally.current = { count: 0, since: 0, shown: 0 };
    setHits(0);
  };

  return (
    <Board canvas={ref} label={`${number} atoms moving in a box`} numbers={[["Hits on the walls", hits ? `${hits} per second` : "Counting"]]}>
      <Sliders>
        <Slider
          label="Temperature" value={temperature} min={73} max={1273} step={10} show={`${temperature - 273} °C`.replace("-", "\u2212")}
          onChange={(n) => { recount(); setTemperature(n); }}
        />
        <Slider label="Number of atoms" value={number} min={20} max={MOST_ATOMS} step={10} show={String(number)} onChange={(n) => { recount(); setNumber(n); }} />
      </Sliders>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        <Buttons>{playButton}</Buttons>
        <p className="min-w-[220px] flex-1 pt-3 text-[15px] leading-snug text-muted">Atoms are drawn far larger and slower than life, and only bounce off the walls.</p>
      </div>
    </Board>
  );
}

const FEWEST = 30;
const BINS = 41;

export function Coins() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [results, setResults] = useState<number[]>([]);
  const last = results.at(-1);
  const flip = (times: number) =>
    setResults((old) => [
      ...old,
      ...Array.from({ length: times }, () => {
        let heads = 0;
        for (let i = 0; i < 100; i++) if (Math.random() < 0.5) heads++;
        return heads;
      }),
    ]);
  const near = results.filter((r) => r >= 45 && r <= 55).length;
  const paint: Paint = (ctx, box, theme) => {
    ctx.clearRect(0, 0, box.width, box.height);
    const bins = Array.from({ length: BINS }, (_, i) => results.filter((r) => r === i + FEWEST).length);
    const [left, floor] = [24, box.height - 36];
    const w = (box.width - 2 * left) / BINS;
    // Coins pile up one by one until the tallest pile fills the space, then they shrink.
    const coin = Math.min(13, (floor - 62) / Math.max(8, ...bins));
    // The middle is marked from the start, so there is something to aim at.
    ctx.fillStyle = "rgb(255 255 255 / 0.07)";
    ctx.beginPath();
    ctx.roundRect(left + (45 - FEWEST) * w - 3, 14, 11 * w + 6, floor - 14, [12, 12, 0, 0]);
    ctx.fill();
    ctx.fillStyle = theme.muted;
    ctx.font = `600 14px ${theme.sans}`;
    ctx.textAlign = "center";
    ctx.fillText("45 to 55", left + (50 - FEWEST + 0.5) * w, 36);
    bins.forEach((n, i) => {
      const heads = i + FEWEST;
      ctx.fillStyle = heads >= 45 && heads <= 55 ? GOLD : "rgb(255 255 255 / 0.55)";
      if (coin > 5) {
        for (let k = 0; k < n; k++) {
          ctx.beginPath();
          ctx.roundRect(left + i * w + 1, floor - (k + 1) * coin, w - 2, coin - 2, 3);
          ctx.fill();
        }
      } else ctx.fillRect(left + i * w + 1, floor - n * coin, w - 2, n * coin);
      if (heads === last) disc(ctx, { x: left + (i + 0.5) * w, y: floor - n * coin - 9 }, 6, FLARE);
    });
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(left, floor, box.width - 2 * left, 3);
    for (const n of [30, 40, 50, 60, 70]) ctx.fillText(n === 50 ? "50 heads" : String(n), left + (n - FEWEST + 0.5) * w, box.height - 12);
  };
  useCanvas(ref, paint);
  return (
    <Board canvas={ref} label={`${results.length} results, ${near} of them between 45 and 55 heads`}>
      <p className="min-h-[3.1em]" aria-live="polite">
        {last === undefined ? "No flips yet." : `Last result: ${last} heads. ${Math.round((near / results.length) * 100)}% of ${results.length} results were between 45 and 55.`}
      </p>
      <Buttons>
        <Button variant="primary" className="min-h-12" onClick={() => flip(1)}>Flip 100 coins</Button>
        <Button className="min-h-12" onClick={() => flip(100)}>Do it 100 times</Button>
        <Button className="min-h-12" disabled={!results.length} onClick={() => setResults([])}>Clear</Button>
      </Buttons>
    </Board>
  );
}

const LAMPS = ["Red", "Green", "Blue"] as const;

/** Three lamps on a dark wall. Where they overlap, the light adds up. */
export function Mixer() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [c, setC] = useState({ Red: 255, Green: 255, Blue: 0 });
  const total = c.Red + c.Green + c.Blue;
  const paint: Paint = (ctx, box, theme) => {
    ctx.clearRect(0, 0, box.width, box.height);
    const r = Math.min(box.height * 0.34, box.width * 0.27, (box.width - 160) / 2.77);
    const center = { x: box.width / 2, y: box.height / 2 + r * 0.1 };
    ctx.fillStyle = "#000000";
    ctx.beginPath();
    ctx.roundRect(16, 12, box.width - 32, box.height - 20, 18);
    ctx.fill();
    ctx.globalCompositeOperation = "lighter";
    const spots = LAMPS.map((lamp, i) => {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 3;
      return { lamp, x: center.x + Math.cos(angle) * r * 0.44, y: center.y + Math.sin(angle) * r * 0.44, angle };
    });
    disc(ctx, spots[0], r, `rgb(${c.Red} 0 0)`);
    disc(ctx, spots[1], r, `rgb(0 ${c.Green} 0)`);
    disc(ctx, spots[2], r, `rgb(0 0 ${c.Blue})`);
    ctx.globalCompositeOperation = "source-over";
    // Rings show a lamp's place even when it is off.
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgb(255 255 255 / 0.4)";
    ctx.font = `700 16px ${theme.sans}`;
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#FFFFFF";
    for (const { lamp, x, y, angle } of spots) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.stroke();
      const side = Math.cos(angle);
      ctx.textAlign = "left";
      ctx.fillText(lamp, side < -0.1 ? x - r - ctx.measureText(lamp).width - 10 : x + r * (side > 0.1 ? 1 : 0.86) + 10, side > 0.1 || side < -0.1 ? y : y - r * 0.5);
    }
  };
  useCanvas(ref, paint);
  return (
    <Board canvas={ref} label="The mixed color, where three lamps overlap" numbers={LAMPS.map((k) => [k, total ? `${Math.round((c[k] / total) * 100)}%` : "0%"])}>
      <div className="grid gap-x-7 gap-y-1.5 pt-2 sm:grid-cols-3">
        {LAMPS.map((k) => <Slider key={k} label={`${k} light`} value={c[k]} min={0} max={255} step={5} show={String(c[k])} onChange={(n) => setC({ ...c, [k]: n })} />)}
      </div>
    </Board>
  );
}

/** Electrons landing one at a time behind two holes. */
export function Slits() {
  const ref = useRef<HTMLCanvasElement>(null);
  const hits = useRef<Point[]>([]);
  const [watching, setWatching] = useState(false);
  const [count, setCount] = useState(0);
  const paint = useCallback<Paint>((ctx, box) => {
    ctx.clearRect(0, 0, box.width, box.height);
    const c = box.width / 2;
    const [wall, screen] = [66, 108];
    // The source, the wall with its two holes, and a lamp at each hole when we watch.
    paintGlow(ctx, { x: c, y: 24 }, 11, FLARE);
    paintBall(ctx, { x: c, y: 24 }, 11);
    for (const x of [c - 48, c + 48]) {
      stroke(ctx, [{ x: c, y: 42 }, { x, y: wall - 4 }], "rgb(255 255 255 / 0.7)", 3, { dash: [0, 7] });
      if (watching) {
        paintGlow(ctx, { x, y: wall + 5 }, 13, GOLD, 1.6);
        disc(ctx, { x, y: wall + 5 }, 6, GOLD);
      }
    }
    ctx.fillStyle = "#EAF0FF";
    for (const [from, to] of [[0, c - 60], [c - 36, c + 36], [c + 60, box.width]]) ctx.fillRect(from, wall, to - from, 10);
    ctx.fillStyle = "rgb(0 0 0 / 0.45)";
    ctx.beginPath();
    ctx.roundRect(16, screen, box.width - 32, box.height - screen - 8, 14);
    ctx.fill();
    const at = (h: Point): Point => ({ x: 24 + h.x * (box.width - 48), y: screen + 10 + h.y * (box.height - screen - 28) });
    ctx.fillStyle = CYAN;
    for (const h of hits.current) {
      const p = at(h);
      ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
    }
    const last = hits.current.at(-1);
    if (last) disc(ctx, at(last), 5, FLARE);
  }, [watching]);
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
    <Board canvas={ref} label="Marks where electrons landed" numbers={[["Electrons landed", String(count)], ["Do we watch the holes?", watching ? "Yes" : "No"]]}>
      <Buttons>
        <Button variant="primary" className="min-h-12" onClick={() => fire(1)}>Send one</Button>
        <Button className="min-h-12" onClick={() => fire(500)}>Send 500</Button>
        <Button className="min-h-12" aria-pressed={watching} onClick={() => { setWatching(!watching); clear(); }}>{watching ? "Stop watching" : "Watch the holes"}</Button>
        <Button className="min-h-12" disabled={!count} onClick={clear}>Clear</Button>
      </Buttons>
    </Board>
  );
}

/** A grain knocked about in random directions. */
export function Walk() {
  const ref = useRef<HTMLCanvasElement>(null);
  const path = useRef<Point[]>([{ x: 0, y: 0 }]);
  const [steps, setSteps] = useState(0);
  const [away, setAway] = useState(0);
  const paint = useCallback<Paint>((ctx, box) => {
    ctx.clearRect(0, 0, box.width, box.height);
    const c = { x: box.width / 2, y: box.height / 2 };
    const typical = Math.sqrt(path.current.length - 1);
    // Steps back as the walk grows, so that the grain never leaves the picture.
    const widest = path.current.reduce((most, q) => Math.max(most, Math.abs(q.y), (Math.abs(q.x) * box.height) / box.width), typical);
    const scale = Math.min(14, (box.height / 2 - 26) / Math.max(1, widest));
    const at = (q: Point): Point => ({ x: c.x + q.x * scale, y: c.y + q.y * scale });
    if (typical > 0) {
      ctx.setLineDash([0, 9]);
      ctx.lineCap = "round";
      ctx.lineWidth = 4;
      ctx.strokeStyle = GOLD;
      ctx.beginPath();
      ctx.arc(c.x, c.y, typical * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    stroke(ctx, path.current.map(at), "rgb(255 255 255 / 0.85)", 2);
    disc(ctx, c, 6, CYAN);
    paintBall(ctx, at(path.current[path.current.length - 1]), 11);
  }, []);
  const repaint = useCanvas(ref, paint);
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
    <Board
      canvas={ref} label="The path of a random walk"
      top={
        <ul className="flex flex-wrap gap-x-5 px-4 pt-3 min-[900px]:px-7">
          {[["Start", CYAN], ["Typical distance", GOLD], ["The grain now", FLARE]].map(([name, color]) => (
            <li key={name} className="flex items-center gap-2"><span className="size-3 rounded-full" style={{ background: color }} aria-hidden />{name}</li>
          ))}
        </ul>
      }
      numbers={[["Steps", String(steps)], ["Distance from start", fixed(away, 1)], ["Typical distance, √steps", fixed(Math.sqrt(steps), 1)]]}
    >
      <Buttons>
        <Button variant="primary" className="min-h-12" onClick={() => go(100)}>Take 100 steps</Button>
        <Button className="min-h-12" disabled={!steps} onClick={() => { path.current = [{ x: 0, y: 0 }]; go(0); }}>Start again</Button>
      </Buttons>
    </Board>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { FLARE } from "@/lib/art/kit";
import { useCanvas, type Paint } from "@/lib/hooks/use-canvas";
import { fixed } from "@/lib/lab/format";
import { grip, stroke, type Point, type Size, type Theme } from "@/lib/render";
import { disc } from "@/lib/render/shapes";
import { Board, Buttons, Slider, Sliders } from "./parts";
import { Choice, CYAN, dart, GOLD, headAt, Task, Toggle, WHITE } from "./picture-parts";
import { chargeField, chargeLines, inside, ringSums, tap, trace, whirl, wireField, wireLines, type Field, type Ring, type Source } from "./pictures";

/** Which part of the field the ring looks at: across it, along it against the clock, or along it with the clock. */
type Measure = "out" | "along" | "clock";

interface Scene {
  field: Field;
  /** Worked out only when they are first shown. */
  lines: () => Point[][];
  /** Length of an arrow, in pixels, for a field of this strength. */
  arrow: (strength: number) => number;
  measure: Measure;
  /** Things that make the field, drawn on top. */
  charges?: Source[];
  wires?: Source[];
  core?: number;
}

const sourcesOf = ({ charges, wires }: Scene): Source[] => charges ?? wires ?? [];

/** So much of the plane is always in view, counted from the middle. */
const HALF = { w: 2.75, h: 1.75 };
const REACH = { x: 2, y: 1.2 };
const GRID = 40;
const LONGEST = 34;
const POINTS = 12;
const LINE = "rgb(255 255 255 / 0.42)";

const scaleOf = (box: Size) => Math.min(box.width / (2 * HALF.w), box.height / (2 * HALF.h));
const once = <T,>(make: () => T) => {
  let made: T | undefined;
  return () => (made ??= make());
};
const circle = (r: number): Point[] => Array.from({ length: 121 }, (_, i) => ({ x: r * Math.cos((i * Math.PI) / 60), y: r * Math.sin((i * Math.PI) / 60) }));
const rays = (count: number, from: number): Point[][] =>
  Array.from({ length: count }, (_, i) => {
    const a = (2 * Math.PI * (i + 0.5)) / count;
    return [from, 1.1, 1.12, 9].map((r) => ({ x: r * Math.cos(a), y: r * Math.sin(a) }));
  });

/** Water: arrows as long as the speed says, until they would run into each other. */
const flow = (perUnit: number) => (v: number) => Math.min(LONGEST, v * perUnit);
/** Other fields fall off too steeply for that. Longer still means stronger. */
const root = (unit: number) => (v: number) => Math.min(LONGEST, unit * Math.sqrt(v));

const SPREADING: Scene = { field: (p) => p, lines: once(() => rays(16, 0.05)), arrow: flow(12), measure: "out" };
const CIRCLING: Scene = { field: ({ x, y }) => ({ x: -y, y: x }), lines: once(() => Array.from({ length: 26 }, (_, k) => circle(1.1 * Math.sqrt(k + 1)))), arrow: flow(12), measure: "along" };
const CORE = 0.35;
const TAP: Scene = { field: tap(10, CORE), lines: once(() => rays(16, 0.05)), arrow: flow(16), measure: "out", core: CORE };
const WHIRL: Scene = { field: whirl(10, CORE), lines: once(() => [0.2, 0.35, 0.51, 0.74, 1.08, 1.58, 2.3, 3.4, 5].map(circle)), arrow: flow(16), measure: "along", core: CORE };
const STREAM: Scene = {
  field: () => ({ x: 1.5, y: 0 }), lines: once(() => Array.from({ length: 13 }, (_, i) => [-9, 0, 0.02, 9].map((x) => ({ x, y: (i - 6) * 0.42 })))), arrow: flow(16), measure: "out",
};

// A hundredth to the side of a round number, so that no charge ever lies exactly on the ring.
const charged = (charges: Source[], each = 16): Scene => ({ field: chargeField(charges), lines: once(() => chargeLines(charges, each)), arrow: root(22), measure: "out", charges });
const ONE = charged([{ x: 0.01, y: 0, amount: 1 }]);
const PAIR = charged([{ x: -0.75, y: 0, amount: 1 }, { x: 0.75, y: 0, amount: -1 }]);
const TWINS = charged([{ x: -0.75, y: 0, amount: 1 }, { x: 0.75, y: 0, amount: 1 }]);
const FOUR = charged([[-0.85, -0.85], [-0.85, 0.85], [0.85, -0.85], [0.85, 0.85]].map(([x, y]) => ({ x, y, amount: 1 })), 12);

const wired = (wires: Source[]): Scene => ({ field: wireField(wires), lines: once(() => wireLines(wires, 0.06, 5)), arrow: root(46), measure: "clock", wires });
// Minus is away from you, as in the lesson, so its field goes around like the hands of a clock.
const WIRE = wired([{ x: 0.01, y: 0, amount: -1 }]);
const SAME = wired([{ x: -0.75, y: 0, amount: -1 }, { x: 0.75, y: 0, amount: -1 }]);
const OPPOSITE = wired([{ x: -0.75, y: 0, amount: -1 }, { x: 0.75, y: 0, amount: 1 }]);

/** The part of an arrow that the ring counts, at the angle a. */
const counted = (v: Point, a: number, measure: Measure): number => {
  if (measure === "out") return v.x * Math.cos(a) + v.y * Math.sin(a);
  const along = v.y * Math.cos(a) - v.x * Math.sin(a);
  return measure === "along" ? along : -along;
};

const COLORS: Record<Measure | "ball" | "pair", [string, string][]> = {
  out: [["Out of the ring", GOLD], ["Into it", CYAN]],
  ball: [["Out of the ball", GOLD], ["Into it", CYAN]],
  pair: [["Out of the ring", GOLD], ["Into it", CYAN], ["Only around", WHITE]],
  along: [["Around the ring, against the clock", GOLD], ["The other way", CYAN]],
  clock: [["Around the ring, with the clock", GOLD], ["The other way", CYAN]],
};

/** The field's arrows at even steps around the ring, and which count as plus or minus. `first` is where they begin, in steps. */
function onRing({ field, measure }: Scene, ring: Ring, first = 0.5) {
  return Array.from({ length: POINTS }, (_, i) => {
    const a = (2 * Math.PI * (i + first)) / POINTS;
    const at = { x: ring.x + ring.r * Math.cos(a), y: ring.y + ring.r * Math.sin(a) };
    const v = field(at);
    const size = Math.hypot(v.x, v.y);
    const part = counted(v, a, measure);
    return { at, v, size, sign: Math.abs(part) < 0.03 * size ? 0 : Math.sign(part) };
  });
}

function paintSource(ctx: CanvasRenderingContext2D, at: Point, r: number, amount: number, wire: boolean) {
  const plus = amount > 0;
  disc(ctx, at, r + 3, "rgb(0 0 0 / 0.4)");
  disc(ctx, at, r, wire ? WHITE : plus ? GOLD : CYAN);
  ctx.strokeStyle = "#10282D";
  ctx.lineWidth = 3.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  const k = r * 0.5;
  if (wire && plus) return disc(ctx, at, r * 0.34, "#10282D"); // the tip of the current's arrow, coming at you
  for (const [x, y] of wire ? [[k, k], [k, -k]] : plus ? [[k, 0], [0, k]] : [[k, 0]]) {
    ctx.moveTo(at.x - x, at.y - y);
    ctx.lineTo(at.x + x, at.y + y);
  }
  ctx.stroke();
}

/** How far it is from `p`, going straight along `way`, to a disc of radius r. */
function distanceTo(disc: Point, r: number, p: Point, way: Point): number {
  const [x, y] = [disc.x - p.x, disc.y - p.y];
  const ahead = x * way.x + y * way.y;
  const depth = ahead * ahead - (x * x + y * y - r * r);
  return ahead > 0 && depth > 0 ? Math.max(0, ahead - Math.sqrt(depth)) : Infinity;
}

function paintScene(ctx: CanvasRenderingContext2D, box: Size, theme: Theme, scene: Scene, ring: Ring, lines: boolean, ball: boolean, evenRing: boolean) {
  ctx.clearRect(0, 0, box.width, box.height);
  const s = scaleOf(box);
  const at = (p: Point): Point => ({ x: box.width / 2 + p.x * s, y: box.height / 2 - p.y * s });
  if (scene.core) disc(ctx, at({ x: 0, y: 0 }), scene.core * s, "rgb(143 232 240 / 0.3)");

  if (lines) {
    scene.lines().forEach((line, k) => {
      stroke(ctx, line.map(at), LINE, 2);
      // An arrowhead near the middle of what is in view, and on rings in rings at another place each time.
      const seen = line.flatMap((p, i) => (i > 0 && Math.abs(p.x) * s < box.width / 2 - 8 && Math.abs(p.y) * s < box.height / 2 - 8 ? [i] : []));
      const last = line[line.length - 1];
      const closed = Math.hypot(last.x - line[0].x, last.y - line[0].y) < 1e-6;
      const i = seen[Math.floor(seen.length * (closed ? (0.2 + k * 0.382) % 1 : 0.45))];
      if (i) headAt(ctx, at(line[i - 1]), at(line[i]), "rgb(255 255 255 / 0.8)", 6);
    });
  }

  const sources = sourcesOf(scene);
  // Whole rows and columns, so that no arrow is cut off at the rim.
  const [columns, rows] = [Math.floor(box.width / GRID), Math.floor(box.height / GRID)];
  for (let i = 0; i < columns; i++) {
    for (let j = 0; j < rows; j++) {
      const p = { x: (((i + 0.5) / columns - 0.5) * box.width) / s, y: (((j + 0.5) / rows - 0.5) * box.height) / s };
      if (sources.some((q) => Math.hypot(q.x - p.x, q.y - p.y) * s < 24)) continue;
      const v = scene.field(p);
      const size = Math.hypot(v.x, v.y);
      const half = Math.max(2.5, scene.arrow(size) / 2);
      if (size < 1e-9) continue;
      const c = at(p);
      const d = { x: (v.x / size) * half, y: (-v.y / size) * half };
      dart(ctx, { x: c.x - d.x, y: c.y - d.y }, { x: c.x + d.x, y: c.y + d.y }, lines ? "rgb(255 255 255 / 0.62)" : "rgb(255 255 255 / 0.86)", 2.4);
    }
  }
  // Charges that stand close together are drawn smaller, so that both can be seen.
  const bead = evenRing ? Math.max(8, Math.min(13, Math.abs(sources[0].x) * s)) : 13;
  const c = at(ring);
  const r = ring.r * s;
  if (ball) {
    // The rim of a ball, with its waist drawn in.
    disc(ctx, c, r, "rgb(255 107 53 / 0.13)");
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgb(255 107 53 / 0.75)";
    ctx.beginPath();
    ctx.ellipse(c.x, c.y, r, r * 0.26, 0, 0, Math.PI);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(c.x, c.y, r, 0, 2 * Math.PI);
  ctx.lineWidth = 8;
  ctx.strokeStyle = theme.paper;
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.strokeStyle = FLARE;
  ctx.stroke();
  // Around a pair of charges there must be arrows right at the tip, the tail and the sides.
  const arrows = onRing(scene, ring, evenRing ? 0 : 0.5);
  const most = Math.max(...arrows.map((a) => a.size));
  // Thinner where they stand close together, on a small ring.
  const weight = between((2 * Math.PI * r) / POINTS / 5.7, 2, 3.6);
  for (const { at: p, v, size, sign } of arrows) {
    if (size < 1e-9) continue;
    const long = evenRing ? (44 * size) / most : Math.max(9, 1.35 * scene.arrow(size));
    const rim = at(p);
    const d = { x: (v.x / size) * long, y: (-v.y / size) * long };
    // What goes in ends at the rim and what goes out begins there. So the inside stays clear, however small the ring is.
    // Only next to a charge an arrow is pulled in a little, so that it ends or begins at the charge and does not run through it.
    const inward = scene.measure === "out" && sign < 0;
    const way = { x: (inward ? -d.x : d.x) / long, y: (inward ? -d.y : d.y) / long };
    const room = Math.min(long, ...sources.map((q) => distanceTo(at(q), bead + 4, rim, way)));
    const start = (inward ? long : 0) - Math.min(long - room, r);
    const from = { x: rim.x + way.x * start, y: rim.y + way.y * start };
    dart(ctx, from, { x: from.x + d.x, y: from.y + d.y }, sign > 0 ? GOLD : sign < 0 ? CYAN : WHITE, weight, theme.paper);
  }
  for (const q of sources) paintSource(ctx, at(q), bead, q.amount, scene.wires !== undefined);
}

/**
 * Lets the ring be dragged. Touching it moves it; touching anywhere else still
 * scrolls the page. The sliders do the same for the keyboard.
 */
function useDrag(ref: RefObject<HTMLCanvasElement | null>, hit: (p: Point, box: Size) => boolean, move: (from: Point, to: Point, box: Size) => void) {
  const latest = useRef({ hit, move });
  useEffect(() => {
    latest.current = { hit, move };
  });
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let last: Point | null = null;
    const place = (e: { clientX: number; clientY: number }) => {
      const box = canvas.getBoundingClientRect();
      return { p: { x: e.clientX - box.left, y: e.clientY - box.top }, box };
    };
    const down = (e: PointerEvent) => {
      const { p, box } = place(e);
      if (!e.isPrimary || e.button !== 0 || !latest.current.hit(p, box)) return;
      last = p;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    };
    const drag = (e: PointerEvent) => {
      const { p, box } = place(e);
      if (last) {
        latest.current.move(last, p, box);
        last = p;
      } else canvas.style.cursor = latest.current.hit(p, box) ? "grab" : "";
    };
    const stop = () => {
      last = null;
      canvas.style.cursor = "";
    };
    const touch = (e: TouchEvent) => {
      const { p, box } = place(e.touches[0]);
      if (e.touches.length === 1 && latest.current.hit(p, box)) e.preventDefault();
    };
    canvas.style.touchAction = "pan-y";
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", drag);
    for (const name of ["pointerup", "pointercancel", "lostpointercapture"] as const) canvas.addEventListener(name, stop);
    canvas.addEventListener("touchstart", touch, { passive: false });
    return () => {
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", drag);
      for (const name of ["pointerup", "pointercancel", "lostpointercapture"] as const) canvas.removeEventListener(name, stop);
      canvas.removeEventListener("touchstart", touch);
    };
  }, [ref]);
}

const between = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));
/** Even hundredths: together with the places of the charges this keeps every charge off the ring. */
const even = (value: number) => Math.round(value * 50) / 50;
/** Whole numbers without a tail, and never "−0". */
const tidy = (value: number, digits = 2) => (Math.abs(value) < 0.005 ? "0" : Math.abs(value - Math.round(value)) < 0.005 ? fixed(value, 0) : fixed(value, digits));

interface MapProps {
  scenes: Record<string, Scene>;
  /** What the buttons choose, for a screen reader. */
  choose: string;
  task: string;
  /** Said under the numbers, when something in the picture needs a word. */
  note: string;
  /** The ring is the rim of a ball, for fields that spread in space. */
  ball?: boolean;
  start: Ring;
  numbers: (scene: Scene, ring: Ring) => [label: string, value: string][];
}

/** A map of small arrows with a ring that can be moved through it. */
function RingMap({ scenes, choose, task, note, ball = false, start, numbers }: MapProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const names = Object.keys(scenes);
  const [name, setName] = useState(names[0]);
  const [ring, setRing] = useState(start);
  const [lines, setLines] = useState(false);
  const scene = scenes[name];
  const thing = ball ? "ball" : "ring";
  const water = sourcesOf(scene).length === 0;
  // Inside or outside? When nobody can see which, no number could be understood.
  const unclear = sourcesOf(scene).some((q) => Math.abs(Math.hypot(q.x - ring.x, q.y - ring.y) - ring.r) < 0.04);
  const readings: [string, string][] = unclear
    ? [[`A ${scene.wires ? "wire" : "charge"} lies right on the ${ball ? "skin" : "ring"}`, `Move the ${thing} a little`]]
    : numbers(scene, ring);
  const arrows = onRing(scene, ring);
  const [plus, minus] = [1, -1].map((sign) => arrows.filter((a) => a.sign === sign).length);
  const colors = COLORS[ball ? "ball" : scene.measure];
  const [[one], [other]] = colors;

  const paint: Paint = (ctx, box, theme) => paintScene(ctx, box, theme, scene, ring, lines, ball, false);
  useCanvas(ref, paint);
  /** Where the drag has really got to, before rounding. */
  const loose = useRef<Point>(start);
  useDrag(
    ref,
    (p, box) => {
      const s = scaleOf(box);
      loose.current = ring;
      return Math.hypot(p.x - box.width / 2 - ring.x * s, p.y - box.height / 2 + ring.y * s) < ring.r * s + 14;
    },
    (from, to, box) => {
      const s = scaleOf(box);
      loose.current = { x: loose.current.x + (to.x - from.x) / s, y: loose.current.y - (to.y - from.y) / s };
      const { x, y } = loose.current;
      setRing((old) => ({ ...old, x: even(between(x, -REACH.x, REACH.x)), y: even(between(y, -REACH.y, REACH.y)) }));
    },
  );
  const offset = (value: number, plusName: string, minusName: string) => (Math.abs(value) < 0.05 ? "middle" : `${fixed(Math.abs(value), 1)} ${value > 0 ? plusName : minusName}`);

  return (
    <Board
      canvas={ref}
      label={`A map of arrows: ${name}. Of ${POINTS} arrows on the ${thing}, ${plus} point ${one.toLowerCase()} and ${minus} ${other.toLowerCase()}. ${readings.map((r) => r.join(": ")).join(". ")}.`}
      top={<Task colors={colors}>{task}</Task>}
      numbers={readings}
    >
      <Choice label={choose} options={names} value={name} onChange={setName}>
        <Toggle on={lines} onClick={() => setLines(!lines)}>{water ? "Flow lines" : "Field lines"}</Toggle>
      </Choice>
      {/* As many side by side as fit, so that on a phone the picture is still in view above them. */}
      <div role="group" aria-label={`The ${thing}`} className="grid gap-x-5 gap-y-1.5 pt-3.5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr))]">
        <Slider label="Across" value={ring.x} min={-REACH.x} max={REACH.x} step={0.1} show={offset(ring.x, "right", "left")} onChange={(x) => setRing({ ...ring, x })} />
        <Slider label="Height" value={ring.y} min={-REACH.y} max={REACH.y} step={0.1} show={offset(ring.y, "up", "down")} onChange={(y) => setRing({ ...ring, y })} />
        <Slider label="Radius" value={ring.r} min={0.2} max={1.4} step={0.1} show={fixed(ring.r, 1)} onChange={(r) => setRing({ ...ring, r })} />
      </div>
      <p className="pt-3 text-[15px] leading-snug text-muted">{note}</p>
    </Board>
  );
}

const CUT_SHORT = "Longer arrows mean faster water, but the longest are cut short.";
const NOT_TO_SCALE = "Longer arrows mean a stronger field, but not to scale.";

/** Two simple flows: the divergence and the curl, read off with a ring. */
export const FlowMap = () => (
  <RingMap
    scenes={{ Spreading: SPREADING, Circling: CIRCLING }} choose="Which flow" start={{ x: 1.3, y: 0.5, r: 0.5 }}
    task="Drag the ring around, and watch the two numbers." note={CUT_SHORT}
    numbers={(scene, ring) => {
      const { out, along } = ringSums(scene.field, ring);
      const area = Math.PI * ring.r ** 2;
      return [["Flow out ÷ area", tidy(out / area)], ["Flow around ÷ area", tidy(along / area)]];
    }}
  />
);

/** Where flux and circulation come from: a tap, a whirl and an even stream. */
export const WhirlMap = () => (
  <RingMap
    scenes={{ "A whirl": WHIRL, "A tap": TAP, "An even stream": STREAM }} choose="Which flow" start={{ x: 1.3, y: 0.4, r: 0.6 }}
    task="Put the ring at one side, then around the middle." note={`The whirl and the tap have a shaded core. ${CUT_SHORT}`}
    numbers={(scene, ring) => {
      const { out, along } = ringSums(scene.field, ring);
      return [["Flux out of the ring", `${tidy(out, 1)} m²/s`], ["Circulation around it", `${tidy(along, 1)} m²/s`]];
    }}
  />
);

const ofCharge = (amount: number) => (amount === 0 ? "0" : `${fixed(amount, 0)} × q/ε₀`);

/** Charges at rest: field lines, and Gauss's law with a ball. */
export const ChargeMap = () => (
  <RingMap
    ball scenes={{ "One charge": ONE, "Plus and minus": PAIR, "Two plus charges": TWINS }} choose="Which charges" start={{ x: 1.3, y: 0.5, r: 0.5 }}
    task="Turn on the field lines. Then catch a charge inside the ball." note={NOT_TO_SCALE}
    numbers={(scene, ring) => [["Flux out of the ball", ofCharge(inside(scene.charges ?? [], ring))], ["Circulation around its rim", tidy(ringSums(scene.field, ring, scene.charges).along)]]}
  />
);

/** Why no charge can be trapped: arrows into an empty ball always come out again. */
export const TrapMap = () => (
  <RingMap
    ball scenes={{ "Two plus": TWINS, "Four plus": FOUR, "Plus and minus": PAIR }} choose="Which charges" start={{ x: 0, y: 0.9, r: 0.3 }}
    task="Look for an empty spot where every arrow points into the ball." note="This is one flat slice: the ball has a front and a back, too. Arrows are not to scale."
    numbers={(scene, ring) => {
      const arrows = onRing(scene, ring);
      return [["Arrows on the rim", `${arrows.filter((a) => a.sign > 0).length} out, ${arrows.filter((a) => a.sign < 0).length} in`], ["Charge inside", inside(scene.charges ?? [], ring) === 0 ? "none" : `${fixed(inside(scene.charges ?? [], ring), 0)} × q`], ["Flux out of the ball", ofCharge(inside(scene.charges ?? [], ring))]];
    }}
  />
);

/** Wires seen end-on: the circulation of B is the current through the ring. */
export const WireMap = () => (
  <RingMap
    scenes={{ "One wire": WIRE, "Same way": SAME, "Opposite ways": OPPOSITE }} choose="Which currents" start={{ x: 1.4, y: 0.6, r: 0.5 }}
    task="Put the ring around one wire, around both, and around none."
    note="A cross is a current away from you, a dot is one toward you. Arrows are not to scale."
    numbers={(scene, ring) => {
      const { out, along } = ringSums(scene.field, ring, scene.wires);
      return [["Circulation of B, with the clock", Math.abs(along) < 0.005 ? "0" : `${tidy(-along)} × I/(ε₀c²)`], ["Flux of B out", tidy(out)]];
    }}
  />
);

/** A plus and a minus close together, with a ring around both. */
export function DipoleMap() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [gap, setGap] = useState(0.3);
  const [r, setR] = useState(0.7);
  const [lines, setLines] = useState(true);
  const pair = useMemo(() => {
    const charges: Source[] = [{ x: -gap / 2, y: 0, amount: -1 }, { x: gap / 2, y: 0, amount: 1 }];
    const field = chargeField(charges);
    // The lines leave the plus charge at the same angles, whatever the gap.
    const start = 0.03;
    const lines = once(() => Array.from({ length: 16 }, (_, i) => {
      const a = (2 * Math.PI * (i + 0.5)) / 16;
      return trace(field, { x: gap / 2 + start * Math.cos(a), y: start * Math.sin(a) }, charges, start);
    }));
    return { charges, field, lines };
  }, [gap]);
  const { field } = pair;
  const size = (p: Point) => Math.hypot(field(p).x, field(p).y);
  const [tip, side] = [size({ x: r, y: 0 }), size({ x: 0, y: r })];

  const paint: Paint = (ctx, box, theme) => {
    paintScene(ctx, box, theme, { ...pair, arrow: root(22 / Math.sqrt(gap)), measure: "out" }, { x: 0, y: 0, r }, lines, false, true);
    const s = scaleOf(box);
    grip(ctx, FLARE, { x: box.width / 2 + r * s * Math.SQRT1_2, y: box.height / 2 + r * s * Math.SQRT1_2 }, false);
  };
  useCanvas(ref, paint);
  const fromMiddle = (p: Point, box: Size) => Math.hypot(p.x - box.width / 2, p.y - box.height / 2) / scaleOf(box);
  useDrag(ref, (p, box) => Math.abs(fromMiddle(p, box) - r) * scaleOf(box) < 26, (_, to, box) => setR(Math.round(between(fromMiddle(to, box), 0.5, 1.6) * 10) / 10));

  return (
    <Board
      canvas={ref}
      label={`A minus and a plus charge ${fixed(gap, 1)} apart, as a map of arrows, with a ring of radius ${fixed(r, 1)} around both. At the tip the field points away with strength ${fixed(tip, 3)}. At the side it points against the pair's arrow with strength ${fixed(side, 3)}.`}
      top={<Task colors={COLORS.pair}>Make the ring twice as wide. How much weaker is the field?</Task>}
      numbers={[["At the tip, on the plus side", fixed(tip, 3)], ["At the side", fixed(side, 3)], ["Tip ÷ side", fixed(tip / side, 2)]]}
    >
      <Sliders>
        <Slider label="Radius of the ring" value={r} min={0.5} max={1.6} step={0.1} show={fixed(r, 1)} onChange={setR} />
        <Slider label="Gap between the charges" value={gap} min={0.1} max={0.7} step={0.1} show={fixed(gap, 1)} onChange={setGap} />
      </Sliders>
      <Buttons><Toggle on={lines} onClick={() => setLines(!lines)}>Field lines</Toggle></Buttons>
      <p className="pt-3 text-[15px] leading-snug text-muted">Strength 1 is one charge alone, at distance 1. Compare the colored arrows with each other, not from ring to ring.</p>
    </Board>
  );
}

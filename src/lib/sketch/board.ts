/**
 * Turns parts into a drawing: it finds the largest scale that fits, looks for a
 * free place for every label, and measures whether the picture agrees with the
 * numbers that are written on it. The result is plain data for one small
 * component, so the browser needs none of this.
 */

import type { Part, Spot, Spots, Side, Tone } from "@/lib/lessons/sketch";
import { add, angleOf, clamp, clip, cross, dist, dot, formulaOf, inside, left, len, mix, mul, polar, RAD, range, readPath, smooth, spread, sub, thin, turn, unit, type Rect, type V, type V3 } from "./geo";
import { claimOf, spoken, typeset, widthOf, type Run } from "./label";
import { THINGS } from "./things";

/** A color by its role: see sketch.css. */
export type Paint = string;
export interface Mark {
  d: string;
  fill?: Paint;
  line?: Paint;
  w?: number;
  dash?: string;
  /** What this can be called. */
  n?: string[];
}
export interface Label {
  x: number;
  y: number;
  z: number;
  color: Paint;
  /** The color it stands on. A rim of it keeps the letters apart from lines. */
  rim: Paint;
  runs: Run[];
  n?: string[];
}
export interface Drawing {
  w: number;
  h: number;
  marks: Mark[];
  labels: Label[];
  /** For people who cannot see it. */
  words: string;
  note?: string;
}

/** What scenes may say beyond what authors can. */
export interface Extra {
  paint?: { fill?: Paint; line?: Paint; w?: number };
  /** The size of the label, as a part of the usual one. */
  z?: number;
  /** Label places to try, best first. */
  labelAt?: Spot[];
  /** The tip of the axis that this label names. It stands there if there is room, and only then along its line. */
  axisTip?: Spot;
  /** The length written on it is not one to measure. */
  free?: boolean;
  /** Cut off at the edge of the window. */
  cut?: boolean;
  /** The color behind the letters, where they stand on a thick line. */
  rim?: Paint;
}
/** A label beside a place where nothing is drawn. */
interface Hang { hang: Spot; away?: number; label?: string; name?: string; tone?: Tone; side?: Side; plain?: boolean }
/** Very many small dots, written as one path. */
interface Specks { specks: V[]; name?: string; tone?: Tone; label?: undefined; side?: undefined; plain?: undefined }
export type Piece = (Part | Hang | Specks) & Extra;

export interface Scene {
  pieces: Piece[];
  points?: Record<string, Spot>;
  view?: { turn: number; lift: number };
  /** From the coordinates of the scene to those of the page, for graphs. */
  map?: (p: V) => V;
  window?: Rect;
  /** Always shown, even where nothing is drawn. */
  room?: Rect;
  /** The greatest height. */
  high?: number;
  words: string[];
  problems?: string[];
}

/** Colors so bold that letters on them are always dark. */
const STRONG = /[.]fill$|^(?:light|skin)$/;

export const WIDE = 400;
export const HIGH = 312;
const EDGE = 9;
/** The size of math letters. On a phone 300 pixels wide the words are then about 14 pixels large. */
export const LETTER = 21.5;

const WEIGHT = { thin: 2, normal: 3.2, thick: 5.2, none: 0 };
const ARROW = { thin: { w: 2.8, head: 13, wide: 6.2 }, normal: { w: 4.6, head: 17, wide: 8.6 }, thick: { w: 7, head: 23, wide: 12 } };

interface Shape {
  lines: V[][];
  closed?: boolean;
  fill?: Paint;
  line?: Paint;
  w: number;
  dash?: string;
  n?: string[];
  /** A real circle, which is shorter to write than its corners. */
  round?: { at: V; r: number };
  /** The lines are pieces of a circle with this radius. */
  bow?: number;
  /** How much it hurts when a label lies on it. */
  hard: number;
  /** Shafts and heads of arrows. On a thing of a bold color they get a rim. */
  arrow?: boolean;
}
interface Wish {
  text: string;
  rows: Run[][];
  w: number;
  h: number;
  z: number;
  color: Paint;
  n?: string[];
  /** Places for its middle, best first. */
  at: V[];
  inFill?: boolean;
  rim?: Paint;
  /** The author chose the side, so the best place there counts for more. */
  chosen?: boolean;
}
interface Measure { label: string; unit: string; value: number; size: number; angle?: boolean }

export const listOf = (spots: Spots): Spot[] => (typeof spots === "string" ? spots.trim().split(/\s+/) : spots);
const box = (points: V[]): Rect => points.reduce<Rect>(([a, b, c, d], [x, y]) => [Math.min(a, x), Math.min(b, y), Math.max(c, x), Math.max(d, y)], [Infinity, Infinity, -Infinity, -Infinity]);
const around = (a: Rect, b: Rect): Rect => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])];
const circlePoints = (at: V, r: number, count = 40): V[] => range(count + 1).map((i) => add(at, polar(r, (360 * i) / count)));

/** The color of an inside: a pale one of its tone, or a shade of gray from 0, dark, to 1, light. */
const inner = (fill: boolean | number | undefined, tone: Tone): Paint | undefined => (typeof fill === "number" ? `shade.${Math.round(clamp(fill, 0, 1) * 100)}` : fill ? `${tone}.soft` : undefined);

const SIDES: Record<Exclude<Side, "in">, V> = { above: [0, 1], below: [0, -1], left: [-1, 0], right: [1, 0] };
/** Where the middle of a label can stand when it hangs on a place in one direction. */
const beside = (at: V, way: V, w: number, h: number, gap: number): V => {
  const u = unit(way);
  return add(at, u, Math.abs(u[0]) * (w / 2) + Math.abs(u[1]) * (h / 2) + gap);
};
const sided = (places: { at: V; way: V }[], side?: Side): V[] => {
  if (!side || side === "in") return places.map(({ at }) => at);
  const fit = ({ way }: { way: V }) => dot(unit(way), SIDES[side]);
  const right = places.filter((place) => fit(place) > 0.35).sort((a, b) => Math.round((fit(b) - fit(a)) * 4));
  return (right.length ? right : places).map(({ at }) => at);
};

/** A part without a name is called by its label. */
const namesOf = ({ name, label }: Piece): string[] | undefined => (name ?? label)?.split(/,\s*/).filter(Boolean);

/** The inner work: everything at one scale. */
function lay(scene: Scene, s: number, problems: Set<string>) {
  const shapes: Shape[] = [], wishes: Wish[] = [], measures: Measure[] = [];
  const points = scene.points ?? {};
  const view = scene.view;
  const place = (spot: Spot, depth = 0): V | V3 => {
    if (typeof spot !== "string") return spot;
    const between = /^(.+?)~(.+?)(?::(-?[\d.]+))?$/.exec(spot);
    if (between) {
      const [a, b] = [place(between[1], depth), place(between[2], depth)];
      const t = Number(between[3] ?? 0.5);
      return a.map((c, i) => c + (b[i] - c) * t) as V | V3;
    }
    const known = points[spot];
    if (known === undefined || depth > 8) {
      problems.add(`there is no place called "${spot}"`);
      return [0, 0];
    }
    return place(known, depth + 1);
  };
  const flat = (p: V | V3): V => {
    if (p.length === 2) return scene.map ? scene.map(p) : p;
    const { turn: about, lift } = view ?? { turn: 30, lift: 20 };
    const [c, k] = polar(1, about);
    const [right, deep] = [p[0] * c + p[1] * k, -p[0] * k + p[1] * c];
    return [right, p[2] * Math.cos(lift * RAD) + deep * Math.sin(lift * RAD)];
  };
  const px = (spot: Spot): V => mul(flat(place(spot)), s);
  /** Lengths as an author counts them. */
  const real = (a: Spot, b: Spot) => dist(place(a), place(b));

  const put = (shape: Partial<Shape> & { lines: V[][] }, piece: Piece) => {
    const n = namesOf(piece);
    const cutIt = piece.cut && scene.window;
    const lines = cutIt ? shape.lines.flatMap((line) => clip(line, scene.window!.map((c) => c * s) as Rect)) : shape.lines;
    if (!lines.length) return;
    shapes.push({ w: 0, hard: 1, ...shape, ...(cutIt && { round: undefined, closed: shape.closed && !!shape.fill && !shape.line }), lines, ...(n && { n }) });
  };
  const wish = (text: string | undefined, piece: Piece, places: (w: number, h: number) => { at: V; way: V }[], inFill?: Paint | boolean) => {
    if (!text) return;
    const rows = text.split("\n").map((row): Run[] => (piece.plain ? [{ t: row, s: "word" }] : typeset(row)));
    const z = LETTER * (piece.z ?? 1);
    const [w, h] = [Math.max(...rows.map((row) => widthOf(row, z))), z * (0.86 + (rows.length - 1) * 1.08)];
    const at = piece.labelAt ? piece.labelAt.map(px) : sided(places(w, h), piece.side);
    wishes.push({ text, rows, w, h, z, color: inFill ? "dark" : (piece.tone ?? "ink"), at, inFill: !!inFill || !!piece.rim, rim: piece.rim, chosen: !!piece.side, n: namesOf(piece) });
  };
  const measure = (label: string | undefined, is: number | undefined, size: number, piece: Piece) => {
    if (piece.free) return;
    const claim = claimOf(label);
    if (is === undefined && (!claim || claim.unit === "%" || claim.unit === "°")) return;
    measures.push({ label: label || String(is), unit: claim?.unit ?? "", value: is ?? claim!.value, size });
  };
  /** Label places along a line, on both of its sides. */
  const alongside = (line: V[], gap: number) => (w: number, h: number) => {
    const total = line.reduce((sum, p, i) => (i ? sum + dist(p, line[i - 1]) : 0), 0);
    const at = (t: number) => {
      let rest = t * total;
      for (let i = 1; i < line.length; i++) {
        const l = dist(line[i], line[i - 1]);
        if (rest <= l || i === line.length - 1) return { p: mix(line[i - 1], line[i], l ? rest / l : 0), u: unit(sub(line[i], line[i - 1])) };
        rest -= l;
      }
      return { p: line[0], u: [1, 0] as V };
    };
    return [0.5, 0.42, 0.58, 0.32, 0.68, 0.2, 0.8, 0.95].flatMap((t) => {
      const { p, u } = at(t);
      // Above comes first, and then the right.
      const ways = [left(u), mul(left(u), -1)].sort((a, b) => b[1] + 0.2 * b[0] - (a[1] + 0.2 * a[0]));
      return ways.map((way) => ({ at: beside(p, way, w, h, gap), way }));
    });
  };
  /** A small mark such as the 1 of θ₁ hangs lower than its letter, and so does the tail of a q. Over a line or a dot its rim would cut a gap into it. */
  const hangs = (label = "") => (typeset(label).some(({ v }) => v === -1) ? 6 : /[gjpqyμρφ][^\n]*$/.test(label) ? 3 : 0);
  const aroundSpot = (at: V, r: number, label?: string) => (w: number, h: number) =>
    [90, 0, 180, 270, 45, 135, 315, 225].map((a) => polar(1, a)).map((way) => ({ at: beside(at, way, w, h, r + 4 + hangs(label) * Math.max(0, way[1])), way }));
  const middle = (at: V) => () => [{ at, way: [0, 0] as V }];

  const head = (tip: V, way: V, size: number, wide: number): V[] => {
    const [u, n] = [unit(way), left(unit(way))];
    const base = add(tip, u, -size);
    return [tip, add(base, n, wide), add(tip, u, -size * 0.8), add(base, n, -wide), tip];
  };
  /** An arrow along a line. Short ones get a smaller head. */
  const arrow = (line: V[], piece: Piece, weight: keyof typeof ARROW, both?: boolean, dash?: boolean) => {
    const total = line.reduce((sum, p, i) => (i ? sum + dist(p, line[i - 1]) : 0), 0);
    if (total < 1) return;
    const spec = ARROW[weight];
    const k = Math.min(1, (total * (both ? 0.4 : 0.62)) / spec.head);
    const [size, wide] = [spec.head * k, spec.wide * k];
    const color = piece.paint?.line ?? piece.tone ?? "ink";
    const trim = (from: V[], by: number): V[] => {
      const out = [...from];
      let rest = by;
      while (out.length > 1) {
        const l = dist(out.at(-1)!, out.at(-2)!);
        if (l > rest) return [...out.slice(0, -1), mix(out.at(-1)!, out.at(-2)!, rest / l)];
        rest -= l;
        out.pop();
      }
      return out;
    };
    let shaft = trim(line, size * 0.8);
    if (both) shaft = trim(shaft.reverse(), size * 0.8).reverse();
    const w = Math.max(1.6, piece.paint?.w ?? spec.w * Math.max(0.55, k));
    // The tip points along the last stretch as long as the head, so that it also fits a bend.
    const before = trim(line, size).at(-1)!, start = trim([...line].reverse(), size).at(-1)!;
    put({ lines: [shaft], line: color, w, ...(dash && { dash: `0.1 ${(w * 2.1).toFixed(1)}` }), arrow: true }, piece);
    put({ lines: [head(line.at(-1)!, sub(line.at(-1)!, before), size, wide), ...(both ? [head(line[0], sub(line[0], start), size, wide)] : [])], closed: true, fill: color, arrow: true }, piece);
  };
  /** A circle or an arc, also one that lies in space. */
  const bow = (at: Spot, r: number | [number, number], from: number, to: number, axis: V3 | undefined, lean = 0): V[] => {
    // Real circles are written as bows later. Ellipses and bows with a tip keep these corners, so there are many.
    const count = Math.max(6, Math.ceil(Math.abs(to - from) / 3));
    const [rx, ry] = typeof r === "number" ? [r, r] : r;
    if (!axis) {
      const p = place(at);
      const rim = (a: number) => turn([rx * Math.cos(a * RAD), ry * Math.sin(a * RAD)], lean);
      // A ball in space looks round from every side.
      return spread(from, to, count + 1).map((a) => mul(p.length === 3 ? add(flat(p), rim(a)) : flat(add(p, rim(a))), s));
    }
    const n = axis.map((c) => c / len(axis)) as V3;
    // From the right end of the ring, against the clock for one who looks back along the axis.
    const u0 = Math.abs(n[2]) > 0.99 ? ([1, 0, 0] as V3) : cross([0, 0, 1], n);
    const u = u0.map((c) => c / len(u0)) as V3, v = cross(n, u);
    const p = place(at) as V3;
    return spread(from, to, count + 1).map((a) => mul(flat(p.map((c, i) => c + rx * Math.cos(a * RAD) * u[i] + ry * Math.sin(a * RAD) * v[i]) as V3), s));
  };

  for (const piece of scene.pieces) {
    const tone = piece.tone ?? "ink";
    if ("line" in piece) {
      const spots = listOf(piece.line);
      let line = spots.map(px);
      if (piece.smooth) line = smooth(line, piece.closed);
      if (piece.closed) line = [...line, line[0]];
      const weight = piece.weight === "none" ? 0 : piece.paint?.w ?? (piece.dash && !piece.weight ? 2.6 : WEIGHT[piece.weight ?? "normal"]);
      const fill = piece.paint?.fill ?? inner(piece.fill, tone);
      put({ lines: [line], closed: piece.closed, fill, ...(weight > 0 && { line: piece.paint?.line ?? tone, w: weight }), ...(piece.dash && { dash: `0.1 ${(weight * 2.3).toFixed(1)}` }), hard: weight === 0 ? 0 : piece.dash || tone === "quiet" ? 0.5 : 1 }, piece);
      const size = spots.reduce((sum: number, p, i) => (i ? sum + real(p, spots[i - 1]) : 0), 0);
      if (size === 0) problems.add(`a line "${piece.label ?? piece.name ?? spots.join(" ")}" has no length`);
      measure(piece.label, piece.is, size, piece);
      if (piece.closed && (piece.side === "in" || (fill && !piece.side))) {
        const [x0, y0, x1, y1] = box(line);
        const middlePoint: V = line.length <= 5 ? mul(line.slice(0, -1).reduce<V>((sum, p) => add(sum, p), [0, 0]), 1 / (line.length - 1)) : [(x0 + x1) / 2, (y0 + y1) / 2];
        wish(piece.label, piece, middle(middlePoint), fill?.endsWith(".fill"));
      } else wish(piece.label, piece, (w, h) => {
        const side = alongside(line, weight / 2 + 4)(w, h);
        if (piece.axisTip) {
          const [x, y] = px(piece.axisTip);
          // Below the tip, a little before it, or beyond it when the name is only a letter or two.
          return [[-w / 2, -h / 2 - 8], [-w / 2 - 16, -h / 2 - 8], ...(w < 40 ? [[w / 2 + 6, 0]] : [])].map(([dx, dy]) => ({ at: [x + dx, y + dy] as V, way: SIDES.below })).concat(side);
        }
        if (!piece.side || piece.side === "in" || side.some(({ way }) => dot(way, SIDES[piece.side as "above"]) > 0.35)) return side;
        // An upright line with its name above has it beyond its end.
        const [first, last] = [sub(line[0], line[1]), sub(line.at(-1)!, line.at(-2)!)];
        return [{ at: beside(line.at(-1)!, last, w, h, 5), way: last }, { at: beside(line[0], first, w, h, 5), way: first }];
      });
    } else if ("arrow" in piece) {
      const spots = listOf(piece.arrow);
      const line = piece.smooth ? smooth(spots.map(px)) : spots.map(px);
      const weight = piece.weight ?? "normal";
      const size = spots.reduce((sum: number, p, i) => (i ? sum + real(p, spots[i - 1]) : 0), 0);
      if (size === 0) problems.add(`the arrow "${piece.label ?? piece.name ?? spots.join(" ")}" has no length`);
      measure(piece.label, piece.is, size, piece);
      arrow(line, piece, weight, piece.both, piece.dash);
      wish(piece.label, piece, (w, h) => {
        const way = sub(line.at(-1)!, line.at(-2)!);
        const tip = { at: beside(line.at(-1)!, way, w, h, 5), way };
        // Beside a short arrow the label would run into its head, and so does a wide one over a level arrow.
        const [from, to] = [line[0], line.at(-1)!], long = dist(from, to);
        const meets = long < 64 || (Math.abs(to[1] - from[1]) < long / 10 && w > long - 2 * ARROW[weight].head);
        const side = alongside(line, meets ? ARROW[weight].wide + 6 : ARROW[weight].w / 2 + 5)(w, h);
        return long < 34 ? [tip, ...side] : [...side.slice(0, 4), tip, ...side.slice(4)];
      });
    } else if ("angle" in piece) {
      const [a, b, c] = listOf(piece.angle);
      const [pa, pb, pc] = [a, b, c].map((spot) => place(spot));
      const [u, v] = [pa.map((k, i) => k - pb[i]), pc.map((k, i) => k - pb[i])];
      const open = Math.acos(clamp(dot(u, v) / (len(u) * len(v) || 1), -1, 1)) / RAD;
      const claim = claimOf(piece.label);
      if (piece.is !== undefined || claim?.unit === "°") measures.push({ label: piece.label || String(piece.is), unit: "°", value: piece.is ?? claim!.value, size: open, angle: true });
      const at = px(b);
      const [ea, ec] = [sub(px(a), at), sub(px(c), at)];
      const legs = Math.min(len(ea), len(ec));
      const r = Math.min(legs * 0.72, (open < 25 ? 52 : open < 50 ? 38 : 27) * (piece.out ?? 1));
      const side = (t: number): V => {
        // Along the arc in space, then onto the page.
        const w = [0, 1, 2].map((i) => (u[i] ?? 0) / len(u)), z = [0, 1, 2].map((i) => (v[i] ?? 0) / len(v));
        const [p, q] = open > 179.9 ? [Math.cos(t * Math.PI), 0] : [Math.sin((1 - t) * open * RAD) / Math.sin(open * RAD), Math.sin(t * open * RAD) / Math.sin(open * RAD)];
        const way = w.map((k, i) => k * p + z[i] * q);
        const end = pb.length === 3 ? flat(pb.map((k, i) => k + way[i]) as V3) : flat(add(pb as V, [way[0], way[1]]));
        return sub(mul(end, s), at);
      };
      const color = piece.tone ?? "ink";
      if (Math.abs(open - 90) < 0.05 && !piece.label) {
        const k = 12 / s;
        const [p, q] = [mul(side(0), k), mul(side(1), k)];
        put({ lines: [[add(at, p), add(at, add(p, q)), add(at, q)]], line: color, w: 2, hard: 0.6 }, piece);
        continue;
      }
      if (open > 179.9 && pb.length === 2) {
        const [from] = [angleOf(ea)];
        put({ lines: [spread(0, 180, 20).map((k) => add(at, polar(r, from + k)))], line: color, w: 2.6 }, piece);
      } else put({ lines: [spread(0, 1, Math.max(3, Math.ceil(open / 7))).map((t) => (pb.length === 3 ? add(at, mul(side(t), r / s)) : add(at, unit(side(t)), r)))], line: color, w: 2.6, hard: 0.8 }, piece);
      wish(piece.label, piece, (w, h) => {
        const half = unit(side(0.5));
        const [one, two] = [unit(side(0.18)), unit(side(0.82))];
        const out = (way: V, more: number) => ({ at: beside(at, way, w, h, r + more + hangs(piece.label) * Math.max(0, way[1])), way });
        // Outside the wedge, close to one end of the arc.
        const beyond = [ea, ec].map((leg, i) => {
          const n = left(unit(leg)), way = dot(n, half) > 0 ? mul(n, -1) : n;
          return { at: beside(add(at, unit(i ? ec : ea), r * 0.8), way, w, h, 5), way };
        });
        return [out(half, 3), out(half, 8), out(one, 4), out(two, 4), out(half, 18), out(half, 32), ...beyond, out(half, 48), out(half, 66)];
      });
    } else if ("circle" in piece) {
      const line = bow(piece.circle, piece.r, 0, 360, piece.around, piece.turn);
      const at = px(piece.circle);
      const weight = piece.weight === "none" ? 0 : piece.paint?.w ?? (piece.dash && !piece.weight ? 2.6 : WEIGHT[piece.weight ?? "normal"]);
      const fill = piece.paint?.fill ?? inner(piece.fill, tone);
      const round = typeof piece.r === "number" && !piece.around && !scene.map ? { round: { at, r: piece.r * s }, bow: piece.r * s } : {};
      put({ lines: [line], closed: true, fill, ...(weight > 0 && { line: piece.paint?.line ?? tone, w: weight }), ...(piece.dash && { dash: `0.1 ${(weight * 2.3).toFixed(1)}` }), hard: weight === 0 ? 0 : piece.dash || tone === "quiet" ? 0.5 : 1, ...round }, piece);
      const r = typeof piece.r === "number" ? piece.r * s : Math.max(...piece.r) * s;
      if (piece.side === "in" || (fill && !piece.side)) wish(piece.label, piece, middle(at), fill?.endsWith(".fill"));
      else wish(piece.label, piece, aroundSpot(at, r, piece.label));
    } else if ("arc" in piece) {
      const line = bow(piece.arc, piece.r, piece.from, piece.to, piece.around);
      if (piece.tip) arrow(line, piece, piece.weight ?? "thin", false, piece.dash);
      else {
        const weight = piece.paint?.w ?? WEIGHT[piece.weight ?? "normal"];
        put({ lines: [line], line: piece.paint?.line ?? tone, w: weight, ...(piece.dash && { dash: `0.1 ${(weight * 2.3).toFixed(1)}` }), hard: piece.dash ? 0.5 : 1, ...(!piece.around && !scene.map && { bow: piece.r * s }) }, piece);
      }
      measure(piece.label, undefined, (piece.r * Math.abs(piece.to - piece.from)) * RAD, piece);
      wish(piece.label, piece, alongside(line, 6));
    } else if ("dot" in piece) {
      const at = px(piece.dot);
      const r = (piece.sign ? 11.5 : 5) * (piece.size ?? 1);
      const color = piece.sign === "+" ? "orange.fill" : piece.sign === "−" ? "blue.fill" : piece.sign ? "board" : tone;
      const rim = piece.sign === "out" || piece.sign === "into" ? tone : undefined;
      put({ lines: [circlePoints(at, r, 20)], closed: true, fill: piece.paint?.fill ?? color, ...(rim && { line: rim, w: 2.6 }), round: { at, r } }, piece);
      // The sign of a large charge is as bold as the charge is large.
      const mark = (lines: V[][], paint: Paint) => put({ lines, line: paint, w: 2.8 * Math.max(1, 0.75 * (piece.size ?? 1)), hard: 0 }, piece);
      const bar = (way: V, k: number): V[] => [add(at, way, k * r), add(at, way, -k * r)];
      if (piece.sign === "+") mark([bar([1, 0], 0.5), bar([0, 1], 0.5)], "dark");
      else if (piece.sign === "−") mark([bar([1, 0], 0.5)], "dark");
      else if (piece.sign === "into") mark([bar(unit([1, 1]), 0.62), bar(unit([1, -1]), 0.62)], tone);
      else if (piece.sign === "out") put({ lines: [circlePoints(at, r * 0.32, 12)], closed: true, fill: tone, round: { at, r: r * 0.32 }, hard: 0 }, piece);
      wish(piece.label, piece, aroundSpot(at, r, piece.label));
    } else if ("span" in piece) {
      const [a, b] = listOf(piece.span);
      const [p, q] = [px(a), px(b)];
      const u = unit(sub(q, p)), n = left(u), away = piece.away ?? 0;
      const [from, to] = [add(p, n, away), add(q, n, away)];
      const paint = piece.tone ?? "quiet";
      put({ lines: [[from, to], [add(from, n, 6), add(from, n, -6)], [add(to, n, 6), add(to, n, -6)]], line: paint, w: 2.2, hard: 0.7 }, piece);
      measure(piece.label, piece.is, real(a, b), piece);
      wish(piece.label, { ...piece, tone: piece.tone ?? "ink" }, (w, h) => {
        const side = alongside([from, to], 6)(w, h);
        const out = side.filter(({ way }) => dot(way, n) * away >= 0);
        const ends = [{ at: beside(to, u, w, h, 6), way: u }, { at: beside(from, mul(u, -1), w, h, 6), way: mul(u, -1) }];
        return dist(from, to) < 22 ? [...ends, ...out] : [...out, ...side, ...ends];
      });
    } else if ("specks" in piece) put({ lines: piece.specks.map((at) => [px(at), px(at)]), line: tone, w: piece.paint?.w ?? 4.4, hard: 0 }, piece);
    else if ("hang" in piece) wish(piece.label, piece, aroundSpot(px(piece.hang), piece.away ?? 0));
    else if ("text" in piece) wish(piece.text, { ...piece, z: (piece.z ?? 1) * (piece.small ? 0.86 : 1) }, middle(px(piece.at)));
    else if ("curve" in piece) {
      let f: (x: number) => number;
      try {
        f = formulaOf(piece.curve);
      } catch (error) {
        problems.add((error as Error).message);
        continue;
      }
      const trace = (count: number) => {
        const lines: V[][] = [[]];
        for (const x of spread(piece.from, piece.to, count)) {
          const y = f(x);
          if (!Number.isFinite(y) || Math.abs(y) > 1e6) lines.push([]);
          else lines.at(-1)!.push(px([x, y]));
        }
        return lines;
      };
      // A narrow hump or a wave with many swings needs more points, or its tops get corners.
      const few = trace(161);
      const lines = few.some((line) => line.some((p, k) => k > 0 && k < line.length - 1 && dot(unit(sub(p, line[k - 1])), unit(sub(line[k + 1], p))) < 0.985)) ? trace(641) : few;
      const w = piece.paint?.w ?? WEIGHT[piece.weight ?? "normal"] * 1.25;
      put({ lines: lines.filter((line) => line.length > 1), line: piece.paint?.line ?? tone, w: piece.dash ? 3 : w, ...(piece.dash && { dash: "0.1 7" }) }, piece);
      const longest = lines.sort((a, b) => b.length - a.length)[0];
      const seen = scene.window ? clip(longest, scene.window.map((c) => c * s) as Rect).sort((a, b) => b.length - a.length)[0] ?? longest : longest;
      wish(piece.label, piece, (w, h) => {
        const side = alongside(seen, 7)(w, h);
        const end = seen.at(-1)!;
        const all = [...side.slice(10), { at: beside(end, [1, 0.2], w, h, 5), way: [1, 0] as V }, ...side.slice(0, 10)];
        // The names of the axes are outside of the window.
        const [, low] = scene.window ?? [0, -Infinity];
        const inner = all.filter(({ at }) => at[1] - h / 2 > low * s);
        return inner.length ? inner : all;
      });
    } else if ("wave" in piece) {
      const [a, b] = listOf(piece.wave).map(px);
      const [u, l] = [unit(sub(b, a)), dist(a, b)];
      const n = left(u), high = piece.high === undefined ? 7 : piece.high * s;
      const waves = piece.waves ?? Math.max(1.5, Math.round(l / 11) / 2);
      const end = piece.tip ? l - 15 : l;
      const line = spread(0, end, Math.ceil(waves * 18)).map((d) => add(add(a, u, d), n, high * Math.sin((d / l) * waves * 2 * Math.PI) * clamp(d / 8, 0, 1) * clamp((end - d) / 8, 0, 1)));
      put({ lines: [line], line: tone, w: 3 }, piece);
      if (piece.tip) put({ lines: [head(b, u, 15, 7.5)], closed: true, fill: tone }, piece);
      wish(piece.label, piece, alongside([a, b], high + 6));
    } else if ("spring" in piece) {
      const [a, b] = listOf(piece.spring).map(px);
      const [u, l] = [unit(sub(b, a)), dist(a, b)];
      const n = left(u), turns = piece.turns ?? 8;
      const [from, to] = [Math.min(9, l * 0.12), l - Math.min(9, l * 0.12)];
      const line = [a, add(a, u, from), ...range(turns * 2).map((i) => add(add(a, u, from + ((to - from) * (i + 0.5)) / (turns * 2)), n, i % 2 ? -9 : 9)), add(a, u, to), b];
      put({ lines: [line], line: tone, w: 2.8 }, piece);
      wish(piece.label, piece, alongside([a, b], 14));
    } else if ("ground" in piece) {
      const line = listOf(piece.ground).map(px);
      const ways = line.slice(1).map((p, i) => unit(sub(p, line[i])));
      const back = line.map((p, i) => {
        // At a corner the band is as deep on the one side as on the other.
        const [come, go] = [ways[Math.max(0, i - 1)], ways[Math.min(ways.length - 1, i)]];
        const down = left(unit(add(come, go)));
        return add(p, down, -12 / Math.max(0.3, dot(down, left(come))));
      }).reverse();
      put({ lines: [[...line, ...back, line[0]]], closed: true, fill: "ink.soft", hard: 0.3 }, piece);
      put({ lines: [line], line: tone, w: 3.2 }, piece);
      wish(piece.label, piece, alongside(line, 16));
    } else {
      const { layers, color } = THINGS[piece.thing];
      const at = px(piece.at), size = (piece.size ?? 1) * s;
      const main = piece.tone ? (piece.tone === "ink" ? "ink" : `${piece.tone}.fill`) : color;
      const to = ([x, y]: V): V => add(at, turn([x * size * (piece.flip ? -1 : 1), y * size], piece.turn ?? 0));
      const paint = (role?: string) => (role === "main" ? main : role);
      const { label, ...drawn } = piece;
      // Like every other part, a thing without a name is called by its label.
      const rest = { ...drawn, name: piece.name ?? label };
      for (const { d, c, fill, line, w, text, at: where } of layers) {
        if (text) wish(text, { ...rest, tone: undefined, plain: true }, middle(to(where!)), true);
        const width = (w ?? 3) * clamp(size / 60, 0.5, 1.1);
        if (c) put({ lines: [circlePoints(to([c[0], c[1]]), c[2] * size, 24)], closed: true, fill: paint(fill), ...(line && { line: paint(line), w: width }), round: { at: to([c[0], c[1]]), r: c[2] * size }, hard: 0.8 }, rest);
        if (d) put({ lines: readPath(d).map((l) => l.map(to)), closed: !!fill, fill: paint(fill), ...(line && { line: paint(line), w: width }), hard: 0.8 }, rest);
      }
      const { middle: center, half } = THINGS[piece.thing];
      if (label && (piece.side === "in" || (!piece.side && (piece.thing === "block" || piece.thing === "crate")))) wish(label, piece, middle(to(center)), true);
      else wish(label, piece, (w, h) => aroundSpot(to(center), 0)(w, h).map(({ at: p, way }) => ({ at: add(p, [way[0] * half[0] * size, way[1] * half[1] * size]), way })));
    }
  }
  return { shapes, wishes, measures };
}

const overlap = (a: Rect, b: Rect): number => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
const rectAt = ([x, y]: V, w: number, h: number, more = 0): Rect => [x - w / 2 - more, y - h / 2 - more, x + w / 2 + more, y + h / 2 + more];

/** Gives every label the best of its places. Returns the places and what is still wrong with them. */
function settle(shapes: Shape[], wishes: Wish[]) {
  const lines = shapes.filter(({ line, fill, hard }) => hard > 0 && (line || fill)).flatMap(({ lines, line, fill, closed, hard, w }) => lines.map((points) => ({ points, hard: line || !closed ? hard : hard * (fill?.endsWith(".soft") ? 0.15 : 0.7), w, box: box(points) })));
  const run = (r: Rect) => lines.reduce((sum, { points, hard, w, box: b }) => {
    const wide: Rect = [r[0] - w / 2, r[1] - w / 2, r[2] + w / 2, r[3] + w / 2];
    if (b[0] > wide[2] || b[2] < wide[0] || b[1] > wide[3] || b[3] < wide[1]) return sum;
    return sum + hard * clip(points, wide).reduce((l, part) => l + part.reduce((k, p, i) => (i ? k + dist(p, part[i - 1]) : 0), 0), 0);
  }, 0);
  const solid = shapes.filter(({ fill }) => fill && !fill.endsWith(".soft") && fill !== "board");
  const all = shapes.length ? box(shapes.flatMap(({ lines }) => lines.flat())) : ([0, 0, 0, 0] as Rect);
  const cost = (wish: Wish, i: number, at: V, index: number, others: (V | undefined)[]) => {
    const r = rectAt(at, wish.w, wish.h);
    let sum = index * (wish.chosen ? 5 : 1.1) + (wish.inFill ? 0 : run(rectAt(at, wish.w, wish.h, -1)) * 1.6);
    if (!wish.inFill && wish.at.length > 1 && solid.some(({ lines }) => lines.some((l) => inside(at, l)))) sum += 40;
    sum += (Math.max(0, all[0] - r[0]) + Math.max(0, r[2] - all[2]) + Math.max(0, all[1] - r[1]) + Math.max(0, r[3] - all[3])) * 0.09;
    others.forEach((other, j) => {
      if (j === i || !other) return;
      const area = overlap(rectAt(at, wish.w, wish.h, 4), rectAt(other, wishes[j].w, wishes[j].h, 4));
      if (area > 0) sum += 40 + area;
    });
    return sum;
  };
  const places: (V | undefined)[] = wishes.map(() => undefined);
  // Those without a choice come first.
  const order = wishes.map((_, i) => i).sort((a, b) => wishes[a].at.length - wishes[b].at.length);
  for (let round = 0; round < 3; round++) {
    for (const i of order) {
      const wish = wishes[i];
      let best = Infinity;
      wish.at.forEach((at, index) => {
        const c = cost(wish, i, at, index, places);
        if (c < best) [best, places[i]] = [c, at];
      });
    }
  }
  return { places: places as V[], run };
}

/** How far a drawn curve may be from the true one. On the stage it is seen nearly twice as large. */
const SMOOTH = 0.08;
const fmt = (v: number) => String(Math.round(v * 10) / 10);
const pathOf = ({ lines, closed, round, bow }: Shape, to: (p: V) => V): string => {
  if (round) {
    // Both halves must fit the rounded radius exactly, or the circle turns into an egg.
    const [x, y] = to(round.at), r = Number(fmt(round.r));
    return `M${fmt(x - r)} ${fmt(y)}a${r} ${r} 0 1 0 ${fmt(2 * r)} 0a${r} ${r} 0 1 0 ${fmt(-2 * r)} 0Z`;
  }
  if (bow && !closed) {
    return lines.map((line) => {
      // Two halves, so that no piece is longer than half a circle.
      const [a, b, c] = [line[0], line[Math.floor(line.length / 2)], line.at(-1)!].map(to);
      if (line.length < 3) return `M${a.map(fmt).join(" ")}L${c.map(fmt).join(" ")}`;
      const sweep = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) > 0 ? 1 : 0;
      return `M${a.map(fmt).join(" ")}${[b, c].map((p) => `A${fmt(bow)} ${fmt(bow)} 0 0 ${sweep} ${p.map(fmt).join(" ")}`).join("")}`;
    }).join("");
  }
  return lines.map((line) => {
    const same = closed && line.length > 2 && dist(line[0], line.at(-1)!) < 1e-6;
    // A ring has to be cut in two before points are left out.
    const half = Math.floor(line.length / 2);
    const few = same ? [...thin(line.slice(0, half + 1), SMOOTH).slice(0, -1), ...thin(line.slice(half), SMOOTH).slice(0, -1)] : thin(line, SMOOTH);
    return `M${few.map((p) => to(p).map(fmt).join(" ")).join("L")}${closed ? "Z" : ""}`;
  }).join("");
};

/** Whether the lengths and angles on the page fit the numbers beside them. */
function contradictions(measures: Measure[]): string[] {
  const out: string[] = [];
  for (const { label, value, size } of measures.filter((m) => m.angle)) {
    if (Math.abs(size - value) > 1.01) out.push(`the angle "${spoken(label)}" is drawn with ${fmt(size)} degrees`);
  }
  const lengths = measures.filter((m) => !m.angle && m.value !== 0);
  for (const unit of new Set(lengths.map((m) => m.unit))) {
    const group = lengths.filter((m) => m.unit === unit);
    // The scale most of them agree on.
    const rates = group.map(({ value, size }) => size / Math.abs(value)).sort((a, b) => a - b);
    const usual = rates[Math.floor((rates.length - 1) / 2)];
    group.forEach(({ label, value, size }) => {
      const off = size / Math.abs(value) / usual;
      if (Math.abs(off - 1) > 0.05) out.push(`"${spoken(label)}" is drawn ${off > 1 ? "longer" : "shorter"} than it should be beside the others, ${Number(off.toFixed(2))} times`);
    });
  }
  return out;
}

export interface Board {
  drawing: Drawing;
  problems: string[];
  names: string[];
  /** Pixels for each unit of the scene, and where its level 0 is, counted from the top. */
  scale: number;
  zero: number;
}

/** Draws a scene as large as the board allows. */
export function drawScene(scene: Scene, { rough, wide = WIDE, high = scene.high ?? HIGH, scale }: { rough?: string; wide?: number; high?: number; /** Draws it at this scale. */ scale?: number } = {}): Board {
  const problems = new Set(scene.problems);
  const room = scene.room;
  const full = (s: number) => {
    const { shapes, wishes, measures } = lay(scene, s, problems);
    const { places, run } = settle(shapes, wishes);
    const art = shapes.filter(({ round }) => !round).flatMap(({ lines }) => lines.flat()).concat(shapes.flatMap(({ round }) => (round ? [add(round.at, [round.r, round.r]), add(round.at, [-round.r, -round.r])] : [])));
    let inner = art.length ? box(art) : ([0, 0, 1, 1] as Rect);
    if (room) inner = around(inner, room.map((c) => c * s) as Rect);
    const outer = wishes.reduce((all, { w, h }, i) => around(all, rectAt(places[i], w, h)), inner);
    return { shapes, wishes, measures, places, run, inner, outer };
  };
  const size = ([x0, y0, x1, y1]: Rect): V => [x1 - x0, y1 - y0];
  const [W, H] = [wide - 2 * EDGE, high - 2 * EDGE];
  let s = scale ?? 40, best: ReturnType<typeof full> | undefined, bestScale = 0;
  for (let round = 0; round < (scale ? 0 : 9); round++) {
    const now = full(s);
    const [[iw, ih], [ow, oh]] = [size(now.inner), size(now.outer)];
    const fits = ow <= W + 0.6 && oh <= H + 0.6;
    if (fits && s > bestScale) [best, bestScale] = [now, s];
    // The labels keep their size, so only what is drawn can grow.
    const next = Math.min((W - (ow - iw)) / Math.max(iw, 1), (H - (oh - ih)) / Math.max(ih, 1));
    const by = clamp(next, 0.45, 2.4);
    if (fits && Math.abs(by - 1) < 0.012) break;
    s *= round < 5 ? by : fits ? 1 + (by - 1) / 2 : Math.min(by, 0.97);
  }
  if (!best) {
    best = full((bestScale = s));
    const [ow, oh] = size(best.outer);
    if (ow > W + 3 || oh > H + 3) problems.add("the labels are too long for this picture");
  }
  const { shapes, wishes, measures, places, run, outer } = best;
  if (!rough) for (const found of contradictions(measures)) problems.add(found);
  wishes.forEach(({ text, w, h, inFill, z }, i) => {
    wishes.slice(i + 1).forEach((other, k) => {
      const r = overlap(rectAt(places[i], w, h, -2), rectAt(places[i + 1 + k], other.w, other.h, -2));
      if (r > 12) problems.add(`the labels "${spoken(text)}" and "${spoken(other.text)}" lie on each other`);
    });
    if (!inFill && run(rectAt(places[i], w, h, -2)) > Math.max(26, 0.8 * Math.min(w, 3 * z))) problems.add(`lines run through the label "${spoken(text)}"`);
  });

  const [ow, oh] = size(outer);
  const h = Math.round(oh + 2 * EDGE);
  const shift: V = [(wide - ow) / 2 - outer[0], EDGE + outer[3]];
  const to = ([x, y]: V): V => [x + shift[0], shift[1] - y];
  const isBold = ({ fill, closed }: Shape) => !!closed && !!fill && STRONG.test(fill);
  const rimmed = shapes.flatMap((shape, i): Shape[] => {
    const { arrow, lines } = shape;
    if (!arrow || shape.dash) return [shape];
    const spots = lines.flatMap((line) => line.flatMap((p, k) => (k ? [p, mix(line[k - 1], p, 0.5), mix(line[k - 1], p, 0.25), mix(line[k - 1], p, 0.75)] : [p])));
    if (!shapes.slice(0, i).some((below) => isBold(below) && below.lines.some((line) => spots.some((p) => inside(p, line))))) return [shape];
    return [{ ...shape, line: "board", w: (shape.line ? shape.w : 0) + 3.6, ...(shape.fill && { fill: "board" }) }, shape];
  });
  const marks = rimmed.map((shape): Mark => ({ d: pathOf(shape, to), ...(shape.fill && { fill: shape.fill }), ...(shape.line && { line: shape.line, w: Number(shape.w.toFixed(1)) }), ...(shape.dash && { dash: shape.dash }), ...(shape.n && { n: shape.n }) }));
  const labels = wishes.flatMap(({ text, rows, h: tall, z, color, n, rim }, i): Label[] => {
    const under = rim ?? shapes.findLast(({ fill, lines, closed }) => fill && closed && lines.some((line) => inside(places[i], line)))?.fill ?? "board";
    const [x, y] = to(places[i]);
    // A lone + or − is lower than the digits. Lifted a little, it sits in the middle of its place.
    const lift = /^[+−]$/.test(text) ? 0.11 : 0;
    const letters = under.startsWith("shade.") ? (Number(under.slice(6)) < 47 ? "light" : "dark") : STRONG.test(under) ? "dark" : color;
    return rows.map((runs, k) => ({
      x: Number(fmt(x)), y: Number(fmt(y - tall / 2 + z * (0.76 - lift + k * 1.08))), z: Number(z.toFixed(1)), color: letters, rim: under, runs, ...(n && { n }),
    }));
  });
  const names = [...new Set([...shapes, ...wishes].flatMap(({ n }) => n ?? []))];
  return { drawing: { w: wide, h, marks, labels, words: scene.words.join(" ") }, problems: [...problems], names, scale: bestScale, zero: shift[1] };
}

/** Colors for things that come in a row. */
export const TONES: Tone[] = ["orange", "blue", "gold", "purple", "green", "pink"];

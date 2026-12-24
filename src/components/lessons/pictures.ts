/** The physics behind the moving pictures of the lessons, kept apart from the drawing so that it can be tested. */
import type { Point } from "@/lib/render";

const { PI, atan2, cos, exp, hypot, sin, sqrt } = Math;

/** Places from 0 to 1 that look random and still spread evenly, however many are used: Halton's sequence. */
export function scattered(i: number, base: 2 | 3): number {
  let [place, share] = [0, 1];
  for (let n = i; n > 0; n = Math.floor(n / base)) {
    share /= base;
    place += share * (n % base);
  }
  return place;
}

/* ---- Arrows laid tip to tail ---- */

/** The corners of a chain of n arrows of length 1, each turned from the last by `turn` radians. The first lies flat. */
export function chain(n: number, turn: number): Point[] {
  const corners: Point[] = [{ x: 0, y: 0 }];
  for (let i = 0; i < n; i++) corners.push({ x: corners[i].x + cos(i * turn), y: corners[i].y + sin(i * turn) });
  return corners;
}

/** Cornu's spiral is tabulated this finely, out to this far. */
const FINE = 0.005;
const FAR = 9;
const SPIRAL: Point[] = (() => {
  const points: Point[] = [{ x: 0, y: 0 }];
  const angle = (u: number) => (PI * u * u) / 2;
  for (let i = 0; i * FINE < FAR; i++) {
    const [a, m, b] = [angle(i * FINE), angle((i + 0.5) * FINE), angle((i + 1) * FINE)];
    points.push({
      x: points[i].x + (FINE / 6) * (cos(a) + 4 * cos(m) + cos(b)),
      y: points[i].y + (FINE / 6) * (sin(a) + 4 * sin(m) + sin(b)),
    });
  }
  return points;
})();

/**
 * A point of Cornu's spiral: the sum of the arrows of all strips from the one
 * straight across from you (0) out to u. The angle of each arrow grows as u².
 */
export function cornu(u: number): Point {
  const place = Math.min(Math.abs(u), FAR - FINE) / FINE;
  const i = Math.floor(place);
  const part = place - i;
  const side = u < 0 ? -1 : 1;
  return {
    x: side * (SPIRAL[i].x + part * (SPIRAL[i + 1].x - SPIRAL[i].x)),
    y: side * (SPIRAL[i].y + part * (SPIRAL[i + 1].y - SPIRAL[i].y)),
  };
}

/** The total beside a straight edge: from the center of the far coil to u. With nothing covered it is √2 long. */
export function edgeTotal(u: number): Point {
  const { x, y } = cornu(u);
  return { x: x + 0.5, y: y + 0.5 };
}

/** Light beside the shadow of a straight edge, full light being 1. */
export function edgeBrightness(u: number): number {
  const { x, y } = edgeTotal(u);
  return (x * x + y * y) / 2;
}

/* ---- Fields on a plane ---- */

/** An arrow for every point of the plane. */
export type Field = (p: Point) => Point;
/** A charge, or a long wire seen end-on. */
export interface Source extends Point {
  amount: number;
}

/** Charges at rest. A charge of 1 makes a field of 1 at distance 1. */
export const chargeField = (charges: readonly Source[]): Field => (p) => {
  let [x, y] = [0, 0];
  for (const c of charges) {
    const [dx, dy] = [p.x - c.x, p.y - c.y];
    const k = c.amount / hypot(dx, dy) ** 3;
    x += k * dx;
    y += k * dy;
  }
  return { x, y };
};

/** Long straight wires. A plus amount flows toward you, and its field goes around against the clock. Circulation = current. */
export const wireField = (wires: readonly Source[]): Field => (p) => {
  let [x, y] = [0, 0];
  for (const w of wires) {
    const [dx, dy] = [p.x - w.x, p.y - w.y];
    const k = w.amount / (2 * PI * (dx * dx + dy * dy));
    x -= k * dy;
    y += k * dx;
  }
  return { x, y };
};

/** Speed at distance r for a flow that starts or turns evenly inside a core and falls as 1/r outside it. */
const coreSpeed = (total: number, core: number, r: number) => (total / (2 * PI)) * (r < core ? r / core ** 2 : 1 / r);
/** Water welling up in a round core, `total` in all. */
export const tap = (total: number, core: number): Field => ({ x, y }) => {
  const r = hypot(x, y) || 1;
  const v = coreSpeed(total, core, r) / r;
  return { x: v * x, y: v * y };
};
/** Water going around a core that turns like a solid disc, with circulation `total` outside it. */
export const whirl = (total: number, core: number): Field => ({ x, y }) => {
  const r = hypot(x, y) || 1;
  const v = coreSpeed(total, core, r) / r;
  return { x: -v * y, y: v * x };
};

export interface Ring extends Point {
  r: number;
}

/** Gauss's rule for adding up over a small piece: four places on each side of its middle, and what each counts for. */
const RULE = [[0.18343464249565, 0.362683783378362], [0.525532409916329, 0.313706645877887], [0.796666477413627, 0.222381034453374], [0.960289856497536, 0.101228536290376]];
const SMALLEST = 2e-5;
const LARGEST = 0.1;
/**
 * What flows out through a ring and what goes around it, against the clock,
 * added up along the ring. Where the ring passes one of the sources the field
 * changes within a hair's breadth, so the pieces get smaller and smaller there.
 */
export function ringSums(field: Field, ring: Ring, sources: readonly Source[] = []): { out: number; along: number } {
  let [out, along] = [0, 0];
  const add = (middle: number, half: number) => {
    for (const [place, share] of RULE) {
      for (const side of [-1, 1]) {
        const a = middle + side * place * half;
        const [nx, ny] = [cos(a), sin(a)];
        const v = field({ x: ring.x + ring.r * nx, y: ring.y + ring.r * ny });
        out += (v.x * nx + v.y * ny) * share * half;
        along += (v.y * nx - v.x * ny) * share * half;
      }
    }
  };
  const cuts = sources.length > 0 ? sources.map((s) => atan2(s.y - ring.y, s.x - ring.x)).sort((a, b) => a - b) : [0];
  cuts.forEach((cut, i) => {
    const next = i + 1 < cuts.length ? cuts[i + 1] : cuts[0] + 2 * PI;
    const half = (next - cut) / 2;
    for (let near = 0, far = SMALLEST; near < half; near = far, far = Math.min(far * 2, far + LARGEST)) {
      const end = Math.min(far, half);
      add(cut + (near + end) / 2, (end - near) / 2);
      add(next - (near + end) / 2, (end - near) / 2);
    }
  });
  return { out: out * ring.r, along: along * ring.r };
}

/** What lies inside the ring. By Gauss's law this is the flux out of the ball around it, in units of 1/ε₀. */
export const inside = (sources: readonly Source[], ring: Ring): number =>
  sources.reduce((sum, s) => (hypot(s.x - ring.x, s.y - ring.y) < ring.r ? sum + s.amount : sum), 0);

/** Beyond this the lines are far outside the picture. */
const EDGE = 400;
/** Follows a field line from `start` until it ends on a source, closes on itself, leaves, or runs into a place without a field. */
export function trace(field: Field, start: Point, sources: readonly Source[], ends: number): Point[] {
  const direction = (p: Point): Point => {
    const v = field(p);
    const size = hypot(v.x, v.y);
    return size > 1e-12 ? { x: v.x / size, y: v.y / size } : { x: 0, y: 0 };
  };
  const go = (p: Point, d: Point, h: number): Point => ({ x: p.x + d.x * h, y: p.y + d.y * h });
  const line = [start];
  let p = start;
  let gone = 0;
  for (let i = 0; i < 3000; i++) {
    const near = sources.reduce((least, s) => Math.min(least, hypot(p.x - s.x, p.y - s.y)), Infinity);
    const h = Math.min(5, Math.max(0.01, near * 0.05));
    const a = direction(p);
    const b = direction(go(p, a, h / 2));
    const c = direction(go(p, b, h / 2));
    const d = direction(go(p, c, h));
    if (a.x * d.x + a.y * d.y < -0.5) break;
    p = { x: p.x + ((a.x + 2 * b.x + 2 * c.x + d.x) * h) / 6, y: p.y + ((a.y + 2 * b.y + 2 * c.y + d.y) * h) / 6 };
    gone += h;
    const back = hypot(p.x - start.x, p.y - start.y);
    if (gone > 4 * h && back < h * 0.75) return [...line, start];
    line.push(p);
    if (hypot(p.x, p.y) > EDGE || sources.some((s) => hypot(p.x - s.x, p.y - s.y) < ends && gone > 2 * ends)) break;
  }
  return line;
}

/** Field lines of charges in the plane: so many out of each plus charge, evenly spread. */
export function chargeLines(charges: readonly Source[], each: number): Point[][] {
  const field = chargeField(charges);
  const start = 0.05;
  return charges.filter((c) => c.amount > 0).flatMap((c) =>
    Array.from({ length: Math.round(each * c.amount) }, (_, i) => {
      const a = (2 * PI * (i + 0.5)) / (each * c.amount);
      return trace(field, { x: c.x + start * cos(a), y: c.y + start * sin(a) }, charges, start);
    }));
}

/**
 * Field lines of long wires that stand on the x axis, so spaced that the same
 * flux passes between neighbors: they are crowded where the field is strong.
 */
export function wireLines(wires: readonly Source[], spacing: number, reach: number): Point[][] {
  const field = wireField(wires);
  /** The flux between here and some fixed place. It is the same all along a line. */
  const level = (x: number) => wires.reduce((sum, w) => sum - (w.amount / (2 * PI)) * Math.log(Math.abs(x - w.x)), 0) / spacing;
  const lines: Point[][] = [];
  const step = 0.002;
  for (let x = -reach + step / 2; x < reach; x += step) {
    if (wires.some((w) => Math.abs(x - w.x) < 0.09 || Math.abs(x + step - w.x) < 0.09)) continue;
    const [a, b] = [level(x), level(x + step)];
    const whole = Math.round((a + b) / 2);
    // Half a step off, so that no line runs into a place where the field is zero.
    if ((a - whole - 0.5) * (b - whole - 0.5) > 0 && (a - whole + 0.5) * (b - whole + 0.5) > 0) continue;
    const start = { x: x + step / 2, y: 0 };
    if (lines.some((line) => line.some((p, i) => i > 0 && line[i - 1].y * p.y <= 0 && Math.abs(p.x - start.x) < 0.04))) continue;
    lines.push(trace(field, start, wires, 0.02));
  }
  return lines;
}

/* ---- The field lines of a fast charge ---- */

/** Strength at an angle from the motion, compared with a charge at rest at the same distance. v is a share of light speed. */
export const fastField = (v: number, angle: number): number => (1 - v * v) / (1 - (v * sin(angle)) ** 2) ** 1.5;

/** Direction, for you, of the field line that leaves at `angle` for someone who rides along: its lengths ahead are squeezed. */
export const squeezed = (angle: number, v: number): number => atan2(sin(angle), cos(angle) * sqrt(1 - v * v));

/**
 * A charge flew along x at v and was stopped at 0. The news has spread to r.
 * Outside, lines still run straight away from where the charge would be by now.
 * Returns where the line with the direction `angle` leaves the shell.
 */
export function offShell(r: number, v: number, angle: number): Point {
  const s = r * (sqrt(1 - (v * sin(angle)) ** 2) - v * cos(angle));
  return { x: v * r + s * cos(angle), y: s * sin(angle) };
}

/* ---- The ratchet ---- */

/** The energy that lifts the catch over a tooth, divided by k, in kelvins. The lesson's graph uses the same. */
export const LIFT = 580;
/** Boltzmann's chance of finding that much energy, in one jiggle. */
export const liftChance = (kelvins: number): number => exp(-LIFT / kelvins);
/** One jiggle: a step forward (1) if the vanes lift the catch, a step back (−1) if the catch lifts itself, or neither. */
export function jiggle(vanes: number, latch: number, random: () => number): -1 | 0 | 1 {
  const chance = random();
  const forward = liftChance(vanes);
  return chance < forward ? 1 : chance < forward + liftChance(latch) ? -1 : 0;
}

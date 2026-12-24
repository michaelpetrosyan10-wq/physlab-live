/** Plain geometry for the sketches. */

export type V = [x: number, y: number];
export type V3 = [x: number, y: number, z: number];
export type Rect = [x0: number, y0: number, x1: number, y1: number];

export const RAD = Math.PI / 180;
export const add = (a: V, b: V, times = 1): V => [a[0] + b[0] * times, a[1] + b[1] * times];
export const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1]];
export const mul = (a: V, k: number): V => [a[0] * k, a[1] * k];
export const len = (a: readonly number[]): number => Math.hypot(...a);
export const dist = (a: readonly number[], b: readonly number[]): number => Math.hypot(...a.map((c, i) => c - b[i]));
export const unit = (a: V): V => mul(a, 1 / (len(a) || 1));
/** A quarter turn against the clock, where y goes up. */
export const left = ([x, y]: V): V => [-y, x];
export const mix = (a: V, b: V, t: number): V => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const dot = (a: readonly number[], b: readonly number[]): number => a.reduce((sum, c, i) => sum + c * b[i], 0);
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** So long, in this direction in degrees. */
export const polar = (r: number, degrees: number): V => [r * Math.cos(degrees * RAD), r * Math.sin(degrees * RAD)];
export const angleOf = ([x, y]: V): number => Math.atan2(y, x) / RAD;
export const turn = ([x, y]: V, degrees: number): V => {
  const [c, s] = polar(1, degrees);
  return [x * c - y * s, x * s + y * c];
};
export const range = (count: number): number[] => Array.from({ length: Math.max(0, count) }, (_, i) => i);
/** `count` values from a to b, both included. */
export const spread = (a: number, b: number, count: number): number[] => range(count).map((i) => (count === 1 ? (a + b) / 2 : a + ((b - a) * i) / (count - 1)));
export const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v));
/** Where two lines meet, each given by a place and a direction. Null when they run side by side. */
export function meet(a: V, u: V, b: V, v: V): V | null {
  const d = u[0] * v[1] - u[1] * v[0];
  if (Math.abs(d) < 1e-9) return null;
  const t = ((b[0] - a[0]) * v[1] - (b[1] - a[1]) * v[0]) / d;
  return add(a, u, t);
}
/** Even disorder: the same numbers every time, from 0 to 1. */
export function dice(seed: number) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 4294967296;
  };
}

/** The pieces of a line inside a rectangle. */
export function clip(line: V[], [x0, y0, x1, y1]: Rect): V[][] {
  const pieces: V[][] = [];
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]];
    let [t0, t1] = [0, 1];
    for (const [p, q] of [[a[0] - b[0], a[0] - x0], [b[0] - a[0], x1 - a[0]], [a[1] - b[1], a[1] - y0], [b[1] - a[1], y1 - a[1]]]) {
      if (p === 0 && q < 0) t0 = 2;
      else if (p < 0) t0 = Math.max(t0, q / p);
      else if (p > 0) t1 = Math.min(t1, q / p);
    }
    if (t0 >= t1) continue;
    const [from, to] = [mix(a, b, t0), mix(a, b, t1)];
    const last = pieces.at(-1);
    if (last && dist(last.at(-1)!, from) < 1e-9) last.push(to);
    else pieces.push([from, to]);
  }
  return pieces;
}

/** Leaves out points that the eye would not miss. */
export function thin(line: V[], off: number): V[] {
  if (line.length < 3) return line;
  const [a, b] = [line[0], line.at(-1)!];
  let [worst, at] = [0, 0];
  const d = sub(b, a), l = len(d);
  for (let i = 1; i < line.length - 1; i++) {
    const p = sub(line[i], a);
    const away = l < 1e-9 ? len(p) : Math.abs(p[0] * d[1] - p[1] * d[0]) / l;
    if (away > worst) [worst, at] = [away, i];
  }
  if (worst <= off) return [a, b];
  return [...thin(line.slice(0, at + 1), off).slice(0, -1), ...thin(line.slice(at), off)];
}

/** A soft line through all the points. */
export function smooth(points: V[], closed = false, steps = 14): V[] {
  const n = points.length;
  if (n < 3) return points;
  const at = (i: number) => (closed ? points[(i + n) % n] : points[clamp(i, 0, n - 1)]);
  const out: V[] = [];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < steps; k++) {
      const t = k / steps;
      const c = (j: 0 | 1) => 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t ** 3);
      out.push([c(0), c(1)]);
    }
  }
  return closed ? out : [...out, points[n - 1]];
}

/** Reads the path of an SVG drawing: M L H V C Q Z with capital letters. Only for the shapes of this kit. */
export function readPath(d: string): V[][] {
  const lines: V[][] = [];
  for (const [, command, rest] of d.matchAll(/([MLHVCQZ])([^MLHVCQZ]*)/g)) {
    const n = (rest.match(/-?\d*\.?\d+/g) ?? []).map(Number);
    const line = lines.at(-1);
    const from = line?.at(-1) ?? [0, 0];
    if (command === "M") lines.push([[n[0], n[1]]]);
    else if (command === "Z") line?.push(line[0]);
    else if (command === "H") for (const x of n) line?.push([x, from[1]]);
    else if (command === "V") for (const y of n) line?.push([from[0], y]);
    else if (command === "L") for (let i = 0; i < n.length; i += 2) line?.push([n[i], n[i + 1]]);
    else {
      const size = command === "C" ? 6 : 4;
      for (let i = 0; i < n.length; i += size) {
        const a = line!.at(-1)!;
        const p: V[] = [a, ...range(size / 2).map((k): V => [n[i + 2 * k], n[i + 2 * k + 1]])];
        for (const t of spread(1 / 8, 1, 8)) {
          let q = p;
          while (q.length > 1) q = q.slice(1).map((b, k) => mix(q[k], b, t));
          line!.push(q[0]);
        }
      }
    }
  }
  return lines;
}

export const inside = ([x, y]: V, shape: V[]): boolean => {
  let is = false;
  for (let i = 0, j = shape.length - 1; i < shape.length; j = i++) {
    const [[xi, yi], [xj, yj]] = [shape[i], shape[j]];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) is = !is;
  }
  return is;
};

/** The slope of a line in degrees, how a person would say it. */
export function wayOf([x, y]: V): string {
  const names = ["to the right", "up to the right", "up", "up to the left", "to the left", "down to the left", "down", "down to the right"];
  return names[((Math.round(angleOf([x, y]) / 45) % 8) + 8) % 8];
}

/**
 * Reads a formula in x, such as "2 sin(3 x) / x^2". It knows + − * / ^, brackets,
 * pi, e and the usual functions. Two factors may stand side by side.
 */
export function formulaOf(text: string): (x: number) => number {
  const list = text.replace(/−/g, "-").replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/π/g, "pi").match(/\d+\.?\d*(?:e-?\d+)?|\.\d+|[a-z]+|[-+*/^()]/g) ?? [];
  if (list.join("") !== text.replace(/−/g, "-").replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/π/g, "pi").replace(/\s/g, "")) throw new Error(`cannot read the formula "${text}"`);
  let at = 0;
  type F = (x: number) => number;
  const known: Record<string, (v: number) => number> = { sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, ln: Math.log, sqrt: Math.sqrt, abs: Math.abs, atan: Math.atan, tanh: Math.tanh, step: (v) => (v >= 0 ? 1 : 0) };
  const bracket = (): F => {
    at++;
    const inner = sum();
    if (list[at++] !== ")") throw new Error(`a bracket is open in "${text}"`);
    return inner;
  };
  const power = (): F => {
    if (list[at] === "(") return raised(bracket());
    const token = list[at++];
    let base: F;
    if (token === "x") base = (x) => x;
    else if (token === "pi") base = () => Math.PI;
    else if (token === "e") base = () => Math.E;
    else if (known[token]) {
      // "cos(x)^2" is the square of the cosine, and "cos x^2" the cosine of the square.
      const [f, inner] = [known[token], list[at] === "(" ? bracket() : power()];
      base = (x) => f(inner(x));
    } else if (/^[\d.]/.test(token ?? "")) base = () => Number(token);
    else throw new Error(`cannot read "${token ?? "the end"}" in "${text}"`);
    return raised(base);
  };
  const raised = (base: F): F => {
    if (list[at] !== "^") return base;
    at++;
    const up = list[at] === "-" ? (at++, ((f: F): F => (x) => -f(x))(power())) : power();
    return (x) => base(x) ** up(x);
  };
  const product = (): F => {
    let f: F;
    if (list[at] === "-") {
      at++;
      const g = product();
      return (x) => -g(x);
    }
    f = power();
    for (;;) {
      const [sign, g] = [list[at], f];
      if (sign === "*" || sign === "/") {
        at++;
        const h = list[at] === "-" ? product() : power();
        f = sign === "*" ? (x) => g(x) * h(x) : (x) => g(x) / h(x);
      } else if (sign !== undefined && !/^[-+)]$/.test(sign)) {
        const h = power();
        f = (x) => g(x) * h(x);
      } else return f;
    }
  };
  const sum = (): F => {
    let f = product();
    while (list[at] === "+" || list[at] === "-") {
      const [sign, g] = [list[at++], f];
      const h = product();
      f = sign === "+" ? (x) => g(x) + h(x) : (x) => g(x) - h(x);
    }
    return f;
  };
  const all = sum();
  if (at < list.length) throw new Error(`cannot read "${list[at]}" in "${text}"`);
  return all;
}

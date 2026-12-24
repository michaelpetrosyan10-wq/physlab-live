/** Helpers for making problems and for proving their answers another way. */
import type { Random } from "./random";
import type { Level, Made, Miss } from "./types";

/** A situation written by hand, for ideas without calculations. */
export interface Case {
  question: string;
  right: [text: string, why: string];
  wrong: [text: string, why: string, mistake: string, work?: Miss["work"]][];
  solution: string[];
  sense: string;
  /** Another reason why the answer is right. */
  because: string;
}

/** Picks one of the situations of a level. A situation can also be a function that fills in names and things. */
export const fromCases = (cases: Record<Level, (Case | ((r: Random) => Case))[]>) => (r: Random, level: Level): Made => {
  const one = r.pick(cases[level]), c = typeof one === "function" ? one(r) : one;
  return {
    question: c.question, solution: c.solution, sense: c.sense, proof: c.because,
    right: { text: c.right[0], value: c.right[0], why: c.right[1] },
    wrong: c.wrong.map(([text, why, mistake, work]) => ({ text, value: text, why, mistake, ...(work && { work }) })),
  };
};

/** The place between `low` and `high` where `f` is zero, found by halving. `f` must have different signs at the two ends. */
export function solve(f: (x: number) => number, low: number, high: number): number {
  let [a, b] = [low, high];
  const rising = f(b) > 0;
  for (let i = 0; i < 100 && Math.abs(b - a) > 1e-9 * Math.max(Math.abs(a), Math.abs(b)); i++) { const middle = (a + b) / 2; if (f(middle) > 0 === rising) b = middle; else a = middle; }
  return (a + b) / 2;
}

/** The area under a curve, by many thin strips. */
export function area(f: (x: number) => number, from: number, to: number, strips = 2000): number {
  const wide = (to - from) / strips;
  let sum = 0;
  for (let i = 0; i < strips; i++) sum += f(from + (i + 0.5) * wide) * wide;
  return sum;
}

/** How quickly `f` changes at x. */
export const slope = (f: (x: number) => number, x: number, small = 1e-5 * Math.max(1, Math.abs(x))): number => (f(x + small) - f(x - small)) / (2 * small);

export interface Body { t: number; x: number; y: number; vx: number; vy: number }
/**
 * Moves something in small steps, the way the lesson on Newton's laws does it by hand, until `stop` says so.
 * `pull` gives the acceleration across and up.
 */
export function moving(start: Partial<Body>, pull: (b: Body) => [number, number], stop: (b: Body) => boolean, dt = 0.001, most = 2_000_000): Body {
  const b: Body = { t: 0, x: 0, y: 0, vx: 0, vy: 0, ...start };
  for (let i = 0; i < most && !stop(b); i++) {
    const [ax, ay] = pull(b);
    b.vx += (ax * dt) / 2; b.vy += (ay * dt) / 2;
    b.x += b.vx * dt; b.y += b.vy * dt; b.t += dt;
    const [bx, by] = pull(b);
    b.vx += (bx * dt) / 2; b.vy += (by * dt) / 2;
  }
  return b;
}

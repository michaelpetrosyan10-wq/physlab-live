/** Helpers for reading results out of a finished run. */
import type { Frame, SimulationRun } from "./types";

/**
 * Percent error of a prediction: |predicted - actual| / |actual| * 100.
 *
 * Undefined when the true value is zero (a block that never moves has zero
 * acceleration), so this returns null there, unless the prediction was also
 * zero and therefore exactly right.
 */
export function percentError(predicted: number, actual: number): number | null {
  if (Math.abs(actual) < 1e-9) return Math.abs(predicted) < 1e-9 ? 0 : null;
  return (Math.abs(predicted - actual) / Math.abs(actual)) * 100;
}

export const totalEnergy = (f: Frame): number => f.ke + f.pe + f.thermal - f.work;

/** Index of the last frame at or before time t, found by binary search. */
export function frameIndexAt(frames: readonly Frame[], t: number): number {
  let low = 0;
  let high = frames.length - 1;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (frames[mid].t <= t) low = mid;
    else high = mid - 1;
  }
  return low;
}

/**
 * State of the run at any time, blended between the two nearest frames. Used
 * for drawing only, so motion stays smooth in slow motion and on displays that
 * do not refresh at exactly 60 Hz.
 */
export function frameAt(run: SimulationRun, t: number): Frame {
  const { frames } = run;
  const i = frameIndexAt(frames, t);
  const a = frames[i];
  const b = frames[i + 1];
  if (!b || t <= a.t) return a;

  const w = (t - a.t) / (b.t - a.t);
  const mix = (p: number, q: number) => p + (q - p) * w;
  return {
    t,
    x: mix(a.x, b.x),
    y: mix(a.y, b.y),
    vx: mix(a.vx, b.vx),
    vy: mix(a.vy, b.vy),
    ke: mix(a.ke, b.ke),
    pe: mix(a.pe, b.pe),
    thermal: mix(a.thermal, b.thermal),
    work: mix(a.work, b.work),
    state: a.state.map((value, k) => mix(value, b.state[k])),
  };
}

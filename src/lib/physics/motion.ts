/**
 * A cart in a straight line with constant acceleration.
 *
 *     x' = v,   v' = a       State vector: [x, v]
 */
import { integrate } from "./rk4";
import { emptyFrame, FRAME_INTERVAL, toRun, type SimulationRun } from "./types";

export type MotionParams = {
  /** Starting velocity, m/s. Negative is backwards. */
  velocity: number;
  /** m/s² */
  acceleration: number;
  /** How long to watch, s. */
  time: number;
};

export function simulateMotion(p: MotionParams): SimulationRun {
  const samples = integrate({
    f: (_t, [, v]) => [v, p.acceleration],
    y0: [0, p.velocity],
    sampleInterval: FRAME_INTERVAL,
    stepsPerSample: 1, // RK4 is exact for constant acceleration
    tMax: p.time,
  });
  return toRun(samples.map(({ t, y }) => ({ ...emptyFrame(t, y), x: y[0], vx: y[1] })));
}

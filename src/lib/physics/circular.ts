/**
 * A ball on a string moving in a flat circle at constant speed.
 *
 * The string pulls inward with F = m v² / r. The ball is integrated as an
 * ordinary 2D motion under that pull, so staying on the circle is a result and
 * not an assumption.
 *
 * State vector: [x, y, vx, vy]
 */
import { chooseStepsPerSample, integrate } from "./rk4";
import { emptyFrame, FRAME_INTERVAL, toRun, type SimulationRun } from "./types";

export type CircularParams = { mass: number; speed: number; radius: number };

export const centripetalForce = (p: CircularParams): number => (p.mass * p.speed ** 2) / p.radius;
export const circularPeriod = (p: CircularParams): number => (2 * Math.PI * p.radius) / p.speed;

export function simulateCircular(p: CircularParams): SimulationRun {
  const omega = p.speed / p.radius;
  const samples = integrate({
    f: (_t, [x, y, vx, vy]) => {
      const r = Math.hypot(x, y);
      const pull = centripetalForce(p) / (p.mass * r);
      return [vx, vy, -pull * x, -pull * y];
    },
    y0: [p.radius, 0, 0, p.speed],
    sampleInterval: FRAME_INTERVAL,
    stepsPerSample: chooseStepsPerSample(omega, FRAME_INTERVAL),
    tMax: Math.min(20, Math.max(6, 2 * circularPeriod(p))),
  });
  return toRun(
    samples.map(({ t, y }) => ({
      ...emptyFrame(t, y),
      x: y[0], y: y[1], vx: y[2], vy: y[3],
      ke: 0.5 * p.mass * (y[2] ** 2 + y[3] ** 2),
    })),
  );
}

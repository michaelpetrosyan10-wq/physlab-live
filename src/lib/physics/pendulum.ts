/**
 * A simple pendulum, without the small-angle shortcut.
 *
 *     θ'' = -(g / L) sinθ       State vector: [θ, ω], in radians
 *
 * The textbook period 2π√(L/g) is only right for small swings. Integrating the
 * full equation shows how the period grows with the starting angle.
 */
import { integrate, locateEvent } from "./rk4";
import { emptyFrame, FRAME_INTERVAL, toRadians, toRun, type SimulationRun } from "./types";

export type PendulumParams = {
  /** m */
  length: number;
  /** kg */
  mass: number;
  /** Release angle from straight down, degrees. */
  angle: number;
  gravity: number;
};

export const smallAnglePeriod = (p: PendulumParams): number => 2 * Math.PI * Math.sqrt(p.length / p.gravity);

/** Exact period for any angle, from the arithmetic-geometric mean. */
export function exactPendulumPeriod(p: PendulumParams): number {
  let a = 1;
  let b = Math.cos(toRadians(p.angle) / 2);
  for (let i = 0; i < 8; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)];
  return smallAnglePeriod(p) / a;
}

const derivative = (p: PendulumParams) => (_t: number, [theta, omega]: readonly number[]) => [
  omega,
  -(p.gravity / p.length) * Math.sin(theta),
];

export function simulatePendulum(p: PendulumParams): SimulationRun {
  const samples = integrate({
    f: derivative(p),
    y0: [toRadians(p.angle), 0],
    sampleInterval: FRAME_INTERVAL,
    stepsPerSample: 4,
    tMax: Math.min(25, Math.max(6, 3 * exactPendulumPeriod(p))),
  });
  return toRun(
    samples.map(({ t, y }) => {
      const [theta, omega] = y;
      const v = p.length * omega;
      return {
        ...emptyFrame(t, y),
        x: p.length * Math.sin(theta),
        y: p.length * (1 - Math.cos(theta)),
        vx: v * Math.cos(theta),
        vy: v * Math.sin(theta),
        ke: 0.5 * p.mass * v ** 2,
        pe: p.mass * p.gravity * p.length * (1 - Math.cos(theta)),
      };
    }),
  );
}

/** Time from release until the bob next stops on the same side. */
export function measurePendulumPeriod(run: SimulationRun, p: PendulumParams): number | null {
  const velocity = (_t: number, y: readonly number[]) => y[1];
  for (let i = 1; i < run.frames.length; i++) {
    const a = run.frames[i - 1];
    const b = run.frames[i];
    if (a.state[1] > 0 && b.state[1] <= 0) return locateEvent(derivative(p), velocity, a.t, a.state, b.t - a.t).t;
  }
  return null;
}

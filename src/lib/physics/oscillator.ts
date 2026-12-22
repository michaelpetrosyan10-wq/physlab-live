/**
 * A damped mass on a horizontal spring.
 *
 *     m x'' = -k x - b x'
 *
 * The spring pulls back towards x = 0 and the damper resists motion in
 * proportion to velocity. This one has an exact solution, so the tests can
 * compare RK4 against it directly.
 *
 * State vector: [x, v, Q], where Q is the heat produced by the damper.
 * KE + PE + Q must stay constant.
 */
import { chooseStepsPerSample, crossesDown, integrate, locateEvent, type Derivative } from "./rk4";
import { FRAME_INTERVAL, type Frame, type SimulationRun } from "./types";

export type OscillatorParams = {
  /** Spring constant k, N/m. */
  springConstant: number;
  /** kg */
  mass: number;
  /** Damping coefficient b, N·s/m. */
  damping: number;
  /** Where the mass is released from rest, m. Positive stretches the spring. */
  displacement: number;
};

export type DampingRegime = "undamped" | "underdamped" | "critical" | "overdamped";

/** Undamped angular frequency ω₀ = √(k/m), rad/s. */
export const naturalFrequency = (p: OscillatorParams): number =>
  Math.sqrt(p.springConstant / p.mass);

/** Damping ratio ζ = b / (2√(km)). Oscillation needs ζ < 1. */
export const dampingRatio = (p: OscillatorParams): number =>
  p.damping / (2 * Math.sqrt(p.springConstant * p.mass));

export function dampingRegime(p: OscillatorParams): DampingRegime {
  const ratio = dampingRatio(p);
  if (ratio === 0) return "undamped";
  if (Math.abs(ratio - 1) < 1e-9) return "critical";
  return ratio < 1 ? "underdamped" : "overdamped";
}

/** Exact period of the damped motion, s, or null if it never oscillates. */
export function theoreticalPeriod(p: OscillatorParams): number | null {
  const ratio = dampingRatio(p);
  if (ratio >= 1) return null;
  return (2 * Math.PI) / (naturalFrequency(p) * Math.sqrt(1 - ratio ** 2));
}

export function oscillatorForces(p: OscillatorParams, x: number, v: number) {
  const spring = 0 - p.springConstant * x;
  const damper = 0 - p.damping * v;
  return { spring, damper, net: spring + damper, acceleration: (spring + damper) / p.mass };
}

export function oscillatorDerivative(p: OscillatorParams): Derivative {
  return (_t, [x, v]) => [v, oscillatorForces(p, x, v).acceleration, p.damping * v ** 2];
}

export function simulateOscillator(p: OscillatorParams): SimulationRun {
  const omega = naturalFrequency(p);
  const naturalPeriod = (2 * Math.PI) / omega;

  const samples = integrate({
    f: oscillatorDerivative(p),
    y0: [p.displacement, 0, 0],
    sampleInterval: FRAME_INTERVAL,
    stepsPerSample: chooseStepsPerSample(Math.max(omega, p.damping / p.mass), FRAME_INTERVAL),
    // About eight cycles, within what is comfortable to watch.
    tMax: Math.min(30, Math.max(6, 8 * naturalPeriod)),
  });

  const frames = samples.map(({ t, y: state }): Frame => {
    const [x, v, thermal] = state;
    return {
      t, x, thermal, state,
      y: 0,
      vx: v,
      vy: 0,
      ke: 0.5 * p.mass * v ** 2,
      pe: 0.5 * p.springConstant * x ** 2,
      work: 0,
    };
  });
  return { frames, duration: frames[frames.length - 1].t };
}

/**
 * Measures the period from the motion itself, as a student would: the time from
 * release until the mass next turns around on the same side. Returns null if
 * that never happens during the run (heavy damping, or no displacement).
 */
export function measurePeriod(run: SimulationRun, p: OscillatorParams): number | null {
  if (p.displacement === 0) return null;
  const side = Math.sign(p.displacement);
  // Moving back towards the release side is positive; it falls to zero at the turn.
  const outwardVelocity = (_t: number, y: readonly number[]) => side * y[1];
  const f = oscillatorDerivative(p);

  for (let i = 1; i < run.frames.length; i++) {
    const a = run.frames[i - 1];
    const b = run.frames[i];
    const before = outwardVelocity(a.t, a.state);
    if (before > 0 && crossesDown(before, outwardVelocity(b.t, b.state))) {
      return locateEvent(f, outwardVelocity, a.t, a.state, b.t - a.t).t;
    }
  }
  return null;
}

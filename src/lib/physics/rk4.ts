/**
 * Classical 4th-order Runge-Kutta (RK4) integration for systems of ordinary
 * differential equations.
 *
 * Every simulation in PhysLab is written as a first-order system
 *
 *     dy/dt = f(t, y),    y(0) = y0
 *
 * where `y` is a plain array of numbers (the "state vector"). Second-order laws
 * such as F = ma become two first-order equations: position' = velocity and
 * velocity' = F / m.
 *
 * Nothing in this file knows about physics, React or the DOM.
 */

/** The state of a system at one instant. */
export type StateVector = readonly number[];

/** The right-hand side f(t, y) of dy/dt = f(t, y). */
export type Derivative = (t: number, y: StateVector) => number[];

/** A scalar function of state. An event fires where it falls through zero. */
export type EventFunction = (t: number, y: StateVector) => number;

export interface Sample {
  t: number;
  y: number[];
}

/** Returns a + scale * b, element by element. */
function addScaled(a: StateVector, b: StateVector, scale: number): number[] {
  const out = new Array<number>(a.length);
  for (let i = 0; i < a.length; i++) out[i] = a[i] + scale * b[i];
  return out;
}

/**
 * Advances the system by one step of size h.
 *
 * RK4 samples the slope four times: once at the start, twice at the midpoint
 * and once at the end. It then takes a weighted average:
 *
 *     k1 = f(t,       y)
 *     k2 = f(t + h/2, y + h/2 * k1)
 *     k3 = f(t + h/2, y + h/2 * k2)
 *     k4 = f(t + h,   y + h   * k3)
 *     y(t + h) = y + h/6 * (k1 + 2*k2 + 2*k3 + k4)
 *
 * The weights match the Taylor series of the true solution through h^4, so the
 * error is O(h^5) per step and O(h^4) over a whole run. Halving h makes the
 * result about 16 times more accurate (see rk4.test.ts).
 */
export function rk4Step(f: Derivative, t: number, y: StateVector, h: number): number[] {
  const k1 = f(t, y);
  const k2 = f(t + h / 2, addScaled(y, k1, h / 2));
  const k3 = f(t + h / 2, addScaled(y, k2, h / 2));
  const k4 = f(t + h, addScaled(y, k3, h));

  const out = new Array<number>(y.length);
  for (let i = 0; i < y.length; i++) {
    out[i] = y[i] + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
  }
  return out;
}

/** True when an event function falls through zero between two values. */
export function crossesDown(before: number, after: number): boolean {
  return (before > 0 && after <= 0) || (before === 0 && after < 0);
}

/**
 * Finds the moment inside one step at which `event` falls through zero.
 *
 * A projectile almost never lands exactly on a time step, and stopping at the
 * first step *below* ground would overshoot the range by up to v*h. Instead we
 * retry the step from (t, y) with a trial size, bisecting until the event value
 * is zero. Each trial is itself an RK4 step, so the located point keeps
 * 4th-order accuracy, which linear interpolation between steps would lose.
 */
export function locateEvent(
  f: Derivative,
  event: EventFunction,
  t: number,
  y: StateVector,
  h: number,
): Sample {
  let before = 0;
  let after = h;
  // 50 halvings shrink the bracket by 2^50, i.e. to floating-point precision.
  for (let i = 0; i < 50; i++) {
    const mid = (before + after) / 2;
    if (event(t + mid, rk4Step(f, t, y, mid)) > 0) before = mid;
    else after = mid;
  }
  return { t: t + after, y: rk4Step(f, t, y, after) };
}

export interface IntegrateOptions {
  f: Derivative;
  y0: StateVector;
  /** Time between recorded samples, in seconds. */
  sampleInterval: number;
  /** RK4 steps taken inside each sample interval. */
  stepsPerSample: number;
  /** The run stops here if no event stops it sooner. */
  tMax: number;
  /** Optional: the run ends at the instant this falls through zero. */
  stopWhen?: EventFunction;
}

/**
 * Integrates from t = 0, recording evenly spaced samples. The last sample falls
 * exactly on the stopping event or on tMax, so it may be closer to its
 * neighbour than the others are.
 */
export function integrate(options: IntegrateOptions): Sample[] {
  const { f, y0, sampleInterval, stepsPerSample, tMax, stopWhen } = options;
  const h = sampleInterval / stepsPerSample;
  const samples: Sample[] = [{ t: 0, y: [...y0] }];

  let y: number[] = [...y0];
  let eventValue = stopWhen?.(0, y) ?? 0;

  for (let step = 0; ; step++) {
    // Multiplying, rather than repeatedly adding h, stops rounding error in t
    // from accumulating over thousands of steps.
    const t = step * h;
    const remaining = tMax - t;
    if (remaining <= h * 1e-9) break;

    const size = Math.min(h, remaining);
    const next = rk4Step(f, t, y, size);

    if (stopWhen) {
      const nextValue = stopWhen(t + size, next);
      if (crossesDown(eventValue, nextValue)) {
        samples.push(locateEvent(f, stopWhen, t, y, size));
        return samples;
      }
      eventValue = nextValue;
    }

    y = next;
    if (size < h) {
      samples.push({ t: tMax, y });
      break;
    }
    if ((step + 1) % stepsPerSample === 0) {
      samples.push({ t: (step + 1) * h, y });
    }
  }

  // tMax landed on a step boundary that was not a sample boundary.
  const last = samples[samples.length - 1];
  if (tMax - last.t > h * 1e-6) samples.push({ t: tMax, y });
  return samples;
}

/**
 * Picks how many RK4 steps to take per sample.
 *
 * RK4 becomes unstable when h * rate exceeds about 2.78, where `rate` is the
 * fastest rate in the system (1/s). Very light objects in strong drag, or stiff
 * springs, can get there at a fixed step. Keeping h * rate <= 0.1 stays far
 * inside the stable region and keeps the error negligible.
 */
export function chooseStepsPerSample(
  fastestRate: number,
  sampleInterval: number,
  minimum = 4,
): number {
  const needed = Math.ceil((fastestRate * sampleInterval) / 0.1);
  return Math.min(500, Math.max(minimum, needed));
}

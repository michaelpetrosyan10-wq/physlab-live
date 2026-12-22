/**
 * A planet orbiting a star under Newton's law of gravity.
 *
 *     r'' = -G M r / |r|³       State vector: [x, y, vx, vy]
 *
 * Solar-system units keep the numbers readable: distance in AU (Earth to Sun),
 * time in months, mass in Suns. In years, G M = 4π² for one Sun.
 */
import { chooseStepsPerSample, integrate } from "./rk4";
import { emptyFrame, FRAME_INTERVAL, toRun, type SimulationRun } from "./types";

export type OrbitParams = {
  /** Star mass, in Suns. */
  starMass: number;
  /** Starting distance, AU. */
  distance: number;
  /** Starting speed, sideways, km/s. */
  speed: number;
};

/** One AU per month, in km/s. */
export const KMS_PER_AU_MONTH = 149_597_870.7 / ((365.25 * 86_400) / 12);
/** Closer than this and the planet has hit the star, AU. */
export const STAR_RADIUS = 0.03;
/** Farther than this and it has left the view, AU. */
export const EDGE = 6;
const MAX_MONTHS = 60;

const gravity = (p: OrbitParams): number => (4 * Math.PI ** 2 * p.starMass) / 144;

/** Speed for a perfect circle at this distance, km/s. */
export const circularSpeed = (p: OrbitParams): number =>
  Math.sqrt(gravity(p) / p.distance) * KMS_PER_AU_MONTH;
export const escapeSpeed = (p: OrbitParams): number => circularSpeed(p) * Math.SQRT2;

/** Average distance (semi-major axis) in AU, or null if the planet escapes. */
export function semiMajorAxis(p: OrbitParams): number | null {
  const inverse = 2 / p.distance - (p.speed / KMS_PER_AU_MONTH) ** 2 / gravity(p);
  return inverse > 1e-9 ? 1 / inverse : null;
}

/** Kepler's third law, T² = a³ / M in years, here in months. */
export function keplerPeriod(p: OrbitParams): number | null {
  const a = semiMajorAxis(p);
  return a === null ? null : 12 * Math.sqrt(a ** 3 / p.starMass);
}

export function simulateOrbit(p: OrbitParams): SimulationRun {
  const gm = gravity(p);
  const period = keplerPeriod(p);
  // The fastest turning happens at closest approach, or at the star's surface.
  const fastest = Math.sqrt((2 * gm) / STAR_RADIUS ** 3);
  const a = semiMajorAxis(p);
  const closest = a === null ? p.distance : Math.max(STAR_RADIUS, Math.min(p.distance, 2 * a - p.distance));
  const samples = integrate({
    f: (_t, [x, y, vx, vy]) => {
      const k = -gm / Math.hypot(x, y) ** 3;
      return [vx, vy, k * x, k * y];
    },
    y0: [p.distance, 0, 0, p.speed / KMS_PER_AU_MONTH],
    sampleInterval: FRAME_INTERVAL,
    stepsPerSample: chooseStepsPerSample(Math.min(fastest, Math.sqrt((2 * gm) / closest ** 3)) * 2, FRAME_INTERVAL),
    tMax: period === null ? MAX_MONTHS : Math.min(MAX_MONTHS, period * 1.5),
    stopWhen: (_t, [x, y]) => Math.min(Math.hypot(x, y) - STAR_RADIUS, EDGE - Math.hypot(x, y)),
  });
  return toRun(
    samples.map(({ t, y }) => ({
      ...emptyFrame(t, y),
      x: y[0], y: y[1], vx: y[2] * KMS_PER_AU_MONTH, vy: y[3] * KMS_PER_AU_MONTH,
    })),
  );
}

/** Time for one full lap, months, or null if it crashes, escapes or takes too long. */
export function measureOrbitPeriod(run: SimulationRun): number | null {
  for (let i = 1; i < run.frames.length; i++) {
    const a = run.frames[i - 1];
    const b = run.frames[i];
    if (a.y < 0 && b.y >= 0 && b.x > 0) return a.t + ((b.t - a.t) * -a.y) / (b.y - a.y);
  }
  return null;
}

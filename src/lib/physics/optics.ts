/**
 * Light: bending at a surface, and images from a thin lens.
 *
 *     Snell's law  n₁ sinθ₁ = n₂ sinθ₂        Thin lens  1/f = 1/dₒ + 1/dᵢ
 *
 * State: [progress] of the light, from 0 to 1.
 */
import { emptyFrame, steadyRun, toRadians, type SimulationRun } from "./types";

export type RefractionParams = {
  /** Angle from the normal, degrees. */
  angle: number;
  /** Refractive index of the top material. */
  index1: number;
  index2: number;
};

/** Refracted angle in degrees, or null when all the light reflects. */
export function refractedAngle(p: RefractionParams): number | null {
  const sine = (p.index1 * Math.sin(toRadians(p.angle))) / p.index2;
  return sine > 1 ? null : (Math.asin(sine) * 180) / Math.PI;
}

/** Angle beyond which light cannot get out, or null if it always can. */
export const criticalAngle = (p: RefractionParams): number | null =>
  p.index1 > p.index2 ? (Math.asin(p.index2 / p.index1) * 180) / Math.PI : null;

export type LensParams = {
  /** cm */
  focalLength: number;
  /** cm */
  objectDistance: number;
  /** cm */
  objectHeight: number;
  /** 0 converges (convex), 1 diverges (concave). */
  diverging: number;
};

export interface LensImage {
  /** cm. Positive is a real image on the far side. */
  distance: number;
  /** Negative means upside down. */
  magnification: number;
}

/** The image, or null when the rays leave parallel and never meet. */
export function lensImage(p: LensParams): LensImage | null {
  const f = p.diverging ? -p.focalLength : p.focalLength;
  const inverse = 1 / f - 1 / p.objectDistance;
  if (Math.abs(inverse) < 1e-9) return null;
  const distance = 1 / inverse;
  return { distance, magnification: -distance / p.objectDistance };
}

/** Light takes a couple of seconds to cross the picture, so it can be followed. */
export const simulateLight = (): SimulationRun =>
  steadyRun(3, (t) => emptyFrame(t, [Math.min(1, t / 2)]));

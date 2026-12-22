/**
 * Standing waves on a string fixed at both ends.
 *
 * Wave speed v = √(T/μ). Only whole numbers of half-waves fit, so the string
 * rings at f = n v / (2L). Real strings vibrate far too fast to see, so the
 * animation runs at SHOWN_FREQUENCY and the true value is reported separately.
 *
 * State: [phase], in radians
 */
import { emptyFrame, steadyRun, type SimulationRun } from "./types";

export type StringParams = {
  /** N */
  tension: number;
  /** Mass per length, g/m. */
  density: number;
  /** m */
  length: number;
  /** Number of loops. */
  harmonic: number;
};

export const SHOWN_FREQUENCY = 0.5;
export const waveSpeed = (p: StringParams): number => Math.sqrt(p.tension / (p.density / 1000));
export const stringWavelength = (p: StringParams): number => (2 * p.length) / p.harmonic;
export const stringFrequency = (p: StringParams): number => waveSpeed(p) / stringWavelength(p);

export const simulateString = (): SimulationRun =>
  steadyRun(6, (t) => emptyFrame(t, [2 * Math.PI * SHOWN_FREQUENCY * t]));

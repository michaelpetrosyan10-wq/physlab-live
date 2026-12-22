/** Small exact formulas used by the lesson demos. */

/** Time dilation factor for a speed given as a fraction of light speed. */
export const lorentzFactor = (beta: number): number => 1 / Math.sqrt(1 - beta ** 2);

/** Skater: a body of 1.5 kg·m² holding two 3 kg weights at arm's length r. */
export const skaterInertia = (r: number): number => 1.5 + 2 * 3 * r ** 2;
export const SKATER_MOMENTUM = skaterInertia(0.8) * 2 * Math.PI * 0.5; // half a turn a second, arms out
export const skaterTurnsPerSecond = (r: number): number => SKATER_MOMENTUM / skaterInertia(r) / (2 * Math.PI);

/** Shapes by how their mass is spread: moment of inertia = share × m r². */
export const ROLLERS = [
  { name: "Solid ball", share: 2 / 5 },
  { name: "Solid disc", share: 1 / 2 },
  { name: "Hollow ring", share: 1 },
] as const;
/** Acceleration down a ramp when rolling without slipping. Size and mass cancel. */
export const rollingAcceleration = (share: number, slope: number, g = 9.81): number => (g * Math.sin(slope)) / (1 + share);

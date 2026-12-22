/**
 * One recorded instant of a simulation, in SI units. Every module reports the
 * same fields, so the graphs and the CSV export need no special cases.
 */
export interface Frame {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Kinetic energy, J. */
  ke: number;
  /** Potential energy (gravitational or elastic), J. */
  pe: number;
  /** Energy turned into heat so far by drag, friction or damping, J. */
  thermal: number;
  /** Work done on the system so far by an outside applied force, J. */
  work: number;
  /** The raw RK4 state vector. Each module documents its layout. */
  state: readonly number[];
}

export interface SimulationRun {
  frames: Frame[];
  /** Time of the last frame, s. */
  duration: number;
}

/** Frames are recorded at 60 Hz, so one "step forward" is one frame. */
export const FRAME_INTERVAL = 1 / 60;

export const toRadians = (degrees: number): number => (degrees * Math.PI) / 180;

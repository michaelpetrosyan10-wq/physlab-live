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

/** A frame with everything zero except time and state. */
export const emptyFrame = (t: number, state: readonly number[]): Frame => ({
  t, state, x: 0, y: 0, vx: 0, vy: 0, ke: 0, pe: 0, thermal: 0, work: 0,
});

export const toRun = (frames: Frame[]): SimulationRun => ({ frames, duration: frames[frames.length - 1].t });

/** A run for things that do not change, where time only drives the animation. */
export const steadyRun = (seconds: number, frame: (t: number) => Frame): SimulationRun =>
  toRun(Array.from({ length: seconds * 60 + 1 }, (_, i) => frame(i * FRAME_INTERVAL)));

/**
 * A block on a rough incline, with an optional push along the slope.
 *
 * Axes are tilted with the ramp: s is distance up the slope from its foot.
 *
 *     Perpendicular:  N = m g cosθ                 (no motion off the surface)
 *     Along slope:    m s'' = F_app - m g sinθ + f
 *
 * Friction f comes in two kinds:
 *   - Static: matches whatever is needed to hold the block, up to μ_s N.
 *   - Kinetic: fixed size μ_k N, always opposing the motion.
 *
 * State vector: [s, v, Q, W], where Q is heat from friction and W is the work
 * done by the applied force. KE + PE + Q - W must stay constant.
 */
import { integrate, type Derivative } from "./rk4";
import { FRAME_INTERVAL, toRadians, type Frame, type SimulationRun } from "./types";

export type InclineParams = {
  /** Ramp angle θ, degrees. */
  angle: number;
  /** kg */
  mass: number;
  /** Coefficient of static friction μ_s. */
  staticFriction: number;
  /** Coefficient of kinetic friction μ_k. */
  kineticFriction: number;
  /** Push along the ramp, N. Positive is up the slope. */
  appliedForce: number;
  /** m/s² */
  gravity: number;
};

/** Length of the ramp surface, m. */
export const RAMP_LENGTH = 10;
/** The block starts at rest halfway up, so it has room to go either way. */
export const START_POSITION = RAMP_LENGTH / 2;
/** Longest run, s. Reached when the block sticks or barely creeps. */
export const MAX_DURATION = 10;
/** A block that never moves only needs to be watched briefly. */
export const STATIC_DURATION = 4;

export interface InclineForces {
  /** m g, straight down. */
  weight: number;
  /** m g sinθ, the part of the weight pulling down the slope (magnitude). */
  weightParallel: number;
  /** m g cosθ, pressing into the slope. Equal to the normal force. */
  normal: number;
  /** Signed: positive is up the slope. */
  applied: number;
  /** Signed: positive is up the slope. */
  friction: number;
  /** The most static friction can supply, μ_s N. */
  maxStatic: number;
  /** Signed sum along the slope. */
  net: number;
  /** Signed, m/s². */
  acceleration: number;
  regime: "static" | "kinetic";
}

/** All forces on the block when it is moving along the slope at velocity v. */
export function inclineForces(p: InclineParams, v = 0): InclineForces {
  const angle = toRadians(p.angle);
  const weight = p.mass * p.gravity;
  const weightParallel = weight * Math.sin(angle);
  const normal = weight * Math.cos(angle);
  const maxStatic = p.staticFriction * normal;
  // Everything along the slope except friction.
  const drive = p.appliedForce - weightParallel;
  const shared = { weight, weightParallel, normal, applied: p.appliedForce, maxStatic };

  if (v === 0 && Math.abs(drive) <= maxStatic) {
    // Static friction cancels the drive exactly.
    return { ...shared, friction: 0 - drive, net: 0, acceleration: 0, regime: "static" };
  }

  // Opposes the motion, or the motion about to start if the block is at rest.
  const direction = Math.sign(v === 0 ? drive : v);
  // Real surfaces have μ_k <= μ_s. Without this cap a block could "break free"
  // and then be pushed backwards by its own friction.
  const kinetic = Math.min(p.kineticFriction, p.staticFriction) * normal;
  const friction = 0 - direction * kinetic;
  const net = drive + friction;
  return { ...shared, friction, net, acceleration: net / p.mass, regime: "kinetic" };
}

export function inclineDerivative(p: InclineParams): Derivative {
  return (_t, [, v]) => {
    const { acceleration, friction, applied } = inclineForces(p, v);
    return [
      v,
      acceleration,
      Math.abs(friction * v), // zero while static, because v is zero
      applied * v,
    ];
  };
}

/**
 * Friction is discontinuous at v = 0, which would normally need care in RK4.
 * It is safe here: the block starts from rest under constant forces, so it
 * either stays put or keeps speeding up in one direction and never comes back
 * through v = 0.
 */
export function simulateIncline(p: InclineParams): SimulationRun {
  const angle = toRadians(p.angle);
  const samples = integrate({
    f: inclineDerivative(p),
    y0: [START_POSITION, 0, 0, 0],
    sampleInterval: FRAME_INTERVAL,
    stepsPerSample: 4,
    tMax: inclineForces(p).regime === "static" ? STATIC_DURATION : MAX_DURATION,
    // Distance to the nearer end of the ramp.
    stopWhen: (_t, [s]) => Math.min(s, RAMP_LENGTH - s),
  });

  const frames = samples.map(({ t, y: state }): Frame => {
    const [s, v, thermal, work] = state;
    return {
      t, thermal, work, state,
      x: s * Math.cos(angle),
      y: s * Math.sin(angle),
      vx: v * Math.cos(angle),
      vy: v * Math.sin(angle),
      ke: 0.5 * p.mass * v ** 2,
      pe: p.mass * p.gravity * s * Math.sin(angle),
    };
  });
  return { frames, duration: frames[frames.length - 1].t };
}

/** Size of the block's acceleration, m/s², from its final speed and the time. */
export function measureAcceleration(run: SimulationRun): number {
  const last = run.frames[run.frames.length - 1];
  return last.t === 0 ? 0 : Math.abs(last.state[1]) / last.t;
}

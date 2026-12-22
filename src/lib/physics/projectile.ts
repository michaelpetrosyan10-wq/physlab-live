/**
 * Projectile motion with quadratic air drag.
 *
 *     m dv/dt = -m g ŷ  -  ½ ρ C_d A |v| v
 *
 * Drag always points against the velocity and grows with the square of speed.
 * Because |v| couples the x and y equations, there is no closed-form solution,
 * which is why this module needs a numerical integrator.
 *
 * State vector: [x, y, vx, vy, Q], where Q is the heat produced by drag.
 * Integrating Q alongside the motion gives an independent check on the solver:
 * KE + PE + Q must stay constant.
 */
import { chooseStepsPerSample, integrate, type Derivative } from "./rk4";
import { FRAME_INTERVAL, toRadians, type Frame, type SimulationRun } from "./types";

export type ProjectileParams = {
  /** Launch angle above horizontal, degrees. */
  angle: number;
  /** Launch speed, m/s. */
  speed: number;
  /** kg */
  mass: number;
  /** Diameter of the ball, m. */
  diameter: number;
  /** Air density ρ, kg/m³. */
  airDensity: number;
  /** Drag coefficient C_d, dimensionless. */
  dragCoefficient: number;
  /** Gravitational field strength g, m/s². */
  gravity: number;
};

/** Cross-sectional area the ball presents to the air, A = π d² / 4. */
export const crossSection = (diameter: number): number => (Math.PI * diameter ** 2) / 4;

/** The constant c in F_drag = c v², i.e. c = ½ ρ C_d A. */
export const dragConstant = (p: ProjectileParams): number =>
  0.5 * p.airDensity * p.dragCoefficient * crossSection(p.diameter);

/** Drag force vector for a given velocity, N. */
export function dragForce(p: ProjectileParams, vx: number, vy: number): { x: number; y: number } {
  const c = dragConstant(p);
  const speed = Math.hypot(vx, vy);
  // Subtracting from 0 avoids returning -0 when there is no drag.
  return { x: 0 - c * speed * vx, y: 0 - c * speed * vy };
}

export function projectileDerivative(p: ProjectileParams): Derivative {
  const c = dragConstant(p);
  return (_t, [, , vx, vy]) => {
    const speed = Math.hypot(vx, vy);
    return [
      vx,
      vy,
      (-c * speed * vx) / p.mass,
      -p.gravity - (c * speed * vy) / p.mass,
      c * speed ** 3, // power lost to drag = |F_drag| |v|
    ];
  };
}

/** Closed-form results for the same launch with no air. */
export function idealProjectile(p: ProjectileParams) {
  const angle = toRadians(p.angle);
  const vx = p.speed * Math.cos(angle);
  const vy = p.speed * Math.sin(angle);
  const flightTime = (2 * vy) / p.gravity;
  return { vx, vy, flightTime, range: vx * flightTime, maxHeight: vy ** 2 / (2 * p.gravity) };
}

/** Position on the no-air parabola at time t. */
export function idealPosition(p: ProjectileParams, t: number): { x: number; y: number } {
  const { vx, vy } = idealProjectile(p);
  return { x: vx * t, y: vy * t - 0.5 * p.gravity * t ** 2 };
}

/** Falling speed at which drag balances weight. Infinite when there is no air. */
export function terminalVelocity(p: ProjectileParams): number {
  const c = dragConstant(p);
  return c === 0 ? Infinity : Math.sqrt((p.mass * p.gravity) / c);
}

export function simulateProjectile(p: ProjectileParams): SimulationRun {
  const ideal = idealProjectile(p);
  // How fast drag can change the velocity: d(c v²/m)/dv at launch speed.
  const dragRate = (2 * dragConstant(p) * p.speed) / p.mass;

  const samples = integrate({
    f: projectileDerivative(p),
    y0: [0, 0, ideal.vx, ideal.vy, 0],
    sampleInterval: FRAME_INTERVAL,
    stepsPerSample: chooseStepsPerSample(dragRate, FRAME_INTERVAL),
    // Drag lowers the peak and shortens the flight, so this is never reached.
    tMax: ideal.flightTime * 1.5 + 1,
    stopWhen: (_t, y) => y[1],
  });

  const frames = samples.map(({ t, y: state }): Frame => {
    const [x, y, vx, vy, thermal] = state;
    return {
      t, x, y, vx, vy, thermal, state,
      ke: 0.5 * p.mass * (vx ** 2 + vy ** 2),
      pe: p.mass * p.gravity * y,
      work: 0,
    };
  });
  return { frames, duration: frames[frames.length - 1].t };
}

/** Horizontal distance at landing, m. */
export const measureRange = (run: SimulationRun): number => run.frames[run.frames.length - 1].x;

/** Highest point reached, m, from the vertex of a parabola through three frames. */
export function measureMaxHeight(run: SimulationRun): number {
  const { frames } = run;
  let top = 0;
  for (let i = 1; i < frames.length; i++) if (frames[i].y > frames[top].y) top = i;
  const { y, vy } = frames[top];
  // Coast from the nearest frame to vy = 0 using that frame's own deceleration.
  const neighbour = frames[top + 1] ?? frames[top - 1];
  const ay = neighbour ? (neighbour.vy - vy) / (neighbour.t - frames[top].t) : 0;
  return ay < 0 ? y - vy ** 2 / (2 * ay) : y;
}

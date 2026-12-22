/**
 * Two carts colliding on a frictionless track.
 *
 * Momentum is always conserved. The bounciness e says how much of the closing
 * speed survives: 1 is perfectly elastic, 0 means the carts stick together.
 *
 *     m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂      v₂ - v₁ = e (u₁ - u₂)
 *
 * Between hits nothing pushes the carts, so their motion is known exactly.
 * State: [x₁, x₂, v₁, v₂]
 */
import { emptyFrame, FRAME_INTERVAL, toRun, type SimulationRun } from "./types";

export type CollisionParams = {
  mass1: number;
  mass2: number;
  velocity1: number;
  velocity2: number;
  bounciness: number;
};

/** Gap between the facing ends of the carts at the start, m. */
export const START_GAP = 3;

export function velocitiesAfter(p: CollisionParams): [number, number] {
  const total = p.mass1 + p.mass2;
  const momentum = p.mass1 * p.velocity1 + p.mass2 * p.velocity2;
  const closing = p.velocity1 - p.velocity2;
  return [
    (momentum - p.mass2 * p.bounciness * closing) / total,
    (momentum + p.mass1 * p.bounciness * closing) / total,
  ];
}

/** When the carts touch, or null if the back one never catches up. */
export const collisionTime = (p: CollisionParams): number | null =>
  p.velocity1 > p.velocity2 ? START_GAP / (p.velocity1 - p.velocity2) : null;

export function simulateCollision(p: CollisionParams): SimulationRun {
  const hit = collisionTime(p);
  // A very slow approach is not worth waiting for.
  const meets = hit !== null && hit <= 20;
  const duration = meets ? hit + 3 : 5;
  const after = velocitiesAfter(p);
  const energy = (v1: number, v2: number) => 0.5 * p.mass1 * v1 ** 2 + 0.5 * p.mass2 * v2 ** 2;
  const start = energy(p.velocity1, p.velocity2);

  const times: number[] = [];
  for (let i = 0; i * FRAME_INTERVAL < duration - 1e-9; i++) times.push(i * FRAME_INTERVAL);
  times.push(duration);

  return toRun(
    times.map((t) => {
      const done = meets && t >= hit;
      const before = done ? hit : t;
      const [v1, v2] = done ? after : [p.velocity1, p.velocity2];
      const x1 = p.velocity1 * before + (t - before) * v1;
      const x2 = START_GAP + p.velocity2 * before + (t - before) * v2;
      const ke = energy(v1, v2);
      return { ...emptyFrame(t, [x1, x2, v1, v2]), x: x1, vx: v1, ke, thermal: start - ke };
    }),
  );
}

/** Final velocity of the front cart, or null if they never meet. */
export const measureSecondCart = (run: SimulationRun, p: CollisionParams): number | null => {
  const hit = collisionTime(p);
  return hit !== null && hit <= 20 ? run.frames[run.frames.length - 1].state[3] : null;
};

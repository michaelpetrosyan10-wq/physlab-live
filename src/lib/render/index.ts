import type { ModuleId } from "@/lib/lab/modules";
import { circuitScene, lensScene, refractionScene, wavesScene } from "./field-scenes";
import { inclineScene } from "./incline-scene";
import { circularScene, collisionScene, motionScene, orbitScene, pendulumScene } from "./mechanics-scenes";
import { oscillatorScene } from "./oscillator-scene";
import { projectileScene } from "./projectile-scene";
import type { Scene } from "./scene";

export * from "./draw";
export type { Scene, SceneInput } from "./scene";

export const SCENES: Record<ModuleId, Scene> = {
  motion: motionScene,
  circular: circularScene,
  pendulum: pendulumScene,
  collision: collisionScene,
  orbit: orbitScene,
  waves: wavesScene,
  circuit: circuitScene,
  refraction: refractionScene,
  lens: lensScene,
  projectile: projectileScene,
  incline: inclineScene,
  oscillator: oscillatorScene,
};

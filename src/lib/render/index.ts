import type { ModuleId } from "@/lib/lab/types";
import type { Scene } from "./scene";
import { circuitScene } from "./scenes/circuit";
import { circularScene } from "./scenes/circular";
import { collisionScene } from "./scenes/collision";
import { inclineScene } from "./scenes/incline";
import { lensScene } from "./scenes/lens";
import { motionScene } from "./scenes/motion";
import { orbitScene } from "./scenes/orbit";
import { oscillatorScene } from "./scenes/oscillator";
import { pendulumScene } from "./scenes/pendulum";
import { projectileScene } from "./scenes/projectile";
import { refractionScene } from "./scenes/refraction";
import { wavesScene } from "./scenes/waves";

export * from "./draw";
export * from "./scene";
export { onSpriteReady } from "./sprite";
export { makeStage, type Stage } from "./stage";

export const SCENES: Record<ModuleId, Scene> = {
  motion: motionScene,
  projectile: projectileScene,
  incline: inclineScene,
  circular: circularScene,
  pendulum: pendulumScene,
  oscillator: oscillatorScene,
  collision: collisionScene,
  orbit: orbitScene,
  waves: wavesScene,
  circuit: circuitScene,
  refraction: refractionScene,
  lens: lensScene,
};

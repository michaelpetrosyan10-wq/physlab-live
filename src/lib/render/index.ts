import type { ModuleId } from "@/lib/lab/modules";
import { inclineScene } from "./incline-scene";
import { oscillatorScene } from "./oscillator-scene";
import { projectileScene } from "./projectile-scene";
import type { Scene } from "./scene";

export * from "./draw";
export type { Scene, SceneInput } from "./scene";

export const SCENES: Record<ModuleId, Scene> = {
  projectile: projectileScene,
  incline: inclineScene,
  oscillator: oscillatorScene,
};

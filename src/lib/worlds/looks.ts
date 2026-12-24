/** The colors of every world. Safe to use in the browser: no artwork is pulled in. */
import type { ModuleId, Params } from "@/lib/lab/types";
import { look as circuit } from "./circuit";
import { look as circular } from "./circular";
import { look as collision } from "./collision";
import { look as incline } from "./incline";
import { look as lens } from "./lens";
import { look as motion } from "./motion";
import { look as orbit } from "./orbit";
import { look as oscillator } from "./oscillator";
import { look as pendulum } from "./pendulum";
import { look as projectile } from "./projectile";
import { look as refraction } from "./refraction";
import type { Palette, WorldLook } from "./types";
import { look as waves } from "./waves";

export const LOOKS: Record<ModuleId, WorldLook> = {
  motion, projectile, incline, circular, pendulum, oscillator, collision, orbit, waves, circuit, refraction, lens,
};

/** The scenery a set of settings calls for, and its colors. */
export function sceneFor(module: ModuleId, params: Params): { variant: string; palette: Palette } {
  const { scenes, pick } = LOOKS[module];
  const variant = pick?.(params) ?? Object.keys(scenes)[0];
  return { variant, palette: scenes[variant] };
}

/** The usual colors of a world, before any setting changes. */
export const paletteOf = (module: ModuleId): Palette => Object.values(LOOKS[module].scenes)[0];

import { GROUND_STRIP, SCENERY, type WorldLook } from "@/lib/worlds/types";
import type { Point, Size } from "./draw";

/** Where things go in a scene. All values are CSS pixels. */
export interface Stage extends Size {
  /** Nothing should be drawn above this: the header and the question are there. */
  top: number;
  /** The ground line, which is also the bottom edge of the scenery. */
  ground: number;
  /** Halfway between the two, for scenes that hang in the air. */
  middle: number;
  /** Phones and small lesson boxes: use smaller things and shorter labels. */
  compact: boolean;
}

export function makeStage({ width, height }: Size, { strip = GROUND_STRIP }: WorldLook, top: number): Stage {
  const ground = height - strip;
  return { width, height, top, ground, middle: (top + ground) / 2, compact: width < 620 };
}

/**
 * Finds a point of the scenery picture on the stage, so the canvas can line up
 * with something painted there. It repeats what the browser does to the
 * picture: scale until it covers the box, centered, with the bottom edges level.
 */
export function onScenery(stage: Stage): { scale: number; point: (x: number, y: number) => Point } {
  const scale = Math.max(stage.width / SCENERY.w, stage.ground / SCENERY.h);
  return {
    scale,
    point: (x, y) => ({ x: stage.width / 2 + (x - SCENERY.w / 2) * scale, y: stage.ground - (SCENERY.h - y) * scale }),
  };
}

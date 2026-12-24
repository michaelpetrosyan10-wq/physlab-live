import type { Frame, SimulationRun } from "@/lib/physics";
import type { Params } from "@/lib/lab/modules";
import type { Palette } from "@/lib/worlds/types";
import type { Handle, Theme } from "./draw";
import type { Stage } from "./stage";

/** Canvas colors for one world: arrows and plates, plus what only a world has. */
export interface SceneTheme extends Theme {
  /** The moving thing. */
  flare: string;
  ground: string;
}

/** Swaps the page's colors for the world's, keeping the fonts. */
export const sceneTheme = (page: Theme, { panel, label, ink, motion, stored, heat, flare, ground }: Palette): SceneTheme => ({
  ...page, paper: panel, label, ink, muted: ink, motion, stored, heat, flare, ground,
});

/** Everything a scene needs to draw one instant. Scenes keep no state. */
export interface SceneInput {
  /** Which version of the scenery is showing, such as "mars". */
  variant: string;
  params: Params;
  run: SimulationRun;
  /** State at the current playback time. */
  frame: Frame;
  /** True before the run has started. */
  idle: boolean;
  /**
   * False while a prediction is still open. Scales and force values are hidden
   * then, because they would give the answer away.
   */
  showNumbers: boolean;
  /** The student's locked-in prediction, if the scene can mark it. */
  prediction: number | null;
  showVectors: boolean;
  /** Projectile only: draw the no-air path. */
  showIdeal: boolean;
  /** Sliders are free, so handles can be dragged. */
  editable: boolean;
  dragging: boolean;
}

/**
 * Draws the moving and explanatory parts of an experiment. The canvas is
 * transparent and already cleared; the scenery and the ground are behind it.
 */
export interface Scene {
  draw: (ctx: CanvasRenderingContext2D, stage: Stage, theme: SceneTheme, input: SceneInput) => void;
  /** The draggable part of the scene, if any. */
  handle: (stage: Stage, input: SceneInput) => Handle | null;
}

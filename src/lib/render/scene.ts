import type { Frame, SimulationRun } from "@/lib/physics";
import type { Params } from "@/lib/lab/modules";
import type { Handle, Size, Theme } from "./draw";

/** Everything a scene needs to draw one instant. Scenes keep no state. */
export interface SceneInput {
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

export interface Scene {
  draw: (ctx: CanvasRenderingContext2D, size: Size, theme: Theme, input: SceneInput) => void;
  /** The draggable part of the scene, if any. */
  handle: (size: Size, input: SceneInput) => Handle | null;
}

/** The drawings of a lesson. They are made when the site is built, so the browser gets finished lines and no geometry. */

import type { Lesson, Step } from "@/lib/lessons/types";
import type { Drawing } from "./board";
import { drawSketch } from "./draw";

export interface StepSketch {
  drawing: Drawing;
  /** Behind this many paragraphs it stands on a phone. */
  after: number;
}

const sketchOf = (step: Step): StepSketch | undefined => {
  if ((step.kind !== "read" && step.kind !== "work") || !step.sketch) return;
  const { drawing } = drawSketch(step.sketch);
  // A sketch that cannot be drawn is a mistake for the tests to find. No reader should see an empty board.
  return drawing.marks.length ? { drawing, after: Math.min(step.sketch.after ?? 1, step.body.length) } : undefined;
};

/** The lesson as the browser gets it, and its drawings by step. */
export function withDrawings(lesson: Lesson): { lesson: Lesson; sketches: Record<number, StepSketch> } {
  const sketches = Object.fromEntries(lesson.steps.flatMap((step, i) => {
    const sketch = sketchOf(step);
    return sketch ? [[i, sketch]] : [];
  }));
  const steps = lesson.steps.map((step): Step => (step.kind === "read" || step.kind === "work" ? { ...step, sketch: undefined } : step));
  return { lesson: { ...lesson, steps }, sketches };
}

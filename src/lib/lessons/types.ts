import type { ModuleId, Params } from "@/lib/lab/modules";
import type { PlotId } from "./plots";

export type WidgetId =
  | "atoms" | "coins" | "vectors" | "lightclock" | "skater" | "race" | "mixer" | "slits" | "walk"
  /** Arrows laid tip to tail: a row that curls up, and Cornu's spiral. */
  | "arrowrow" | "arrowspiral"
  /** Maps of small arrows with a ring to move through them. */
  | "flowmap" | "whirlmap" | "chargemap" | "trapmap" | "wiremap" | "dipolemap"
  | "fastcharge" | "ratchet";

export type Demo =
  /** One of the site's experiments, showing only the settings that matter here. */
  | { module: ModuleId; params: Params; sliders: string[] }
  | { widget: WidgetId }
  | { plot: PlotId };

export interface WorkLine {
  /** One small move: "20 / 5 = 4 m/s every second". */
  do: string;
  /** Why we may do this, or where a number comes from. */
  why: string;
  /** A question to think about before the line is shown. */
  ask?: string;
}

export type Step =
  | { kind: "read"; title: string; body: string[] }
  /** A calculation or a train of thought, shown one line at a time, each line with its reason. */
  | { kind: "work"; title: string; /** What is given and what we want to know. */ body: string[]; lines: WorkLine[]; /** What came out, in plain words. */ end?: string }
  | { kind: "try"; title: string; body: string[]; demo: Demo; /** What the student should have seen. */ saw: string }
  | { kind: "ask"; question: string; options: { text: string; why: string }[]; answer: number }
  | { kind: "number"; question: string; answer: number; unit: string; hint: string; why: string };

export interface Lesson {
  slug: string;
  title: string;
  /** The question the lesson answers. */
  question: string;
  description: string;
  minutes: number;
  steps: Step[];
  recap: string[];
}

/** Answers within 3% count, so rounding along the way is never punished. */
export const isClose = (given: number, answer: number): boolean => Math.abs(given - answer) <= Math.abs(answer) * 0.03 + 1e-9;

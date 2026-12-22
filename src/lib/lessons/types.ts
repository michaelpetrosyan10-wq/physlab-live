import type { ModuleId, Params } from "@/lib/lab/modules";

export type Demo =
  /** One of the site's experiments, showing only the settings that matter here. */
  | { module: ModuleId; params: Params; sliders: string[] }
  | { widget: "atoms" | "coins" | "vectors" | "lightclock" | "skater" | "race" };

export type Step =
  | { kind: "read"; title: string; body: string[] }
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

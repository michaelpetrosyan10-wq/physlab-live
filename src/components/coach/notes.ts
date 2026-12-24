"use client";

/** Writes down what happened with a question. */
import { changeCards } from "@/components/lessons/progress";
import { hasCoach } from "@/lib/coach";
import { readMade } from "@/lib/coach/id";
import type { Level } from "@/lib/coach/types";
import { explainSlip, ideaKey, moveRepair, noteSlip, saveRepair, type Memory } from "@/lib/study/coach-memory";
import { reasonOf } from "@/lib/study/coach-talk";
import { beginning, type Asked } from "@/lib/study/coach-lines";
import { ideaCard, repaired } from "@/lib/study/review";
import { fetchCoach, knownFrom } from "./load";
import { changeMemory } from "./store";

/** A wrong first answer. What it says about the thinking is added as soon as the coach is there. */
export async function noteMiss({ id, lesson, step }: Asked, given: number) {
  if (!hasCoach(lesson)) return;
  const of = { id, lesson, given };
  changeMemory((m) => noteSlip(m, { ...of, asked: beginning(step.question) }, Date.now()));
  // The review is likely to be opened now, so its page comes along.
  void import("./room").catch(() => {});
  const coach = await fetchCoach(lesson);
  if (!coach) return;
  const known = knownFrom(coach, { title: "", questions: [{ key: id, step }], steps: {}, before: {} }, id);
  if (known) changeMemory((m) => explainSlip(m, of, reasonOf(step, known.about, coach, given)));
}

/** An idea that was worked on comes back tomorrow as a new problem, then after three days, a week and three weeks. */
export function bringBack(lesson: string, idea: string, level: Level, goal: Level) {
  changeMemory((m: Memory) => saveRepair(m, ideaKey(lesson, idea), level, goal));
  changeCards((cards, today) => repaired(cards, ideaCard(lesson, idea), today));
}
/** The same after a new problem that went wrong: one level lower, also when they stop in the middle. */
export function bringBackMissed(id: string, goal?: Level) {
  const made = readMade(id);
  if (made) bringBack(made.lesson, made.idea, Math.max(1, made.level - 1) as Level, goal ?? made.level);
}
/** A repaired idea came back in a review. It climbs one level when it was right. */
export function moveIdea(id: string, right: boolean) {
  const made = readMade(id);
  if (made) changeMemory((m) => moveRepair(m, ideaKey(made.lesson, made.idea), right, id));
}

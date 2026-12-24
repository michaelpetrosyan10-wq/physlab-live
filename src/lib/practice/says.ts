/** "Say it simply": what a friend might ask about each idea of a lesson. No screen code here. */
import type { LessonCoach } from "@/lib/coach/types";
import type { Lesson } from "@/lib/lessons/types";
import { keyOf } from "@/lib/study/keys";
import { random } from "@/lib/coach/random";
import type { Log } from "./log";

/** One question of a friend, with the points of a good answer. */
export interface Ask {
  idea: string;
  name: string;
  ask: string;
  points: string[];
  model: string;
  /** The lesson step that teaches it: its key for the address. */
  step?: string;
}
export interface SayFile { lesson: string; title: string; asks: Ask[] }

export function sayFile(lesson: Lesson, coach: LessonCoach): SayFile {
  return {
    lesson: lesson.slug, title: lesson.title,
    asks: coach.ideas.map(({ id, name, say, step }) => {
      const at = lesson.steps.find((s) => "title" in s && s.title === step);
      return { idea: id, name, ask: say.ask, points: say.points, model: say.model, ...(at && { step: keyOf(at) }) };
    }),
  };
}

/** Which lesson comes next: those with the fewest ideas said so far first. */
export function lessonsInTurn(lessons: readonly string[], log: Log, seed: number): string[] {
  const said = Object.keys(log.said ?? {}), count = (slug: string) => said.filter((key) => key.startsWith(`${slug}.`)).length;
  return random(seed).shuffle(lessons).sort((a, b) => count(a) - count(b));
}
/** The question of a lesson to ask now: one never said, or else the one with most points missing, or else the oldest. */
export function pickAsk({ lesson, asks }: SayFile, log: Log, seed: number): Ask {
  const told = (a: Ask) => log.said?.[`${lesson}.${a.idea}`];
  const rank = (a: Ask) => { const s = told(a); return !s ? -1 : s.points / Math.max(1, s.of) + s.when / 1e15; };
  return random(seed).shuffle(asks).sort((a, b) => rank(a) - rank(b))[0];
}

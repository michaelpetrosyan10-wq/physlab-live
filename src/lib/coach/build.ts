/** Turns a made problem into an ordinary question, always the same one for the same idea, level and number. No screen code here. */
import { isClose } from "@/lib/lessons/types";
import { madeId } from "./id";
import { type Random, random } from "./random";
import type { About, Idea, LessonCoach, Level, Made, MadeQuestion, Miss, Value } from "./types";
import { round } from "./write";

export { isMade, madeId, readMade } from "./id";

/** Two values that nobody should have to tell apart: words that are equal, or numbers within 6 percent. A typed answer counts within 3 percent. */
export const tooClose = (a: Value, b: Value): boolean =>
  typeof a === "number" && typeof b === "number" ? Math.abs(a - b) <= 0.06 * Math.max(Math.abs(a), Math.abs(b)) + 1e-300 : a === b;

/** Wrong answers that differ from the right one and from each other. The first ones given are the most telling, so they stay. */
export function usable(made: Made): Made["wrong"] {
  const kept: Made["wrong"] = [];
  for (const w of made.wrong) if (![made.right, ...kept].some((k) => tooClose(k.value, w.value) || (w.text !== undefined && k.text === w.text))) kept.push(w);
  return kept;
}

const missOf = ({ mistake, work }: Miss): Miss => ({ mistake, ...(work && { work }) });

export function finish(made: Made, idea: Idea, lesson: string, level: Level, seed: number, r: Random): MadeQuestion {
  const id = madeId(lesson, idea.id, level, seed), wrong = usable(made);
  const about = { idea: idea.id, level, solution: made.solution, sense: made.sense };
  if (made.typed) {
    const { unit, hint } = made.typed;
    return {
      id, step: { kind: "number", question: made.question, answer: round(made.right.value as number, 4), unit, hint, why: made.right.why },
      about: { ...about, typed: wrong.filter((w) => !isClose(w.value as number, made.right.value as number)).map((w) => ({ value: round(w.value as number, 4), why: w.why, ...missOf(w) })) },
    };
  }
  const all = [{ ...made.right, miss: null as Miss | null }, ...wrong.slice(0, 3).map(({ text, value, why, ...miss }) => ({ text, value, why, miss: missOf(miss) }))];
  // Never sorted by size: one slip gives too little and another too much, so the right number would mostly stand in the middle.
  const placed = r.shuffle(all);
  return {
    id,
    step: { kind: "ask", question: made.question, options: placed.map(({ text, why, miss }) => ({ text: text!, why: miss ? why : `Right. ${why}` })), answer: placed.findIndex((c) => !c.miss) },
    about: { ...about, options: placed.map((c) => c.miss) } satisfies About,
  };
}

const ENOUGH = 2;
/** Draws numbers until they make a fair problem with enough different wrong answers. */
export function draw(idea: Idea, level: Level, r: Random): Made {
  for (let i = 0; i < 200; i++) {
    const made = idea.make(r, level);
    if (made && usable(made).length >= ENOUGH) return made;
  }
  throw new Error(`${idea.id}, level ${level}: no fair problem in 200 tries`);
}

export function make(coach: LessonCoach, ideaId: string, level: Level, seed: number): MadeQuestion {
  const idea = coach.ideas.find((i) => i.id === ideaId);
  if (!idea) throw new Error(`no idea ${ideaId} in ${coach.lesson}`);
  const r = random(seed);
  return finish(draw(idea, level, r), idea, coach.lesson, level, seed, r);
}

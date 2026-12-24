/** How the review of one answer goes on: what we know, what we still have to ask, and which parts there are. No screen code here. */
import { diagnose, type Finding } from "@/lib/coach/diagnose";
import type { About, Habit, Idea, LessonCoach, Mistake } from "@/lib/coach/types";
import { comesOutAt, isRight, likely, mistakeOf } from "./coach-lines";
import type { Part, Reason, Slip, Talk } from "./coach-memory";
import type { Question } from "./questions";

/** wrong: a wrong answer. guessed: a right one, but they were not sure. */
type Kind = "wrong" | "guessed";

/** What an answer tells about the way to it. `way`: this very number comes out in a line of the right way. */
export type Found = Finding | { found: "way"; line: number };

/**
 * Looks further than the list of known answers: many people stop in the middle, on the right way or on a wrong one. Such a number says
 * more than its size does, so it comes before a guess from the size.
 */
export function find(step: Question, about: About | undefined, given: number): Found {
  const first = diagnose(step, about, given);
  if (step.kind === "ask" || !about || first.found === "known" || isRight(step, given)) return first;
  const line = comesOutAt(about.solution, given, step.question);
  if (line >= 0) return { found: "way", line };
  for (const { mistake, work = [], why } of "typed" in about ? about.typed : []) {
    const at = comesOutAt(work, given, step.question);
    if (at >= 0) return { found: "known", miss: { mistake, work: work.slice(0, at + 1) }, why };
  }
  return first;
}

export interface Reading {
  kind: Kind;
  finding: Found;
  /** The thinking we take it to be: what the answer points to, until they say no, or what they chose from the list. */
  mistake?: Mistake;
  /** The kind of slip, when no mistake of this lesson is known but the number itself shows it. */
  habit?: Habit;
  /** The thoughts to choose from. Set while the answer does not tell, and when our reading of it was not right. */
  choose?: Mistake[];
  /** They have said what it was, so the first part has an end. */
  settled: boolean;
  parts: Part[];
}

/** Not a mistake of the lesson, but an honest answer all the same. */
export const OTHER = "other", GUESS = "guess";

/** Everything the page shows follows from the answer and from what was said so far. */
export function read(step: Question, about: About | undefined, coach: LessonCoach, idea: Idea, given: number, talk: Pick<Talk, "was" | "mistake"> | undefined): Reading {
  const kind: Kind = isRight(step, given) ? "guessed" : "wrong";
  const finding: Found = kind === "wrong" ? find(step, about, given) : { found: "unclear" };
  const believed = finding.found !== "unclear" && talk?.was !== "no";
  const known = finding.found === "known" ? finding.miss.mistake : undefined;
  const mistake = kind === "guessed" ? undefined : mistakeOf(coach, believed ? known : talk?.mistake);
  // A number that only looks like something is no mistake of this lesson, but it can put the likely ones in a better order.
  const shape = finding.found === "shape" ? finding.habit : undefined;
  const choose = kind === "wrong" && !believed ? likely(coach, about, known, shape) : undefined;
  const settled = kind === "guessed" || (believed ? talk?.was === "yes" : talk?.mistake !== undefined);
  const habit = mistake || !believed ? undefined : finding.found === "way" ? "reading" : shape;
  // Whoever was guessing has nothing to test in an experiment yet, so the idea comes first.
  const middle: Part[] = !idea.see ? ["idea"] : talk?.mistake === GUESS && !believed ? ["idea", "see"] : ["see", "idea"];
  return {
    kind, finding, settled, ...(mistake && { mistake }), ...(habit && { habit }), ...(choose && { choose }),
    parts: [...(kind === "wrong" ? ["think" as const] : []), ...(mistake ? ["break" as const] : []), ...middle, "way", "say", "next"],
  };
}

/** What the coach makes of a wrong answer, for the memory. A number that only looks like something counts once they have said yes. */
export function reasonOf(step: Question, about: About | undefined, coach: LessonCoach, given: number): Reason {
  const finding = find(step, about, given);
  const mistake = finding.found === "known" ? mistakeOf(coach, finding.miss.mistake) : undefined;
  const habit = mistake?.habit ?? (finding.found === "shape" && finding.sure ? finding.habit : undefined);
  return { ...(about && { idea: about.idea, level: about.level }), ...(mistake && { mistake: mistake.id, name: mistake.name }), ...(habit && { habit }) };
}

const words = (text: string): string[] => text.toLowerCase().match(/\p{L}{2,}/gu) ?? [];
/** Whether an argument only says once more what the thinking behind it says. Numbers never do. */
export const saysTheSame = (work: readonly string[], thinking: string): boolean => {
  const all = words(work.join(" ")), known = new Set(words(thinking));
  return all.length > 3 && all.filter((w) => known.has(w)).length >= 0.6 * all.length;
};

/** Slips of the hand and the eye. The other kinds are beliefs about the world, or come from them. */
const SLIPS: ReadonlySet<Habit> = new Set<Habit>(["sums", "units", "reading"]);
export const isSlip = ({ habit }: Mistake): boolean => SLIPS.has(habit);
/** What a teacher says so that nobody feels caught. Always the same words would soon sound like a machine, so each mistake has its own. */
const SENSIBLE = ["Many people do this at first, and with good reason.", "It is a sensible thing to think. Nearly everyone starts out that way.", "There is nothing foolish about it. Most people think so until they have seen it go wrong."];
/** Losing a sign or a part is no belief, so "with good reason" would not be true of it. */
const COMMON = ["This happens to people who know their physics, too.", "It is easy to do, and teachers do it at the board as well.", "It is one of the most common slips of all."];
export function comfort(mistake: Mistake): string {
  // A part left out can be a slip, such as a forgotten force, or a belief, such as "heavy things fall faster". This is true of both.
  if (mistake.habit === "part") return "Many people do this at first.";
  const words = isSlip(mistake) || mistake.habit === "direction" ? COMMON : SENSIBLE;
  return words[[...mistake.id].reduce((sum, c) => sum + c.charCodeAt(0), 0) % words.length];
}
/** A number from the middle of the way is a true number, so there is nothing in it that breaks. */
export const breakTitle = (mistake: Mistake): string =>
  mistake.habit === "reading" ? "Why that is not the answer yet" : isSlip(mistake) ? "Why that cannot be the answer" : "Where that thinking breaks";

/**
 * What to say before the calculation when the idea itself was not the trouble, once they have agreed that this is what happened. Then the
 * review goes straight to the calculation. Undefined when the idea is worth a look first.
 */
export function straight(step: Question, finding: Found, given: number): string | undefined {
  if (finding.found === "way") return `You were on the right way as far as line ${finding.line + 1}. What was missing comes from there on.`;
  if (finding.found !== "shape") return undefined;
  const close = Math.abs(given - step.answer) < 0.1 * Math.abs(step.answer);
  return close || finding.habit === "units" || finding.habit === "direction" ? "So the idea was right, and something slipped on the way. Go through the lines and look for the place." : undefined;
}

/** What to keep in mind when no mistake is known. It says something about the kind of answer, and never more than that. */
export const keepInMind = (kind: Kind, step: Question): string =>
  kind === "guessed" ? "Before you go on, say in one sentence why your answer is right."
    : step.kind === "ask" ? "Say your own answer before you read the choices. Then look for it among them."
    : "Write one step on each line. Then you can find the line where it turned.";

/** Whether the method was known. Then new problems begin one level below the miss, and otherwise at the beginning. */
export const knewHow = (talk: Pick<Talk, "mistake"> | undefined, slip: Pick<Slip, "given"> | undefined): boolean => slip !== undefined && talk?.mistake !== GUESS;

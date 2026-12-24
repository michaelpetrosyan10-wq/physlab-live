/** Reads a worked solution line by line: what can be asked before a line is shown, and which thoughts may lie behind an answer. No screen code here. */
import type { About, Habit, Idea, LessonCoach, MadeQuestion, Miss, Mistake } from "@/lib/coach/types";
import { isClose } from "@/lib/lessons/types";
import { readNumber } from "./number";
import type { Question } from "./questions";

/** A question together with where it comes from and what the coach knows about it. */
export interface Asked {
  /** The key of a question in the lesson, or the id of a new problem. */
  id: string;
  lesson: string;
  step: Question;
}

export const mistakeOf = (coach: LessonCoach, id: string | undefined): Mistake | undefined => coach.mistakes.find((m) => m.id === id);
export const ideaOf = (coach: LessonCoach, about: About | undefined): Idea | undefined => coach.ideas.find((i) => i.id === about?.idea);
/** What the coach knows about a question: new problems bring it along. */
export const aboutOf = (coach: LessonCoach, id: string, made?: MadeQuestion | null): About | undefined => made?.about ?? coach.questions[id];

export const isRight = (step: Question, given: number): boolean => (step.kind === "ask" ? given === step.answer : isClose(given, step.answer, step.within));
/** An address can hold anything. Null when this cannot be an answer. */
export function readGiven(step: Question, given: string | null): number | null {
  const n = given === null || given.trim() === "" ? NaN : Number(given);
  return Number.isFinite(n) && (step.kind === "number" || step.options[n] !== undefined) ? n : null;
}

/** A number as a learner would have typed it: 39.2 and −3, never 0.30000000000000004. */
export const shownNumber = (n: number): string => {
  const plain = String(Number(n.toPrecision(6)));
  const [front, power] = plain.split("e");
  if (power) return `${front.replace("-", "−")} × 10${[...power.replace("+", "")].map((c) => "⁻⁰¹²³⁴⁵⁶⁷⁸⁹"["-0123456789".indexOf(c)]).join("")}`;
  const [whole, rest] = front.replace("-", "").split(".");
  return `${n < 0 ? "−" : ""}${whole.length > 4 ? whole.replace(/\B(?=(\d{3})+$)/g, ",") : whole}${rest ? `.${rest}` : ""}`;
};
/** An answer as the learner saw it. */
export const answerText = (step: Question, given: number): string => (step.kind === "ask" ? (step.options[given]?.text ?? "") : `${shownNumber(given)}${/^[%°]/.test(step.unit) ? "" : " "}${step.unit}`.trim());

/** The beginning of a question, cut between two words. */
export const beginning = (question: string, most = 84): string => (question.length <= most ? question : `${question.slice(0, most - 2).replace(/[\s,.;:]+\S*$/, "")} …`);

const missesOf = (about: About | undefined): Miss[] => (!about ? [] : "options" in about ? about.options.flatMap((m) => m ?? []) : about.typed);
/** Nobody reads a longer list. */
const LIKELY = 4;
/**
 * The thoughts to choose from when an answer does not tell how it came about: first those that lead astray in this very question, then
 * the ones that are most often behind a miss on the same idea. `not` is the one they already said no to.
 */
export function likely(coach: LessonCoach, about: About | undefined, not?: string, habit?: Habit): Mistake[] {
  const score = new Map<string, number>();
  const add = (id: string, n: number) => score.set(id, (score.get(id) ?? 0) + n);
  for (const m of missesOf(about)) add(m.mistake, 100);
  for (const other of Object.values(coach.questions)) if (other.idea === about?.idea) for (const m of missesOf(other)) add(m.mistake, 1);
  const points = (m: Mistake) => score.get(m.id)! + (m.habit === habit ? 1000 : 0);
  return coach.mistakes.filter((m) => score.has(m.id) && m.id !== not).sort((a, b) => points(b) - points(a)).slice(0, LIKELY);
}

/** What can be asked before a line of the solution is shown. */
export type LineAsk =
  /** The line up to its result, mostly without the calculation, and the calculation as a help for later. */
  | { how: "number"; lead: string; unit: string; key: number; sum: string }
  /** The last line of a question with choices: which one is it now? */
  | { how: "choice" }
  /** Nothing here can be checked fairly, so they think of it and compare. */
  | { how: "think" };

const NUMBER = String.raw`−?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?(?: × 10[⁻⁰¹²³⁴-⁹]+)?`;
/** A calculation with numbers in it, and what comes out. */
const RESULT = new RegExp(String.raw`(${NUMBER})(?![\d²³⁰¹⁴-⁹⁻]|\s?[×/·^√(]|\s[+−]\s|\.\d|,\d{3})`, "gu");
/** Everything that may stand in a calculation. Words end it. */
const CALC = /(?:[\d.,()[\]√½⅓¼×/÷·+−=≈\s⁰¹²³⁴-⁹⁻πθ]|(?<!\p{L})\p{L}[₀-₉′]?(?!\p{L}))+$/u;
const numbersIn = (text: string): number[] => [...text.matchAll(new RegExp(NUMBER, "gu"))].flatMap((m) => readNumber(m[0]) ?? []);
const has = (list: number[], n: number) => list.some((x) => Math.abs(Math.abs(x) - Math.abs(n)) <= 1e-9 + 0.0005 * Math.abs(n));

/**
 * The first line in which this very number comes out of a calculation, or -1. It is an honest find only when the number was worked out,
 * so one that stands in `known`, as in the question, does not count, and neither does one that is only near.
 */
export function comesOutAt(lines: readonly string[], given: number, known = ""): number {
  if (given === 0 || numbersIn(known).some((n) => Math.abs(Math.abs(n) - Math.abs(given)) <= 0.0005 * Math.abs(given))) return -1;
  return lines.findIndex((line) => [...line.matchAll(RESULT)].some((m) => {
    const value = readNumber(m[0]);
    // "At t = 2" only gives a name to a number. Something has to be worked out before the sign.
    return value !== null && Math.abs(value - given) <= 0.006 * Math.abs(value) && /[×÷/·+−√½²³^][^.;:!?]*[=≈]\s*$/.test(line.slice(0, m.index).replace(/(?<=\d)[.,](?=\d)/g, ""));
  }));
}

/**
 * What to ask before line `k`. A number is asked for only when the line works it out from others, and when nothing else on the page
 * gives it away. The learner sees the words of the line and decides what to calculate.
 */
export function askBefore(step: Question, solution: readonly string[], k: number): LineAsk {
  const line = solution[k], known = numbersIn([step.question, ...solution.slice(0, k)].join(" ; "));
  for (const m of [...line.matchAll(RESULT)].toReversed()) {
    const before = line.slice(0, m.index), rest = line.slice(m.index + m[0].length), key = readNumber(m[0]);
    if (!/[=≈]\s*$/.test(before) || key === null || key === 0) continue;
    const calc = (CALC.exec(before)?.[0] ?? "").replace(/^[\s.,)\]]+/, ""), equals = calc.search(/[=≈]/);
    // "a = 5" only gives a name to a number. A calculation has a sign between two numbers, or a root.
    const sum = calc.replace(/[=≈]\s*$/, "").trim(), last = sum.split(/[=≈]/).at(-1)!.trim();
    if (!(/\d[)\]²³⁰¹⁴-⁹]*\s?[×/÷·+−]\s?[(√−]*\d/.test(last) || /[√½²³]/.test(last)) || !/\d/.test(last)) continue;
    // Nobody should have to type 9 × 10¹⁶ on a phone.
    if (Math.abs(key) >= 1e6 || Math.abs(key) < 1e-3) continue;
    // What stands on the left, as in "a = 30 / 5 = 6", belongs to the words.
    const name = /^\s*(?:[(]?[^\d=≈]*\p{L}[^\d=≈]*)?[=≈]\s*/u.exec(calc)?.[0] ?? "";
    const front = before.slice(0, before.length - calc.length);
    const words = front + (equals >= 0 && name.trim().length < 14 && name.length < calc.length ? name : "");
    // Without words around it, "v² =" alone would be a riddle. Then the calculation is shown, and only its result is left out.
    const lead = (words.match(/\p{L}{3,}/gu) ?? []).length > 1 ? words : before;
    if (/(?:[\d^(]|because)\s?$/.test(front) || /^\s?(?:[=≈×+−/·^]|i\b)/.test(rest) || has([...known, ...numbersIn(lead), ...numbersIn(rest)], key) || lead.trim().length < 2) continue;
    // Only the unit stays behind the gap. The rest of the line may already use the result.
    return { how: "number", lead: lead.trimEnd(), unit: rest.split(/[.,;:?!](?!\d)| ?[=≈]| (?:and|or|so|is|in|more|for|of) /)[0].trim(), key, sum: last };
  }
  if (step.kind === "ask" && k === solution.length - 1) return { how: "choice" };
  return { how: "think" };
}

/** A worksheet: which problems are on it follows from the address alone, so the same address always gives the same sheet. No screen code here. */
import { make } from "@/lib/coach/build";
import { random } from "@/lib/coach/random";
import type { Idea, LessonCoach, Level, MadeQuestion } from "@/lib/coach/types";
import { num } from "@/lib/coach/write";
import { markOf } from "./mix";

export interface Sheet {
  lessons: string[];
  /** "lesson.idea" for each idea that was picked. A lesson without any gives all of its ideas. */
  ideas: string[];
  /** Null goes from easy to hard. */
  level: Level | null;
  count: number;
  /** Names this very sheet. */
  seed: number;
  /** A mark of the problems that stood on it when the address was made. */
  print?: string;
}

/** Each lesson is a file of its own, and a sheet about everything teaches nothing. */
export const MOST_LESSONS = 6;
export const MOST = 30;
export const LEAST = 1;
const SEEDS = 99_999;

export const newSheet = (luck: () => number = Math.random): number => 10_000 + Math.floor(luck() * (SEEDS - 10_000 + 1));
const list = (query: URLSearchParams, name: string) => [...new Set((query.get(name) ?? "").split(",").filter(Boolean))];

/** Reads "lessons=gravity,momentum&level=2&count=12&sheet=48213". Whatever is missing or odd gets a sensible value. `ready` are the lessons that can make problems, in course order. */
export function readSheet(query: URLSearchParams, ready: readonly string[]): Sheet {
  const wanted = list(query, "lessons"), lessons = ready.filter((slug) => wanted.includes(slug)).slice(0, MOST_LESSONS);
  const ideas = list(query, "ideas").filter((id) => /^[a-z0-9-]+\.[a-z0-9-]+$/.test(id) && lessons.includes(id.split(".")[0]));
  const [level, count, seed, print] = [Number(query.get("level")), Number(query.get("count") ?? NaN), Number(query.get("sheet") ?? NaN), query.get("print") ?? ""];
  return {
    lessons, ideas, level: level === 1 || level === 2 || level === 3 ? level : null,
    count: Number.isInteger(count) ? Math.min(MOST, Math.max(LEAST, count)) : 10,
    seed: Number.isInteger(seed) && seed > 0 && seed <= SEEDS ? seed : 0, ...(/^[a-z0-9]{1,8}$/.test(print) && { print }),
  };
}
export const sheetHref = ({ lessons, ideas, level, count, seed, print }: Sheet): string =>
  `/practice/worksheet?lessons=${lessons.join(",")}${ideas.length ? `&ideas=${ideas.join(",")}` : ""}${level ? `&level=${level}` : ""}&count=${count}&sheet=${seed}${print ? `&print=${print}` : ""}`;

/** The first third takes one clear step, the middle is like the lessons, the last is a stretch. */
const levelAt = (i: number, count: number): Level => (count < 3 ? 2 : (Math.min(3, 1 + Math.floor((3 * i) / count)) as Level));

/** The problems of a sheet. The lessons take turns, and so do the ideas of a lesson. No problem comes twice, as long as there are others. */
export function problems(sheet: Sheet, coaches: readonly LessonCoach[]): MadeQuestion[] {
  const r = random(sheet.seed);
  const ways = r.shuffle(coaches).map((coach) => {
    const picked = coach.ideas.filter(({ id }) => sheet.ideas.includes(`${coach.lesson}.${id}`));
    return { coach, ideas: r.shuffle<Idea>(picked.length ? picked : coach.ideas) };
  }).filter(({ ideas }) => ideas.length > 0);
  const out: MadeQuestion[] = [], seen = new Set<string>(), turns = ways.map(() => 0);
  if (ways.length === 0) return out;
  for (let i = 0; i < sheet.count; i++) {
    const way = i % ways.length, { coach, ideas } = ways[way], level = sheet.level ?? levelAt(i, sheet.count), turn = turns[way]++;
    for (let t = 0; t < 60; t++) {
      // Ten draws from one idea. Then the next idea has a turn, for this one has no more situations.
      const idea = ideas[(turn + Math.floor(t / 10)) % ideas.length], seed = r.int(1, 999_999_999);
      let made: MadeQuestion;
      try { made = make(coach, idea.id, level, seed); } catch { continue; }
      if (seen.has(made.step.question)) continue;
      seen.add(made.step.question);
      out.push(made);
      break;
    }
  }
  return out;
}

/**
 * A short mark of what is on a sheet. The problems are made anew from the address, so when a problem maker of the site is improved, the
 * same address can give another problem. The mark tells a teacher who prints the sheet again.
 */
export const printOf = (made: readonly MadeQuestion[]): string => markOf(made.map(({ step }) => `${step.question} ${step.answer}`).join("|"));

/** The answer as it stands in the list at the back: "C" for a choice, or the number with its unit. */
export const keyOnPaper = ({ step }: MadeQuestion): string => (step.kind === "ask" ? "ABCD"[step.answer] : `${num(step.answer)}${step.unit ? ` ${step.unit}` : ""}`);

/** Numbers of nature that a class may need, each with the ways it is written in a solution. */
const CONSTANTS: { text: string; found: RegExp }[] = [
  { text: "g = 9.8 N/kg", found: /(?<![\d.,])9\.8(?!\d)/ },
  { text: "speed of light c = 3 × 10⁸ m/s", found: /(?<![\d.])(?:2\.998|3|3\.00) × 10⁸/ },
  { text: "G = 6.67 × 10⁻¹¹ N·m²/kg²", found: /6\.67\d* × 10⁻¹¹/ },
  { text: "Planck's h = 6.63 × 10⁻³⁴ J·s", found: /6\.6[23]\d* × 10⁻³⁴/ },
  { text: "ħ = 1.055 × 10⁻³⁴ J·s", found: /1\.05\d* × 10⁻³⁴/ },
  { text: "one electron's charge e = 1.6 × 10⁻¹⁹ C", found: /1\.60?2? × 10⁻¹⁹/ },
  { text: "Boltzmann's k = 1.38 × 10⁻²³ J/K", found: /1\.38\d* × 10⁻²³/ },
  { text: "ε₀ = 8.85 × 10⁻¹² C²/(N·m²)", found: /8\.85\d* × 10⁻¹²/ },
  { text: "one mole = 6.02 × 10²³", found: /6\.02\d* × 10²³/ },
  { text: "mass of an electron 9.11 × 10⁻³¹ kg", found: /9\.1\d* × 10⁻³¹/ },
  { text: "mass of a proton 1.67 × 10⁻²⁷ kg", found: /1\.67\d* × 10⁻²⁷/ },
];
/** What a solution uses and the problem does not say. On a screen a hint tells, on paper nobody does. */
export const numbersNeeded = (made: readonly MadeQuestion[]): string[] =>
  CONSTANTS.filter(({ found }) => made.some(({ step, about }) => about.solution.some((line) => found.test(line)) && !found.test(step.question))).map(({ text }) => text);

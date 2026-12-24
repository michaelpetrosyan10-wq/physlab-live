import type { Lesson, Step } from "@/lib/lessons/types";
import { keyOf, nameOf } from "./keys";
import { OTHER_SENSE, SYMBOLS, WORDS } from "./words-data";

export interface Meaning {
  means: string;
  /** The lesson that explains it, and the step, when it can be told. */
  slug: string;
  title: string;
  at?: string;
}
/** A word or symbol of the open lesson that an earlier lesson explained. The newest meaning comes first. */
export interface Word {
  forms: string[];
  symbol: boolean;
  meanings: Meaning[];
}

/** Everything a reader sees in a step. */
export const textsOf = (step: Step): string[] =>
  step.kind === "read" ? [step.title, ...step.body]
  : step.kind === "work" ? [step.title, ...step.body, ...step.lines.flatMap((line) => [line.do, line.why, line.ask ?? ""]), step.end ?? ""]
  : step.kind === "try" ? [step.title, ...step.body, step.saw]
  : step.kind === "number" ? [step.question, step.hint, step.why]
  : [step.question, ...step.options.flatMap((o) => [o.text, o.why])];

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Longest forms first, so that "angular momentum" is not taken for "momentum". */
const wordPattern = (forms: string[], flags = "giu") =>
  new RegExp(`(?<![\\p{L}\\p{N}])(?:${forms.toSorted((a, b) => b.length - a.length).map(escape).join("|")})(?![\\p{L}\\p{N}])`, flags);

/** A letter is a symbol only beside a sign: "F = m a" has the symbol a, "a ball" does not. */
const symbolPattern = (symbol: string) =>
  new RegExp(`[=+−×÷/·√²³] ?${escape(symbol)}(?!\\p{L})|(?<!\\p{L})${escape(symbol)} ?[=+−×÷/·²³]${/\p{Script=Greek}|∇/u.test(symbol) ? `|${escape(symbol)}` : ""}`, "u");

/** Units behind a number, as in "200 N/m" and "3 × 10⁸ m/s²": here N is newtons and m is meters, and neither is a symbol. */
const UNIT = "[kMGmµnpc]?(?:mol|Hz|Pa|eV|[msNVCTJWAKgFHΩh])[²³⁻⁰-⁹]*";
const UNITS = new RegExp(`(?<=[\\d⁰-⁹]) ${UNIT}(?: ?[/·] ?${UNIT})*(?!\\p{L})`, "gu");

/** Where a letter is said to be something: "h is the height", "a radius R". */
const naming = (symbol: string) =>
  new RegExp(`(?<![\\p{L}|])${escape(symbol)}(?![\\p{L}|])(?: is | says | stands | for |, the |, all | \\()|(?:call(?:ed)?(?: it)?|written|letter|time|area|radius|volume|voltage|current|height|length|charge|stress|state|angle|potential|field|entropy,|them|let|Let|tension|number) ${escape(symbol)}(?![\\p{L}|])`, "u");

/** Whether a meaning holds in a lesson. See SYMBOLS. */
const holds = (where: string | undefined, slug: string): boolean =>
  !where || where.replace(/^-/, "").split(" ").includes(slug) !== where.startsWith("-");

/** Where words stand in a text, from left to right, never overlapping. Symbols are found by touch, not here. */
export function findWords(text: string, words: readonly Word[]): { from: number; to: number; word: Word }[] {
  const plain = words.filter(({ symbol }) => !symbol);
  if (plain.length === 0) return [];
  const byForm = new Map(plain.flatMap((word) => word.forms.map((form) => [form.toLowerCase(), word] as const)));
  return [...text.matchAll(wordPattern([...byForm.keys()]))].map((match) => ({
    from: match.index, to: match.index + match[0].length, word: byForm.get(match[0].toLowerCase())!,
  }));
}

/** The word or symbol under a finger: `at` is a place in `text`. Where `math` tells that these are the letters of a formula, a single one counts. */
export function wordAt(text: string, at: number, math: boolean, words: readonly Word[]): Word | undefined {
  const found = findWords(text, words).find(({ from, to }) => at >= from && at <= to);
  if (found || !math) return found?.word;
  const near = [text.charAt(at), text.charAt(at - 1)];
  return near.map((letter) => words.find(({ symbol, forms }) => symbol && forms[0].charAt(0) === letter && letter !== "")).find(Boolean);
}

/** The words of a lesson that need no explaining there, because an earlier lesson did it. */
export function wordsOf(lesson: Lesson, course: readonly Lesson[]): Word[] {
  const here = course.indexOf(lesson);
  const text = lesson.steps.flatMap(textsOf).join("\n");
  const formulas = text.replace(UNITS, "");
  const words = new Map<string, Word>();
  const add = (symbol: boolean, joined: string, means: string, slug: string, where?: string, heading?: string) => {
    const at = course.findIndex((l) => l.slug === slug);
    const forms = joined.split("|");
    if (at < 0 || at > here || !holds(where, lesson.slug) || (!symbol && OTHER_SENSE[lesson.slug]?.includes(forms[0]))) return;
    const pattern = symbol ? symbolPattern(joined) : wordPattern(forms, "iu");
    // A list of lessons was made by reading them, so the letter is known to be there.
    if (!(where && !where.startsWith("-")) && !pattern.test(symbol ? formulas : text)) return;
    const id = `${symbol} ${symbol ? joined : forms[0].toLowerCase()}`;
    const known = words.get(id) ?? { forms, symbol, meanings: [] };
    const first = (sign: RegExp, steps = course[at].steps) => steps.find((step) => textsOf(step).some((t) => sign.test(t)));
    const explained =
      heading ? course[at].steps.find((step) => nameOf(step) === heading)
      : (symbol ? first(naming(joined), course[at].steps.filter(({ kind }) => kind === "read" || kind === "work")) : undefined) ?? first(pattern);
    known.meanings.push({ means, slug, title: course[at].title, ...(explained && { at: keyOf(explained) }) });
    words.set(id, known);
  };
  for (const [forms, means, slug, heading] of WORDS) add(false, forms, means, slug, undefined, heading);
  for (const [letter, means, slug, where] of SYMBOLS) add(true, letter, means, slug, where);
  const place = ({ slug }: Meaning) => course.findIndex((l) => l.slug === slug);
  return [...words.values()]
    // What this lesson explains for the first time is nothing old. When it gives an old word a new meaning, both are told.
    .filter(({ meanings }) => meanings.some((m) => m.slug !== lesson.slug))
    .map((word) => ({ ...word, meanings: word.meanings.toSorted((a, b) => place(b) - place(a)) }));
}

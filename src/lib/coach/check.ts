/** The rules every coach must pass. Used only by tests. */
import { cleanParams, defaultParams, MODULES } from "@/lib/lab/modules";
import { isClose, LESSONS, type Lesson } from "@/lib/lessons";
import { PLOTS } from "@/lib/lessons/plots";
import { keyOf, nameOf } from "@/lib/study/keys";
import { readNumber } from "@/lib/study/number";
import { isQuestion } from "@/lib/study/questions";
import { draw, make, tooClose, usable } from "./build";
import { random } from "./random";
import type { Idea, LessonCoach, Level, Made, Miss, See, Value } from "./types";

/** Hundreds of thousands of checks: the words for a broken rule are only made when it is broken. */
function must(ok: boolean, say: () => string): asserts ok { if (!ok) throw new Error(say()); }

export const words = (t: string): number => t.split(/\s+/).filter(Boolean).length;

/** Things a book would never print. */
export function clean(text: string, where: string) {
  const bad = (rule: RegExp, what: string) => must(!rule.test(text), () => `${where}: ${what}: ${text}`);
  must(text.trim().length > 0, () => `${where}: empty`);
  bad(/undefined|NaN|Infinity|\[object|\bnull\b/, "broken text");
  bad(/\d\.0*[1-9]\d{5,}|[1-9]\d*\.\d{6,}/, "a long unrounded number");
  bad(/(?:^|[\s(=≈×/])-\s?[\d.]/, "a hyphen where a minus − belongs");
  bad(/[+−]\s*[+−]\s*\d/, "two signs in a row");
  bad(/(?<![\d.,^])\d{5,}(?![\d.]*\d*⁻?[eE])/, "a large number without commas");
  bad(/10\^|\be[+-]\d/, "a power of ten that is not set like 10⁶");
  bad(/−0(?![\d.])/, "minus zero");
  bad(/(?<![\d.,])1 (?:seconds|meters|newtons|joules|kilograms|hours|minutes|times|volts|watts)\b/, "one of something in the plural");
  bad(/\$|\\|\*\*|`/, "a sign that this site does not read");
  bad(/—|\bsimply\b|\bobviously\b|\bcareless|\bTODO\b|\bTBD\b|Feynman/i, "a word or sign that the lessons do not use");
  bad(/ {2,}|\s[,.;:?!](?!\d)/, "a space too many");
}

const startsWithNumber = /^(−?[\d,]*\.?\d+(?: × 10[⁻⁰¹²³⁴-⁹]+)?|10[⁻⁰¹²³⁴-⁹]+)(?=$|\s|°|%)/;
/** A choice that begins with a number must mean that number. */
function agrees(text: string, value: Value, where: string) {
  const found = startsWithNumber.exec(text)?.[1];
  if (!found || typeof value !== "number") return;
  const n = readNumber(found);
  must(n !== null && Math.abs(n - value) <= Math.abs(value) * 0.03 + 1e-300, () => `${where}: the choice says ${text}, its value is ${value}`);
}

function missIsSound(miss: Miss, coach: LessonCoach, where: string) {
  must(coach.mistakes.some((m) => m.id === miss.mistake), () => `${where}: no such mistake: ${miss.mistake}`);
  if (miss.work) must(miss.work.length > 0 && miss.work.length <= 5, () => `${where}: the work has ${miss.work?.length} lines, not 1 to 5`);
}

function seeIsReal({ demo }: See, where: string) {
  if ("module" in demo) {
    const full = { ...defaultParams(demo.module), ...demo.params };
    must(JSON.stringify(cleanParams(demo.module, full)) === JSON.stringify(full), () => `${where}: settings the experiment does not have`);
    const keys = MODULES[demo.module].params.map((p) => p.key as string);
    for (const key of [...demo.sliders, ...Object.keys(demo.params)]) must(keys.includes(key), () => `${where}: no slider ${key}`);
  } else if ("plot" in demo) must(demo.plot in PLOTS, () => `${where}: no graph ${demo.plot}`);
}

const between = (n: number, low: number, high: number, what: string) => must(n >= low && n <= high, () => `${what}: ${n}, not ${low} to ${high}`);

export function textsAreGood(coach: LessonCoach, lesson: Lesson) {
  must(new Set(coach.ideas.map((i) => i.id)).size === coach.ideas.length, () => "two ideas with one id");
  must(new Set(coach.mistakes.map((m) => m.id)).size === coach.mistakes.length, () => "two mistakes with one id");
  between(coach.ideas.length, 3, 8, "ideas");
  between(coach.mistakes.length, 5, 16, "mistakes");
  for (const m of coach.mistakes) {
    const at = `mistake ${m.id}`;
    [m.name, m.thinking, ...m.why, m.fix, m.always].forEach((t) => clean(t, at));
    between(words(m.name), 1, 9, `${at}: words in the name`);
    between(words(m.always), 3, 24, `${at}: words in "always", which must fit in a memory`);
    between(words(m.why.join(" ")), 25, 160, `${at}: words in "why", which has to show it and not only say it`);
    between(words(m.thinking), 8, 80, `${at}: words in "thinking"`);
  }
  const titles = lesson.steps.filter((s) => !isQuestion(s)).map(nameOf), slugs = LESSONS.map((l) => l.slug);
  for (const i of coach.ideas) {
    const at = `idea ${i.id}`;
    [i.name, i.spot, ...i.teach, ...i.plan, i.say.ask, ...i.say.points, i.say.model, ...(i.see ? [i.see.guess, i.see.saw] : []), ...(i.before ? [i.before.what] : [])].forEach((t) => clean(t, at));
    must(titles.includes(i.step), () => `${at}: no step in the lesson with the title ${i.step}`);
    between(i.teach.length, 2, 5, `${at}: paragraphs in "teach"`);
    between(words(i.teach.join(" ")), 60, 260, `${at}: words in "teach"`);
    between(i.plan.length, 3, 5, `${at}: steps in "plan"`);
    between(i.say.points.length, 2, 5, `${at}: points in "say"`);
    between(words(i.say.model), 25, 130, `${at}: words in the model answer`);
    if (i.see) seeIsReal(i.see, at);
    if (i.before) must(slugs.indexOf(i.before.lesson) >= 0 && slugs.indexOf(i.before.lesson) < slugs.indexOf(lesson.slug), () => `${at}: ${i.before?.lesson} is not an earlier lesson`);
  }
}

/** Every question of this lesson is known, and what is said about it fits the question. */
export function questionsAreKnown(coach: LessonCoach, lesson: Lesson) {
  const questions = lesson.steps.filter(isQuestion);
  const missing = questions.filter((q) => !coach.questions[keyOf(q)]).map((q) => `${keyOf(q)} ${q.question}`);
  must(missing.length === 0, () => `questions nobody wrote about:\n${missing.join("\n")}`);
  const extra = Object.keys(coach.questions).filter((k) => !questions.some((q) => keyOf(q) === k));
  must(extra.length === 0, () => `no such questions: ${extra.join(", ")}`);
  for (const q of questions) {
    const at = q.question.slice(0, 50), about = coach.questions[keyOf(q)];
    must(coach.ideas.some((i) => i.id === about.idea), () => `${at}: no such idea: ${about.idea}`);
    between(about.solution.length, 2, 7, `${at}: lines in the solution`);
    [...about.solution, ...(about.sense ? [about.sense] : [])].forEach((t) => clean(t, at));
    if (q.kind === "ask") {
      must("options" in about && about.options.length === q.options.length, () => `${at}: this question has ${q.options.length} choices`);
      about.options.forEach((o, i) => {
        must((o === null) === (i === q.answer), () => `${at}: null belongs to the right choice only`);
        if (o) { missIsSound(o, coach, `${at}, choice ${i}`); o.work?.forEach((w) => clean(w, `${at}, choice ${i}`)); }
      });
    } else {
      must("typed" in about && about.typed.length >= 2, () => `${at}: two or more likely wrong numbers`);
      about.typed.forEach((t, i) => {
        const where = `${at}, ${t.value}`;
        must(Number.isFinite(t.value) && !isClose(t.value, q.answer, q.within), () => `${where}: this counts as right`);
        must(!about.typed.slice(0, i).some((u) => (q.within === undefined ? tooClose(u.value, t.value) : isClose(u.value, t.value, 2 * q.within))), () => `${where}: nearly the same as another wrong number`);
        clean(t.why, where); missIsSound(t, coach, where); t.work?.forEach((w) => clean(w, where));
      });
    }
  }
  for (const i of coach.ideas) must(Object.values(coach.questions).some((a) => a.idea === i.id), () => `idea ${i.id} belongs to no question`);
}

const LEVELS: Level[] = [1, 2, 3];
const MANY = Number(process.env.COACH_SEEDS ?? 150);

function provenBy({ proof, right }: Made, idea: Idea, where: string) {
  if (typeof proof === "string") {
    must(!!idea.concept, () => `${where}: only an idea without calculations may be proven in words`);
    must(words(proof) >= 8, () => `${where}: the argument is too short`);
    return clean(proof, where);
  }
  const found = proof();
  const same = typeof found === "number" && typeof right.value === "number" ? Math.abs(found - right.value) <= Math.abs(right.value) * 0.01 + 1e-300 : found === right.value;
  must(same, () => `${where}: the proof gives ${found}, the key is ${right.value}`);
}

/** Makes many problems at every level and proves each one. */
export function ideaMakesGoodProblems(coach: LessonCoach, idea: Idea) {
  const everywhere = new Set<string>();
  for (const level of LEVELS) {
    const different = new Set<string>(), texts = { all: 0, longest: 0 };
    for (let seed = 1; seed <= MANY; seed++) {
      const where = `${coach.lesson}.${idea.id} level ${level} seed ${seed}`;
      let made: Made;
      try { made = draw(idea, level, random(seed)); } catch (e) { throw new Error(`${where}: ${(e as Error).message}`); }
      const { step, about } = make(coach, idea.id, level, seed);
      const say = () => `${where}\n${step.question}`;
      different.add(step.question);
      provenBy(made, idea, `${where}\n${step.question}`);
      between(made.solution.length, level === 1 ? 2 : 3, 7, `${where}: lines in the solution`);
      if (step.kind === "ask") {
        must(new Set(step.options.map((o) => o.text)).size === step.options.length, () => `${say()}: the same choice twice`);
        [made.right, ...made.wrong].forEach((c) => { must(!!c.text, () => `${say()}: a choice without text`); agrees(c.text, c.value, say()); });
        const long = step.options.map((o) => o.text.length), others = long.filter((_, i) => i !== step.answer);
        if (Math.max(...long) >= 12) { texts.all++; if (long[step.answer] > 1.1 * Math.max(...others)) texts.longest++; }
      } else {
        must(Number.isFinite(step.answer) && step.answer !== 0, () => `${say()}: ${step.answer} cannot be the answer`);
        must("typed" in about && about.typed.length >= 2, () => `${say()}: too few different wrong numbers`);
      }
      usable(made).forEach((w) => missIsSound(w, coach, say()));
      [step.question, made.right.why, made.sense, ...made.solution, ...(made.typed ? [made.typed.hint] : []), ...[made.right, ...made.wrong].flatMap((w) => (w.text ? [w.text] : [])), ...made.wrong.flatMap((w) => [w.why, ...(w.work ?? [])])].forEach((t) => clean(t, where));
    }
    for (const q of different) everywhere.add(q);
    const least = idea.concept ? 4 : Math.min(40, MANY * 0.5);
    must(different.size >= least, () => `${coach.lesson}.${idea.id} level ${level}: only ${different.size} different problems in ${MANY}, at least ${least} are needed`);
    // Whoever knows no physics could pick the longest choice. (Their places are shuffled: see build.ts.)
    must(texts.all <= 40 || texts.longest / texts.all < 0.6, () => `${coach.lesson}.${idea.id} level ${level}: the right choice is clearly the longest one in ${texts.longest} of ${texts.all} problems`);
  }
  if (idea.concept) must(everywhere.size >= 14, () => `${coach.lesson}.${idea.id}: only ${everywhere.size} different problems at all levels together, at least 14 are needed`);
}

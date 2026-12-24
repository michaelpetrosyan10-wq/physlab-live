/** New problems from the coach: never one that was seen before, and always as different from the latest ones as can be. No screen code here. */
import { make } from "@/lib/coach/build";
import { madeId, readMade } from "@/lib/coach/id";
import type { Habit, LessonCoach, Level, MadeQuestion, Mistake } from "@/lib/coach/types";
import { mistakeOf } from "./coach-lines";
import { ideaKey, onward, openClimb, serve, type Memory } from "./coach-memory";
import type { Question } from "./questions";

/** A number made from a text, always the same for the same text. */
export function mark(text: string, most = 2_147_483_647): number {
  let hash = 2166136261;
  for (const char of text) hash = Math.imul(hash ^ char.codePointAt(0)!, 16777619);
  return (hash >>> 0) % most;
}
/** Two problems with the same text are the same problem, whatever their choices. */
export const markOf = (step: Question): number => mark(step.question);
const seedFrom = (random: () => number): number => 1 + Math.floor(random() * 899_999_998);

/** The words of a problem. Numbers are left out: other numbers alone do not make another problem. */
const wordsIn = (step: Question): Set<string> =>
  new Set([step.question, ...(step.kind === "ask" ? step.options.map((o) => o.text) : [])].join(" ").toLowerCase().match(/\p{L}{2,}/gu) ?? []);
/** How much of the shorter one is in the other: 1 is the same story with other numbers. */
export function alike(a: Question, b: Question): number {
  const [x, y] = [wordsIn(a), wordsIn(b)];
  return [...x].filter((w) => y.has(w)).length / Math.max(1, Math.min(x.size, y.size));
}

/** How much it is like the likest of the latest ones. The very last one counts most: two of a kind in a row are what people notice. */
const likest = (q: MadeQuestion, before: readonly MadeQuestion[]): number =>
  Math.max(0, ...before.map(({ step }, i) => alike(q.step, step) * (i === before.length - 1 ? 1 : 0.85)));

/** Whether one of its wrong answers comes from this habit. */
export const tempts = (coach: LessonCoach, { about }: MadeQuestion, habit: Habit): boolean =>
  ("options" in about ? about.options : about.typed).some((m) => m && mistakeOf(coach, m.mistake)?.habit === habit);

/** The problem with this id, made once more. Null when its idea is gone, as after a change to the course. */
export function remade(coach: LessonCoach, id: string | undefined): MadeQuestion | null {
  const made = id ? readMade(id) : null;
  if (made?.lesson !== coach.lesson || !coach.ideas.some((i) => i.id === made.idea)) return null;
  try {
    return make(coach, made.idea, made.level, made.seed);
  } catch {
    return null;
  }
}

/** Problems to draw before the most different one is taken. */
const DRAWN = 14;
interface Want {
  idea: string;
  level: Level;
  /** Fingerprints of those that were seen. */
  seen: readonly number[];
  /** The latest ones, by their ids. */
  last?: readonly string[];
  /** Only problems where this habit can lead astray. */
  habit?: Habit;
}
/**
 * A problem that this learner has not had yet. An idea without numbers has only a few situations: when all were seen, the one that is
 * least like the latest ones is taken, so nobody is left without a problem and nobody gets the same one twice in a row. Null only when
 * the idea cannot make any.
 */
export function fresh(coach: LessonCoach, { idea, level, seen, last = [], habit }: Want, random: () => number = Math.random): MadeQuestion | null {
  const before = last.flatMap((id) => remade(coach, id) ?? []);
  const again = new Set(before.map(({ step }) => step.question));
  const good: MadeQuestion[] = [], spare: MadeQuestion[] = [];
  for (let i = 0; i < 90 && good.length < DRAWN; i++) {
    let q: MadeQuestion;
    // Numbers that come out badly are drawn again.
    try {
      q = make(coach, idea, level, seedFrom(random));
    } catch {
      continue;
    }
    if (again.has(q.step.question) || (habit && !tempts(coach, q, habit))) continue;
    (seen.includes(markOf(q.step)) ? spare : good).push(q);
  }
  const least = (list: MadeQuestion[]) => list.map((q) => [likest(q, before), q] as const).sort((a, b) => a[0] - b[0])[0]?.[1];
  const found = least(good) ?? least(spare);
  if (found || habit) return found ?? null;
  // Every situation of this level is among the latest ones, or there is none. Then a neighbor level helps out.
  const near = ([1, 2, 3] as Level[]).filter((l) => l !== level && last.length > 0).sort((a, b) => Math.abs(a - level) - Math.abs(b - level));
  for (const other of near) {
    const q = fresh(coach, { idea, level: other, seen, last: last.slice(-1) }, random);
    if (q) return q;
  }
  return null;
}

/** Puts the next new problem on the page of an idea. When none can be made, the climb stays open and the page says so. */
export function put(m: Memory, coach: LessonCoach, key: string, level: Level, random?: () => number): Memory {
  const climb = m.climbs[key];
  const q = fresh(coach, { idea: key.split(".")[1], level, seen: climb?.seen ?? [], last: climb?.last }, random);
  return q ? serve(m, key, q.id, markOf(q.step)) : m;
}
/** Opens the climb of an idea: goes on where they were today, or begins a new one with its first problem. */
export function begin(m: Memory, coach: LessonCoach, key: string, want: { goal: Level; knew: boolean; from?: string }, today: number, random?: () => number): Memory {
  const next = openClimb(m, key, want, today), climb = next.climbs[key];
  if (climb.stage !== "work" || remade(coach, climb.now?.id)) return next;
  const { memory, level } = onward(next, key, today);
  return memory.climbs[key].stage === "work" ? put(memory, coach, key, level ?? climb.start, random) : memory;
}

/** The mistake behind both of the last two misses on this idea, when it was the same one. */
export function sameTwice({ slips }: Memory, coach: LessonCoach, key: string): Mistake | undefined {
  const [a, b] = slips.filter((s) => s.idea && ideaKey(s.lesson, s.idea) === key).slice(-2).reverse();
  return a?.mistake && a.mistake === b?.mistake && a.said !== "no" ? mistakeOf(coach, a.mistake) : undefined;
}

/** More alike than this, two problems are the same story with other numbers. */
const ONE_STORY = 0.75;
interface Return {
  idea: string;
  level: Level;
  /** Fingerprints of those that were seen, and the ids of the latest ones. */
  seen?: readonly number[];
  last?: readonly string[];
}
/**
 * The new problem that brings a repaired idea back. It stays the same all day, so a page that is opened again does not change. Someone who
 * meets the same story each time learns the story and not the idea. So where this level has only that one, the level below helps out.
 */
export function returning(coach: LessonCoach, { idea, level, seen = [], last = [] }: Return, today: number): MadeQuestion | null {
  const before = last.flatMap((id) => remade(coach, id) ?? []).slice(-3);
  const least = (at: Level) => {
    const drawn = Array.from({ length: 40 }, (_, i) => remade(coach, madeId(coach.lesson, idea, at, 1 + mark(`${coach.lesson}.${idea} ${at} ${today} ${i}`, 899_999_998)))).filter((q) => q !== null);
    const unseen = drawn.filter((q) => !seen.includes(markOf(q.step)));
    return (unseen.length > 0 ? unseen : drawn).map((q) => [likest(q, before), q] as const).sort((a, b) => a[0] - b[0])[0]?.[1] ?? null;
  };
  const here = least(level), latest = before.at(-1);
  // Only the very last story counts here. Otherwise the easier level would come back every time.
  const again = (q: MadeQuestion) => (latest ? alike(q.step, latest.step) : 0);
  const below = here && level > 1 && again(here) > ONE_STORY ? least((level - 1) as Level) : undefined;
  return below && again(below) < again(here!) ? below : here;
}

/** How many problems a set against a habit has. */
export const SET = 5;
export interface Spot { coach: LessonCoach; idea: string; level: Level }
/**
 * A short set over the ideas where a habit bit, one after the other, from easier to harder. Where an idea has no trap for this habit at
 * one level, another level is tried, and then the other ideas. Only when there are too few are problems without the trap taken.
 */
export function habitSet(where: readonly Spot[], habit: Habit, random: () => number = Math.random): MadeQuestion[] {
  const set: { q: MadeQuestion; level: Level }[] = [], seen: number[] = [];
  const take = (q: MadeQuestion) => {
    set.push({ q, level: q.about.level });
    seen.push(markOf(q.step));
  };
  const lastOf = (coach: LessonCoach, idea: string) => set.filter(({ q }) => readMade(q.id)?.lesson === coach.lesson && q.about.idea === idea).map(({ q }) => q.id);
  for (const only of [habit, undefined]) {
    for (let round = 0; set.length < SET && round < SET; round++) {
      for (const { coach, idea, level } of where) {
        // The first time around it is one level lower, so the habit can be watched before the problem itself gets hard.
        const levels = [round ? level : level - 1, level, level + 1, level - 1].filter((l, i, all) => l >= 1 && l <= 3 && all.indexOf(l) === i) as Level[];
        const q = levels.map((at) => (set.length < SET ? fresh(coach, { idea, level: at, seen, last: lastOf(coach, idea), habit: only }, random) : null)).find((q) => q && !seen.includes(markOf(q.step)));
        if (q) take(q);
      }
    }
  }
  return set.toSorted((a, b) => a.level - b.level).map(({ q }) => q);
}

/** Endless problems: which lessons take part, and which new problem comes next. No screen code here. */
import { make } from "@/lib/coach/build";
import { readMade } from "@/lib/coach/id";
import { random, type Random } from "@/lib/coach/random";
import type { LessonCoach, Level, MadeQuestion } from "@/lib/coach/types";
import type { Run, Turn } from "./log";

/** Problems in one round. About a quarter of an hour, and a good place to stop. */
export const ROUND = 10;
/** Lessons in one round. Each is a file of its own, and more than this would not come back often enough to practice anything. */
export const HANDFUL = 4;

/** What someone wants to practice. The address holds it. */
export interface Want {
  /** "done" for all finished lessons, "part-2" for a part of the course, or lessons by their address, with commas between them. */
  from: string;
  /** One idea of one lesson, or empty for all of them. */
  idea: string;
  /** Null when the level should follow how it goes. */
  level: Level | null;
}

export function readWant(query: URLSearchParams): Want {
  const [from, idea, level] = [query.get("from") ?? "", query.get("idea") ?? "", Number(query.get("level"))];
  return {
    from: /^[a-z0-9-]+(,[a-z0-9-]+)*$/.test(from) && from.length < 300 ? from : "",
    idea: /^[a-z0-9-]{1,80}$/.test(idea) ? idea : "",
    level: level === 1 || level === 2 || level === 3 ? level : null,
  };
}
export const wantQuery = ({ from, idea, level }: Want): string => new URLSearchParams([["from", from], ...(idea ? [["idea", idea]] : []), ...(level ? [["level", String(level)]] : [])]).toString().replaceAll("%2C", ",");
export const wantHref = (want: Want): string => `/practice/problems?${wantQuery(want)}`;

/** Whether a round was begun and not finished. A first problem that nobody has touched is no beginning. */
export const isUnderWay = (run: Run | undefined): run is Run => run !== undefined && run.done.length < ROUND && (run.done.length > 0 || run.now !== undefined);

/** The lessons that are meant, only those that can make problems. */
export function lessonsOf(from: string, parts: readonly (readonly string[])[], done: readonly string[], ready: (slug: string) => boolean): string[] {
  const all = parts.flat(), part = /^part-(\d)$/.exec(from);
  const wanted = from === "done" ? all.filter((slug) => done.includes(slug)) : part ? (parts[Number(part[1]) - 1] ?? []) : from.split(",").filter((slug) => all.includes(slug));
  return wanted.filter(ready);
}

/** The lessons for one round, others than in the round before as far as there are any. */
export function handful(lessons: readonly string[], before: readonly string[], r: Random): string[] {
  const fresh = r.shuffle(lessons.filter((slug) => !before.includes(slug))), rest = r.shuffle(lessons.filter((slug) => before.includes(slug)));
  return [...fresh, ...rest].slice(0, HANDFUL);
}

/** Two right on the first answer make it harder, a miss makes it easier. */
export function levelAfter(level: Level, done: readonly Turn[]): Level {
  const [before, last] = [done.at(-2), done.at(-1)];
  if (!last || last.help) return level;
  const at = (turn: Turn) => readMade(turn.id)?.level;
  if (!last.ok) return Math.max(1, level - 1) as Level;
  return before?.ok && !before.help && at(before) === level && at(last) === level ? (Math.min(3, level + 1) as Level) : level;
}

/** A short mark of a question's text, to know it again. */
export function markOf(text: string): string {
  let hash = 2166136261;
  for (const char of text) hash = Math.imul(hash ^ char.codePointAt(0)!, 16777619);
  return (hash >>> 0).toString(36);
}

export const newSeed = (luck: () => number = Math.random): number => 1 + Math.floor(luck() * 999_999_998);

/** An idea of a loaded lesson, and how long ago it was asked in this round. */
interface Choice { coach: LessonCoach; idea: string; ago: number; lessonAgo: number }

/**
 * The next problem. Lessons take turns, and inside a lesson its ideas do, so nobody can know from the last problem which idea this one
 * needs. A question that was asked lately is drawn again with other numbers or another situation.
 */
export function nextProblem(coaches: readonly LessonCoach[], want: Pick<Want, "idea">, level: Level, done: readonly Turn[], asked: readonly string[], seed: number): MadeQuestion | null {
  const r = random(seed), past = done.map(({ id }) => readMade(id)).filter((m) => m !== null);
  const ago = (same: (m: (typeof past)[number]) => boolean) => { const at = past.findLastIndex(same); return at < 0 ? Infinity : past.length - at; };
  const choices: Choice[] = r.shuffle(coaches.flatMap((coach) => coach.ideas.filter(({ id }) => !want.idea || id === want.idea).map(({ id }) => ({
    coach, idea: id, ago: ago((m) => m.lesson === coach.lesson && m.idea === id), lessonAgo: ago((m) => m.lesson === coach.lesson),
  })))).sort((a, b) => (b.lessonAgo === a.lessonAgo ? 0 : b.lessonAgo - a.lessonAgo) || (b.ago === a.ago ? 0 : b.ago - a.ago));
  let spare: MadeQuestion | null = null;
  for (const { coach, idea } of choices) {
    for (let i = 0; i < 10; i++) {
      try {
        const made = make(coach, idea, level, r.int(1, 999_999_999));
        if (!asked.includes(markOf(made.step.question))) return made;
        spare ??= made;
      } catch { /* those numbers did not work out: draw again */ }
    }
  }
  // Everything was asked lately. Then an old one is better than none.
  return spare;
}

/** A problem again from its id. Null when its lesson has changed so much that it is gone. */
export function remake(coaches: readonly LessonCoach[], id: string): MadeQuestion | null {
  const made = readMade(id), coach = coaches.find(({ lesson }) => lesson === made?.lesson);
  if (!made || !coach) return null;
  try { return make(coach, made.idea, made.level, made.seed); } catch { return null; }
}

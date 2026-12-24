/** What wrong answers in different lessons have in common. Honest about small numbers. No screen code here. */
import type { Habit, Level } from "@/lib/coach/types";
import { ideaKey, type Slip } from "./coach-memory";
import { dayOf } from "./review";

/** Only recent misses count, so that an old habit does not follow anyone around. */
const DAYS = 60;
const LATEST = 60;
/** Fewer known reasons than this say nothing about a person. */
export const LEAST = 4;

interface HabitCount {
  habit: Habit;
  count: number;
  /** In how many different lessons. */
  lessons: number;
  /** The newest first. */
  slips: Slip[];
}
export interface Common {
  /** Recent misses, and how many of them have a known reason. */
  misses: number;
  known: number;
  /** Every habit that was seen, the most frequent first. */
  habits: HabitCount[];
  /** few: too early to say. clear: one habit stands out. hint: it may. mixed: none does. */
  verdict: "few" | "clear" | "hint" | "mixed";
}

const slipDay = ({ when }: Slip) => dayOf(new Date(when));
const nameOf = ({ lesson, id }: Slip) => `${lesson} ${id}`;

export function inCommon(slips: readonly Slip[], today: number): Common {
  const recent = new Map<string, Slip>();
  // A question that was missed twice is one example, and its newest miss counts.
  for (const s of slips.filter((s) => slipDay(s) > today - DAYS).slice(-LATEST)) {
    recent.delete(nameOf(s));
    recent.set(nameOf(s), s);
  }
  const all = [...recent.values()].reverse(), known = all.filter((s) => s.habit && s.said !== "no");
  const by = new Map<Habit, Slip[]>();
  for (const s of known) by.set(s.habit!, [...(by.get(s.habit!) ?? []), s]);
  const habits = [...by]
    .map(([habit, list]) => ({ habit, count: list.length, lessons: new Set(list.map((s) => s.lesson)).size, slips: list }))
    .sort((a, b) => b.count - a.count || b.lessons - a.lessons || b.slips[0].when - a.slips[0].when);
  const [first, second] = habits, share = first ? first.count / known.length : 0, ahead = first ? first.count - (second?.count ?? 0) : 0;
  const verdict = known.length < LEAST ? "few" : first.count >= 5 && share >= 0.35 && ahead >= 2 ? "clear" : first.count >= 3 && share >= 0.3 ? "hint" : "mixed";
  return { misses: all.length, known: known.length, habits, verdict };
}

/** Coaches to load for one set, and no more. */
const PLACES = 4;
/** The ideas where a habit bit, the most often and then the most recent first, each at the level it was missed at. */
export function whereItBit(slips: readonly Slip[], habit: Habit, hasCoach: (lesson: string) => boolean): { lesson: string; idea: string; level: Level }[] {
  const found = new Map<string, { lesson: string; idea: string; level: Level; count: number }>();
  for (const { lesson, idea, level = 2, ...s } of slips.toReversed()) {
    if (s.habit !== habit || s.said === "no" || !idea || !hasCoach(lesson)) continue;
    const key = ideaKey(lesson, idea), old = found.get(key);
    if (old) old.count++;
    else found.set(key, { lesson, idea, level, count: 1 });
  }
  return [...found.values()].sort((a, b) => b.count - a.count).slice(0, PLACES).map(({ lesson, idea, level }) => ({ lesson, idea, level }));
}

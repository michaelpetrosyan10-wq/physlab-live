"use client";

/** Repaired ideas come back in the review as new problems. */
import { changeCards, readToday } from "@/components/lessons/progress";
import type { Item } from "@/components/lessons/spare";
import { hasCoach } from "@/lib/coach";
import { returning } from "@/lib/study/coach-make";
import { ideaKey } from "@/lib/study/coach-memory";
import { readIdeaCard } from "@/lib/study/review";
import { fetchAsked, fetchCoach } from "./load";
import { memoryNow } from "./store";

const without = (name: string) => changeCards((cards) => Object.fromEntries(Object.entries(cards).filter(([other]) => other !== name)));

/** One new problem for each of these cards. An idea whose coach does not arrive simply waits. */
export async function returningItems(names: readonly string[]): Promise<Item[]> {
  const items = await Promise.all(names.map(async (name): Promise<Item | null> => {
    const card = readIdeaCard(name);
    if (!card) return null;
    const [coach, file] = await Promise.all([fetchCoach(card.lesson), fetchAsked(card.lesson)]);
    // The course has changed, and this idea is no longer in it.
    if (coach ? !coach.ideas.some(({ id }) => id === card.idea) : !hasCoach(card.lesson)) without(name);
    const key = ideaKey(card.lesson, card.idea), { repairs, climbs } = memoryNow();
    const { level = 2, last } = repairs[key] ?? {}, climb = climbs[key];
    const made = coach && returning(coach, { idea: card.idea, level, seen: climb?.seen, last: [...(climb?.last ?? []), ...(last ? [last] : [])] }, readToday());
    return made && file ? { slug: name, title: file.title, key: made.id, step: made.step } : null;
  }));
  return items.filter((item) => item !== null);
}

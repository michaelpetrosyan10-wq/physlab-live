import { isDue, type Cards } from "./review";

/**
 * What can honestly be said about a lesson. Reading it once is "done". It is
 * "firm" only when its questions were still answered right in the review a
 * week after the one before, and "due" when it is time to check again.
 */
export type Standing = "new" | "begun" | "done" | "due" | "firm";

/** Reviews passed, after a day, three days and a week, before a lesson counts as firm. */
const FIRM = 3;

export interface Known {
  done: readonly string[];
  /** Lessons that were begun, finished or not. */
  started: readonly string[];
  cards: Cards;
  today: number;
}

export function standingOf(slug: string, { done, started, cards, today }: Known): Standing {
  if (!done.includes(slug)) return started.includes(slug) ? "begun" : "new";
  const card = cards[slug];
  return isDue(card, today) ? "due" : (card?.level ?? 0) >= FIRM ? "firm" : "done";
}

/** How many of these lessons stand where. */
export function tally(slugs: readonly string[], known: Known): Record<Standing, number> {
  const count: Record<Standing, number> = { new: 0, begun: 0, done: 0, due: 0, firm: 0 };
  for (const slug of slugs) count[standingOf(slug, known)] += 1;
  return count;
}

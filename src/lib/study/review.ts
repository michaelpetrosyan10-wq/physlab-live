/** Days between one review of a lesson and the next: a day, three days, a week, three weeks. */
export const GAPS = [1, 3, 7, 21];
/** Questions in one review. About five minutes. */
export const REVIEW_SIZE = 8;
/** More than this from one lesson would no longer be mixed. */
const PER_LESSON = 3;

/** What this browser remembers about one lesson. */
export interface Card {
  /** Reviews passed so far, 0 to 4. */
  level: number;
  /** The day of the next review. Null before the lesson is finished, and after the last review. */
  due: number | null;
  /** Keys of questions answered wrong. They come first next time. */
  missed: string[];
}
export type Cards = Readonly<Record<string, Card>>;

/** The day by the learner's own calendar, as a number that grows by one each midnight. */
export const dayOf = (now: Date): number => Math.floor((now.getTime() - now.getTimezoneOffset() * 60_000) / 86_400_000);

const isCard = (value: unknown): value is Card => {
  const { level, due, missed } = (value ?? {}) as Partial<Card>;
  return Number.isInteger(level) && level! >= 0 && level! <= GAPS.length && (due === null || Number.isInteger(due)) &&
    Array.isArray(missed) && missed.every((key) => typeof key === "string");
};

/** The stored cards, without anything damaged. */
export function parseCards(stored: string): Cards {
  try {
    const all: unknown = JSON.parse(stored || "{}");
    if (typeof all !== "object" || all === null || Array.isArray(all)) return {};
    return Object.fromEntries(Object.entries(all).filter((entry): entry is [string, Card] => isCard(entry[1])));
  } catch {
    return {};
  }
}

const NEW: Card = { level: 0, due: null, missed: [] };
const without = (keys: string[], key: string) => keys.filter((k) => k !== key);

/**
 * Lessons finished before reviews existed have no card. They are ready for a
 * first review now. So are those due further off than any gap: they were
 * written down while the clock of the device was wrong. (One day more can come
 * from a journey to the west.)
 */
export function withFinished(cards: Cards, done: readonly string[], today: number): Cards {
  const isLost = ({ level, due }: Card) => (due === null ? level === 0 : due > today + GAPS.at(-1)! + 1);
  const missing = done.filter((slug) => !cards[slug] || isLost(cards[slug]));
  if (missing.length === 0) return cards;
  return { ...cards, ...Object.fromEntries(missing.map((slug) => [slug, { ...(cards[slug] ?? NEW), due: today }])) };
}

/** The lesson was just finished, for the first time or again. */
export function finished(cards: Cards, slug: string, today: number): Cards {
  const card = cards[slug] ?? NEW;
  if (card.level === GAPS.length) return cards;
  // Reading a lesson again is worth more than a review, so a review that was due can wait a day.
  return { ...cards, [slug]: { ...card, due: Math.max(card.due ?? 0, today + GAPS[0]) } };
}

/**
 * A wrong first answer: this question returns, and a finished lesson returns
 * tomorrow. When that goes well, its next gap is one shorter than the gap that
 * was too long. More wrong answers on the same day change nothing further.
 */
export function missed(cards: Cards, slug: string, key: string, today: number): Cards {
  const card = cards[slug] ?? NEW;
  const begun = card.due !== null || card.level > 0;
  const tomorrow = today + GAPS[0];
  return {
    ...cards,
    [slug]: { level: card.due === tomorrow ? card.level : Math.max(0, card.level - 2), due: begun ? tomorrow : null, missed: [...without(card.missed, key), key] },
  };
}

/**
 * A right first answer. The lesson moves on to its next, longer gap only when
 * `complete` says that this was its last question in the review, all were
 * right, and the review was due. Answering early shows little.
 */
export function remembered(cards: Cards, slug: string, key: string, today: number, complete = true): Cards {
  const card = cards[slug];
  if (!card) return cards;
  const rest = { ...card, missed: without(card.missed, key) };
  if (!complete || !isDue(card, today)) return { ...cards, [slug]: rest };
  const level = card.level + 1;
  return { ...cards, [slug]: { ...rest, level, due: level < GAPS.length ? today + GAPS[level] : null } };
}

/** A question answered for practice, outside a review. It tells something only about a lesson that has a card. */
export const practiced = (cards: Cards, slug: string, key: string, right: boolean, today: number): Cards =>
  !cards[slug] ? cards : right ? remembered(cards, slug, key, today, false) : missed(cards, slug, key, today);

export const isDue = (card: Card | undefined, today: number): boolean => card !== undefined && card.due !== null && card.due <= today;

/** The lessons to review today: first those with a wrong answer, then the newest in memory, then the longest waiting. */
export function dueLessons(cards: Cards, today: number): string[] {
  return Object.keys(cards)
    .filter((slug) => isDue(cards[slug], today))
    .sort((a, b) => {
      const [x, y] = [cards[a], cards[b]];
      return Number(y.missed.length > 0) - Number(x.missed.length > 0) || x.level - y.level || x.due! - y.due!;
    });
}

/** The next day on which something is due, or null. */
export function nextDue(cards: Cards): number | null {
  const days = Object.values(cards).flatMap(({ due }) => (due === null ? [] : [due]));
  return days.length ? Math.min(...days) : null;
}

/** A day to come, in words. */
export const dayInWords = (day: number, today: number): string => (day <= today ? "today" : day === today + 1 ? "tomorrow" : `in ${day - today} days`);

/**
 * An idea that was repaired with new problems has a card of its own beside those
 * of the lessons, and comes back after the same gaps, each time as a new problem.
 */
const IDEA = "new:";
export const ideaCard = (lesson: string, idea: string): string => `${IDEA}${lesson}.${idea}`;
/** The lesson and the idea of such a card, or null for the card of a lesson. */
export function readIdeaCard(name: string): { lesson: string; idea: string } | null {
  const [lesson, idea] = name.startsWith(IDEA) ? name.slice(IDEA.length).split(".") : [];
  return lesson && idea ? { lesson, idea } : null;
}
export const repaired = (cards: Cards, name: string, today: number): Cards => ({ ...cards, [name]: { level: 0, due: today + GAPS[0], missed: [] } });
/** At most this many ideas in one review. Each brings one problem, and what is needed to make it has to be fetched. */
const IDEAS_AT_ONCE = 3;

/** How many questions to take from each lesson, so that a review has about eight. */
export function share(slugs: readonly string[], size = REVIEW_SIZE): [slug: string, count: number][] {
  const ideas = slugs.filter(readIdeaCard).slice(0, IDEAS_AT_ONCE);
  if (ideas.length > 0) return [...share(slugs.filter((name) => !readIdeaCard(name)), size - ideas.length), ...ideas.map((name): [string, number] => [name, 1])];
  const lessons = slugs.slice(0, size);
  const each = Math.min(PER_LESSON, Math.floor(size / Math.max(1, lessons.length)));
  const extra = each < PER_LESSON ? size - each * lessons.length : 0;
  return lessons.map((slug, i) => [slug, each + (i < extra ? 1 : 0)]);
}

/** Which of a lesson's questions to ask: missed ones first, then others in turn, so that a new review brings new questions. */
export function choose(keys: readonly string[], card: Card | undefined, count: number): string[] {
  if (keys.length === 0) return [];
  const { level, missed: wrong } = card ?? NEW;
  const start = (level * 2) % keys.length;
  const inTurn = [...keys.slice(start), ...keys.slice(0, start)];
  return [...new Set([...wrong.filter((key) => keys.includes(key)), ...inTurn])].slice(0, count);
}

/** One from each lesson in turn, so that the learner must first see which idea a question is about. */
export function mix<T>(groups: readonly (readonly T[])[]): T[] {
  const longest = Math.max(0, ...groups.map((group) => group.length));
  return Array.from({ length: longest }, (_, i) => groups.flatMap((group) => group.slice(i, i + 1))).flat();
}

/**
 * Lessons to ask about before a new one, at most three: those it builds on,
 * the ones due for review first, and then anything else that is due. Only
 * finished lessons, and none finished today: that is still fresh.
 */
export function warmUp(buildsOn: readonly string[], cards: Cards, today: number): string[] {
  const settled = (slug: string) => {
    const card = cards[slug];
    return card !== undefined && (card.level > 0 || (card.due !== null && card.due <= today));
  };
  const near = buildsOn.filter(settled);
  const due = near.filter((slug) => isDue(cards[slug], today));
  return [...new Set([...due, ...near, ...dueLessons(cards, today).filter((name) => !readIdeaCard(name))])].slice(0, 3);
}

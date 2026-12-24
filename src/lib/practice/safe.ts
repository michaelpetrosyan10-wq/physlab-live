/**
 * "Keep my progress safe": everything a learner has done, in one file, and two copies of it joined into one. Joining never throws anything
 * away: what only one copy knows stays, and where both know something the newer one wins. No screen code here.
 */
import { EMPTY as NO_MEMORY, MOST as LIMITS, parseMemory, type Memory, type Talk } from "@/lib/study/coach-memory";
import { isPlace, type Place } from "@/lib/study/place";
import { dayOf, GAPS, parseCards, type Card, type Cards } from "@/lib/study/review";
import { EMPTY as NO_LOG, hasPracticed, joinLogs, readLog, type Log } from "./log";

/** Where each lesson was left, the latest last. "*" stands where a lesson was finished: what comes after it was begun later. */
type Places = Record<string, Place | true>;
const FINISH = "*";

/** Everything this site keeps about what someone has learned. */
export interface Work {
  /** Finished lessons, the latest last. */
  done: string[];
  places: Places;
  /** The deeper parts that were opened, by lesson. */
  deeper: Record<string, string[]>;
  cards: Cards;
  /** "main" or "all", or empty when nobody has chosen. */
  road: string;
  coach: Memory;
  practice: Log;
}
export const NOTHING: Work = { done: [], places: {}, deeper: {}, cards: {}, road: "", coach: NO_MEMORY, practice: NO_LOG };

/** Where each part of the work is stored in the browser. A test makes sure that nothing new is forgotten here. */
export const KEYS: Record<keyof Work, string> = {
  done: "physlab:lessons-done", places: "physlab:lesson-steps", deeper: "physlab:deeper", cards: "physlab:review", road: "physlab:road", coach: "physlab:coach", practice: "physlab:practice",
};
/** What is stored too and is not anybody's work: the colors of the page, and the class rooms of a teacher. */
export const NOT_WORK = ["physlab:theme"];

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const parse = (text: string): unknown => { try { return JSON.parse(text || "null"); } catch { return null; } };

/** Reads the parts, each as it stands in the browser, and keeps only what makes sense. `course` are the lessons there are, by address. */
export function readWork(stored: Partial<Record<keyof Work, unknown>>, course: readonly string[], now: number): Work {
  const known = (slug: string) => course.includes(slug);
  const { done, places, deeper } = stored;
  return {
    done: [...new Set(Array.isArray(done) ? done.filter((slug): slug is string => typeof slug === "string" && known(slug)) : [])],
    places: Object.fromEntries(Object.entries(isObject(places) ? places : {}).flatMap(([slug, place]): [string, Place | true][] => (slug === FINISH ? [[slug, true]] : known(slug) && isPlace(place) ? [[slug, place]] : []))),
    deeper: Object.fromEntries(Object.entries(isObject(deeper) ? deeper : {}).flatMap(([slug, keys]) => (known(slug) && Array.isArray(keys) ? [[slug, keys.filter((k): k is string => typeof k === "string")]] : []))),
    // A card belongs to a lesson or to one idea of it.
    cards: Object.fromEntries(Object.entries(parseCards(JSON.stringify(stored.cards ?? {}))).filter(([key]) => key.split(/[.:]/).some(known))),
    road: stored.road === "main" || stored.road === "all" ? stored.road : "",
    coach: parseMemory(JSON.stringify(stored.coach ?? null), now),
    practice: readLog(stored.practice, now),
  };
}
/** The same from the texts in the browser's store. */
export const fromStore = (read: (key: string) => string, course: readonly string[], now: number): Work =>
  readWork(Object.fromEntries(Object.entries(KEYS).map(([part, key]) => [part, part === "road" ? read(key) : parse(read(key))])), course, now);
/** What to write into the store for each key. Empty means that the key goes. */
export const toStore = (work: Work): [key: string, text: string][] =>
  (Object.keys(KEYS) as (keyof Work)[]).map((part) => {
    const value = work[part], empty = typeof value === "string" ? value === "" : JSON.stringify(value) === JSON.stringify(NOTHING[part]);
    return [KEYS[part], empty ? "" : typeof value === "string" ? value : JSON.stringify(value)];
  });

/* ---- The file ---- */

const SITE = "physlab-live";
export const toFile = (work: Work, now: number): string =>
  JSON.stringify({ site: SITE, version: 1, savedAt: now, about: "What you have done in the lessons and in the practice room of PhysLab Live. To get it back, open the page Practice room, Keep my progress safe, and choose this file.", work: { ...work, practice: { ...work.practice, saved: now } } }, null, 1);
export function fileName(now: number): string {
  const d = new Date(now), two = (n: number) => String(n).padStart(2, "0");
  return `physlab-progress-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}.json`;
}

export const BIGGEST = 8_000_000;
export type Read = { ok: true; work: Work; savedAt: number | null } | { ok: false; problem: string };
const no = (problem: string): Read => ({ ok: false, problem: `${problem} Nothing was changed.` });
const NAMED = "The right one has a name that begins with physlab-progress and ends with .json.";

/** Reads a file, or says kindly what is wrong with it. */
export function fromFile(text: string, course: readonly string[], now: number): Read {
  const plain = text.replace(/^\uFEFF/, "").trim();
  if (!plain) return no("That file is empty.");
  const raw = parse(plain);
  if (raw === null) return no(plain.includes(`"${SITE}"`) ? "That file is from this site, but a part of it is missing, so it cannot be read. Save it once more on the other device and try again." : `That is not a file from this site. ${NAMED}`);
  if (!isObject(raw) || raw.site !== SITE || !isObject(raw.work)) return no(`That is not a file from this site. ${NAMED}`);
  if (typeof raw.version === "number" && raw.version > 1) return no("That file comes from a newer version of this site. Load this page again and then try once more.");
  const work = readWork(raw.work, course, now);
  if (!hasWork(work)) return no("That file is from this site, but there is nothing in it yet.");
  return { ok: true, work, savedAt: typeof raw.savedAt === "number" && raw.savedAt > 0 ? Math.min(now, raw.savedAt) : null };
}

/* ---- Joining ---- */

const merge = <T>(a: Readonly<Record<string, T>>, b: Readonly<Record<string, T>>, both: (a: T, b: T, key: string) => T): Record<string, T> =>
  Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((k) => [k, !Object.hasOwn(a, k) ? b[k] : !Object.hasOwn(b, k) ? a[k] : both(a[k], b[k], k)]));

/** The first and the last day on which a card can have been written. It holds no date itself: only when it is due, and that was set a day before, or one gap. */
const written = ({ level, due }: Card): [number, number] => (due === null ? [-Infinity, Infinity] : [due - GAPS[Math.min(level, GAPS.length - 1)], due - GAPS[0]]);
function joinCard(a: Card, b: Card): Card {
  const missed = [...new Set([...a.missed, ...b.missed])];
  const [x, y] = [written(a), written(b)];
  // All reviews passed comes only after the one before it, and a miss takes two levels away again.
  const over = (one: Card, other: Card) => one.level === GAPS.length && one.due === null && other.level === GAPS.length - 1;
  const first = over(a, b) || (!over(b, a) && (x[0] > y[1] || (y[0] <= x[1] && (a.due ?? Infinity) <= (b.due ?? Infinity))));
  // When nothing tells which one is newer, the sooner review is the safe one.
  return { ...(first ? a : b), missed };
}

/** The last day something was done, as far as anything tells. */
export function lastDay(w: Work): number {
  const days = [...w.coach.slips, ...w.coach.talks, ...Object.values(w.coach.said), ...[w.practice.sizes, w.practice.beliefs, w.practice.cannot, w.practice.said].flatMap((all) => Object.values(all ?? {}))].map(({ when }) => dayOf(new Date(when)));
  return Math.max(0, ...Object.values(w.cards).map((card) => (card.due === null ? 0 : written(card)[0])), ...Object.values(w.coach.climbs).map(({ day }) => day), ...days);
}

/** A place in a lesson, unless the other copy has finished that lesson and knows of no new beginning. */
function joinPlaces(older: Work, newer: Work): Places {
  const from = (mine: Work, other: Work) => Object.entries(mine.places).filter(([slug]) => slug === FINISH || other.places[slug] || mine.done.includes(slug) || !other.done.includes(slug));
  const [a, b] = [from(older, newer), from(newer, older)], first = Object.fromEntries(a);
  // The newer ones go last, and with them the mark of the last finish.
  const later = b.map(([slug, place]): [string, Place | true] => {
    const old = first[slug];
    return [slug, isPlace(old) && isPlace(place) && old[1] === place[1] && old[0] > place[0] ? old : place];
  });
  return Object.fromEntries([...a.filter(([slug]) => !newer.places[slug]), ...later]);
}

const alike = (a: Pick<Talk, "id" | "lesson" | "given">, b: Pick<Talk, "id" | "lesson" | "given">) => a.id === b.id && a.lesson === b.lesson && a.given === b.given;
function joinMemory(older: Memory, newer: Memory): Memory {
  const slips = [...newer.slips];
  for (const s of older.slips) {
    const at = slips.findIndex((t) => alike(s, t) && s.when === t.when);
    if (at < 0) slips.push(s);
    // What was found out about a miss, or said about it, is kept from either side.
    else if (!slips[at].said && (s.said || !slips[at].idea)) slips[at] = { ...slips[at], ...s };
  }
  const talks = [...newer.talks];
  for (const t of older.talks) {
    const at = talks.findIndex((u) => alike(t, u));
    if (at < 0) talks.push(t);
    else if (t.when > talks[at].when) talks[at] = t;
  }
  const limit = <T>(all: Record<string, T>, most: number) => Object.fromEntries(Object.entries(all).slice(-most));
  const round = (older.round?.day ?? 0) > (newer.round?.day ?? 0) ? older.round : (newer.round ?? older.round);
  return {
    ...older, ...newer,
    slips: slips.sort((a, b) => a.when - b.when).slice(-LIMITS.slips), talks: talks.sort((a, b) => b.when - a.when).slice(0, LIMITS.talks),
    climbs: limit(merge(older.climbs, newer.climbs, (x, y) => (x.day > y.day || (x.day === y.day && x.done.length > y.done.length) ? x : y)), LIMITS.climbs),
    said: limit(merge(older.said, newer.said, (x, y) => { const [last, first] = x.when > y.when ? [x, y] : [y, x]; return last.text.trim() || !first.text.trim() ? last : first; }), LIMITS.said),
    repairs: limit(merge(older.repairs, newer.repairs, (_, y) => y), LIMITS.repairs), ...(round && { round }),
  };
}

/** Two copies as one. `here` is the one on this device: a choice that was made here stays. */
export function join(here: Work, other: Work): Work {
  const [older, newer] = lastDay(other) > lastDay(here) ? [here, other] : [other, here];
  return {
    done: [...older.done.filter((slug) => !newer.done.includes(slug)), ...newer.done],
    places: joinPlaces(older, newer),
    deeper: merge(older.deeper, newer.deeper, (a, b) => [...new Set([...a, ...b])]),
    cards: merge<Card>(older.cards, newer.cards, joinCard),
    road: here.road || other.road, coach: joinMemory(older.coach, newer.coach), practice: joinLogs(here.practice, other.practice),
  };
}

/* ---- What there is ---- */

const begun = (w: Work) => Object.keys(w.places).filter((slug) => slug !== FINISH && !w.done.includes(slug)).length;
const practiced = ({ practice: p }: Work) => [p.sizes, p.beliefs, p.cannot, p.said].reduce((n, all) => n + Object.keys(all ?? {}).length, 0);
export const hasWork = (w: Work): boolean => w.done.length + begun(w) + w.coach.slips.length + Object.keys(w.coach.said).length > 0 || hasPracticed(w.practice);

const count = (n: number, one: string, more = `${one}s`) => `${n.toLocaleString("en-US")} ${n === 1 ? one : more}`;
/** "12 finished lessons, 2 begun, 7 answers you looked back at and 30 exercises from the practice room" */
export function saySize(w: Work): string {
  const parts = [
    w.done.length > 0 && count(w.done.length, "finished lesson"), begun(w) > 0 && `${count(begun(w), "lesson")} begun`,
    w.coach.slips.length > 0 && `${count(w.coach.slips.length, "missed question")} to learn from`, practiced(w) > 0 && `${count(practiced(w), "exercise")} from the practice room`,
  ].filter((part) => part !== false);
  return parts.length === 0 ? "nothing yet" : parts.length === 1 ? parts[0] : `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}`;
}

/** A lot to lose: five lessons are several evenings of work. */
const MUCH = 5;
const MONTH = 30 * 86_400_000;
/** Whether to ask, once and never again, to save everything to a file. Not when it was saved lately. */
export const shouldRemind = (finished: number, log: Log, now: number): boolean => finished >= MUCH && !log.reminded && now - (log.saved ?? 0) > MONTH;

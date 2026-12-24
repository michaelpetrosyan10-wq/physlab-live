import { isPlace, type Place } from "@/lib/study/place";
import { dayOf, parseCards, withFinished, type Cards } from "@/lib/study/review";

/** Which lessons this browser has finished. There are no accounts, so it is only kept here. */
const KEY = "physlab:lessons-done";
/** The step each unfinished lesson was left at, so a long one can be done in several sittings. */
const STEPS_KEY = "physlab:lesson-steps";
const DEEPER_KEY = "physlab:deeper";
const CARDS_KEY = "physlab:review";
const ROAD_KEY = "physlab:road";
const CHANGED = "physlab:progress";

/** The stored list as text, or nothing when there is none or storage is blocked. */
export const readDone = () => readText(KEY);

/** Finished lessons, most recent last. */
export function parseDone(stored: string): string[] {
  const list = parseJson(stored);
  return Array.isArray(list) ? list.filter((slug): slug is string => typeof slug === "string") : [];
}

export function markDone(slug: string) {
  write(KEY, [...parseDone(readDone()).filter((s) => s !== slug), slug]);
  const places = readPlaces();
  delete places[FINISH];
  write(STEPS_KEY, { ...places, [FINISH]: true });
}

/** Where to go on: the first unfinished lesson after the latest one finished, or -1 when all are done. */
export function nextUp(slugs: readonly string[], done: readonly string[]): number {
  const from = slugs.indexOf(done.at(-1) ?? "") + 1;
  const open = (slug: string) => !done.includes(slug);
  const ahead = slugs.findIndex((slug, i) => i >= from && open(slug));
  return ahead >= 0 ? ahead : slugs.findIndex(open);
}

/**
 * The lesson for the main button: one that was begun, the latest first, or else
 * the next one. Whoever only peeked at a much later lesson and has finished
 * another since then is not sent there: `fresh` are those begun after that.
 */
export function goOn(slugs: readonly string[], done: readonly string[], started: readonly string[], fresh = started): number {
  const next = nextUp(slugs, done);
  const begun = started.filter((slug) => slugs.includes(slug) && !done.includes(slug)).find((slug) => fresh.includes(slug) || slugs.indexOf(slug) < next);
  return begun === undefined ? next : slugs.indexOf(begun);
}

/** The same for one road. Once all of it is done, the lessons beside it follow, from the first one on, because each may need those before it. */
export function goOnAlong(road: readonly string[], slugs: readonly string[], done: readonly string[], started: readonly string[], fresh = started): string | undefined {
  const beside = slugs.filter((slug) => !done.includes(slug));
  return road[goOn(road, done, started, fresh)] ?? beside[goOn(beside, [], started, fresh)];
}

/** Where each lesson was left. The latest one stands last. */
type Places = Record<string, Place>;
/** Stands among the places where a lesson was finished: what comes after it was begun later. No lesson has this name. */
const FINISH = "*";

function readPlaces(): Places {
  const stored = readJson(STEPS_KEY);
  return typeof stored === "object" && stored !== null && !Array.isArray(stored) ? (stored as Places) : {};
}

/** Where a lesson was left, or null when it was not begun or is finished. */
export function readPlace(slug: string): Place | null {
  const place: unknown = readPlaces()[slug];
  return isPlace(place) ? place : null;
}

/** The lessons that were begun and not finished, the latest first. */
export function parseStarted(stored: string): string[] {
  const places = parseJson(stored);
  if (typeof places !== "object" || places === null || Array.isArray(places)) return [];
  return Object.entries(places).filter(([, place]) => isPlace(place)).map(([slug]) => slug).reverse();
}
/** Those of them that were begun, or gone on with, since a lesson was last finished. */
export function parseFresh(stored: string): string[] {
  const started = parseStarted(stored);
  const after = Object.keys(parseJson(stored) ?? {}).reverse().indexOf(FINISH);
  return after < 0 ? started : started.slice(0, after);
}
export const readStarted = () => readText(STEPS_KEY);

/** Remembers a step by its own words. The first step and the end need no memory, so they clear it. */
export function savePlace(slug: string, step: number, keys: readonly string[]) {
  const places = readPlaces();
  delete places[slug];
  if (step > 0 && step < keys.length) places[slug] = [step, keys.length, keys[step], keys[step - 1]];
  write(STEPS_KEY, places);
}

/**
 * Runs before the page is painted. It marks the page when this browser knows
 * its reader and something will change for them: on the page of one lesson, or
 * on one about all of them. Should the page's own scripts never arrive, the
 * mark goes after a few seconds anyway. See waits.tsx.
 */
export function waitScript(slug?: string): string {
  const begun = slug ? `${JSON.stringify(slug)} in p` : "Object.keys(p).length>0";
  return `try{var d=document.documentElement,s=localStorage,p=JSON.parse(s.getItem("${STEPS_KEY}")||"{}");
if(/^#at-/.test(location.hash)||(s.getItem("${KEY}")||"[]")!="[]"||${begun}){d.dataset.waits="";setTimeout(function(){delete d.dataset.waits},6000)}}catch(e){}`;
}

/** The deeper parts that were opened, by lesson. */
export const readDeeper = () => readText(DEEPER_KEY);
export function parseDeeper(stored: string): Record<string, string[]> {
  const all = parseJson(stored);
  if (typeof all !== "object" || all === null || Array.isArray(all)) return {};
  return Object.fromEntries(Object.entries(all).filter((entry): entry is [string, string[]] => Array.isArray(entry[1])));
}
export function markDeeper(slug: string, key: string) {
  const all = parseDeeper(readDeeper());
  write(DEEPER_KEY, { ...all, [slug]: [...new Set([...(all[slug] ?? []), key])] });
}

/** The learner's calendar day. It is asked for again whenever progress changes. */
export const readToday = () => dayOf(new Date());

/** What is known about each lesson for reviews. */
export const readCards = () => readText(CARDS_KEY);
/** The cards of today, with every finished lesson in them. */
export const cardsNow = (today = readToday()): Cards => withFinished(parseCards(readCards()), parseDone(readDone()), today);
export function changeCards(change: (cards: Cards, today: number) => Cards) {
  const today = readToday();
  write(CARDS_KEY, change(cardsNow(today), today));
}

/** Which way the learner takes: every lesson, or only the main road. */
export type Road = "all" | "main";
export const readRoad = (): Road => (readText(ROAD_KEY) === "main" ? "main" : "all");
export function saveRoad(road: Road) {
  writeText(ROAD_KEY, road);
}

/** Tells screens in this tab, and other tabs, that something here has changed. A page that was left open may come back on another day. */
export function onProgress(changed: () => void) {
  addEventListener("storage", changed);
  addEventListener(CHANGED, changed);
  document.addEventListener("visibilitychange", changed);
  return () => {
    removeEventListener("storage", changed);
    removeEventListener(CHANGED, changed);
    document.removeEventListener("visibilitychange", changed);
  };
}

function readText(key: string): string {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}
function parseJson(stored: string): unknown {
  try {
    return JSON.parse(stored || "null");
  } catch {
    return null;
  }
}
const readJson = (key: string) => parseJson(readText(key));
const write = (key: string, value: unknown) => writeText(key, JSON.stringify(value));
function writeText(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
    dispatchEvent(new Event(CHANGED));
  } catch {
    // Without storage nothing is remembered, and every lesson still works.
  }
}

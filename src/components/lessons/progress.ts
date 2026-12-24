/** Which lessons this browser has finished. There are no accounts, so it is only kept here. */
const KEY = "physlab:lessons-done";
/** The step each unfinished lesson was left at, so a long one can be done in two sittings. */
const STEPS_KEY = "physlab:lesson-steps";

/** The stored list as text, or nothing when there is none or storage is blocked. */
export function readDone(): string {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

/** Finished lessons, most recent last. */
export function parseDone(stored: string): string[] {
  try {
    const list: unknown = JSON.parse(stored || "[]");
    return Array.isArray(list) ? list.filter((slug): slug is string => typeof slug === "string") : [];
  } catch {
    return [];
  }
}

export function markDone(slug: string) {
  try {
    localStorage.setItem(KEY, JSON.stringify([...parseDone(readDone()).filter((s) => s !== slug), slug]));
  } catch {
    // Without storage the tick on the lesson list is simply not remembered.
  }
}

/** Where to go on: the first unfinished lesson after the latest one finished, or -1 when all are done. */
export function nextUp(slugs: readonly string[], done: readonly string[]): number {
  const from = slugs.indexOf(done.at(-1) ?? "") + 1;
  const open = (slug: string) => !done.includes(slug);
  const ahead = slugs.findIndex((slug, i) => i >= from && open(slug));
  return ahead >= 0 ? ahead : slugs.findIndex(open);
}

/** Where each lesson was left: the step, and how many steps the lesson had then. */
type Places = Record<string, [step: number, total: number]>;

function readPlaces(): Places {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(STEPS_KEY) ?? "{}");
    return typeof stored === "object" && stored !== null && !Array.isArray(stored) ? (stored as Places) : {};
  } catch {
    return {};
  }
}

/** The step to go on from, or 0 to begin. A lesson that has since been rewritten begins again. */
export function readStep(slug: string, total: number): number {
  const place: unknown = readPlaces()[slug];
  if (!Array.isArray(place) || place[1] !== total) return 0;
  const step: unknown = place[0];
  return typeof step === "number" && Number.isInteger(step) && step > 0 && step < total ? step : 0;
}

/** Remembers a step. The first step and the end need no memory, so they clear it. */
export function saveStep(slug: string, step: number, total: number) {
  try {
    const places = readPlaces();
    if (step > 0 && step < total) places[slug] = [step, total];
    else delete places[slug];
    localStorage.setItem(STEPS_KEY, JSON.stringify(places));
  } catch {
    // Without storage the lesson simply starts at the beginning next time.
  }
}

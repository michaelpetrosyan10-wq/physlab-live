import type { Question, SpareFile } from "@/lib/study/questions";
import { choose, mix, share, type Cards } from "@/lib/study/review";

/** One question of a warm-up or a review, and the lesson it comes from. */
export interface Item {
  slug: string;
  /** The lesson's title. */
  title: string;
  key: string;
  step: Question;
}

const files = new Map<string, Promise<SpareFile | null>>();

/** The questions of one lesson, fetched once. Null when that failed; the next call tries again. */
function spareFile(slug: string): Promise<SpareFile | null> {
  const known = files.get(slug);
  if (known) return known;
  const file = fetch(`/lessons/questions/${slug}.json`)
    .then((answer) => (answer.ok ? (answer.json() as Promise<SpareFile>) : null))
    .catch(() => null)
    .then((result) => {
      if (!result) files.delete(slug);
      return result;
    });
  files.set(slug, file);
  return file;
}

/** A single question by its key, or null. */
export async function spareItem(slug: string, key: string): Promise<Item | null> {
  const file = await spareFile(slug);
  const found = file?.questions.find((q) => q.key === key);
  return file && found ? { slug, title: file.title, key, step: found.step } : null;
}

/** About `size` questions from these lessons, mixed. Null when nothing could be fetched. */
export async function spareItems(slugs: readonly string[], cards: Cards, size?: number): Promise<Item[] | null> {
  const groups = await Promise.all(share(slugs, size).map(async ([slug, count]) => {
    const file = await spareFile(slug);
    if (!file) return null;
    const keys = choose(file.questions.map((q) => q.key), cards[slug], count);
    return keys.map((key) => ({ slug, title: file.title, key, step: file.questions.find((q) => q.key === key)!.step }));
  }));
  const loaded = groups.filter((group) => group !== null);
  return loaded.length > 0 ? mix(loaded) : null;
}

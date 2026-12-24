/**
 * Where a learner left a lesson. The keys are made from the steps' own words
 * (see keys.ts). Places saved before 24 December have only the two numbers.
 */
export type Place = [step: number, total: number, key?: string, keyBefore?: string];

export function isPlace(value: unknown): value is Place {
  if (!Array.isArray(value)) return false;
  const [step, total, ...keys] = value as unknown[];
  return Number.isInteger(step) && Number.isInteger(total) && (step as number) > 0 && (step as number) < (total as number) &&
    keys.every((key) => typeof key === "string");
}

/**
 * The step to go on from, in the lesson as it is today, or 0 to begin.
 * First by the step itself, then by the one before it. When neither is there
 * any more, or an old place has no keys, it is the same share of the way
 * through, or a little earlier: reading something twice is better than missing it.
 */
export function findPlace(place: Place, keys: readonly string[], starts: readonly number[]): number {
  const [step, total, key, keyBefore] = place;
  const near = (wanted: string | undefined) => {
    let found = -1;
    keys.forEach((k, i) => {
      if (k === wanted && (found < 0 || Math.abs(i - step) < Math.abs(found - step))) found = i;
    });
    return found;
  };
  const same = near(key);
  if (same >= 0) return same;
  const before = near(keyBefore);
  if (before >= 0) return Math.min(before + 1, keys.length - 1);
  if (key === undefined && total === keys.length) return step;
  const share = Math.floor((step / total) * keys.length);
  // A sitting that begins just before is a better place to land than the middle of a thought.
  const start = starts.findLast((s) => s <= share) ?? 0;
  return share - start <= 3 ? start : share;
}

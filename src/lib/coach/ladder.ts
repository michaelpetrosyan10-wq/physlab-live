/** Which new problem comes next when someone repairs a mistake. No screen code here. */
import type { Level } from "./types";

export interface Go { level: Level; /** Right on the first answer. */ ok: boolean; /** Right, but with a hint or by a guess. It is no win and no miss. */ help?: true }
export type Next =
  | { do: "problem"; level: Level }
  /** Twice wrong in a row: look at the idea again before the next one. It takes two new misses until it is shown once more. */
  | { do: "teach"; level: Level }
  /** Two in a row at the level of the question that was missed. */
  | { do: "won"; harder: Level | null }
  /** Enough for today. It comes back tomorrow. */
  | { do: "rest" };

const step = (level: Level, by: -1 | 1): Level => Math.min(3, Math.max(1, level + by)) as Level;
/** After this many problems the mind is tired and more of the same teaches little. */
export const ENOUGH = 12;

/** One level below the question that was missed, so that the first new one can be won. From the beginning when the method was new. */
export const startAt = (missed: Level, knew: boolean): Level => (knew ? step(missed, -1) : 1);

/** How many of the latest problems were missed, one after the other. */
export function missesInARow(done: Go[]): number {
  const at = done.findLastIndex((g) => g.ok || g.help);
  return done.length - 1 - at;
}

export function next(goal: Level, start: Level, done: Go[]): Next {
  const last = done.at(-1);
  if (!last) return { do: "problem", level: start };
  const before = done.at(-2);
  if (last.ok && before?.ok && last.level >= goal && before.level >= goal) return { do: "won", harder: last.level < 3 ? step(last.level, 1) : null };
  if (done.length >= ENOUGH) return { do: "rest" };
  if (last.ok) return { do: "problem", level: last.level < goal ? step(last.level, 1) : last.level };
  const misses = missesInARow(done);
  if (misses > 0 && misses % 2 === 0) return { do: "teach", level: step(last.level, -1) };
  return { do: "problem", level: last.level };
}

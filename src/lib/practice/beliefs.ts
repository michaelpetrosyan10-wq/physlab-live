/** "Do you believe it?": which statements come next. No screen code here. */
import { random } from "@/lib/coach/random";
import type { Log } from "./log";

/** A statement as the browser gets it, with its demonstration and the name of its lesson. */
export interface Belief { id: string; lesson: string; title: string; says: string; true: boolean; name: string; why: string[] }

export const ROUND = 10;
/** At least this many of the ten are true, and as many are not. Otherwise "no" would always be a good guess. */
const LEAST = 3;
/** The first of them all are about falling, pushing and warm things. Whoever has never been here begins with those, and not with electrons. */
export const EASY = 30;

/** Those never met first, then those that were judged wrong, and only then the others. No two from one lesson. */
export function draw(all: readonly Belief[], log: Log, seed: number): Belief[] {
  const r = random(seed), known = log.beliefs ?? {};
  const order = ({ id }: Belief) => (!known[id] ? 0 : !known[id].ok ? 1 : 2);
  const list = r.shuffle(log.beliefs ? all : all.slice(0, EASY)).sort((a, b) => order(a) - order(b)), out: Belief[] = [];
  const take = (wanted: readonly Belief[], most: number) => { for (const b of wanted) if (out.length < most && !out.some(({ id, lesson }) => id === b.id || lesson === b.lesson)) out.push(b); };
  take(list.filter((b) => b.true), LEAST);
  take(list.filter((b) => !b.true), 2 * LEAST);
  take(list, ROUND);
  return r.shuffle(out);
}

/**
 * What the practice room remembers. It is kept apart from the lessons, so nothing here can change where a lesson was left or when a
 * review is due. No screen code here.
 */
import { isMade, readMade } from "@/lib/coach/id";
import type { Level } from "@/lib/coach/types";

export interface Mark {
  /** Right, the last time it was asked. */
  ok: boolean;
  when: number;
}
/** A guess at the size of something. */
export interface Guess {
  /** How many powers of ten it was off, rounded. */
  off: number;
  when: number;
}
/** An idea said in one's own words. The words themselves are kept with the coach, which asks for them too. */
export interface Said {
  /** How many points of a good answer were in it, and how many there are. */
  points: number;
  of: number;
  when: number;
}
/** One problem of a round: which one it was, and how it went. */
export interface Turn {
  id: string;
  /** Right on the first answer. */
  ok: boolean;
  /** With a hint, or by a guess. It is no win and no miss. */
  help?: true;
}
/** The open problem, as far as it was answered: the latest answer, and the latest wrong one. */
export interface Open extends Turn {
  given: number;
  wrong?: number;
}
/** A round of new problems that is open, so that a page left in the middle can go on. */
export interface Run {
  /** What was wanted, as it stands in the address. */
  want: string;
  /** The lessons of this round. */
  lessons: string[];
  /** The open problem. */
  id: string;
  /** The level that fits, as far as we know. */
  level: Level;
  done: Turn[];
  now?: Open;
}

export interface Log {
  v: 1;
  run?: Run;
  /** Short marks of the questions asked lately, the newest last, so that none comes back too soon. */
  asked?: string[];
  sizes?: Record<string, Guess>;
  beliefs?: Record<string, Mark>;
  cannot?: Record<string, Mark>;
  /** By "lesson.idea". */
  said?: Record<string, Said>;
  /** When everything was last saved to a file, or loaded from one. */
  saved?: number;
  /** When the one reminder to save was answered. */
  reminded?: number;
}

export const EMPTY: Log = { v: 1 };
/** Most of anything that is kept. Nothing here grows without end. */
const MOST = 1500;
export const MOST_ASKED = 400;

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const count = (v: unknown): number => (typeof v === "number" && Number.isFinite(v) && v > 0 ? v : 0);
const isLevel = (v: unknown): v is Level => v === 1 || v === 2 || v === 3;
const NAME = /^[a-z0-9-]{1,80}(?:\.[a-z0-9-]{1,80})?$/;
const texts = (v: unknown, rule: RegExp, most: number): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && rule.test(x)).slice(-most) : []);

function readTurn(raw: unknown): Turn | null {
  if (!isObject(raw) || typeof raw.id !== "string" || !isMade(raw.id) || !readMade(raw.id)) return null;
  return { id: raw.id, ok: raw.ok === true, ...(raw.help === true && { help: true as const }) };
}
function readRun(raw: unknown): Run | null {
  if (!isObject(raw) || typeof raw.want !== "string" || raw.want.length > 400 || typeof raw.id !== "string" || !readMade(raw.id) || !isLevel(raw.level)) return null;
  const open = isObject(raw.now) ? raw.now : {}, turn = readTurn(open), real = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
  const now = turn?.id === raw.id && real(open.given) ? { ...turn, given: open.given, ...(real(open.wrong) && { wrong: open.wrong }) } : undefined, done = (Array.isArray(raw.done) ? raw.done : []).map(readTurn).filter((t) => t !== null).slice(0, 50);
  return { want: raw.want, lessons: texts(raw.lessons, NAME, 12), id: raw.id, level: raw.level, done, ...(now && { now }) };
}

/** Whatever was stored, without anything damaged. */
export function readLog(raw: unknown, now = Date.now()): Log {
  if (!isObject(raw) || raw.v !== 1) return EMPTY;
  const time = (v: unknown) => Math.min(count(v), now);
  const each = <T extends { when: number }>(all: unknown, read: (v: Record<string, unknown>, when: number) => T): Record<string, T> =>
    newest(Object.fromEntries(Object.entries(isObject(all) ? all : {}).flatMap(([k, v]) => (NAME.test(k) && isObject(v) && count(v.when) ? [[k, read(v, time(v.when))]] : []))));
  const mark = (v: Record<string, unknown>, when: number): Mark => ({ ok: v.ok === true, when });
  const run = readRun(raw.run), asked = texts(raw.asked, /^[a-z0-9]{1,8}$/, MOST_ASKED);
  return tidy({
    v: 1, ...(run && { run }), asked,
    sizes: each(raw.sizes, (v, when) => ({ off: typeof v.off === "number" && Number.isFinite(v.off) ? Math.round(v.off) : 0, when })),
    beliefs: each(raw.beliefs, mark), cannot: each(raw.cannot, mark),
    said: each(raw.said, (v, when) => { const of = Math.min(9, Math.floor(count(v.of))); return { points: Math.min(of, Math.floor(count(v.points))), of, when }; }),
    saved: time(raw.saved), reminded: time(raw.reminded),
  });
}

const newest = <T extends { when: number }>(all: Record<string, T>): Record<string, T> => {
  const list = Object.entries(all);
  return list.length <= MOST ? all : Object.fromEntries(list.sort((a, b) => b[1].when - a[1].when).slice(0, MOST));
};
/** Leaves out what is empty, so that an untouched log stays as small as it was. */
function tidy(log: Log): Log {
  return Object.fromEntries(Object.entries(log).filter(([, v]) => v !== undefined && v !== 0 && !(Array.isArray(v) && v.length === 0) && !(isObject(v) && Object.keys(v).length === 0))) as unknown as Log;
}

export const noteSize = (log: Log, id: string, off: number, when: number): Log => ({ ...log, sizes: newest({ ...log.sizes, [id]: { off, when } }) });
export const noteBelief = (log: Log, id: string, ok: boolean, when: number): Log => ({ ...log, beliefs: newest({ ...log.beliefs, [id]: { ok, when } }) });
export const noteCannot = (log: Log, id: string, ok: boolean, when: number): Log => ({ ...log, cannot: newest({ ...log.cannot, [id]: { ok, when } }) });
export const noteSaid = (log: Log, key: string, said: Said): Log => ({ ...log, said: newest({ ...log.said, [key]: said }) });
export const noteAsked = (log: Log, mark: string): Log => ({ ...log, asked: [...(log.asked ?? []).filter((m) => m !== mark), mark].slice(-MOST_ASKED) });

/** Whether anything was done here that would be a loss. An open round is not. */
export const hasPracticed = (log: Log): boolean => [log.sizes, log.beliefs, log.cannot, log.said].some((all) => all && Object.keys(all).length > 0);

const both = <T extends { when: number }>(a: Record<string, T> = {}, b: Record<string, T> = {}): Record<string, T> => {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) if (!out[k] || v.when > out[k].when) out[k] = v;
  return newest(out);
};
/** Two logs as one. `here` is the one on this device: its open round stays. Of two notes on one thing the newer one wins. */
export function joinLogs(here: Log, other: Log): Log {
  return tidy({
    v: 1, ...((here.run ?? other.run) && { run: here.run ?? other.run }),
    asked: [...new Set([...(other.asked ?? []), ...(here.asked ?? [])])].slice(-MOST_ASKED),
    sizes: both(here.sizes, other.sizes), beliefs: both(here.beliefs, other.beliefs), cannot: both(here.cannot, other.cannot), said: both(here.said, other.said),
    saved: Math.max(here.saved ?? 0, other.saved ?? 0), reminded: Math.max(here.reminded ?? 0, other.reminded ?? 0),
  });
}

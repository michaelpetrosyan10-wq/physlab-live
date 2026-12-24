/**
 * What this device remembers about wrong answers: which ones, the thinking
 * behind them, and how far each repair has come. No screen code here.
 */
import { HABITS } from "@/lib/coach/habits";
import { readMade } from "@/lib/coach/id";
import { next, startAt, type Go } from "@/lib/coach/ladder";
import type { Habit, Level } from "@/lib/coach/types";
import { dayOf } from "./review";

/** One wrong answer, and what it says about the thinking behind it. */
export interface Slip {
  /** The key of a question in a lesson, or the id of a new problem. */
  id: string;
  lesson: string;
  /** The place of the choice, or the number that was typed. */
  given: number;
  when: number;
  /** How the question begins, so that a list of misses can be read without fetching anything. */
  asked?: string;
  idea?: string;
  level?: Level;
  mistake?: string;
  /** The mistake in a few words, so that a list of them needs no coach. */
  name?: string;
  habit?: Habit;
  /** What the learner said when we asked "Was that it?" */
  said?: "yes" | "no";
}

/** The parts of a review, in their order. Not every review has all of them. */
export const PARTS = ["think", "break", "see", "idea", "way", "say", "next"] as const;
export type Part = (typeof PARTS)[number];

/** How far someone is in looking back at one answer, so that they can leave and come back. */
export interface Talk {
  id: string;
  lesson: string;
  given: number;
  when: number;
  at: Part;
  /** How much of each part has been shown. */
  shown: Partial<Record<Part, number>>;
  /** The answer to "Was that it?" */
  was?: "yes" | "no";
  /** The thought they recognized from a list, or "other", or "guess". */
  mistake?: string;
  /** What it was, in their own words. */
  note?: string;
  /** Their guess before the experiment. */
  guess?: string;
}

/** New problems on one idea, one after another. The rules are in src/lib/coach/ladder.ts. */
export interface Climb {
  goal: Level;
  start: Level;
  done: Go[];
  /** What the page shows: a problem, the idea in short, or one of the two ends. */
  stage: "work" | "teach" | "won" | "rest";
  /** The question that led here. */
  from?: string;
  day: number;
  /** The open problem. `latest` is the last answer to it. Once it is there, the first one has been counted. */
  now?: { id: string; latest?: number; wrong?: number };
  /** Fingerprints of the problems seen on this idea, so that none comes twice. */
  seen: number[];
  /** The latest ones by their ids. The next one should be as different from them as it can be. */
  last: string[];
}

/** What someone wrote to explain an idea, and which points of a good answer they found in it. */
export interface Said {
  text: string;
  ticks: number[];
  /** How far they are: writing, ticking, or comparing with the model. */
  stage: 0 | 1 | 2;
  when: number;
}

/** A short set of new problems against one habit. */
export interface HabitRound {
  habit: Habit;
  day: number;
  ids: string[];
  at: number;
  /** For each problem the latest answer, the latest wrong one, and whether the first one was right. */
  answers: ({ latest: number; wrong?: number; ok: boolean } | null)[];
}

export interface Memory {
  /** Oldest first. */
  slips: Slip[];
  /** Newest first. */
  talks: Talk[];
  /** By lesson and idea, such as "newtons-laws.total-force". */
  climbs: Record<string, Climb>;
  said: Record<string, Said>;
  /** The level at which a repaired idea comes back, the one it should reach, and the last problem it came back with. */
  repairs: Record<string, { level: Level; goal: Level; last?: string }>;
  round?: HabitRound;
}

/** Limits, so that what is kept never grows without end. */
export const MOST = { slips: 200, talks: 12, climbs: 24, seen: 60, last: 6, said: 40, repairs: 200, words: 1200, note: 300 };
export const EMPTY: Memory = { slips: [], talks: [], climbs: {}, said: {}, repairs: {} };

export const ideaKey = (lesson: string, idea: string): string => `${lesson}.${idea}`;
/** Puts one entry last and drops the oldest ones. */
const put = <T>(all: Record<string, T>, key: string, value: T, most: number): Record<string, T> =>
  Object.fromEntries([...Object.entries(all).filter(([k]) => k !== key), [key, value] as const].slice(-most));

/** The same question missed twice within this time is one miss. */
const SOON = 10 * 60_000;
const isSame = (a: Pick<Slip, "id" | "lesson">, b: Pick<Slip, "id" | "lesson">) => a.id === b.id && a.lesson === b.lesson;

/** Notes a wrong first answer. What the coach finds out about it comes later, with `explainSlip`. */
export function noteSlip(m: Memory, slip: Pick<Slip, "id" | "lesson" | "given" | "asked">, now: number): Memory {
  if (m.slips.some((s) => isSame(s, slip) && s.when > now - SOON)) return m;
  const { id, lesson, given, asked } = slip;
  return { ...m, slips: [...m.slips, { id, lesson, given, when: now, ...(asked && { asked }) }].slice(-MOST.slips) };
}

export type Reason = Pick<Slip, "idea" | "level" | "mistake" | "name" | "habit">;
/** The miss with this very answer, or else the latest one of this question. */
const slipAt = ({ slips }: Memory, of: Pick<Slip, "id" | "lesson" | "given">): number => {
  const same = slips.findLastIndex((s) => isSame(s, of) && s.given === of.given);
  return same < 0 ? slips.findLastIndex((s) => isSame(s, of)) : same;
};

/** Adds what the coach makes of a miss. What the learner has said about it stays. */
export function explainSlip(m: Memory, of: Pick<Slip, "id" | "lesson" | "given">, reason: Reason): Memory {
  const at = m.slips.findLastIndex((s) => isSame(s, of) && s.given === of.given);
  if (at < 0 || m.slips[at].said || m.slips[at].idea) return m;
  return { ...m, slips: m.slips.map((s, i) => (i === at ? { ...s, ...reason } : s)) };
}

/** Keeps what the learner said about a miss. With `really` it is what they recognized instead, which can be nothing we know. */
export function confirmSlip(m: Memory, of: Pick<Slip, "id" | "lesson" | "given">, said: "yes" | "no", really?: Pick<Reason, "mistake" | "name" | "habit">): Memory {
  const at = slipAt(m, of);
  // What they say about a later answer to the same question tells nothing about the first one when that one is explained already.
  if (at < 0 || (m.slips[at].given !== of.given && (m.slips[at].habit !== undefined || said === "no"))) return m;
  const { mistake, name, habit, ...bare } = m.slips[at];
  const reason = really ?? { ...(mistake && { mistake }), ...(name && { name }), ...(habit && { habit }) };
  return { ...m, slips: m.slips.map((s, i) => (i === at ? { ...bare, ...reason, said } : s)) };
}

const isTalk = (a: Pick<Talk, "id" | "lesson" | "given">, b: Pick<Talk, "id" | "lesson" | "given">) => isSame(a, b) && a.given === b.given;
/** Where a review was left. One that was finished on an earlier day begins again. */
export function talkOf({ talks }: Memory, of: Pick<Talk, "id" | "lesson" | "given">, now: number): Talk | undefined {
  const talk = talks.find((t) => isTalk(t, of));
  return talk?.at === "next" && dayOf(new Date(talk.when)) < dayOf(new Date(now)) ? undefined : talk;
}
export const saveTalk = (m: Memory, talk: Talk): Memory => ({ ...m, talks: [talk, ...m.talks.filter((t) => !isTalk(t, talk))].slice(0, MOST.talks) });
/** A review that was left in the middle during the last days, or undefined. */
export function openTalk({ talks }: Memory, now: number): Talk | undefined {
  const last = talks[0];
  return last && last.at !== "next" && (last.at !== "think" || last.was !== undefined || last.mistake !== undefined) && last.when > now - 5 * 86_400_000 ? last : undefined;
}

export const saveSaid = (m: Memory, key: string, said: Said): Memory => ({ ...m, said: put(m.said, key, { ...said, text: said.text.slice(0, MOST.words) }, MOST.said) });

/* ---- New problems on one idea ---- */

const setClimb = (m: Memory, key: string, climb: Climb): Memory => ({ ...m, climbs: put(m.climbs, key, climb, MOST.climbs) });

/** Goes on with the open climb, or begins a new one: for another question, on another day, or when there is none. */
export function openClimb(m: Memory, key: string, want: { goal: Level; /** The method was known, and only a step went wrong. */ knew: boolean; from?: string }, today: number): Memory {
  const old = m.climbs[key];
  if (old && old.day === today && (!want.from || old.from === want.from)) return m;
  const goal = want.from || !old ? want.goal : old.goal;
  return setClimb(m, key, { goal, start: startAt(goal, want.knew), done: [], stage: "work", day: today, seen: old?.seen ?? [], last: old?.last ?? [], ...(want.from && { from: want.from }) });
}

/** Puts a new problem on the page. `mark` is its fingerprint. */
export function serve(m: Memory, key: string, id: string, mark: number): Memory {
  const climb = m.climbs[key];
  return climb ? setClimb(m, key, { ...climb, stage: "work", now: { id }, seen: [...climb.seen, mark].slice(-MOST.seen), last: [...climb.last, id].slice(-MOST.last) }) : m;
}

/** The first answer to the open problem. Only this one counts. */
export function answerClimb(m: Memory, key: string, given: number, go: Omit<Go, "level">, today: number): Memory {
  const climb = m.climbs[key], level = climb?.now && readMade(climb.now.id)?.level;
  if (!climb?.now || !level || climb.now.latest !== undefined) return m;
  return setClimb(m, key, { ...climb, day: today, now: { id: climb.now.id, latest: given, ...(!go.ok && !go.help && { wrong: given }) }, done: [...climb.done, { level, ...go }] });
}
/** Every further answer, so that the problem looks the same after a look at something else. */
export function keepAnswer(m: Memory, key: string, latest: number, wrong: number | undefined): Memory {
  const climb = m.climbs[key];
  return climb?.now?.latest === undefined ? m : setClimb(m, key, { ...climb, now: { id: climb.now.id, latest, ...(wrong !== undefined && { wrong }) } });
}
/** The last one was right, but only by a guess. That is no win. */
export function unsureClimb(m: Memory, key: string): Memory {
  const climb = m.climbs[key];
  if (climb?.now?.latest === undefined || !climb.done.at(-1)?.ok) return m;
  return setClimb(m, key, { ...climb, done: climb.done.map((g, i) => (i === climb.done.length - 1 ? { ...g, ok: false, help: true as const } : g)) });
}

/** What comes after a problem. `level` is set when the page should make a new one. */
export function onward(m: Memory, key: string, today: number): { memory: Memory; level: Level | null } {
  const climb = m.climbs[key];
  if (!climb) return { memory: m, level: null };
  const then = next(climb.goal, climb.start, climb.done);
  if (then.do === "problem") return { memory: m, level: then.level };
  return { memory: setClimb(m, key, { ...climb, day: today, stage: then.do, now: undefined }), level: null };
}

/** From the idea in short back to the problems, on to the next level, or some more of the same. */
export function goOn(m: Memory, key: string, how: "after teaching" | "harder" | "more", today: number): { memory: Memory; level: Level } {
  const climb = m.climbs[key];
  if (!climb) return { memory: m, level: 1 };
  const last = climb.done.at(-1)?.level ?? climb.start;
  if (how === "after teaching") {
    const then = next(climb.goal, climb.start, climb.done);
    return { memory: m, level: "level" in then ? then.level : last };
  }
  const goal = (how === "harder" ? Math.min(3, Math.max(climb.goal, last) + 1) : climb.goal) as Level;
  const start = how === "harder" || climb.stage === "won" ? goal : last;
  return { memory: setClimb(m, key, { ...climb, goal, start, done: [], stage: "work", day: today, now: undefined }), level: start };
}

/** Remembers at which level a repaired idea comes back. The day is on its card, in review.ts. */
export function saveRepair(m: Memory, key: string, level: Level, goal: Level): Memory {
  const top = Math.max(level, goal, m.repairs[key]?.goal ?? 1) as Level;
  return { ...m, repairs: put(m.repairs, key, { ...m.repairs[key], level, goal: top }, MOST.repairs) };
}
/** After a repaired idea has come back with the problem `last`: one level up when it was right, and one down when it was not. */
export function moveRepair(m: Memory, key: string, right: boolean, last: string): Memory {
  const { level, goal } = m.repairs[key] ?? { level: 2, goal: 2 };
  return { ...m, repairs: put(m.repairs, key, { level: (right ? Math.min(goal, level + 1) : Math.max(1, level - 1)) as Level, goal, last }, MOST.repairs) };
}

/** The way up from the lowest level of a climb to the one that was missed. */
export interface WayUp {
  steps: Level[];
  at: Level;
  /** Right answers in a row at the goal, up to the two that are needed. */
  lights: 0 | 1 | 2;
}
export function wayUp({ goal, start, done, now, stage }: Climb): WayUp {
  const at = (now && readMade(now.id)?.level) ?? done.at(-1)?.level ?? start;
  const low = Math.min(start, at, goal, ...done.map((g) => g.level)), top = Math.max(goal, at);
  let lights = 0;
  for (const g of done.toReversed()) {
    if (!g.ok || g.level < goal || lights === 2) break;
    lights++;
  }
  return { steps: Array.from({ length: top - low + 1 }, (_, i) => (low + i) as Level), at, lights: (stage === "won" ? 2 : lights) as 0 | 1 | 2 };
}

/* ---- Reading what was stored ---- */

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v: unknown): Record<string, unknown>[] => (Array.isArray(v) ? v.filter(isObject) : []);
const text = (v: unknown, most = 60): string => (typeof v === "string" ? v.slice(0, most) : "");
const whole = (v: unknown, most: number): number => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.min(Math.floor(v), most) : 0);
const isLevel = (v: unknown): v is Level => v === 1 || v === 2 || v === 3;
const isNumber = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const goodId = (v: unknown): string => (typeof v === "string" && /^[\w:.-]{1,120}$/.test(v) ? v : "");
const goodSlug = (v: unknown): string => (typeof v === "string" && /^[a-z0-9-]{1,60}$/.test(v) ? v : "");
const habitOf = (v: unknown): Habit | undefined => (typeof v === "string" && Object.hasOwn(HABITS, v) ? (v as Habit) : undefined);
const partOf = (v: unknown): Part | undefined => PARTS.find((p) => p === v);
const yesNo = (v: unknown): "yes" | "no" | undefined => (v === "yes" || v === "no" ? v : undefined);
/** Leaves out everything that is empty, so that nothing is stored for it. */
const some = <T extends object>(o: T): Partial<T> => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== "")) as Partial<T>;
const entries = <T>(v: unknown, read: (x: Record<string, unknown>, key: string) => T | null, most: number): Record<string, T> =>
  Object.fromEntries(Object.entries(isObject(v) ? v : {}).flatMap(([key, x]) => {
    const good = /^[a-z0-9-]+\.[a-z0-9-]+$/.test(key) && isObject(x) ? read(x, key) : null;
    return good ? [[key, good] as const] : [];
  }).slice(-most));

const readSlip = (s: Record<string, unknown>, now: number): Slip[] => {
  const id = goodId(s.id), lesson = goodSlug(s.lesson), habit = habitOf(s.habit);
  if (!id || !lesson || !isNumber(s.given)) return [];
  return [{
    id, lesson, given: s.given, when: whole(s.when, now),
    ...some({ asked: text(s.asked, 90), idea: goodSlug(s.idea), level: isLevel(s.level) ? s.level : undefined, habit, said: yesNo(s.said), ...(habit && { mistake: goodSlug(s.mistake), name: text(s.name, 90) }) }),
  }];
};
const readTalk = (t: Record<string, unknown>, now: number): Talk[] => {
  const id = goodId(t.id), lesson = goodSlug(t.lesson), at = partOf(t.at);
  if (!id || !lesson || !at || !isNumber(t.given)) return [];
  const shown = Object.fromEntries(Object.entries(isObject(t.shown) ? t.shown : {}).flatMap(([k, n]) => (partOf(k) ? [[k, whole(n, 20)]] : [])));
  return [{ id, lesson, at, given: t.given, when: whole(t.when, now), shown, ...some({ was: yesNo(t.was), mistake: goodSlug(t.mistake), note: text(t.note, MOST.note), guess: text(t.guess, MOST.note) }) }];
};
const readClimb = (c: Record<string, unknown>, key: string, today: number): Climb | null => {
  if (!isLevel(c.goal) || !isLevel(c.start)) return null;
  const now = isObject(c.now) ? c.now : {}, open = readMade(goodId(now.id)), here = open !== null && ideaKey(open.lesson, open.idea) === key;
  return {
    goal: c.goal, start: c.start, day: whole(c.day, today + 1),
    stage: (["work", "teach", "won", "rest"] as const).find((s) => s === c.stage) ?? "work",
    done: list(c.done).flatMap((g): Go[] => (isLevel(g.level) ? [{ level: g.level, ok: g.ok === true, ...(g.help === true && g.ok !== true && { help: true as const }) }] : [])).slice(-40),
    seen: (Array.isArray(c.seen) ? c.seen : []).filter((n): n is number => Number.isInteger(n)).slice(-MOST.seen),
    last: (Array.isArray(c.last) ? c.last : []).filter((id): id is string => goodId(id) !== "" && readMade(id as string) !== null).slice(-MOST.last),
    ...(goodId(c.from) && { from: goodId(c.from) }),
    ...(here && { now: { id: now.id as string, ...(isNumber(now.latest) && { latest: now.latest, ...(isNumber(now.wrong) && { wrong: now.wrong }) }) } }),
  };
};
const readRound = (r: unknown, today: number): HabitRound | undefined => {
  if (!isObject(r)) return undefined;
  const habit = habitOf(r.habit), ids = Array.isArray(r.ids) ? r.ids.filter((id): id is string => goodId(id) !== "" && readMade(id as string) !== null).slice(0, 8) : [];
  if (!habit || ids.length === 0) return undefined;
  const answers = Array.isArray(r.answers) ? r.answers : [];
  return { habit, day: whole(r.day, today + 1), ids, at: whole(r.at, ids.length), answers: ids.map((_, i) => { const a: unknown = answers[i]; return isObject(a) && isNumber(a.latest) ? { latest: a.latest, ok: a.ok === true, ...(isNumber(a.wrong) && { wrong: a.wrong }) } : null; }) };
};

/** Reads what was stored and keeps only what makes sense. */
export function parseMemory(stored: string, now: number): Memory {
  let raw: unknown;
  try {
    raw = JSON.parse(stored || "null");
  } catch {
    return EMPTY;
  }
  if (!isObject(raw)) return EMPTY;
  const today = dayOf(new Date(now)), round = readRound(raw.round, today);
  return {
    slips: list(raw.slips).flatMap((s) => readSlip(s, now)).slice(-MOST.slips),
    talks: list(raw.talks).flatMap((t) => readTalk(t, now)).slice(0, MOST.talks),
    climbs: entries(raw.climbs, (c, key) => readClimb(c, key, today), MOST.climbs),
    said: entries(raw.said, (s): Said => ({
      text: text(s.text, MOST.words), when: whole(s.when, now), stage: s.stage === 1 || s.stage === 2 ? s.stage : 0,
      ticks: (Array.isArray(s.ticks) ? s.ticks : []).filter((n): n is number => Number.isInteger(n) && n >= 0 && n < 9),
    }), MOST.said),
    repairs: entries(raw.repairs, (r) => (isLevel(r.level) ? { level: r.level, goal: isLevel(r.goal) && r.goal > r.level ? r.goal : r.level, ...(readMade(goodId(r.last)) && { last: r.last as string }) } : null), MOST.repairs),
    ...(round && { round }),
  };
}

import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { noteSlip, saveSaid, saveTalk, EMPTY as NO_MEMORY } from "@/lib/study/coach-memory";
import { dayOf, finished, missed, remembered, type Cards } from "@/lib/study/review";
import { EMPTY, noteBelief, noteSaid, noteSize, readLog } from "./log";
import { BIGGEST, fileName, fromFile, fromStore, hasWork, join, KEYS, NOT_WORK, NOTHING, readWork, saySize, shouldRemind, toFile, toStore, type Work } from "./safe";

const DAY = 86_400_000, T0 = new Date(2027, 0, 4, 16).getTime(), NOW = T0 + 60 * DAY, today = dayOf(new Date(T0));
const course = ["atoms", "gravity", "momentum", "vectors", "work"];
const work = (more: Partial<Work>): Work => ({ ...NOTHING, ...more });
const both = (a: Work, b: Work, check: (w: Work) => void) => { check(join(a, b)); check(join(b, a)); };

const begun = work({
  done: ["atoms"], places: { "*": true, gravity: [4, 30, "k4", "k3"] }, deeper: { atoms: ["d1"] },
  cards: finished({}, "atoms", today), coach: noteSlip(NO_MEMORY, { id: "q1", lesson: "atoms", given: 2 }, T0), practice: noteSize(EMPTY, "grain", 1, T0),
});
/** The same learner went on at home and at school, without a file in between. */
const home = work({
  ...begun, done: ["atoms", "gravity"], places: { "*": true, momentum: [2, 20, "m2", "m1"] }, deeper: { atoms: ["d1", "d2"] }, road: "main",
  cards: finished(remembered(begun.cards, "atoms", "x", today + 1), "gravity", today + 2), practice: noteBelief(begun.practice, "b1", false, T0 + 2 * DAY),
  coach: saveSaid(begun.coach, "atoms.size", { text: "They are small", ticks: [0], stage: 2, when: T0 + DAY }),
});
const school = work({
  ...begun, places: { "*": true, gravity: [9, 30, "k9", "k8"], vectors: [3, 12, "v3", "v2"] }, practice: noteSize(begun.practice, "grain", 0, T0 + DAY),
  coach: noteSlip(begun.coach, { id: "q2", lesson: "gravity", given: 1 }, T0 + DAY),
});

describe("joining two copies", () => {
  it("loses nothing", () => both(home, school, (w) => {
    expect(new Set(w.done)).toEqual(new Set(["atoms", "gravity"]));
    expect(w.deeper.atoms.toSorted()).toEqual(["d1", "d2"]);
    expect(w.places).toMatchObject({ momentum: [2, 20, "m2", "m1"], vectors: [3, 12, "v3", "v2"], "*": true });
    expect(w.coach.slips.map(({ id }) => id)).toEqual(["q1", "q2"]);
    expect(w.coach.said["atoms.size"].text).toBe("They are small");
    expect(w.practice.beliefs).toEqual({ b1: { ok: false, when: T0 + 2 * DAY } });
    expect(w.practice.sizes).toEqual({ grain: { off: 0, when: T0 + DAY } });
    expect(w.road).toBe("main");
  }));
  it("does not go back into a lesson that was finished on the other device", () => both(home, school, (w) => expect(w.places.gravity).toBeUndefined()));
  it("keeps the place that is further on", () => both(begun, school, (w) => expect(w.places.gravity).toEqual([9, 30, "k9", "k8"])));
  it("changes nothing when both are the same or one is empty, also when done again", () => {
    for (const one of [begun, home, school]) {
      expect(join(one, one)).toEqual(one);
      both(one, NOTHING, (w) => expect(w).toEqual(one));
      const once = join(home, one);
      expect(join(once, one)).toEqual(once);
    }
  });
  it("puts the latest lesson last, so that the course goes on from there", () => {
    const early = work({ done: ["vectors"], cards: finished({}, "vectors", today - 9) }), late = work({ done: ["atoms"], cards: finished({}, "atoms", today) });
    both(early, late, (w) => expect(w.done).toEqual(["vectors", "atoms"]));
  });
  it("keeps the newest words, but never puts nothing in the place of something", () => {
    const said = (text: string, when: number) => work({ coach: saveSaid(NO_MEMORY, "atoms.size", { text, ticks: [], stage: 0, when }) });
    both(said("old", T0), said("new", T0 + DAY), (w) => expect(w.coach.said["atoms.size"].text).toBe("new"));
    both(said("old", T0), said(" ", T0 + DAY), (w) => expect(w.coach.said["atoms.size"].text).toBe("old"));
  });
  it("keeps the newest look back at an answer", () => {
    const talk = (at: "think" | "way", when: number) => work({ coach: saveTalk(NO_MEMORY, { id: "q", lesson: "atoms", given: 1, when, at, shown: {} }) });
    both(talk("think", T0), talk("way", T0 + 5), (w) => { expect(w.coach.talks).toHaveLength(1); expect(w.coach.talks[0].at).toBe("way"); });
  });
});

describe("the day of the next review", () => {
  const joined = (a: Cards, b: Cards) => [join(work({ cards: a }), work({ cards: b })), join(work({ cards: b }), work({ cards: a }))].map(({ cards }) => cards.atoms);
  const first = finished({}, "atoms", today), second = remembered(first, "atoms", "x", today + 1), third = remembered(second, "atoms", "x", today + 4), fourth = remembered(third, "atoms", "x", today + 11), over = remembered(fourth, "atoms", "x", today + 32);
  it("is the newer one, along the whole way", () => {
    const way = [first, second, third, fourth, over];
    for (let i = 1; i < way.length; i++) for (const card of joined(way[i - 1], way[i])) expect(card).toEqual(way[i].atoms);
  });
  it("comes sooner after a miss on either device, and the missed question is kept", () => {
    for (const card of joined(third, missed(third, "atoms", "k", today + 8))) expect(card).toEqual({ level: 0, due: today + 9, missed: ["k"] });
    for (const card of joined(fourth, missed(fourth, "atoms", "k", today + 20))) expect(card).toEqual({ level: 1, due: today + 21, missed: ["k"] });
    for (const card of joined(over, missed(over, "atoms", "k", today + 40))) expect(card).toEqual({ level: 2, due: today + 41, missed: ["k"] });
  });
  it("keeps the missed questions of both", () => {
    for (const card of joined(missed(first, "atoms", "a", today), missed(first, "atoms", "b", today))) expect(card.missed.toSorted()).toEqual(["a", "b"]);
  });
});

describe("the file", () => {
  const all = join(home, school);
  it("brings everything back", () => {
    const got = fromFile(toFile(all, NOW), course, NOW);
    if (!got.ok) throw new Error(got.problem);
    expect(got.savedAt).toBe(NOW);
    expect(got.work).toEqual({ ...all, practice: { ...all.practice, saved: NOW } });
    expect(join(NOTHING, got.work)).toEqual(got.work);
  });
  it("is read after an editor or a mail program has touched its ends", () => expect(fromFile(`\uFEFF${toFile(all, NOW)}\r\n\r\n`, course, NOW).ok).toBe(true));
  it("holds nothing but the work", () => {
    const { work: inside, ...rest } = JSON.parse(toFile(all, NOW));
    expect(Object.keys(rest).toSorted()).toEqual(["about", "savedAt", "site", "version"]);
    expect(Object.keys(inside).toSorted()).toEqual(Object.keys(NOTHING).toSorted());
  });
  it.each([
    ["", /empty/], ["   \n", /empty/], ["hello", /not a file from this site/], ["{}", /not a file from this site/], ["[1, 2]", /not a file from this site/], ["null", /not a file from this site/], ['{"lessons":{"a":1},"v":1}', /not a file from this site/],
    [toFile(all, NOW).slice(0, 700), /a part of it is missing/], [toFile(all, NOW).replace('"version": 1', '"version": 2'), /newer version/], [toFile(NOTHING, NOW), /nothing in it/],
  ])("says kindly what is wrong with %.30j", (text, problem) => {
    const got = fromFile(text, course, NOW);
    expect(got.ok).toBe(false);
    if (!got.ok) { expect(got.problem).toMatch(problem); expect(got.problem).toMatch(/Nothing was changed\.$/); }
  });
  it("leaves out what is damaged and keeps the rest", () => {
    const raw = JSON.parse(toFile(all, NOW));
    raw.work.done = ["atoms", 7, "no-such-lesson", "atoms", "gravity"];
    raw.work.places = { gravity: "?", momentum: [2, 20, "m2", "m1"], "no-such-lesson": [1, 2] };
    raw.work.cards = { atoms: { level: 99, due: 1, missed: [] }, gravity: { level: 1, due: today, missed: [] }, elsewhere: { level: 1, due: today, missed: [] } };
    raw.work.coach = "gone";
    raw.work.practice = { v: 1, sizes: { "a b": { when: 1 }, sand: { off: 2, when: NOW + DAY } } };
    raw.savedAt = NOW + 9 * DAY;
    const got = fromFile(JSON.stringify(raw), course, NOW);
    if (!got.ok) throw new Error(got.problem);
    expect(got.savedAt).toBe(NOW);
    expect(got.work).toMatchObject({ done: ["atoms", "gravity"], places: { momentum: [2, 20, "m2", "m1"] }, cards: { gravity: { level: 1 } }, coach: NO_MEMORY, practice: { v: 1, sizes: { sand: { off: 2, when: NOW } } } });
    expect(Object.keys(got.work.cards)).toEqual(["gravity"]);
  });
  it("survives any nonsense in any part", () => {
    for (const nonsense of [null, 5, "x", [], [[]], {}, { a: null }, { atoms: null }, { atoms: [] }, { "*": 3 }, true])
      for (const part of Object.keys(NOTHING)) expect(() => join(readWork({ [part]: nonsense }, course, NOW), all)).not.toThrow();
  });
  it("has a name with its day, and a sensible limit", () => {
    expect(fileName(new Date(2027, 2, 5).getTime())).toBe("physlab-progress-2027-03-05.json");
    expect(toFile(all, NOW).length).toBeLessThan(BIGGEST / 100);
  });
});

describe("the browser's store", () => {
  it("gets back exactly what was taken out of it", () => {
    const store = new Map(toStore(home));
    expect(fromStore((key) => store.get(key) ?? "", course, NOW)).toEqual(home);
    expect(toStore(NOTHING).every(([, text]) => text === "")).toBe(true);
  });
  it("knows every place where the site keeps something", () => {
    const src = fileURLToPath(new URL("../../", import.meta.url)), found = new Set<string>();
    for (const file of readdirSync(src, { recursive: true, encoding: "utf8" })) {
      if (!/\.tsx?$/.test(file) || /\.test\.|^lib\/(rooms|practice\/keep)/.test(file)) continue;
      for (const [, key] of readFileSync(`${src}${file}`, "utf8").matchAll(/["'`](physlab:[a-z-]+)["'`]/g)) found.add(key);
    }
    // "physlab:progress" is the name of a message between the parts of a page, and nothing is stored under it.
    found.delete("physlab:progress");
    expect([...found].toSorted()).toEqual([...Object.values(KEYS), ...NOT_WORK].toSorted());
  });
});

describe("what is said about it", () => {
  it("counts in plain words", () => {
    expect(saySize(NOTHING)).toBe("nothing yet");
    expect(saySize(begun)).toBe("1 finished lesson, 1 lesson begun, 1 missed question to learn from and 1 exercise from the practice room");
    expect(saySize(work({ done: ["atoms", "gravity"] }))).toBe("2 finished lessons");
  });
  it("sees whether there is anything", () => {
    expect(hasWork(NOTHING)).toBe(false);
    expect(hasWork(work({ practice: noteSaid(EMPTY, "atoms.size", { points: 2, of: 3, when: T0 }) }))).toBe(true);
    expect(hasWork(work({ places: { "*": true } }))).toBe(false);
  });
  it("reminds once, when there is a lot to lose, and not after a file was saved", () => {
    expect(shouldRemind(4, EMPTY, NOW)).toBe(false);
    expect(shouldRemind(5, EMPTY, NOW)).toBe(true);
    expect(shouldRemind(50, { v: 1, reminded: T0 }, NOW)).toBe(false);
    expect(shouldRemind(50, { v: 1, saved: NOW - 3 * DAY }, NOW)).toBe(false);
  });
  it("reads an old or damaged log", () => {
    for (const raw of [null, 3, "x", [], { v: 2 }, { v: 1, sizes: [], run: { want: 3 }, asked: "a" }]) expect(readLog(raw, NOW)).toEqual(EMPTY);
  });
});

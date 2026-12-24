import { describe, expect, it } from "vitest";
import { hasCoach, loadCoach } from "@/lib/coach";
import { clean, words } from "@/lib/coach/check";
import { LESSONS } from "@/lib/lessons";
import { draw, EASY, ROUND, type Belief } from "./beliefs";
import { EASY_CASES } from "./cannot";
import { CASES } from "./cannot-data";
import { EASY_SIZES } from "./sizes";
import { SIZES } from "./sizes-data";
import { STATEMENTS } from "./beliefs-data";
import { EMPTY, noteBelief } from "./log";
import { lessonsInTurn, pickAsk, sayFile } from "./says";

it("has many statements from every part of the course, true ones and wrong ones", () => {
  expect(STATEMENTS.length).toBeGreaterThan(120);
  expect(new Set(STATEMENTS.map(({ id }) => id)).size).toBe(STATEMENTS.length);
  expect(new Set(STATEMENTS.map(({ says }) => says)).size).toBe(STATEMENTS.length);
  const share = STATEMENTS.filter((s) => s.true).length / STATEMENTS.length;
  expect(share).toBeGreaterThan(0.35);
  expect(share).toBeLessThan(0.65);
  const named = new Set(STATEMENTS.map(({ lesson }) => lesson));
  expect([...named].filter((slug) => !LESSONS.some((l) => l.slug === slug))).toEqual([]);
  // A lesson without a statement would never be recommended.
  expect(LESSONS.filter(({ slug }) => !named.has(slug)).length).toBeLessThan(6);
});

it.each(STATEMENTS.map((s) => [s.id, s] as const))("%s is said cleanly and shown", async (id, s) => {
  if (s.mistake) expect(hasCoach(s.lesson), `${s.lesson} has no coach yet`).toBe(true);
  const why = s.why ?? (await loadCoach(s.lesson))!.mistakes.find((m) => m.id === s.mistake)?.why;
  expect(why, `no mistake ${s.mistake} in ${s.lesson}`).toBeDefined();
  [s.says, s.name, ...why!].forEach((text) => clean(text, id));
  expect(s.says).toMatch(/\.$/);
  expect(s.name).not.toMatch(/\.$/);
  expect(words(why!.join(" "))).toBeGreaterThan(24);
});

it("begins with things from the first two chapters, for someone who has never been here", () => {
  const until = LESSONS.findIndex(({ slug }) => slug === "special-relativity");
  for (const [all, count] of [[STATEMENTS, EASY], [CASES, EASY_CASES], [SIZES, EASY_SIZES]] as const) {
    const first = all.slice(0, count).map(({ lesson }) => lesson);
    expect(first.filter((lesson) => LESSONS.findIndex(({ slug }) => slug === lesson) >= until)).toEqual([]);
    expect(new Set(first).size).toBeGreaterThan(7);
  }
});

describe("a round of ten", () => {
  const all: Belief[] = STATEMENTS.map(({ why, ...s }) => ({ ...s, why: why ?? [], title: "" }));
  it("has true and wrong ones, and no lesson twice", () => {
    for (let seed = 1; seed < 60; seed++) {
      const ten = draw(all, EMPTY, seed);
      expect(ten).toHaveLength(ROUND);
      expect(new Set(ten.map(({ lesson }) => lesson)).size).toBe(ROUND);
      const yes = ten.filter((b) => b.true).length;
      expect(yes).toBeGreaterThanOrEqual(3);
      expect(yes).toBeLessThanOrEqual(7);
    }
  });
  it("brings all of them before one comes back, and then those that fooled someone", () => {
    let log = EMPTY;
    const met = new Set<string>();
    for (let seed = 1; seed < 40; seed++) for (const b of draw(all, log, seed)) { met.add(b.id); log = noteBelief(log, b.id, b.id !== all[5].id, seed); }
    expect(met.size).toBe(all.length);
    expect(draw(all, log, 99).map(({ id }) => id)).toContain(all[5].id);
  });
});

describe("the friend's questions", async () => {
  const lesson = LESSONS.find(({ slug }) => slug === "newtons-laws")!, file = sayFile(lesson, (await loadCoach("newtons-laws"))!);
  it("know the step to read again", () => { for (const a of file.asks) expect(a.step, a.name).toBeDefined(); });
  it("ask first what was never said, then what was said worst", () => {
    let log = EMPTY;
    const asked: string[] = [];
    for (let i = 0; i < file.asks.length; i++) { const { idea, points } = pickAsk(file, log, i + 1); asked.push(idea); log = { ...log, said: { ...log.said, [`newtons-laws.${idea}`]: { points: i === 2 ? 0 : points.length, of: points.length, when: i + 1 } } }; }
    expect(new Set(asked).size).toBe(file.asks.length);
    expect(pickAsk(file, log, 77).idea).toBe(asked[2]);
    expect(lessonsInTurn(["newtons-laws", "atoms"], log, 3)[0]).toBe("atoms");
  });
});

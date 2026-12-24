/** Run one lesson, which takes a few seconds, with: COACH=newtons-laws npx vitest run src/lib/coach/coach.test.ts */
import { existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/lessons";
import { hasCoach } from ".";
import { ideaMakesGoodProblems, questionsAreKnown, textsAreGood } from "./check";
import { diagnose, shape } from "./diagnose";
import { next, startAt } from "./ladder";
import type { LessonCoach } from "./types";
import { num } from "./write";

const folder = fileURLToPath(new URL("./lessons", import.meta.url)), only = process.env.COACH?.split(",");
const slugs = (existsSync(folder) ? readdirSync(folder) : []).filter((f) => f.endsWith(".ts")).map((f) => f.slice(0, -3)).filter((slug) => !only || only.includes(slug));

/** A file that is only half written must not stop the tests of the others. It fails on its own, below. */
const written = await Promise.all(slugs.map(async (slug) => ({ slug, coach: await import(`./lessons/${slug}.ts`).then((m: { coach?: LessonCoach }) => m.coach, () => undefined) })));
it("every coach file can be read", () => expect(written.filter((w) => !w.coach?.ideas).map((w) => w.slug)).toEqual([]));

describe.each(written.flatMap(({ slug, coach }) => (coach?.ideas ? [[slug, coach] as const] : [])))("coach %s", (slug, coach) => {
  const lesson = LESSONS.find((l) => l.slug === slug)!;
  it("is about a lesson of the course and has good texts", () => { expect(coach.lesson).toBe(slug); textsAreGood(coach, lesson); });
  it("knows every question of the lesson", () => questionsAreKnown(coach, lesson));
  it.each(coach.ideas.map((i) => [i.id, i] as const))("makes good problems about %s", (_id, idea) => ideaMakesGoodProblems(coach, idea), 60_000);
});

describe("reading a wrong number", () => {
  it.each([
    [-12, 12, "", "direction"], [0.012, 12, "kg", "units"], [72, 20, "m/s", "units"], [588, 60, "kg", "names"], [400, 20, "", "scaling"],
    [0.05, 20, "", "sums"], [40, 20, "", "part"], [5, 20, "", "scaling"], [20.9, 20, "", "sums"], [120, 2, "min", "units"],
  ] as const)("sees what %s has to do with %s", (given, answer, unit, habit) => expect(shape(given, answer, unit)?.habit).toBe(habit));
  it("says when it cannot tell", () => {
    expect(shape(17, 4)).toBeNull();
    expect(shape(0, 4)).toBeNull();
    const step = { kind: "number", question: "?", answer: 4, unit: "", hint: "", why: "" } as const;
    expect(diagnose(step, undefined, 17)).toEqual({ found: "unclear" });
    expect(diagnose(step, { idea: "i", level: 1, solution: [], typed: [{ value: 17, why: "w", mistake: "m" }] }, 17.2)).toEqual({ found: "known", why: "w", miss: { mistake: "m" } });
  });
});

describe("the ladder of new problems", () => {
  it("starts where it can be won, teaches again after two misses, and ends after two wins or when it is enough", () => {
    expect([startAt(3, true), startAt(3, false)]).toEqual([2, 1]);
    expect(next(3, 2, [{ level: 2, ok: true }])).toEqual({ do: "problem", level: 3 });
    expect(next(2, 1, [{ level: 2, ok: true }, { level: 2, ok: true }])).toEqual({ do: "won", harder: 3 });
    expect(next(3, 2, [{ level: 2, ok: false }, { level: 2, ok: false }])).toEqual({ do: "teach", level: 1 });
    expect(next(3, 1, Array(12).fill({ level: 1, ok: false }))).toEqual({ do: "rest" });
  });
});

it("offers exactly the lessons that have a coach (node scripts/index-coaches.mjs)", () => {
  if (!only) expect(LESSONS.map((l) => l.slug).filter(hasCoach).toSorted()).toEqual(slugs.toSorted());
});

it("writes numbers like the lessons", () => {
  expect([1200, 0.0412345, -0.5, 300000000, 6.62607e-34, 1e-9, 58.8, 540, 1234567, 0, 12345, 112.5, 847.72271, 0.1 + 0.2].map((n) => num(n)))
    .toEqual(["1,200", "0.0412", "−0.5", "3 × 10⁸", "6.63 × 10⁻³⁴", "10⁻⁹", "58.8", "540", "1.23 × 10⁶", "0", "12,345", "112.5", "848", "0.3"]);
});

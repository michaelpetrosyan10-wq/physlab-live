import { describe, expect, it } from "vitest";
import { LESSONS } from "@/lib/lessons";
import { readNumber } from "./number";
import { onMainRoad } from "./path";
import { planFor } from "./plan";
import { reminder } from "./reminder";
import { standingOf, tally, type Known } from "./standing";

const plan = (slug: string) => planFor(LESSONS.find((l) => l.slug === slug)!, LESSONS);

describe("a lesson's plan", () => {
  it("is small, and carries no text of other lessons", () => {
    for (const lesson of LESSONS) {
      const made = planFor(lesson, LESSONS);
      expect(JSON.stringify(made).length, lesson.slug).toBeLessThan(15_000);
      expect(made.keys).toHaveLength(lesson.steps.length);
    }
  });
  it("leads to the next lesson of the main road when that skips some", () => {
    expect(plan("atoms").roadNext?.slug).toBe("conservation-of-energy");
    expect(plan("newtons-laws").roadNext).toBeNull();
    for (const { slug } of LESSONS) expect(onMainRoad(plan(slug).roadNext?.slug ?? "atoms")).toBe(true);
  });
  it("tells which lesson is meant by the last one, when the main road went past it", () => {
    expect(plan("induction").roadGap).toMatchObject({ slug: "vector-potential", says: "the last lesson" });
    expect(plan("crystal-electrons").roadGap).toMatchObject({ slug: "more-two-states", says: "two lessons ago" });
    expect(plan("momentum").roadGap).toBeNull();
    for (const { slug } of LESSONS) expect(onMainRoad(plan(slug).roadGap?.slug ?? "none")).toBe(false);
  });
  it("tells what a lesson builds on, and how long its deeper parts are", () => {
    expect(plan("momentum").buildsOn).toEqual([{ slug: "newtons-laws", title: LESSONS.find((l) => l.slug === "newtons-laws")!.title }]);
    const { deeper, part } = plan("gyroscopes");
    expect(Object.keys(deeper).map(Number)).toEqual([...new Set(part.filter((head) => head >= 0))]);
    expect(Math.min(...Object.values(deeper))).toBeGreaterThanOrEqual(1);
  });
});

it("reminds a returning learner in two lines, at every step of every lesson", () => {
  for (const { steps } of LESSONS) {
    for (let at = 1; at < steps.length; at++) for (const line of reminder(steps, at)) {
      expect(line).toMatch(/\.$/);
      expect(line.length).toBeLessThan(170);
    }
  }
});

describe("what is known of a lesson", () => {
  const known: Known = {
    done: ["a", "b", "c", "d"], started: ["b", "e"], today: 100,
    cards: { a: { level: 0, due: 101, missed: [] }, b: { level: 3, due: 120, missed: [] }, c: { level: 3, due: 100, missed: [] }, d: { level: 4, due: null, missed: [] } },
  };
  it("is not called firm before it has lasted", () => {
    expect(["a", "b", "c", "d", "e", "f"].map((slug) => standingOf(slug, known))).toEqual(["done", "firm", "due", "firm", "begun", "new"]);
    expect(tally(["a", "b", "c", "d", "e", "f"], known)).toEqual({ new: 1, begun: 1, done: 1, due: 1, firm: 2 });
  });
});

it("reads numbers as people type them", () => {
  expect(["12.5", " 0,5", "11,400", "−3", "1e3", "1,234,567"].map((text) => readNumber(text))).toEqual([12.5, 0.5, 11400, -3, 1000, 1234567]);
  expect(["", "abc", "1.2.3", "5 m", "1/0", "/2"].map((text) => readNumber(text))).toEqual([null, null, null, null, null, null]);
  expect(["11 400", "0,125", ",5", "3/4", "3 × 10⁸", "2*10^-3", "1.5x10⁻²"].map((text) => readNumber(text))).toEqual([11400, 0.125, 0.5, 0.75, 3e8, 0.002, 0.015]);
  expect(["10^-4", "10⁻⁴", "-10^3", "10 ^ 2", "104", "10"].map((text) => readNumber(text))).toEqual([0.0001, 0.0001, -1000, 100, 104, 10]);
  expect([readNumber("25%", "%"), readNumber("5 m/s", "m/s"), readNumber("5 km", "m"), readNumber("%", "%")]).toEqual([25, 5, null, null]);
});

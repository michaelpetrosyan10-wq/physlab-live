import { describe, expect, it } from "vitest";
import { readMade } from "@/lib/coach/id";
import { coach as newton } from "@/lib/coach/lessons/newtons-laws";
import { coach as vectors } from "@/lib/coach/lessons/vectors";
import { keyOnPaper, MOST, newSheet, numbersNeeded, printOf, problems, readSheet, sheetHref, type Sheet } from "./sheet";

const ready = ["vectors", "newtons-laws"];
const read = (text: string) => readSheet(new URLSearchParams(text), ready);
const sheet = (more: Partial<Sheet> = {}): Sheet => ({ lessons: ready, ideas: [], level: null, count: 12, seed: 48213, ...more });

describe("the address of a sheet", () => {
  it("holds everything", () => {
    for (const one of [sheet(), sheet({ level: 3, count: 30, print: "1a2b3c" }), sheet({ lessons: ["newtons-laws"], ideas: ["newtons-laws.total-force"] })]) expect(read(sheetHref(one).split("?")[1])).toEqual(one);
  });
  it("gives sensible values for nonsense", () => {
    expect(read("lessons=gone&ideas=gone.x&level=7&count=900&sheet=-3&print=!!")).toEqual({ lessons: [], ideas: [], level: null, count: MOST, seed: 0 });
    expect(read("lessons=vectors&count=0")).toMatchObject({ lessons: ["vectors"], count: 1 });
  });
  it("draws seeds that it can read again", () => { for (const luck of [0, 0.4, 0.9999999]) expect(read(`sheet=${newSheet(() => luck)}`).seed).toBeGreaterThan(0); });
});

describe("the problems of a sheet", () => {
  const coaches = [vectors, newton];
  it("are the same every time, and others for another seed", () => {
    expect(problems(sheet(), coaches)).toEqual(problems(sheet(), coaches));
    expect(printOf(problems(sheet(), coaches))).not.toBe(printOf(problems(sheet({ seed: 48214 }), coaches)));
  });
  it("never repeat, also on the longest sheet", () => {
    for (const level of [null, 1, 2, 3] as const) for (const seed of [11111, 22222, 33333]) {
      const made = problems(sheet({ count: MOST, level, seed }), coaches);
      expect(made).toHaveLength(MOST);
      expect(new Set(made.map(({ step }) => step.question)).size).toBe(MOST);
    }
  });
  it("go from easy to hard, or stay at one level", () => {
    const levels = problems(sheet(), coaches).map(({ about }) => about.level);
    expect(levels).toEqual(levels.toSorted());
    expect(new Set(levels)).toEqual(new Set([1, 2, 3]));
    expect(new Set(problems(sheet({ level: 2 }), coaches).map(({ about }) => about.level))).toEqual(new Set([2]));
  });
  it("take turns between the lessons, and keep to the ideas that were picked", () => {
    const made = problems(sheet({ ideas: ["newtons-laws.total-force"] }), coaches).map(({ id }) => readMade(id)!);
    expect(made.filter(({ lesson }) => lesson === "vectors")).toHaveLength(6);
    expect(new Set(made.filter(({ lesson }) => lesson === "newtons-laws").map(({ idea }) => idea))).toEqual(new Set(["total-force"]));
  });
  it("have a key for every kind of answer", () => {
    for (const made of problems(sheet({ count: MOST }), coaches)) {
      if (made.step.kind === "ask") expect("ABCD".slice(0, made.step.options.length)).toContain(keyOnPaper(made));
      else expect(keyOnPaper(made)).toMatch(/\d/);
    }
  });
  it("name the numbers of nature that nobody has given", () => {
    const made = problems(sheet({ count: MOST }), coaches), needed = numbersNeeded(made);
    const uses = made.some(({ step, about }) => about.solution.some((line) => /(?<![\d.,])9\.8(?!\d)/.test(line)) && !/(?<![\d.,])9\.8(?!\d)/.test(step.question));
    expect(needed.some((text) => text.startsWith("g ="))).toBe(uses);
  });
});

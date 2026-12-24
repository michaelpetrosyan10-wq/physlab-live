import { describe, expect, it } from "vitest";
import { clean } from "@/lib/coach/check";
import { LESSONS } from "@/lib/lessons";
import { unitPieces } from "./calc";
import { catches, explain as marked, judge, testsOf } from "./cannot";
import { CASES } from "./cannot-data";

const explain = (...of: Parameters<typeof marked>) => unitPieces(marked(...of)).join("");

it("has at least 60 cases from all over the course", () => {
  expect(CASES.length).toBeGreaterThanOrEqual(60);
  expect(new Set(CASES.map(({ id }) => id)).size).toBe(CASES.length);
  const at = CASES.map(({ lesson }) => LESSONS.findIndex(({ slug }) => slug === lesson));
  expect(CASES.filter((_, i) => at[i] < 0).map(({ id }) => id)).toEqual([]);
  for (const [from, to] of [[0, 52], [52, 94], [94, 115]]) expect(at.filter((i) => i >= from && i < to).length).toBeGreaterThan(5);
});

describe.each(CASES.map((one) => [one.id, one] as const))("%s", (_id, one) => {
  it("has a right formula that stands every test", () => {
    for (const test of testsOf(one)) { const v = judge(one, one.formulas[0], test); expect(v.caught, `${one.formulas[0]}, ${test === "unit" ? test : one.trials[test][0]}: gives ${v.gives}, wants ${v.wants}`).toBe(false); }
  });
  it("has at least one that cannot be right, and four different ones", () => {
    const left = one.formulas.filter((f) => catches(one, f).length === 0);
    expect(left.length).toBeLessThan(4);
    expect(new Set(one.formulas).size).toBe(4);
    // Where a wrong one stays, the words at the end have to speak about it.
    if (left.length > 1) expect(one.why).toMatch(/\btests? leaves?\b|units? catch|than units|they leave|\bleave\b/);
  });
  it("explains every test for every formula in clean words", () => {
    for (const f of one.formulas) for (const test of testsOf(one)) {
      const text = explain(one, f, test), { caught } = judge(one, f, test);
      clean(text, `${one.id} ${f}`);
      expect(text, text).toMatch(/\.$/);
      expect(/does not catch it|look for a case/.test(text), text).toBe(!caught);
      // A nought under the line has no value, and nobody should meet it.
      expect(text).not.toMatch(/\/ 0(?![\d.,])|\?/);
    }
    // The four stand in another order for everyone, so nothing may be said about "the second one".
    expect(one.why).not.toMatch(/\b(?:first|second|third|fourth|last) (?:one|formula)\b/);
  });
  it("has clean words", () => {
    [one.ask, one.wanted, one.why, ...one.formulas, ...one.trials.flatMap(([when, , , because]) => [when, because])].forEach((text) => clean(text, one.id));
    expect(one.ask).toMatch(/\?$/);
    for (const f of one.formulas) for (const test of testsOf(one)) { const v = judge(one, f, test); clean(v.gives, `${one.id} ${f}`); }
  });
});

it("mixes both kinds of tests, and keeps a few where the tests cannot decide", () => {
  const caught = CASES.flatMap((one) => one.formulas.slice(1).map((f) => catches(one, f)));
  expect(caught.filter((all) => all.includes("unit")).length).toBeGreaterThan(50);
  expect(caught.filter((all) => all.length > 0 && !all.includes("unit")).length).toBeGreaterThan(50);
  const open = caught.filter((all) => all.length === 0).length;
  expect(open).toBeGreaterThan(4);
  expect(open).toBeLessThan(15);
});

describe("the words about a test", () => {
  const of = (id: string) => CASES.find((one) => one.id === id)!;
  it("put the units in the place of the letters", () => {
    expect(explain(of("throw-up"), "v / (2 g)", "unit")).toBe("Put the unit of each letter in its place: (m/s) / (m/s²). That makes s. But the height is in m.");
    expect(explain(of("slow-clock"), "t / (1 − v²)", "unit")).toBe("Look at 1 − v². There 1 is a plain number, and v² is in m²/s². Things with different units can be neither added nor taken away from each other.");
    expect(explain(of("half-life"), "(½)^t", "unit")).toBe("Look at the power, t. It is in s. But a power says how often to multiply, so it has to be a plain number.");
  });
  it("put the extreme case into the formula", () => {
    expect(explain(of("meeting"), "d / (u − v)", 1)).toBe("When both walk equally fast, it should give d / (2 u). They meet in the middle, after half the way. But with v = u this one says d / (u − u), and that gives more and more, without end.");
    expect(explain(of("slope"), "g cos θ", 1)).toContain("with θ = 90° this one says g cos 90°, and that gives 0.");
    expect(explain(of("water-wave"), "√((g / k) / tanh(k h))", 0)).toContain("√((g / k) / tanh(k × 0.001))");
    expect(explain(of("slow-clock"), "t / √(1 − v/c)", 2)).toContain("with −v in the place of v this one says t / √(1 − (−v)/c)");
  });
});

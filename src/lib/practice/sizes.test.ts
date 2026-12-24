import { describe, expect, it } from "vitest";
import { clean, words } from "@/lib/coach/check";
import { LESSONS } from "@/lib/lessons";
import { estimate, inHead, inWords, LADDERS, marksFor, off, partText, plainly, rungText, UNIT_SAYS, verdict, written } from "./sizes";
import { SIZES, type SizeUnit } from "./sizes-data";

it("has at least 80 quantities from every part of the course, each asked once", () => {
  expect(SIZES.length).toBeGreaterThanOrEqual(80);
  expect(new Set(SIZES.map(({ id }) => id)).size).toBe(SIZES.length);
  expect(new Set(SIZES.map(({ ask }) => ask)).size).toBe(SIZES.length);
  const places = SIZES.map(({ lesson }) => LESSONS.findIndex(({ slug }) => slug === lesson));
  expect(SIZES.filter((_, i) => places[i] < 0).map(({ id }) => id)).toEqual([]);
  for (const [from, to] of [[0, 52], [52, 94], [94, 115]]) expect(places.filter((p) => p >= from && p < to).length).toBeGreaterThan(6);
});

describe.each(SIZES.map((s) => [s.id, s] as const))("%s", (_id, s) => {
  it("has an honest value and range", () => {
    const [low, high] = s.range;
    expect(low).toBeGreaterThan(0);
    expect(s.value).toBeGreaterThanOrEqual(low);
    expect(s.value).toBeLessThanOrEqual(high);
  });
  it("comes out of its own parts, within a factor of three of the value", () => {
    const ratio = estimate(s) / s.value;
    expect(ratio, `${written(s)} = ${estimate(s)}, but it is ${s.value}`).toBeGreaterThan(1 / 3);
    expect(ratio, `${written(s)} = ${estimate(s)}, but it is ${s.value}`).toBeLessThan(3);
    expect(off(Math.round(Math.log10(estimate(s))), s.range)).toBeLessThanOrEqual(1);
  });
  it("uses every part, and says it in clean words", () => {
    s.parts.forEach(([words], i) => { expect(words.split("{}")).toHaveLength(2); expect(s.how).toMatch(new RegExp(`(?<![a-z])${"abcde"[i]}(?![a-z])`)); });
    [s.ask, s.note, ...s.parts.map(partText), written(s)].forEach((text) => clean(text, s.id));
    expect(s.ask).toMatch(/\?$/);
    expect(written(s)).not.toMatch(/(?<![a-z])[a-e](?![a-z])/);
  });
  it("says why the parts go together, and what every other number in it is", () => {
    clean(s.so, s.id);
    expect(words(s.so)).toBeGreaterThan(4);
    expect(words(s.so)).toBeLessThan(75);
    expect(s.so).toMatch(/\.$/);
    // A 4 π, a ½ or a √3 that nobody explains is a step left out.
    if (/π/.test(s.how)) expect(`${s.so} ${s.note}`).toMatch(/π/);
    for (const [, n] of s.how.matchAll(/(?<![\d⁻^(/])(\d+)(?![\d)]*\))/g)) if (!/π/.test(s.how)) expect(`${s.so} ${s.note}`, `the ${n} in ${s.how}`).toMatch(new RegExp(`\\b${n}\\b|half|twice|both|sixth|ten |three|one`, "i"));
  });
  it("can be worked out in the head, and comes to the same", () => {
    const lines = inHead(s), last = lines.at(-1);
    lines.forEach((line) => { clean(line.do, s.id); if (line.why) clean(line.why, s.id); });
    if (!last) return;
    // The result stands behind "that is" or "Together", or behind the last sign of the line.
    const result = last.do.startsWith("In front") ? last.why!.split(/that is |Together /).at(-1)! : last.do.split(/[≈=] /).at(-1)!;
    const [, front = "1", power = ""] = /^(?:([\d.,]*\d)(?: × |(?![⁻⁰¹²³⁴-⁹\d])))?(?:10([⁻⁰¹²³⁴-⁹]+))?/.exec(result)!;
    const value = Number(front.replaceAll(",", "")) * 10 ** Number([...power].map((c) => (c === "⁻" ? "-" : "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c))).join(""));
    expect(Math.abs(value / estimate(s) - 1), `${result} for ${estimate(s)}`).toBeLessThan(0.05);
  });
  it("fits on its ladder with room above and below", () => {
    const { low, high } = LADDERS[s.unit], power = Math.log10(s.value);
    expect(power - low).toBeGreaterThan(1.5);
    expect(high - power).toBeGreaterThan(1.5);
    expect(Object.keys(marksFor(s)).length).toBeGreaterThan(2);
  });
});

it("writes the calculation so that it can be read in one way only", () => {
  expect(written({ how: "a × b² / c", parts: [["", 3], ["", 3e8], ["", 2e30]] })).toBe("3 × (3 × 10⁸)² / (2 × 10³⁰)");
  expect(written({ how: "√a / 2", parts: [["", 1e6]] })).toBe("√(10⁶) / 2");
  expect(written({ how: "(a / b)^(1/3)", parts: [["", 0.5], ["", 6e23]] })).toBe("(0.5 / (6 × 10²³))^(1/3)");
});

describe("working it out in the head", () => {
  const lines = (how: string, unit: SizeUnit, ...values: number[]) => inHead({ how, unit, parts: values.map((v) => ["", v] as const) });
  it("adds the powers of ten, and turns those under the line", () =>
    expect(lines("a × b / c", "m", 1400, 3e8, 6e-3)).toEqual([{ do: "In front: 1.4 × 3 / 6 = 0.7. Powers of ten: 3 + 8 + 3 = 14.", why: "Read 1,400 as 1.4 × 10³ and 0.006 as 6 × 10⁻³. Powers of ten are only added. Under the line a power of ten changes its sign. Together 0.7 × 10¹⁴, and that is 7 × 10¹³ m." }]));
  it("makes the power of ten even before it takes a root", () => {
    const [inside, root, ...none] = lines("√(a × b)", "m/s", 10, 2.5e6);
    expect(inside.do).toBe("Under the root. In front: 10 × 2.5 = 25. Powers of ten: 6.");
    expect(root).toEqual({ do: "√(25 × 10⁶) = 5,000 m/s", why: "The root leaves half of it: 6 becomes 3. And the root of 25 is 5." });
    expect(none).toEqual([]);
    expect(lines("√a", "", 4e9)[0].why).toContain("Write 4 × 10⁹ as 40 × 10⁸, so that the power of ten can be shared.");
  });
  it("leaves small numbers alone", () => expect(lines("a × b", "N", 8, 10)).toEqual([]));
  it("has a word for every unit that is not a length, a weight or a time", () => { for (const [unit, words] of Object.entries(UNIT_SAYS)) { clean(words, unit); expect(words).toMatch(/\.$/); } expect(Object.keys(UNIT_SAYS).length).toBe(Object.keys(LADDERS).length - 3); });
});

describe("a rung in words", () => {
  it.each([
    [-6, "kg", "1 milligram"], [0, "kg", "1 kilogram"], [-30, "kg", ""], [3, "kg", "1 ton"], [12, "kg", "1 billion tons"], [-10, "m", "100 picometers"], [-7, "m", "100 nanometers"], [-2, "m", "1 centimeter"], [4, "m", "10 kilometers"], [11, "m", "100 million kilometers"],
    [5, "s", "about 1 day"], [9, "s", "about 32 years"], [-8, "s", "10 nanoseconds"], [17, "s", "about 3 billion years"], [16, "s", "about 300 million years"], [2, "m/s", "100 meters a second"], [4, "m/s", "10 kilometers a second"], [-9, "m/s", "30 millimeters a year"], [6, "J", "1 megajoule"], [5, "V/m", "100 kilovolts per meter"],
    [14, "Hz", "100 terahertz"], [9, "", "1 billion"], [10, "", "10 billion"], [0, "", ""], [2, "", "100"], [25, "", ""], [-4, "T", "100 microteslas"],
  ] as [number, SizeUnit, string][])("10^%i %s is %s", (power, unit, words) => expect(inWords(power, unit)).toBe(words));
  it("is clean on every ladder", () => {
    for (const [unit, { low, high, marks }] of Object.entries(LADDERS) as [SizeUnit, (typeof LADDERS)[SizeUnit]][]) {
      for (let p = low; p <= high; p++) { const words = inWords(p, unit); if (words) clean(words, `${p} ${unit}`); }
      for (const [p, mark] of Object.entries(marks)) { clean(mark, p); expect(mark.length, mark).toBeLessThan(34); expect(Number(p)).toBeGreaterThanOrEqual(low); expect(Number(p)).toBeLessThanOrEqual(high); }
    }
    expect(rungText(0, "m")).toBe("1 m");
    expect(rungText(-6, "kg")).toBe("10⁻⁶ kg");
  });
});

describe("a measured value in everyday words", () => {
  it.each([
    [2e-7, "kg", "0.2 milligrams"], [6e24, "kg", ""], [2e12, "kg", "2 billion tons"], [1000, "kg", "1 ton"], [240, "kg", ""], [1.5e11, "m", "150 million kilometers"], [3.8e8, "m", "380,000 kilometers"], [1e-4, "m", "0.1 millimeters"], [2, "m", ""], [1.5e-34, "m", ""],
    [2.5e9, "s", "79 years"], [2.5e6, "s", "29 days"], [2e-8, "s", "20 nanoseconds"], [5e-9, "m/s", "160 millimeters a year"], [2.2e6, "m/s", "2,200 kilometers a second"], [1e5, "N", "100 kilonewtons"], [5.7e14, "Hz", "570 terahertz"], [1e9, "W", "1 gigawatt"], [6.5e10, "", "65 billion"], [1.5e7, "K", "15 million degrees"],
  ] as [number, SizeUnit, string][])("%d %s is %j", (x, unit, words) => expect(plainly(x, unit)).toBe(words));
  it("is clean for all of them", () => { for (const s of SIZES) { const words = plainly(s.value, s.unit); if (words) clean(words, s.id); } });
});

it("judges a guess as a physicist would", () => {
  const range = [2e-7, 4e-7] as const;
  expect([-7, -6, -8, -5, -9, 3].map((p) => verdict(off(p, range)))).toEqual(["exact", "exact", "near", "near", "near", "far"]);
  expect(verdict(off(-6, [2e-8, 1e-7]))).toBe("good");
});

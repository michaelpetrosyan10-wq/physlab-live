import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SketchPicture } from "@/components/lessons/sketch";
import type { Of, Part, Single, Sketch } from "@/lib/lessons/sketch";
import { LESSONS } from "@/lib/lessons";
import { point, read, work } from "@/lib/lessons/write";
import { drawScene } from "./board";
import { drawSketch, KINDS, sketchProblems } from "./draw";
import { EXAMPLES } from "./examples";
import { clip, dist, formulaOf, len, meet, readPath, thin, type V } from "./geo";
import { claimOf, spoken, typeset, widthOf } from "./label";
import { withDrawings } from "./lesson";
import { planetAt } from "./scenes-motion";
import { THINGS } from "./things";

const problems = (sketch: Sketch) => sketchProblems(read("", sketch));
const free = (parts: Part[], more: Partial<Of<"free">> = {}): Of<"free"> => ({ kind: "free", shows: "A test", parts, ...more });
const html = (sketch: Sketch, lit: string[] = [], waiting: string[] = []) => renderToStaticMarkup(createElement(SketchPicture, { drawing: drawSketch(sketch).drawing, finger: { lit, waiting } }));
const all = Object.entries(EXAMPLES).flatMap(([kind, list]) => list.map((sketch, i) => [`${kind} ${i + 1}`, sketch] as const));

describe("examples", () => {
  it("has some of every kind", () => expect(Object.keys(EXAMPLES).sort()).toEqual([...KINDS].sort()));

  it.each(all)("%s keeps every rule and fits on a phone", (_, sketch) => {
    expect(problems(sketch)).toEqual([]);
    const { drawing, names } = drawSketch(sketch);
    expect(drawing.w).toBe(400);
    expect(drawing.h).toBeLessThanOrEqual(400);
    expect(drawing.marks.length).toBeGreaterThan(0);
    expect(drawing.words.length).toBeGreaterThan(30);
    expect(drawing.words).not.toMatch(/undefined|NaN|\[object| {2}/);
    expect(names.length).toBeGreaterThan(0);
    const svg = html(sketch);
    expect(svg).not.toMatch(/NaN|undefined|Infinity/);
    // Letters on a phone 300 pixels wide are never smaller than 11 pixels, and small marks are part of a larger letter.
    for (const { z, x, y } of drawing.labels) {
      expect(z * 0.75).toBeGreaterThan(9);
      expect(x).toBeGreaterThan(0);
      expect(x).toBeLessThan(400);
      expect(y).toBeGreaterThan(0);
      expect(y).toBeLessThan(drawing.h + 4);
    }
    // No drawing costs a page more than a small photograph would.
    expect(JSON.stringify(drawing).length).toBeLessThan(40_000);
  });

  it("looks the same every time", () => {
    for (const [, sketch] of all) expect(JSON.stringify(drawSketch(sketch))).toBe(JSON.stringify(drawSketch(sketch)));
  });

  it("uses only colors that the board has", () => {
    const css = readFileSync("src/components/lessons/sketch.css", "utf8");
    const known = new Set([...css.matchAll(/--sk-([a-z-]+):/g)].map(([, name]) => name));
    for (const [, sketch] of all) {
      const { marks, labels } = drawSketch(sketch).drawing;
      for (const paint of [...marks.flatMap(({ fill, line }) => [fill, line]), ...labels.flatMap(({ color, rim }) => [color, rim])]) if (paint && paint !== "none") expect(known, paint).toContain(paint.replace(".", "-"));
    }
    for (const { color, layers } of Object.values(THINGS)) for (const paint of [color, ...layers.flatMap(({ fill, line }) => [fill, line])]) if (paint && paint !== "main") expect(known, paint).toContain(paint.replace(".", "-"));
  });
});

describe("the guide for authors", () => {
  const guide = readFileSync("src/lib/lessons/SKETCHES.md", "utf8");
  it("shows the examples that are tested here, and all of them", () => {
    const shown = [...guide.matchAll(/^\{ kind: .*\}$/gm)].map(([line]) => new Function(`return (${line})`)() as Sketch);
    expect(shown).toHaveLength(all.length);
    for (const [name, sketch] of all) expect(shown, name).toContainEqual(sketch);
  });
  it("has a chapter for every kind, and names every lesson once", () => {
    for (const kind of KINDS) expect(guide, kind).toMatch(kind === "free" ? /^# The free kind$/m : new RegExp(`^## ${kind}$`, "m"));
    const table = guide.slice(guide.indexOf("| Lesson |"), guide.indexOf("# Arrows and forces"));
    const listed = [...table.matchAll(/^\| ([a-z, -]+) \|/gm)].flatMap(([, slugs]) => slugs.split(", "));
    expect(listed.filter((slug) => slug !== "---").sort()).toEqual(LESSONS.map(({ slug }) => slug).sort());
  });
});

describe("the lessons", () => {
  const drawn = LESSONS.flatMap(({ slug, steps }) => steps.flatMap((step, i) => ((step.kind === "read" || step.kind === "work") && (step.sketch || (step.kind === "work" && step.lines.some((line) => line.point))) ? [[`${slug}, step ${i + 1}: ${step.title}`, step] as const] : [])));
  it.each(drawn)("%s", (_, step) => {
    expect(sketchProblems(step)).toEqual([]);
    // A sketch that nobody has to look for a place for: it never stands below all paragraphs of a long text.
    if ("sketch" in step && step.sketch) expect(step.sketch.after ?? 1).toBeLessThanOrEqual(step.body.length);
  });
  it("sends a drawing that stays small", () => {
    for (const lesson of LESSONS) {
      const { sketches } = withDrawings(lesson);
      const size = JSON.stringify(sketches).length, count = Object.keys(sketches).length;
      expect(size, lesson.slug).toBeLessThan(20_000 + 12_000 * count);
    }
  });
});

describe("the colors of the board can be read", () => {
  const css = readFileSync("src/components/lessons/sketch.css", "utf8");
  const read = (block: string) => Object.fromEntries([...block.matchAll(/--sk-([a-z-]+): (#[0-9a-f]{6});/g)].map(([, name, value]) => [name, value]));
  const paper = read(css.slice(0, css.indexOf(".dark .sketch")));
  const night = { ...paper, ...read(css.slice(css.indexOf(".dark .sketch"))) };
  const light = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
  const contrast = (a: string, b: string) => ([x, y] = [light(a), light(b)].sort((p, q) => q - p)) => (x + 0.05) / (y + 0.05);
  it.each([["paper", paper], ["night", night]] as const)("%s", (_, colors) => {
    for (const tone of ["ink", "quiet", "orange", "blue", "gold", "green", "pink", "purple"]) {
      expect(contrast(colors[tone], colors.board)(), `line ${tone}`).toBeGreaterThan(3);
      expect(contrast(colors[`${tone}-text`] ?? colors[tone], colors.board)(), `letters ${tone}`).toBeGreaterThan(4.5);
      if (tone !== "ink") expect(contrast(colors.dark, colors[`${tone}-fill`])(), `on ${tone}`).toBeGreaterThan(4.5);
    }
  });
});

describe("labels", () => {
  const parts = (text: string) => typeset(text).map(({ t, s, v }) => [t, s, v]).flat();
  it("lean letters, upright numbers, small marks", () => {
    expect(typeset("m g sin θ")).toEqual([{ t: "m", s: "lean" }, { t: " ", s: "math" }, { t: "g", s: "lean" }, { t: " sin ", s: "math" }, { t: "θ", s: "lean" }]);
    expect(typeset("v₁")).toEqual([{ t: "v", s: "lean" }, { t: "1", s: "math", v: -1 }]);
    expect(typeset("r²")).toEqual([{ t: "r", s: "lean" }, { t: "2", s: "math", v: 1 }]);
    expect(typeset("vx")).toEqual([{ t: "v", s: "lean" }, { t: "x", s: "lean", v: -1 }]);
    expect(typeset("θ_out")).toEqual([{ t: "θ", s: "lean" }, { t: "out", s: "word", v: -1 }]);
  });
  it("tells words and measures from symbols", () => {
    expect(typeset("the short side")).toEqual([{ t: "the short side", s: "word" }]);
    expect(typeset("5 m/s")).toEqual([{ t: "5 m/s", s: "word" }]);
    expect(typeset("a rope")).toEqual([{ t: "a rope", s: "word" }]);
    expect(parts("2 m g")).toContain("lean");
    expect(typeset("shadow of A").at(-1)).toEqual({ t: "A", s: "lean" });
  });
  it("knows about how wide they are", () => {
    expect(widthOf(typeset("friction"), 20)).toBeGreaterThan(50);
    expect(widthOf(typeset("friction"), 20)).toBeLessThan(85);
    expect(widthOf(typeset("m g sin θ"), 40)).toBeCloseTo(2 * widthOf(typeset("m g sin θ"), 20), 6);
  });
  it("reads the number that a label claims", () => {
    expect(claimOf("10 m")).toEqual({ value: 10, unit: "m" });
    expect(claimOf("r = 2.5")).toEqual({ value: 2.5, unit: "" });
    expect(claimOf("1,200 N")).toEqual({ value: 1200, unit: "N" });
    expect(claimOf("37°")).toEqual({ value: 37, unit: "°" });
    for (const label of ["2 r", "m g", "0.7 × F", "v₁", "", "d sin θ"]) expect(claimOf(label), label).toBeNull();
    expect(spoken("θ_out\nhere")).toBe("θ out here");
  });
});

describe("geometry", () => {
  it("cuts lines at a window", () => {
    expect(clip([[-2, 0.5], [2, 0.5]], [0, 0, 1, 1])).toEqual([[[0, 0.5], [1, 0.5]]]);
    expect(clip([[-2, 3], [2, 3]], [0, 0, 1, 1])).toEqual([]);
    expect(clip([[0.2, 0.2], [0.5, 3], [0.8, 0.2]], [0, 0, 1, 1])).toHaveLength(2);
  });
  it("leaves out points without moving the line", () => {
    const line = Array.from({ length: 101 }, (_, i): V => [i, 0]);
    expect(thin(line, 0.1)).toEqual([[0, 0], [100, 0]]);
    expect(thin([[0, 0], [5, 4], [10, 0]], 0.1)).toHaveLength(3);
  });
  it("finds where lines meet", () => {
    expect(meet([0, 0], [1, 1], [4, 0], [-1, 1])).toEqual([2, 2]);
    expect(meet([0, 0], [1, 1], [4, 0], [1, 1])).toBeNull();
  });
  it("reads formulas", () => {
    const value = (text: string, x: number) => formulaOf(text)(x);
    expect(value("2 x^2 + 1", 3)).toBe(19);
    expect(value("-x^2", 3)).toBe(-9);
    expect(value("exp(-x^2 / 2)", 0)).toBe(1);
    expect(value("sin(pi x) / 2", 0.5)).toBeCloseTo(0.5, 12);
    expect(value("3 (x − 1) (x + 1)", 2)).toBe(9);
    expect(value("1/x^2", 2)).toBe(0.25);
    expect(value("2^-x", 1)).toBe(0.5);
    expect(value("cos(x)^2", Math.PI / 3)).toBeCloseTo(0.25, 12);
    expect(value("cos x^2", 2)).toBeCloseTo(Math.cos(4), 12);
    expect(value("(x + 1)^2 / 2", 3)).toBe(8);
    expect(() => formulaOf("2 y")).toThrow();
    expect(() => formulaOf("(x + 1")).toThrow();
    expect(() => formulaOf("x ? 2")).toThrow();
  });
  it("reads the shapes of the things", () => {
    expect(readPath("M0 0H1V1Z")).toEqual([[[0, 0], [1, 0], [1, 1], [0, 0]]]);
    for (const [name, { layers }] of Object.entries(THINGS)) for (const { d } of layers) if (d) for (const line of readPath(d)) for (const p of line) expect(Math.max(...p.map(Math.abs)), name).toBeLessThan(2);
  });
  it("moves a planet by equal areas", () => {
    const area = (from: number, to: number) => {
      let sum = 0;
      for (let i = 0; i < 400; i++) {
        const [[x, y], [u, v]] = [planetAt(0.6, from + ((to - from) * i) / 400), planetAt(0.6, from + ((to - from) * (i + 1)) / 400)];
        sum += (x * v - y * u) / 2;
      }
      return sum;
    };
    expect(area(-0.05, 0.05)).toBeCloseTo(area(0.45, 0.55), 4);
    expect(len(planetAt(0.6, 0))).toBeCloseTo(0.4, 9);
    expect(len(planetAt(0.6, 0.5))).toBeCloseTo(1.6, 9);
  });
});

/** The end of an arrow or line in a drawing, by the name of its part. */
const ends = (sketch: Single, name: string) => {
  const mark = drawSketch(sketch).drawing.marks.find(({ n, line }) => n?.includes(name) && line && line !== "board")!;
  const points = [...mark.d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]): V => [Number(x), Number(y)]);
  return { from: points[0], to: points.at(-1)!, way: [points.at(-1)![0] - points[0][0], points[0][1] - points.at(-1)![1]] as V };
};
const angle = ([x, y]: V) => (Math.atan2(y, x) * 180) / Math.PI;

describe("scenes are computed from their numbers", () => {
  it("splits the weight on a slope", () => {
    const p: Of<"ramp"> = { kind: "ramp", angle: 30 };
    const [weight, down, into] = ["weight", "down", "into"].map((name) => ends(p, name).way);
    expect(angle(weight)).toBeCloseTo(-90, 0);
    expect(angle(down)).toBeCloseTo(-150, 0);
    expect(angle(into)).toBeCloseTo(-60, 0);
  });
  it("lets friction be no larger than it has to be", () => {
    expect(drawSketch({ kind: "ramp", angle: 20, friction: 0.9 }).drawing.words).toContain("holds it");
    expect(drawSketch({ kind: "ramp", angle: 40, friction: 0.2 }).drawing.words).toContain("not enough");
  });
  it("bends light by the law of the sines", () => {
    expect(drawSketch({ kind: "surface", angle: 45, n: [1, 1.5] }).drawing.words).toContain("28.1 degrees");
    expect(angle(ends({ kind: "surface", angle: 45, n: [1, 1.5] }, "bent").way)).toBeCloseTo(-90 + 28.1, 0);
    expect(drawSketch({ kind: "surface", angle: 60, n: [1.5, 1] }).drawing.words).toContain("Nothing gets through");
  });
  it("puts the image of a lens where the rays meet", () => {
    const words = drawSketch({ kind: "lens", f: 10, object: 30 }).drawing.words;
    expect(words).toContain("meet 15 behind the lens");
    expect(words).toContain("0.5 times as large");
    expect(drawSketch({ kind: "lens", f: 10, object: 5 }).drawing.words).toContain("upright and 2 times as large");
  });
  it("adds arrows", () => {
    expect(drawSketch({ kind: "arrows", arrows: [{ label: "a", to: [3, 0] }, { label: "b", to: [0, 4] }], chain: true, sum: "c" }).drawing.words).toContain("5 long, up to the right");
    expect(drawSketch({ kind: "arrows", row: { count: 12, turn: 30 } }).drawing.words).toContain("The chain closes");
    expect(drawSketch({ kind: "arrows", arrows: [{ label: "a", to: [1, 0] }, { label: "b", to: [0, 1] }], sum: "?" }).drawing.words).not.toMatch(/1\.4/);
  });
  it("tips a lever to its heavier side", () => {
    const lever = (weight: number) => drawSketch({ kind: "lever", loads: [{ at: -2, weight: 3 }, { at: 3, weight }] }).drawing.words;
    expect(lever(2)).toContain("balances");
    expect(lever(1)).toContain("tips to the left");
    expect(lever(4)).toContain("tips to the right");
  });
  it("knows which way magnetic pushes go", () => {
    const { words } = drawSketch({ kind: "bend", field: "into", charge: "+" }).drawing;
    expect(words).toContain("against the clock");
    expect(drawSketch({ kind: "bend", field: "into", charge: "−" }).drawing.words).toContain(", with the clock");
    expect(drawSketch({ kind: "wires", wires: [{ at: [0, 0], flows: "out" }, { at: [2, 0], flows: "out" }] }).drawing.words).toContain("pull on each other");
    expect(drawSketch({ kind: "wires", wires: [{ at: [0, 0], flows: "out" }, { at: [2, 0], flows: "into" }] }).drawing.words).toContain("push each other apart");
    // Between two opposite currents, and on the line in the middle, the two fields point the same way.
    expect(drawSketch({ kind: "wires", wires: [{ at: [-1, 0], flows: "out" }, { at: [1, 0], flows: "into" }], at: [0, 1] }).drawing.words).toContain("points up");
  });
  it("lets light through filters by the square of the cosine", () => {
    const { words } = drawSketch({ kind: "filters", light: "all", filters: [0, 60, 90] }).drawing;
    expect(words).toContain("50 percent");
    expect(words).toContain("12.5 percent");
    expect(words).toContain("9.4 percent");
  });
  it("draws the edges of a boat's wake at 19.5 degrees", () => {
    const { from, to } = ends({ kind: "wake", boat: true, show: ["edge"] }, "edge");
    expect(dist(from, to)).toBeGreaterThan(0);
    const { marks } = drawSketch({ kind: "wake", boat: true, show: ["edge"] }).drawing;
    const edge = marks.find(({ n, line }) => n?.includes("edge") && line === "ink")!;
    const [a, tip, b] = [...edge.d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]): V => [Number(x), Number(y)]);
    expect(Math.abs(angle([tip[0] - a[0], tip[1] - a[1]]))).toBeCloseTo(19.5, 0);
    expect(Math.abs(angle([tip[0] - b[0], tip[1] - b[1]]))).toBeCloseTo(19.5, 0);
  });
  it("draws two of a kind at one scale", () => {
    const side = (size: number): Single => ({ kind: "forces", on: "person", forces: [{ label: "down", size: 100, angle: -90 }, { label: "up", size, angle: 90 }] });
    const { marks } = drawSketch({ kind: "pair", left: side(5), right: side(100) }).drawing;
    const long = (name: string) => {
      const d = marks.find(({ n, line }) => n?.includes(name) && line === "blue")!.d;
      const [a, b] = [...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]): V => [Number(x), Number(y)]);
      return { long: dist(a, b), top: a[1] };
    };
    expect(long("left.down").long).toBeCloseTo(long("right.down").long, 0);
    expect(long("left.down").top).toBeCloseTo(long("right.down").top, 0);
  });
});

describe("rules find a picture that contradicts itself", () => {
  it("lengths against their labels", () => {
    const sides = (long: string) => problems({ kind: "triangle", base: 4, high: 3, labels: { base: "4 m", high: "3 m", long } });
    expect(sides("5 m")).toEqual([]);
    expect(sides("6 m")[0]).toContain('"6 m" is drawn shorter');
    expect(problems(free([{ line: [[0, 0], [2, 0]], label: "2 m" }, { line: [[0, 1], [3, 1]], label: "3 m" }, { arrow: [[0, 2], [4, 2]], label: "9 m" }]))[0]).toContain('"9 m"');
    // Two units have two scales.
    expect(problems(free([{ line: [[0, 0], [2, 0]], label: "2 m" }, { arrow: [[0, 1], [1, 1]], label: "50 N" }]))).toEqual([]);
    expect(problems(free([{ line: [[0, 0], [2, 0]], label: "2 m" }, { line: [[0, 1], [3, 1]], label: "9 m" }], { rough: "Not to scale." }))).toEqual([]);
    expect(problems(free([{ line: [[0, 0], [2, 0]], label: "a", is: 2 }, { line: [[0, 1], [3, 1]], label: "b", is: 2 }]))).toHaveLength(1);
  });
  it("angles against their labels", () => {
    const corner = (label: string) => problems(free([{ line: [[3, 0], [0, 0], [2, 2]] }, { angle: [[3, 0], [0, 0], [2, 2]], label }]));
    expect(corner("45°")).toEqual([]);
    expect(corner("60°")[0]).toContain("45 degrees");
    expect(corner("θ")).toEqual([]);
  });
  it("forces that should cancel, bars, levers, bent rays", () => {
    expect(problems({ kind: "forces", on: "block", balanced: true, forces: [{ label: "10 N", size: 10, angle: 0 }, { label: "8 N", size: 8, angle: 180 }] })[0]).toContain("2 is left over");
    expect(problems({ kind: "forces", on: "block", forces: [{ label: "10 N", size: 10, angle: 0 }, { label: "8 N", size: 6, angle: 180 }] })[0]).toContain("beside the others");
    expect(problems({ kind: "bars", values: [0.5, 0.2], labels: ["50%", "30%"] })[0]).toContain('"30%"');
    expect(problems({ kind: "lever", loads: [{ at: -1, weight: 2, label: "3 N" }, { at: 2, weight: 1 }] })[0]).toContain('"3 N" is written');
    expect(problems({ kind: "surface", angle: 60, n: [1.5, 1], show: ["in", "bent"] })[0]).toContain("41.8 degrees");
    expect(problems({ kind: "surface", angle: 40, n: [1, 1.5], show: ["in", "back", "bent", "right"] })[0]).toContain("not a right angle");
    expect(problems({ kind: "standing", halves: 1.5 })[0]).toContain("whole number");
    expect(problems({ kind: "wake", ratio: 1.2 })[0]).toContain("faster");
    expect(problems({ kind: "spacetime", paths: [{ through: [[0, 0], [2, 1]] }] })[0]).toContain("faster than light");
    expect(problems({ kind: "curves", x: [0, 1], y: [0, 1], curves: [{ of: "x + q" }] })[0]).toContain("cannot read");
    expect(problems({ kind: "sorters", machines: [{ label: "S", ways: ["+", "−"], open: ["0"] }] })[0]).toContain("not a way");
  });
  it("labels in the way, and places that are not there", () => {
    expect(problems(free([{ text: "one word", at: [0, 0] }, { text: "another", at: [0.1, 0] }, { line: [[-5, 2], [5, 2]] }]))[0]).toContain("lie on each other");
    expect(problems(free([{ line: "A B", label: "x" }], { points: { A: [0, 0] } })).join()).toContain('no place called "B"');
    expect(problems(free([{ line: [[1, 1], [1, 1]], label: "x" }])).join()).toContain("no length");
  });
  it("fingers that point at nothing", () => {
    const step = (name: string) => work("", ["", { kind: "ramp", angle: 30 }], [["a", "b", point(name)]]);
    expect(sketchProblems(step("weight"))).toEqual([]);
    expect(sketchProblems(step("+weight"))).toEqual([]);
    expect(sketchProblems(step("wind"))[0]).toContain('nothing in the sketch is called "wind"');
    expect(sketchProblems(work("", [""], [["a", "b", point("weight")]]))[0]).toContain("there is none");
  });
});

describe("in a lesson", () => {
  it("a sketch among the paragraphs knows its place", () => {
    const step = read("T", "one", "two", { kind: "top" }, "three");
    expect(step).toEqual({ kind: "read", title: "T", body: ["one", "two", "three"], sketch: { kind: "top", after: 2 } });
    expect(read("T", "one")).toEqual({ kind: "read", title: "T", body: ["one"] });
    expect(() => read("T", { kind: "top" }, "one", { kind: "top" })).toThrow("one sketch");
  });
  it("lines keep their questions and get a finger", () => {
    const step = work("T", ["given"], [["do", "why"], ["do", "why", "ask?"], ["do", "why", point("a")], ["do", "why", "ask?", point("a", "b")]], "end");
    expect(step.kind === "work" && step.lines).toEqual([{ do: "do", why: "why" }, { do: "do", why: "why", ask: "ask?" }, { do: "do", why: "why", point: ["a"] }, { do: "do", why: "why", ask: "ask?", point: ["a", "b"] }]);
  });
  it("the browser gets drawings and no numbers to compute them from", () => {
    const { lesson, sketches } = withDrawings({ slug: "", title: "", question: "", description: "", minutes: 1, recap: [], steps: [read("A", "one"), read("B", "one", { kind: "ramp", angle: 20 }, "two")] });
    expect(Object.keys(sketches)).toEqual(["1"]);
    expect(sketches[1].after).toBe(1);
    expect(lesson.steps.every((step) => !("sketch" in step) || step.sketch === undefined)).toBe(true);
  });
  it("shows with a finger what a line is about", () => {
    const p: Sketch = { kind: "ramp", angle: 30 };
    expect(html(p)).not.toContain('data-part="back"');
    const lit = html(p, ["down"]);
    expect(lit).toContain('data-part="lit"');
    expect(lit).toContain('data-part="back"');
    expect(lit).toContain(`aria-label="${drawSketch(p).drawing.words}"`);
    expect(lit).not.toContain('data-part="waiting"');
    expect(html(p, [], ["down"])).toContain('data-part="waiting"');
  });
  it("can be drawn small", () => expect(drawScene({ pieces: [{ line: [[0, 0], [1, 0]], label: "a" }], words: ["A line."] }, { wide: 190 }).drawing.w).toBe(190));
});

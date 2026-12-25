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
import { claimOf, spoken, typeset, widthOf, WORD_SIZE } from "./label";
import { withDrawings } from "./lesson";
import { frame } from "./scenes-field";
import { arrows, forces } from "./scenes-force";
import { dipoles } from "./scenes-matter";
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
    // It draws every sketch of the course, and that takes a while.
  }, 60_000);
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
  it("letters on a bold color can still be made out when their part steps back", () => {
    const back = Number(css.match(/\[data-part="back"\] \{\s*opacity: ([\d.]+)/)![1]);
    const over = (top: string, under: string) => `#${[1, 3, 5].map((i) => Math.round(parseInt(top.slice(i, i + 2), 16) * back + parseInt(under.slice(i, i + 2), 16) * (1 - back)).toString(16).padStart(2, "0")).join("")}`;
    // At night they change from dark to light.
    expect(css).toMatch(/\.dark \.sketch \[data-part="back"\] text\[fill\*="--sk-dark"\] \{\s*fill: var\(--sk-ink\)/);
    expect(html(free([{ thing: "ball", at: [0, 0], tone: "blue", label: "N", side: "in" }]))).toMatch(/<text[^>]*fill="[^"]*--sk-dark/);
    for (const [colors, letters] of [[paper, paper.dark], [night, night.ink]] as const) for (const tone of ["orange", "blue", "gold", "green", "pink", "purple"]) {
      const ground = over(colors[`${tone}-fill`], colors.board);
      expect(contrast(over(letters, ground), ground)(), `on ${tone}`).toBeGreaterThan(1.4);
    }
  });
});

describe("parts that are still to come", () => {
  const sketch = free([{ line: [[0, 0], [4, 0], [4, 3], [0, 3]], closed: true, fill: true, tone: "orange", name: "area" }, { text: "here", at: [2, 1.5], name: "word" }]);
  it("leave no rim of their color around the labels on them", () => {
    expect(html(sketch, ["word"])).toContain("--sk-orange-soft) 24%");
    expect(html(sketch, [], ["area"])).toMatch(/<text[^>]*stroke="var\(--sk-board\)"/);
    expect(html(sketch, ["area", "word"])).toMatch(/<text[^>]*stroke="var\(--sk-orange-soft\)"/);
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
    expect(typeset("σpz")).toEqual([{ t: "σ", s: "lean" }, { t: "pz", s: "lean", v: -1 }]);
  });
  it("tells words and measures from symbols", () => {
    expect(typeset("the short side")).toEqual([{ t: "the short side", s: "word" }]);
    expect(typeset("5 m/s")).toEqual([{ t: "5 m/s", s: "word" }]);
    expect(typeset("speed, km/s").every(({ s }) => s === "word")).toBe(true);
    expect(typeset("a, b, c").some(({ s }) => s === "lean")).toBe(true);
    expect(typeset("day 3.65")).toEqual([{ t: "day 3.65", s: "word" }]);
    expect(typeset("a rope")).toEqual([{ t: "a rope", s: "word" }]);
    expect(typeset("X-rays")).toEqual([{ t: "X-rays", s: "word" }]);
    expect(typeset("⟨3 | 1⟩")).toEqual([{ t: "⟨3 | 1⟩", s: "math" }]);
    expect(typeset("×")).toEqual([{ t: "×", s: "math" }]);
    expect(typeset("2 × 3")).toEqual([{ t: "2 × 3", s: "word" }]);
    expect(parts("2 m g")).toContain("lean");
    expect(parts("2 h/t")).toEqual(["2 ", "math", undefined, "h", "lean", undefined, "/", "math", undefined, "t", "lean", undefined]);
    expect(typeset("8 km/h")).toEqual([{ t: "8 km/h", s: "word" }]);
    expect(typeset("shadow of A").at(-1)).toEqual({ t: "A", s: "lean" });
  });
  it("knows about how wide they are", () => {
    expect(widthOf(typeset("friction"), 20)).toBeGreaterThan(50);
    expect(widthOf(typeset("friction"), 20)).toBeLessThan(85);
    expect(widthOf(typeset("m g sin θ"), 40)).toBeCloseTo(2 * widthOf(typeset("m g sin θ"), 20), 6);
    // The leaning f reaches over its own width, and "h f" stood in the line beside it.
    expect(widthOf(typeset("h f"), 20) - widthOf(typeset("h t"), 20)).toBeCloseTo(6, 6);
    // The tail of a y cut a notch into an upright line on its left.
    expect(widthOf(typeset("y"), 20) - widthOf(typeset("x"), 20)).toBeCloseTo(3, 6);
    // As a browser draws them in the type of the site. If the table is that of another type, numbers run into the arrows beside them.
    for (const [label, wide] of [["100 J", 48.4], ["70 J", 38]] as const) expect(Math.abs(widthOf(typeset(label), 21.5) - wide)).toBeLessThan(1);
  });
  it("raises a power of letters only, as in e^(ikx)", () => {
    for (const label of ["e^(ikx)", "e^(−i k x)", "r e^(ikb) + 1"]) {
      const runs = typeset(label);
      expect(runs.map(({ t }) => t).join(""), label).toBe(label.replace(/\^\(([^)]*)\)/, "$1"));
      expect(runs.filter(({ t, v }) => /[ikxb]/.test(t) && (v !== 1 || t.includes("(")))).toEqual([]);
      expect(runs.some(({ s }) => s === "word"), label).toBe(false);
    }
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
  it("speaks of a free drawing only in words that stand in it", () => {
    const { words } = drawSketch({ kind: "free", shows: "Two ways", rough: "Not to scale.", points: { A: [0, 0], B: [3, 0], in: [0, 2] }, parts: [{ dot: "A", label: "A" }, { dot: "B", label: "B" }, { arrow: "A B" }, { line: "in B", name: "ray" }, { arrow: [[0, 2], [0, 1]] }, { angle: ["in", "A", "B"] }, { angle: ["in", "B", "A"] }] }).drawing;
    expect(words).toBe("Two ways. Drawn are a point marked A; a point marked B; an arrow from A to B, to the right; a right angle at A. (Not to scale.)");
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
  it("draws a turned axis longer than the part of an arrow along it", () => {
    const tip = arrows({ kind: "arrows", arrows: [{ label: "line", to: [3, 4] }], axes: [{}, { turn: 36.87 }], split: { of: "line" } }).points?.x1 as V;
    expect(len(tip)).toBeGreaterThan(4.8 * 1.1);
  });
  it("lets people stand on the floor and not in it", () => {
    const lowest = (place: "floor" | "elevator") => forces({ kind: "forces", on: "person", place, forces: [{ label: "weight", size: 1, angle: -90 }] }).pieces.flatMap((piece) => ("ground" in piece ? (piece.ground as V[]) : piece.name === "cabin" && "line" in piece ? (piece.line as V[]) : [])).map(([, y]) => y);
    expect(Math.min(...lowest("floor"))).toBe(0);
    expect(Math.min(...lowest("elevator"))).toBeCloseTo(-0.03);
    expect(forces({ kind: "forces", on: "person", forces: [{ label: "", name: "push", size: 5, angle: 0 }] }).words[0]).toContain("push to the right");
  });

  it("tips a lever to its heavier side", () => {
    const lever = (weight: number) => drawSketch({ kind: "lever", loads: [{ at: -2, weight: 3 }, { at: 3, weight }] }).drawing.words;
    expect(lever(2)).toContain("balances");
    expect(lever(1)).toContain("tips to the left");
    expect(lever(4)).toContain("tips to the right");
  });

  it("marks where the arms of a lever meet, over the support", () => {
    const { marks } = drawSketch({ kind: "lever", loads: [{ at: -1, weight: 4, arm: "a" }, { at: 4, weight: 1, arm: "b" }] }).drawing;
    // Each arm is one level line and a short upright one at both of its ends.
    for (const arm of ["arm0", "arm1"]) expect(marks.filter(({ n }) => n?.includes(arm))).toHaveLength(3);
  });
  it("shows the tip of a flow into a side of the box that one cannot see", () => {
    const { marks } = drawSketch({ kind: "cube", show: "through", flow: { left: [-1], bottom: [-1], right: [1], top: [1] } }).drawing;
    const spots = (name: string) => marks.filter(({ n }) => n?.includes(name)).flatMap(({ d }) => readPath(d).flat());
    const [box, left, bottom] = ["box", "left", "bottom"].map(spots);
    expect(Math.max(...left.map(([x]) => x))).toBeLessThan(Math.min(...box.map(([x]) => x)));
    // Under the middle of the bottom the front edge stands a little higher than at its lower end.
    expect(Math.min(...bottom.map(([, y]) => y))).toBeGreaterThan(Math.max(...box.map(([, y]) => y)) - 14);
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
  it("does not draw the normal of a frame on its axle", () => {
    expect(problems({ kind: "frame", angle: 33 }).join()).toMatch(/lies on the axle/);
    for (const angle of [20, 40, 60, 90]) expect(problems({ kind: "frame", angle }), `${angle}`).toEqual([]);
  });

  it("lets the current of a turning frame run around its normal by the right hand", () => {
    const { pieces } = frame({ kind: "frame", angle: 35 });
    const arrow = (name: string) => pieces.flatMap((piece) => (piece.name === name && "arrow" in piece ? [piece.arrow] : []))[0] as [number, number, number][];
    const [[x, y, z], [p, q, r]] = arrow("current"), n = arrow("normal")[1], [u, v, w] = [p - x, q - y, r - z];
    expect((y * w - z * v) * n[0] + (z * u - x * w) * n[1] + (x * v - y * u) * n[2]).toBeGreaterThan(0.5);
  });
  it("lets a charged wire come out in front of the near lid of the can around it", () => {
    const { marks } = drawSketch({ kind: "gauss", around: "wire" }).drawing;
    const last = (name: string) => marks.findLastIndex(({ n }) => n?.includes(name));
    expect(last("charge")).toBeGreaterThan(last("surface"));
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
  it("writes the name of an axis under its right half, wherever the graph starts", () => {
    const { labels, w } = drawSketch({ kind: "curves", x: [8, 12], y: [0, 1], names: ["rhythm", ""], curves: [{ of: "1 / ((x - 10)^2 + 1)" }] }).drawing;
    expect(labels.find(({ runs }) => runs[0].t === "rhythm")!.x).toBeGreaterThan(w / 2);
  });
  it("writes the name of an axis at its tip when the graph goes on below it, and lower down only if a mark is in the way", () => {
    const name = (more: Partial<Of<"curves">>) => {
      const { drawing: { labels, marks } } = drawSketch({ kind: "curves", x: [0, 3.3], y: [-2, 2], names: ["k", ""], curves: [{ of: "-2 cos(x)" }], ...more });
      const axis = Number(/^M[-\d.]+ ([-\d.]+)/.exec(marks.find(({ n }) => n?.includes("axes"))!.d)![1]);
      return labels.find(({ runs }) => runs[0].t === "k")!.y - axis;
    };
    expect(Math.abs(name({}))).toBeLessThan(30);
    expect(name({ ticks: { x: [[3.2, "half a turn"]] } })).toBeGreaterThan(60);
  });
  it("does not say the name of a part of a circuit twice", () => {
    const { words } = drawSketch({ kind: "circuit", parts: [{ from: [0, 0], to: [0, 2], is: "coil", label: "coil" }, { from: [0, 2], to: [2, 2], is: "resistor", label: "R" }] }).drawing;
    expect(words).toContain("a coil and a resistor R");
  });
  it("lets a jumble of small magnets add up to nothing", () => {
    for (const count of [[3, 4], [6, 4]] as [number, number][]) {
      const all = dipoles({ kind: "dipoles", order: 0, magnets: true, count }).pieces.flatMap((piece) => ("arrow" in piece && piece.name === "pairs" ? [piece.arrow as [V, V]] : []));
      expect(all).toHaveLength(count[0] * count[1]);
      for (const axis of [0, 1]) expect(all.reduce((sum, [from, to]) => sum + to[axis] - from[axis], 0)).toBeCloseTo(0);
    }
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
  it("draws two graphs with the same heights on one level", () => {
    const side = (label: string): Single => ({ kind: "curves", x: [0, 6], y: [0, 4], curves: [{ of: "0 x", name: "ground" }, { of: "2 + 2 cos(3 x)", label }] });
    const { marks } = drawSketch({ kind: "pair", left: side("P₁ + P₂"), right: side("") }).drawing;
    const level = (name: string) => Number(/M-?[\d.]+ (-?[\d.]+)/.exec(marks.find(({ n, dash }) => n?.includes(name) && !dash)!.d)![1]);
    expect(level("left.ground")).toBeCloseTo(level("right.ground"), 0);
  });
  it("draws the second angle between the layers of a crystal only beside the line it leans on", () => {
    const angles = (show?: Of<"layers">["show"]) => drawSketch({ kind: "layers", angle: 30, ...(show && { show }) }).drawing.labels.filter(({ runs }) => runs[0].t === "θ").length;
    expect(angles()).toBe(2);
    expect(angles(["rays", "layers", "angle"])).toBe(1);
  });
  it("keeps the angle of a flat ray clear of the atoms", () => {
    for (const angle of [15.85, 22.6, 26, 30, 45]) {
      const { labels, marks } = drawSketch({ kind: "layers", angle }).drawing;
      const atoms = marks.filter(({ n, fill }) => n?.includes("layers") && fill === "blue.fill").flatMap(({ d }) => readPath(d).map((line) => [0, 1].map((i) => (Math.min(...line.map((p) => p[i])) + Math.max(...line.map((p) => p[i]))) / 2) as V));
      expect(atoms.length, String(angle)).toBeGreaterThan(8);
      const [name] = labels.filter(({ runs }) => runs[0].t === "θ");
      expect(Math.min(...atoms.map((at) => dist(at, [name.x, name.y]))), String(angle)).toBeGreaterThan(20);
    }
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
    expect(problems({ kind: "bars", values: [2, 1], tones: ["orange", "green"] })).toEqual([]);
    expect(problems({ kind: "bars", values: [2, 1], tones: ["orange"] })[0]).toContain("1 colors");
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
  it("a board that is empty before the first line", () => {
    const step = (...parts: Part[]) => work("", ["", free(parts)], [["a", "b", point("+first")], ["c", "d", point("+second")]]);
    const both: Part[] = [{ text: "one", at: [0, 0], name: "first" }, { text: "two", at: [2, 0], name: "second" }];
    expect(sketchProblems(step(...both))[0]).toContain("empty before the first line");
    expect(sketchProblems(step(...both, { text: "start", at: [1, 1] }))).toEqual([]);
  });
  it("no dotted line is left over while the parts of an arrow, or the second way around, are still to come", () => {
    const dotted = (sketch: Sketch) => drawSketch(sketch).drawing.marks.filter(({ dash }) => dash).map(({ n }) => n);
    expect(dotted({ kind: "arrows", arrows: [{ label: "F", to: [3, 2] }], split: { of: "F" } })).toEqual([["along"], ["across"]]);
    expect(problems({ kind: "arrows", arrows: [{ label: "F", to: [3, 0] }], split: { of: "F" } })).toEqual([]);
    expect(dotted({ kind: "arrows", arrows: [{ label: "a", to: [3, 1] }, { label: "b", to: [1, 2] }], chain: true, both: true }).filter((n) => !n)).toEqual([]);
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
  it("a small mark does not cut into the letter before it: its rim lies under both", () => {
    const texts = html(free([{ text: "v²", at: [0, 0] }])).match(/<text[^>]*>/g)!;
    expect(texts).toHaveLength(2);
    expect(texts[0]).toMatch(/stroke=.*fill="none"/);
    expect(texts[1]).not.toContain("stroke");
    expect(html(free([{ text: "one word", at: [0, 0] }])).match(/<text/g)).toHaveLength(1);
  });
  it("a small mark over the arc of an angle has room under it, so that its rim does not cut the arc", () => {
    const room = (label: string) => {
      const { marks, labels } = drawSketch(free([{ line: [[0, 3], [0, 0], [-3, 3]] }, { angle: [[0, 3], [0, 0], [-3, 3]], label, name: "arc" }])).drawing;
      const top = Math.min(...[...marks.find(({ n }) => n?.includes("arc"))!.d.matchAll(/-?[\d.]+ (-?[\d.]+)/g)].map(([, y]) => Number(y)));
      return top - labels[0].y;
    };
    expect(room("θ₁") - room("θ")).toBeGreaterThan(4);
  });

  it("the tail of a letter over a dot has room under it, so that its rim does not cut into the dot", () => {
    const room = (label: string) => {
      const { marks, labels } = drawSketch(free([{ dot: [0, 0], sign: "+", label, side: "above" }])).drawing;
      return Number(/^M\S+ (\S+?)a/.exec(marks[0].d)![1]) - labels[0].y;
    };
    expect(room("q") - room("b")).toBeCloseTo(3, 1);
  });
  it("a wide label over a level arrow has room under it for the head of the arrow", () => {
    const room = (label: string) => {
      const { marks, labels } = drawSketch(free([{ line: [[0, -1], [4, -1]], name: "floor" }, { arrow: [[1, 0], [2.2, 0]], label, side: "above" }])).drawing;
      return Number(/^M\S+ (-?[\d.]+)/.exec(marks.find(({ n }) => n?.includes("floor"))!.d)![1]) - labels[0].y;
    };
    expect(room("the wide waves") - room("v")).toBeGreaterThan(6);
  });
  it("a curve without a label is called by its color, as in the text beside it", () => {
    const words = (...tones: ("orange" | "quiet")[]) => drawSketch({ kind: "curves", x: [0, 4], y: [0, 4], curves: [{ of: "x", label: "a" }, ...tones.map((tone) => ({ of: "4 - x", tone }))] }).drawing.words;
    expect(words("orange", "quiet")).toMatch(/The curve a rises.*The orange curve falls.*The gray curve falls/);
    expect(words("orange", "orange")).toMatch(/The curve 2 falls.*The curve 3 falls/);
  });
  it("radians have the type of a unit", () => {
    expect(typeset("1 rad/s")).toEqual([{ t: "1 rad/s", s: "word" }]);
    expect(claimOf("1 rad/s")).toEqual({ value: 1, unit: "rad/s" });
  });
  it("the sign of a large charge is as bold as the charge is large", () => {
    const bold = (size?: number) => Math.max(...drawSketch(free([{ dot: [0, 0], sign: "+", size }, { dot: [4, 0], sign: "−", size }])).drawing.marks.filter(({ line }) => line === "dark").map(({ w }) => w!));
    expect([bold(), bold(1.3)]).toEqual([2.8, 2.8]);
    expect(bold(2.7)).toBeGreaterThan(5);
  });
  it("a sign on a thick plate keeps the color of the plate around it while a finger points there", () => {
    const signs = (lit: string[]) => html({ kind: "plates" }, lit).match(/<text[^>]*stroke="[^"]*"[^>]*>/g)!.filter((text) => text.includes("orange-fill"));
    expect(signs(["plus"]).length).toBeGreaterThan(4);
    for (const sign of signs(["plus"])) expect(sign).not.toContain("color-mix");
  });
  it("a lone sign sits in the middle of the plate it stands on", () => {
    const { marks, labels } = drawSketch({ kind: "plates" }).drawing;
    for (const [sign, paint] of [["+", "orange.fill"], ["−", "blue.fill"]]) {
      const plate = Number(/^M[\d.]+[ ,]([\d.]+)/.exec(marks.find(({ line }) => line === paint)!.d)![1]);
      // In the letters of the site its middle is a quarter of their size over the line.
      for (const { y, z } of labels.filter(({ rim }) => rim === paint)) expect(Math.abs(y - 0.25 * WORD_SIZE * z - plate), sign).toBeLessThan(0.7);
    }
  });
  it("a million joules have the type of a unit too", () => {
    expect(typeset("−63 million J")).toEqual([{ t: "−63 million J", s: "word" }]);
  });
  it("the names of two plates stand over and under their middle, clear of the signs on them", () => {
    const { labels, w } = drawSketch({ kind: "plates", show: ["plus", "minus"], labels: { plus: "9 volts", minus: "0" } }).drawing;
    const at = (text: string) => labels.filter(({ runs }) => runs.map(({ t }) => t).join("") === text);
    expect([at("9 volts")[0].x, at("0")[0].x]).toEqual([w / 2, w / 2]);
    expect(at("+")[0].y - at("9 volts")[0].y).toBeGreaterThan(20);
    expect(at("0")[0].y - at("−")[0].y).toBeGreaterThan(20);
  });

  it("a line can point at one mark on an axis", () => {
    const { names } = drawSketch({ kind: "curves", x: [0, 9000], y: [0, 9000], curves: [{ of: "x" }], ticks: { x: [[4900, "4,900"]], y: [[2000, "σ"]] } });
    expect(names).toEqual(expect.arrayContaining(["axes", "tick 4900", "tick σ"]));
  });
  it("a letter can stand upright, as on a coin", () => {
    const style = (plain?: boolean) => drawSketch(free([{ text: "H", at: [0, 0], plain }])).drawing.labels[0].runs[0].s;
    expect([style(), style(true)]).toEqual(["lean", "word"]);
    expect(drawSketch({ kind: "coins", rows: ["HT"] }).drawing.labels.map(({ runs }) => runs[0].s)).toEqual(["word", "word"]);
  });
  it("the poles of a magnet are names and stand upright, for a leaning N is a number", () => {
    expect(drawSketch(free([{ thing: "magnet", at: [0, 0] }])).drawing.labels.map(({ runs }) => runs.map(({ t, s }) => `${t} ${s}`).join())).toEqual(["S word", "N word"]);
  });
  it("a shade of gray is the same in both themes, with white letters on the dark ones", () => {
    const tile = (x: number, fill: number): Part => ({ line: [[x, 0], [x + 2, 0], [x + 2, 2], [x, 2]], closed: true, fill, label: String(x), side: "in" });
    const { marks, labels } = drawSketch(free([tile(0, 0.1), tile(3, 0.9)])).drawing;
    expect(marks.map(({ fill }) => fill)).toEqual(["shade.10", "shade.90"]);
    expect(labels.map(({ color, rim }) => [color, rim])).toEqual([["light", "shade.10"], ["dark", "shade.90"]]);
    expect(html(free([tile(0, 0.1)]))).toContain('fill="color-mix(in srgb, var(--sk-light) 10%, var(--sk-dark))"');
  });
  it("a long word beside the right hand keeps clear of the ring", () => {
    const { marks, labels } = drawSketch({ kind: "hand", labels: { thumb: "M", fingers: "current" } }).drawing;
    const ring = Math.max(...marks.filter(({ n }) => n?.includes("fingers")).flatMap(({ d }) => [...d.matchAll(/(-?[\d.]+) -?[\d.]+/g)].map(([, x]) => Number(x))));
    const word = labels.find(({ n }) => n?.includes("fingers"))!;
    expect(word.x - widthOf(word.runs, word.z) / 2).toBeGreaterThan(ring + 3);
  });
  it("the arrow of a wave keeps clear of a valley of the wave above it", () => {
    const high = (shape: "wave" | "pulse", moves?: "right") => drawSketch({ kind: "waves", rows: [{ shape, waves: 6 }, { waves: 2, moves }] }).drawing.h;
    expect(high("wave", "right")).toBeGreaterThan(high("wave") + 5);
    expect(high("pulse", "right")).toBe(high("pulse"));
  });
  it("a wave with many swings has round tops", () => {
    const corners = (of: string) => drawSketch(free([{ curve: of, from: 0, to: 12 }])).drawing.marks[0].d.split("L").length;
    expect(corners("sin(6.2832 x)")).toBeGreaterThan(200);
    expect(corners("sin(0.5 x)")).toBeLessThan(60);
  });
  it("large ellipses and bows with a tip have no corners that show", () => {
    const corners = (part: Part) => drawSketch(free([part])).drawing.marks[0].d.split("L").length;
    expect(corners({ circle: [0, 0], r: [3, 2] })).toBeGreaterThan(60);
    expect(corners({ arc: [0, 0], r: 3, from: 0, to: 90, tip: true })).toBeGreaterThan(18);
  });
  it("an arrow through many places can bend softly, and still ends at the last of them", () => {
    const bend = (smooth?: boolean) => drawSketch(free([{ arrow: [[0, 0], [1, 1], [2, 1], [3, 0]], smooth }])).drawing.marks;
    const [[stiff, stiffHead], [soft, softHead]] = [bend(), bend(true)];
    expect(stiff.d.split("L").length).toBeLessThan(6);
    expect(soft.d.split("L").length).toBeGreaterThan(15);
    expect(Number(softHead.d.match(/[\d.]+/)![0])).toBeCloseTo(Number(stiffHead.d.match(/[\d.]+/)![0]), 0);
  });
  it("a thing without a name is called by its label, and so is its picture", () => {
    const { marks } = drawSketch(free([{ thing: "eye", at: [0, 0], label: "you" }])).drawing;
    expect(new Set(marks.map(({ n }) => n?.join()))).toEqual(new Set(["you"]));
  });
  it("the helping lines of a sum come with it, for they already show where it ends", () => {
    const { marks } = drawSketch({ kind: "arrows", arrows: [{ label: "a", to: [3, 1] }, { label: "b", to: [1, 2.5] }], sum: "a + b" }).drawing;
    expect(marks.filter(({ dash }) => dash).map(({ n }) => n)).toEqual([["sum"], ["sum"]]);
    const field = drawSketch({ kind: "charges", charges: [{ q: 1, at: [-1, 0] }, { q: -1, at: [1, 0] }], field: { at: [0, 2] } }).drawing;
    expect(field.marks.filter(({ dash, n }) => dash && n?.includes("field"))).toHaveLength(2);
  });
  it("the pull of a squeezed spring has its name beyond the line of rest", () => {
    const { marks, labels } = drawSketch({ kind: "spring", shifts: [-1] }).drawing;
    const rest = Number(marks.find(({ n }) => n?.includes("rest"))!.d.match(/^M([\d.]+)/)![1]);
    expect(labels.find(({ n }) => n?.includes("pull"))!.x).toBeGreaterThan(rest + 10);
  });
  it("the solid side of a floor with a corner is as deep on both sides of it", () => {
    const [, ...at] = drawSketch(free([{ ground: [[-2, 0], [0, 0], [12, 5], [12, -8]] }])).drawing.marks[0].d.match(/-?[\d.]+/g)!.map(Number).reduce<[number, number][]>((all, n, i, list) => (i % 2 ? [...all, [list[i - 1], n]] : all), [[0, 0]]);
    const deep = (i: number, j: number) => { const [a, b, p] = [at[i], at[i + 1], at[j]]; return Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / Math.hypot(b[0] - a[0], b[1] - a[1]); };
    // Four places along the floor, then the same four on its solid side, on the way back.
    [[0, 7], [0, 6], [1, 6], [1, 5], [2, 5], [2, 4]].forEach(([i, j]) => expect(deep(i, j)).toBeCloseTo(12, 0));
  });
  it("a label in a ball in space has the color of the ball around it, not that of the board", () => {
    const { labels } = drawSketch(free([{ circle: [0, 0, 0], r: 1, fill: true, tone: "gold", label: "0" }, { line: [[0, 0, -2], [0, 0, 2]], dash: true }], { view: { turn: 0, lift: 20 } })).drawing;
    expect(labels.map(({ rim }) => rim)).toEqual(["gold.soft"]);
  });
  it("can be drawn small", () => expect(drawScene({ pieces: [{ line: [[0, 0], [1, 0]], label: "a" }], words: ["A line."] }, { wide: 190 }).drawing.w).toBe(190));
});

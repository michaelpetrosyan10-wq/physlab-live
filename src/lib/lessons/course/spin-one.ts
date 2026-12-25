import type { Of, Part, Tone } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

/*
 * The sketches of this lesson. The three ways through a sorter keep their colors: blue for +, green for 0, gold for −. The atoms themselves are orange.
 */
type At = [x: number, y: number];
type Free = Of<"free">;
const box = (x0: number, y0: number, x1: number, y1: number): At[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const points = (from: number, to: number, count: number) => Array.from({ length: count + 1 }, (_, i) => from + ((to - from) * i) / count);

/** The poles of a magnet from the side, south in blue and north in orange, with the field strong at the upper one. When they change places, it pushes the other way. */
const poles = (x0: number, x1: number, y: number, swapped = false): Part[] => [1, -1].map((side): Part => {
  const south = (side > 0) !== swapped;
  return { line: box(x0, side * y, x1, side * (y + 0.62)), closed: true, fill: true, tone: south ? "blue" : "orange", name: "poles" };
});

/** Three small magnets in a field that is strong at the top. The pull on an end goes with the strength of the field there. */
const pulls: Free = { kind: "free", shows: "Three small magnets between a pole with a strong field at the top and one with a weak field at the bottom", alt: "Three small magnets in a field that is strong at the top and weak at the bottom. The first stands with its N end up. The pull up on this end is longer than the pull down on the S end below, so it moves up. The second lies sideways. Its two ends are pulled equally, one up and one down, so it goes straight on. The third stands with its S end up. The pull down on this end is longer than the pull up on the N end below, so it moves down.", parts: [
  { line: box(-4.4, 3, 4.4, 3.75), closed: true, fill: true, tone: "blue", label: "south pole, strong field", name: "poles" }, { line: box(-4.4, -3.1, 4.4, -2.35), closed: true, fill: true, tone: "orange", label: "north pole, weak field", name: "poles" },
  ...([[-3, 90], [0, 0], [3, -90]] as const).map(([x, turn]): Part => ({ thing: "magnet", at: [x, 0.3], size: 0.9, turn, name: "magnets" })),
  { arrow: [[-3, 1.2], [-3, 2.8]], tone: "purple", name: "pulls" }, { arrow: [[-3, -0.6], [-3, -1.4]], tone: "purple", name: "pulls" },
  { arrow: [[0.9, 0.6], [0.9, 1.8]], tone: "purple", name: "pulls" }, { arrow: [[-0.9, 0], [-0.9, -1.2]], tone: "purple", name: "pulls" },
  { arrow: [[3, 2.8], [3, 1.2]], tone: "purple", name: "pulls" }, { arrow: [[3, -1.4], [3, -0.6]], tone: "purple", name: "pulls" },
  ...([[-3, "goes up"], [0, "straight on"], [3, "goes down"]] as const).map(([x, text]): Part => ({ text, at: [x, -1.85], name: "result" })),
] };

/** How far an atom has been pushed aside: it is bent in the magnet and flies straight on behind it. */
const aside = (x: number) => 0.3 * (x < 0 ? 0 : x < 1.8 ? (x * x) / 2 : 1.62 + 1.8 * (x - 1.8));
const beams: Free = { kind: "free", shows: "A beam between the poles of a magnet", alt: "A beam of atoms flies from the left between the poles of a magnet. Behind it there are three thin beams, marked +1, 0 and −1: one bent up, one straight on and one bent down. A pale fan over the whole width between them shows where the atoms would land if they could point anywhere.", parts: [
  { line: [...points(0, 6, 40).map((x): At => [x, aside(x)]), ...points(6, 0, 40).map((x): At => [x, -aside(x)])], closed: true, fill: true, tone: "purple", weight: "none", name: "fan" }, ...poles(0, 1.8, 0.8),
  { arrow: [[-1.7, 0], [6, 0]], tone: "orange", label: "", name: "beams" }, ...[1, -1].map((side): Part => ({ arrow: points(0, 6, 40).map((x): At => [x, side * aside(x)]), tone: "orange", name: "beams" })),
  ...([["+1", 1], ["0", 0], ["−1", -1]] as const).map(([text, side]): Part => ({ text, at: [6.55, side * aside(6)], name: "beams" })),
] };

/** Magnets of the lengths 1, 2 and 1 that push up, down and up again: an atom comes back to the line and has no sideways motion left. */
const back = (t: number) => (t < 1 ? (t * t) / 2 : t < 3 ? 1 - (t - 2) ** 2 / 2 : (4 - t) ** 2 / 2);
const three = (shut: boolean): Free => ({ kind: "free", shows: "Three magnets in a row", parts: [
  ...poles(0, 1.85, 1.5), ...poles(2.15, 5.85, 1.5, true), ...poles(6.15, 8, 1.5),
  ...[-1, 0, 1].map((side): Part => ({ line: points(0, shut && side < 1 ? 1.85 : 4, 40).map((t): At => [2 * t, side * back(t)]), tone: shut && side < 1 ? "quiet" : "orange", name: "beams" })),
  { line: [[-1.2, 0], [0, 0]], tone: "orange", weight: "thick", name: "beams" }, { arrow: [[8, 0], [9.4, 0]], tone: "orange", weight: "thick", name: "beams" },
  ...(shut ? [0, -1].map((y): Part => ({ line: [[3.8, y * 0.99 - 0.36], [3.8, y * 0.99 + 0.36]], weight: "thick", name: "wall" })) : []),
] });

/** A sorter as one sees it who flies with the beam. Its arrow leans to the right by so many degrees, and the three beams lie along the arrow. */
const face = (name: "S" | "T", lean: number): Free => {
  const [s, c] = [Math.sin((lean * Math.PI) / 180), Math.cos((lean * Math.PI) / 180)], at = (x: number, y: number): At => [x * c + y * s, y * c - x * s];
  return { kind: "free", shows: `Machine ${name}`, points: { top: [at(0, -1.5)[0], 1.9], tail: at(0, -1.5), tip: at(0, 1.5) }, parts: [
    { line: [at(-2.1, -2.5), at(2.1, -2.5), at(2.1, 2.5), at(-2.1, 2.5)], closed: true, fill: true, tone: "blue", name: "machine" },
    ...(lean ? ([{ line: "tail top", dash: true, tone: "quiet", name: "angle" }, { angle: "top tail tip", label: "θ", tone: "purple", out: 1.5, name: "angle" }] as Part[]) : []),
    { arrow: [at(0, -1.25), at(0, 1.3)], tone: "blue", weight: "thick", name: "arrow" },
    ...([["+", 1.6], ["0", 0], ["−", -1.6]] as const).map(([sign, y]): Part => ({ dot: at(0, y), tone: "orange", size: 1.7, label: `${sign}${name}`, side: "right", name: "beams" })),
  ] };
};

/** A sorter that does not join its beams again: three ways out. It stands behind the two machines of the sketch. A way that nobody takes is dotted. */
const lastSorter = (x: number, ends = ["+S", "0S", "−S"], used = 3): Part[] => [
  { line: [[x - 1.25, 0], [x, 0]], tone: "orange", weight: "thick", name: "beam" }, { line: box(x, -2, x + 1.7, 2), closed: true, fill: true, tone: "blue", name: "last" }, { text: "S", at: [x + 0.85, 2.6], name: "last" },
  ...ends.flatMap((text, i): Part[] => { const y = 1.16 * (1 - i); return [i < used ? { arrow: [[x, 0], [x + 0.9, y], [x + 2.5, y]], tone: "orange", name: "last" } : { line: [[x, 0], [x + 0.9, y], [x + 2.5, y]], dash: true, tone: "quiet", name: "last" }, { line: [[x + 2.5, y], [x + 2.6, y]], weight: "none", label: text, side: "right", name: "last" }]; }),
];
/** The same thousand atoms from +S, once with one way open in T and once with all three. */
const doors = (open: string[] | undefined, ends: string[], used: number): Of<"sorters"> => ({ kind: "sorters", machines: [{ label: "T", ways: T_STATES, open, tilt: 90 }], also: [...lastSorter(3.95, ends, used), { text: "1,000", at: [-2.1, 0], tone: "orange", name: "beam" }] });

/** Bars for counted atoms, to scale: how many of 1,600 get into 0T, and where these come out at the end. */
const counted = (start: string, tone: Tone, shift: number, values: number[]): Part[] => values.flatMap((value, i): Part[] => {
  const [x, high, name] = [[0, 2.3, 4.2, 6.1][i] + shift, value / 145, `${start} ${i ? "end" : "through"}`];
  return [{ line: box(x - 0.33, 0, x + 0.33, high), closed: true, fill: true, tone, name }, { text: String(value), at: [x, high + 0.28], small: true, name }];
});
const memory: Free = { kind: "free", shows: "Bars for the counted atoms", alt: "Bars in two colors, to scale. Of 1,600 atoms from +S, 600 get into 0T, and at the end 225 are in +S, 150 in 0S and 225 in −S. Of 1,600 atoms from 0S, 400 get into 0T, and at the end 150 are in +S, 100 in 0S and 150 in −S. In every place the second bar is two thirds as high as the first.", parts: [
  { line: [[-0.95, 0], [7, 0]], weight: "thin", name: "floor" }, ...counted("blue", "blue", -0.37, [600, 225, 150, 225]), ...counted("green", "green", 0.37, [400, 150, 100, 150]),
  ...["into 0T", "+S", "0S", "−S"].map((text, i): Part => ({ text, at: [[0, 2.3, 4.2, 6.1][i], -0.38], name: "floor" })), { text: "at the end", at: [4.2, -0.92], tone: "quiet", name: "floor" },
] };

/** Twelve atoms. In the bag each has one color. In the beam +T each has all three, with the shares ¼, ½ and ¼. */
const twelve = (bag: boolean): Free => ({ kind: "free", shows: bag ? "Twelve atoms, each of one kind" : "Twelve equal atoms", parts: [..."0+0−00−+−0+0"].flatMap((kind, i): Part[] => {
  const at: At = [(i % 4) * 1.15, Math.floor(i / 4) * -1.15], ring = { weight: "thick", name: "atoms" } as const;
  if (bag) return [{ circle: at, r: 0.38, tone: kind === "+" ? "blue" : kind === "0" ? "green" : "gold", ...ring }];
  return ([["blue", 45], ["green", 135], ["gold", 225], ["green", 315]] as const).map(([tone, from]): Part => ({ arc: at, r: 0.38, from: from + 7, to: from + 83, tone, ...ring }));
}) });

/** A state as a ball with its name in it, and the arrow from one to the next. */
const state = ([x, y]: At, label: string, tone: Tone, name: string): Part => ({ thing: "ball", at: [x, y], size: 1.2, tone, label, side: "in", name });
const leg = (a: At, b: At, tone: Tone, name: string, label?: string, side?: "above" | "below"): Part => {
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]), t = 0.72 / long, at = (k: number): At => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  return { arrow: [at(t), at(1 - t)], tone, name, ...(label && { label, side }) };
};
const THREE = [["+T", "blue", "plus", 1.75], ["0T", "green", "zero", 0], ["−T", "gold", "minus", -1.75]] as const;

/** From +S to 0S by the three beams of T, and the two arrows that cancel, four units of length for an amplitude of 1. */
const cancel: Free = { kind: "free", shows: "Three ways from +S to 0S", alt: "Three ways lead from +S to 0S, one through each state of T. Beside the first piece of each stands 1/2, −1/√2 and 1/2, and beside the second piece 1/√2, 0 and −1/√2. Below are two arrows of the same length, 0.354 to the right and 0.354 to the left. The second one ends where the first began.", parts: [
  state([0, 0], "+S", "orange", "from"), state([7, 0], "0S", "orange", "to"),
  ...THREE.flatMap(([label, tone, name, y], i): Part[] => [state([3.5, y], label, tone, name), leg([0, 0], [3.5, y], tone, name, ["1/2", "−1/√2", "1/2"][i], y < 0 ? "below" : "above"), leg([3.5, y], [7, 0], tone, name, ["1/√2", "0", "−1/√2"][i], y < 0 ? "below" : "above")]),
  { dot: [2.8, -3.05], name: "first" }, { arrow: [[2.8, -3.05], [2.8 + 4 * 0.354, -3.05]], tone: "blue", label: "0.354", side: "right", name: "first" }, { arrow: [[2.8 + 4 * 0.354, -3.6], [2.8, -3.6]], tone: "gold", label: "−0.354", side: "left", name: "second" },
] };

/** The same ways, but back to +S: now all three arrows point the same way and make the whole length 1, four units long. */
const together: Free = { kind: "free", shows: "Three ways from +S back to +S", alt: "Three ways lead from +S to +S, one through each state of T. Beside the first piece of each stands 1/2, −1/√2 and 1/2, and beside the second piece the same number again. Below lie three arrows tip to tail, ¼, ½ and ¼ long. All point to the right, and an orange arrow under them, their sum, is 1 long.", parts: [
  state([0, 0], "+S", "orange", "from"), state([7, 0], "+S", "orange", "to"),
  ...THREE.flatMap(([label, tone, name, y], i): Part[] => { const amplitude = ["1/2", "−1/√2", "1/2"][i], side = y < 0 ? "below" : "above"; return [state([3.5, y], label, tone, name), leg([0, 0], [3.5, y], tone, name, amplitude, side), leg([3.5, y], [7, 0], tone, name, amplitude, side)]; }),
  ...([[1.5, 2.5, "blue", "¼"], [2.5, 4.5, "green", "½"], [4.5, 5.5, "gold", "¼"]] as const).flatMap(([a, b, tone, text]): Part[] => [{ arrow: [[a, -3.35], [b, -3.35]], tone, name: "terms" }, { text, at: [(a + b) / 2, -2.93], tone, name: "terms" }]), { arrow: [[1.5, -3.8], [5.5, -3.8]], tone: "orange", weight: "thick", label: "1", side: "right", name: "sum" },
] };

/** The chance as an area. One side is ¼ + ½ + ¼, four units long. The square of the sum is the whole, the squares of the pieces lie on its diagonal. */
const recorded: Free = { kind: "free", shows: "A square with the side 1, and the squares of its three pieces", alt: "Three arrows of the lengths 1/4, 1/2 and 1/4 lie tip to tail along the lower side of a large square. The large square on the whole side holds 100%. On each arrow stands its own small square: 1/16, 4/16 and 1/16. Together they fill only a part of the large one.", parts: [
  { line: box(0, 0, 4, 4), closed: true, dash: true, tone: "quiet", name: "all" }, { text: "all: 100%", at: [1.05, 3.5], tone: "quiet", name: "all" },
  ...([[0, 1, "blue", "plus", "1/4", "1/16"], [1, 3, "green", "zero", "1/2", "4/16"], [3, 4, "gold", "minus", "1/4", "1/16"]] as const).flatMap(([a, b, tone, name, side, area]): Part[] => [{ arrow: [[a, -0.2], [b, -0.2]], tone, name: "side" }, { text: side, at: [(a + b) / 2, -0.58], tone, name: "side" }, { line: box(a, a, b, b), closed: true, fill: true, tone, label: area, name }]),
] };

/** From φ to χ, straight, or through a sorter with all its beams open. */
const between = (open: boolean): Free => ({ kind: "free", shows: open ? "From φ through an open sorter to χ" : "From φ straight to χ", parts: [
  state([-3.6, 0], "φ", "pink", "from"), state([3.6, 0], "χ", "pink", "to"),
  ...(open ? ([{ line: [[-2.9, 0], [-1.4, 0]], tone: "orange", weight: "thick", name: "ways" }, { arrow: [[1.4, 0], [2.9, 0]], tone: "orange", weight: "thick", name: "ways" }, { line: box(-1.4, -1.75, 1.4, 1.75), closed: true, fill: true, tone: "blue", name: "sorter" },
    ...([["+S", 1.05], ["0S", 0], ["−S", -1.05]] as const).flatMap(([text, y]): Part[] => [{ line: [[-1.4, 0], [-0.7, y], [0.7, y], [1.4, 0]], tone: "orange", name: "ways" }, { text, at: [0, y + 0.32], small: true, name: "sorter" }])] as Part[])
    : ([{ arrow: [[-2.9, 0], [2.9, 0]], tone: "orange", weight: "thick", name: "ways" }, { text: "⟨χ | φ⟩", at: [0, 0.5], tone: "orange", name: "ways" }] as Part[])),
] });

/** The first rule for a translation: from φ to the three S states, and from each of them to the three T states. Each way has the color of its S state. */
const translate: Free = { kind: "free", shows: "Ways from φ through the S states to the T states", alt: "From a state φ on the left three arrows, marked C₊, C₀ and C₋, lead to +S, 0S and −S. From each of these an arrow leads to +T, to 0T and to −T on the right. So three ways end in each T state.", parts: [
  state([0, 0], "φ", "orange", "phi"),
  ...([["+S", "blue", 2.1, "C₊", "above"], ["0S", "green", 0, "C₀", "above"], ["−S", "gold", -2.1, "C₋", "below"]] as const).flatMap(([label, tone, y, c, side]): Part[] => [state([3, y], label, tone, "in"), leg([0, 0], [3, y], tone, "in", c, side),
    ...([["to plus", 2.1], ["to zero", 0], ["to minus", -2.1]] as const).map(([name, end]) => leg([3, y], [7, end], tone, name))]),
  ...([["+T", 2.1, "plus"], ["0T", 0, "zero"], ["−T", -2.1, "minus"]] as const).map(([label, y, name]) => state([7, y], label, "purple", `end ${name}`)),
] };

/** A square table: names above its columns and before its rows, and nine entries. */
const table = (columns: string[], rows: string[], cells: string[], w: number, h: number): Part[] => [
  ...[0, 1, 2, 3].flatMap((i): Part[] => [{ line: [[0, -i * h], [3 * w, -i * h]], weight: "thin", tone: "quiet", name: "grid" }, { line: [[i * w, 0], [i * w, -3 * h]], weight: "thin", tone: "quiet", name: "grid" }]),
  ...columns.map((text, i): Part => ({ text, at: [(i + 0.5) * w, 0.36], name: "columns" })), ...rows.map((text, i): Part => ({ text, at: [-0.5, -(i + 0.5) * h], name: "rows" })),
  ...cells.map((text, i): Part => ({ text, at: [((i % 3) + 0.5) * w, -(Math.floor(i / 3) + 0.5) * h], small: true, name: `row${Math.floor(i / 3)}` })),
];
const S_STATES = ["+S", "0S", "−S"], T_STATES = ["+T", "0T", "−T"];
const nine: Free = { kind: "free", shows: "The nine amplitudes as a table", alt: "A table with three rows and three columns. The columns are named from +S, from 0S and from −S, the rows, under the word “to”, +T, 0T and −T. The entries are those in the text. The first number of the second row, minus sine θ over root 2, stands in an orange cell.", parts: [
  { text: "to", at: [-0.5, 0.36], name: "rows" }, { line: box(0, -2.6, 3, -1.3), closed: true, fill: true, tone: "orange", weight: "none", name: "example" },
  ...table(S_STATES.map((name) => `from ${name}`), T_STATES, ["(1 + cos θ)/2", "sin θ/√2", "(1 − cos θ)/2", "−sin θ/√2", "cos θ", "sin θ/√2", "(1 − cos θ)/2", "−sin θ/√2", "(1 + cos θ)/2"], 3, 1.3),
] };

/** Two rows of the table at 90°, one above the other. Numbers that are multiplied with each other have one color, and their products stand below. */
const twoRows: Free = (() => {
  const W = 2, tones = ["blue", "green", "gold"] as const;
  const row = (y: number, label: string, cells: string[], name: string): Part[] => [{ text: label, at: [-1.05, y - 0.5], name }, ...cells.map((text, i): Part => ({ text, at: [(i + 0.5) * W, y - 0.5], tone: tones[i], name }))];
  const grid = (top: number, rows: number): Part[] => [...points(0, rows, rows).map((i): Part => ({ line: [[0, top - i], [3 * W, top - i]], weight: "thin", tone: "quiet", name: "grid" })), ...[0, 1, 2, 3].map((i): Part => ({ line: [[i * W, top], [i * W, top - rows]], weight: "thin", tone: "quiet", name: "grid" }))];
  return { kind: "free", shows: "Two rows of the table at 90° and their products", alt: "Two rows of three numbers, one above the other: the row +T with 0.5, 0.707, 0.5 and the row 0T with −0.707, 0, 0.707. The first numbers are blue, the second green and the third gold. Below them a third row has room for the products of each pair: −0.354, 0 and 0.354.", parts: [
    ...grid(0, 2), ...grid(-2.4, 1), ...S_STATES.map((text, i): Part => ({ text, at: [(i + 0.5) * W, 0.42], name: "names" })),
    ...row(0, "+T", ["0.5", "0.707", "0.5"], "first"), ...row(-1, "0T", ["−0.707", "0", "0.707"], "second"), ...row(-2.4, "+T × 0T", ["−0.354", "0", "0.354"], "products"),
  ] };
})();

/** The table for 90°, and the same table flipped over its long diagonal. The blue row becomes a column, the framed column a row. */
const flipped = (over: boolean): Free => {
  const W = 1.9, H = 0.92, cells = ["0.5", "0.707", "0.5", "−0.707", "0", "0.707", "0.5", "−0.707", "0.5"], row = box(0, -H, 3 * W, 0), column = box(0, -3 * H, W, 0);
  return { kind: "free", shows: "A table of nine numbers", parts: [
    { line: over ? column : row, closed: true, fill: true, tone: "blue", weight: "none", name: "row" },
    ...table(over ? T_STATES : S_STATES, over ? S_STATES : T_STATES, over ? cells.map((_, i) => cells[(i % 3) * 3 + Math.floor(i / 3)]) : cells, W, H), { line: over ? row : column, closed: true, tone: "gold", name: "column" },
    ...([[-0.08, 0.07], [0.27, 0.42], [0.58, 0.73], [0.93, 1.08]] as const).map(([a, b]): Part => ({ line: [[3 * W * a, -3 * H * a], [3 * W * b, -3 * H * b]], dash: true, tone: "purple", name: "diagonal" })),
  ] };
};

/** Along the row of the second table and down the column of the first: cells of one color are multiplied, and the sum goes into the orange cell. */
const rowTimesColumn: Free = { kind: "free", shows: "Three square tables", alt: "Three square tables of nine cells: T to U times S to T equals S to U. In the first table the three cells of the lowest row are blue, green and gold. In the second the three cells of the first column are blue, green and gold from the top. In the third the first cell of the lowest row is orange. These rows are marked −U and these columns +S.", parts: [
  ...([["blue", 0, 0], ["green", 1, 0], ["gold", 2, 0], ["blue", 4.2, 2], ["green", 4.2, 1], ["gold", 4.2, 0], ["orange", 8.4, 0]] as const).map(([tone, x, y]): Part => ({ thing: "block", at: [x + 0.5, y], tone, name: "cells" })),
  ...[0, 4.2, 8.4].flatMap((x) => [0, 1, 2, 3].flatMap((i): Part[] => [{ line: [[x, i], [x + 3, i]], weight: "thin", tone: "quiet", name: "grid" }, { line: [[x + i, 0], [x + i, 3]], weight: "thin", tone: "quiet", name: "grid" }])),
  ...([["T to U", 1.5, 3.55], ["S to T", 5.7, 3.55], ["S to U", 9.9, 3.55], ["×", 3.6, 1.5], ["=", 7.8, 1.5], ["−U", -0.75, 0.5], ["−U", 12.15, 0.5], ["+S", 4.7, -0.42], ["+S", 8.9, -0.42]] as const).map(([text, x, y]): Part => ({ text, at: [x, y], name: "names" })),
] };

/** The table for 90° from T to U, times the column that the first step has given. In each row blue is multiplied by blue, green by green and gold by gold. */
const quarterAgain: Free = (() => {
  const W = 2.15, H = 1.1, last = 1.2, tones = ["blue", "green", "gold"] as const, y = (i: number) => -(i + 0.5) * H, [from, to] = [3 * W + 0.8, 4 * W + 1.6];
  const grid = (x: number, columns: number, w = W): Part[] => [...[0, 1, 2, 3].map((i): Part => ({ line: [[x, -i * H], [x + columns * w, -i * H]], weight: "thin", tone: "quiet", name: "grid" })), ...points(0, columns, columns).map((i): Part => ({ line: [[x + i * w, 0], [x + i * w, -3 * H]], weight: "thin", tone: "quiet", name: "grid" }))];
  return { kind: "free", shows: "The table for 90° times a column of three numbers", alt: "On the left the table for 90° from T to U. Its row +U is 0.5, 0.707, 0.5, its row 0U is −0.707, 0, 0.707, and its row −U is 0.5, −0.707, 0.5. In every row the first number is blue, the second green and the third gold. Then follow a times sign, an empty column +S for the first step, an equals sign, and an empty column +S for the result.", parts: [
    ...grid(0, 3), ...grid(from, 1), ...grid(to, 1, last), ...T_STATES.map((text, i): Part => ({ text, at: [(i + 0.5) * W, 0.45], name: "names" })), ...([["+S", from + W / 2, 0.45], ["+S", to + last / 2, 0.45], ["×", from - 0.4, y(1)], ["=", to - 0.4, y(1)]] as const).map(([text, x, up]): Part => ({ text, at: [x, up], name: "names" })),
    ...["+U", "0U", "−U"].map((text, i): Part => ({ text, at: [-0.7, y(i)], name: `row${i}` })), ...["0.5", "0.707", "0.5", "−0.707", "0", "0.707", "0.5", "−0.707", "0.5"].map((text, i): Part => ({ text, at: [((i % 3) + 0.5) * W, y(Math.floor(i / 3))], small: true, tone: tones[i % 3], name: `row${Math.floor(i / 3)}` })),
    ...["0.5", "−0.707", "0.5"].map((text, i): Part => ({ text, at: [from + W / 2, y(i)], small: true, tone: tones[i], name: "first step" })), ...["0", "0", "1"].map((text, i): Part => ({ text, at: [to + last / 2, y(i)], tone: "orange", name: `out${i}` })),
  ] };
})();

/** What comes out behind T with its lowest beam shut. An amplitude of 1 is six units long: blue through +T, green through 0T, orange the sum. */
const twoWays: Free = { kind: "free", shows: "For each of the three ends the arrows of two ways and their sum", alt: "Three rows of arrows, all starting at one dotted line. For the end +S an arrow of 0.25 and one of 0.5, both to the right, and their sum 0.75. For 0S one arrow of 0.354 to the right, which is also the sum. For −S an arrow of 0.25 to the right and one of 0.5 back to the left, and their sum, 0.25 to the left.", parts: [
  { line: [[0, 0.5], [0, -5.5]], dash: true, tone: "quiet", name: "start" },
  ...([["+S", 0, 0.25, 0.5], ["0S", -2.1, 0.354, 0], ["−S", -3.8, 0.25, -0.5]] as const).flatMap(([end, y, a, b], i): Part[] => {
    const name = `end${i}`, low = b ? 1.1 : 0.55, sum = a + b;
    return [{ text: `to ${end}`, at: [-2.5, y - low / 2], name: `to${i}` }, { arrow: [[0, y], [6 * a, y]], tone: "blue", label: String(a), side: "right", name },
      ...(b > 0 ? ([{ arrow: [[6 * a, y - 0.55], [6 * sum, y - 0.55]], tone: "green", label: String(b), side: "right", name }] as Part[]) : []),
      ...(b < 0 ? ([{ arrow: [[6 * a, y - 0.55], [6 * sum, y - 0.55]], is: 0.5, tone: "green", name }, { text: "−0.5", at: [6 * a + 0.72, y - 0.55], tone: "green", name }, { text: "−0.25", at: [0.95, y - low], tone: "orange", name: `${name}, sum` }] as Part[]) : []),
      { arrow: [[0, y - low], [6 * sum, y - low]], is: Math.abs(sum), tone: "orange", weight: "thick", name: `${name}, sum`, ...(sum > 0 && { label: String(sum), side: "right" }) }];
  }),
] };

/** The same machine tilted to the right, or swung around the vertical. The dotted frame is S. */
const turned = (swing: boolean): Free => {
  const angle = ((swing ? 55 : 35) * Math.PI) / 180, [c, k] = [Math.cos(angle), Math.sin(angle)];
  const to = (x: number, z: number): [number, number, number] => (swing ? [x * c, x * k, z] : [x * c + z * k, 0, z * c - x * k]), frame = (at: typeof to) => [at(-1, -1.3), at(1, -1.3), at(1, 1.3), at(-1, 1.3)];
  return { kind: "free", shows: swing ? "A machine that is swung around the vertical" : "A machine that is tilted to the right", view: { turn: 6, lift: 30 }, points: { O: [0, 0, 0], up: [0, 0, 1.9], tip: to(0, 1.9) }, parts: [
    { line: frame((x, z) => [x, 0, z]), closed: true, dash: true, tone: "quiet", name: "before" }, { line: frame(to), closed: true, fill: true, tone: "blue", name: "machine" },
    ...((swing ? [{ line: [[0, 0, -1.9], [0, 0, 2.3]], dash: true, tone: "quiet", name: "axis" }, { arc: [0, 0, -1.3], r: 1.12, from: 2, to: 53, around: [0, 0, 1], tip: true, tone: "purple", weight: "normal", name: "angle" }, { text: "φ", at: [1.34, 0.6, -1.3], tone: "purple", name: "angle" }] : [{ line: [[0, 0, 0], [0, 0, 2]], dash: true, tone: "quiet", name: "axis" }, { angle: "up O tip", label: "θ", tone: "purple", out: 1.9, name: "angle" }]) as Part[]),
    { arrow: [to(0, -1.05), to(0, 1.75)], tone: "orange", name: "up" },
  ] };
};

/** The three products of one row laid tip to tail, an amplitude of 1 four units long: tilted at once, and after half a turn about the vertical. */
const onlyLater: Free = { kind: "free", shows: "Three groups of three arrows laid tip to tail, and their sums", alt: "Three groups of arrows, all starting at one dotted line, blue for +S, green for 0S and gold for −S, 0.25, 0.5 and 0.25 long. Tilted at once, for up, all three point right, and their sum is 1. After a swing, for up, the blue and the gold one point left and the green one right, and the sum is 0. After a swing, for down, all three point left, and the sum is −1.", parts: [
  { line: [[0, 0.4], [0, -8.3]], dash: true, tone: "quiet", name: "start" },
  ...([["tilt at once:\nup", -2.1, [0.25, 0.5, 0.25], "once"], ["swing, then tilt:\nup", -3.45, [-0.25, 0.5, -0.25], "up"], ["swing, then tilt:\ndown", 2.4, [-0.25, -0.5, -0.25], "down"]] as const).flatMap(([title, x, terms, name], g): Part[] => {
    const y = -3 * g, sum = terms[0] + terms[1] + terms[2], at = [0, terms[0], terms[0] + terms[1], sum].map((v) => 4 * v);
    return [{ text: title, at: [x, y - 0.95], name: `names ${name}` }, ...terms.map((_, i): Part => ({ arrow: [[at[i], y - 0.55 * i], [at[i + 1], y - 0.55 * i]], tone: (["blue", "green", "gold"] as const)[i], name })),
      ...(sum ? [{ arrow: [[0, y - 1.8], [4 * sum, y - 1.8]], is: 1, tone: "orange", weight: "thick", name } as Part] : [{ dot: [0, y - 1.8], tone: "orange", name } as Part]), { text: sum < 0 ? "−1" : String(sum), at: [4 * sum + (sum < 0 ? -0.55 : 0.5), y - 1.8], tone: "orange", name }];
  }),
] };

/** Any machine A between two lists of base states. One of its nine ways is orange: in as +S and out as 0S. The amplitudes stand under the pieces they belong to. */
const anyMachine: Free = { kind: "free", shows: "From φ into a machine A and on to χ", alt: "From φ on the left three lines lead to the states +S, 0S and −S before the box A, and from the same three states behind it three lines lead to χ. In the box each of the three on the left is joined to each of the three on the right. One way is orange: from φ to +S, through the box to 0S and on to χ. Under its three pieces stand ⟨j | φ⟩, ⟨i | A | j⟩ and ⟨χ | i⟩.", parts: [
  { line: box(3.5, -2.4, 6.7, 2.4), closed: true, fill: true, tone: "blue", label: "A", side: "above", name: "machine" },
  ...[1, 0, -1].flatMap((j): Part[] => [{ line: [[0, 0], [2.7, 1.75 * j]], weight: "thin", tone: "quiet", name: "others" }, { line: [[7.5, 1.75 * j], [10.2, 0]], weight: "thin", tone: "quiet", name: "others" }, ...[1, 0, -1].map((i): Part => ({ line: [[2.7, 1.75 * j], [7.5, 1.75 * i]], weight: "thin", tone: "quiet", name: "others" }))]),
  leg([0, 0], [2.7, 1.75], "orange", "in"), leg([2.7, 1.75], [7.5, 0], "orange", "through"), leg([7.5, 0], [10.2, 0], "orange", "out"),
  state([0, 0], "φ", "pink", "from"), state([10.2, 0], "χ", "pink", "to"), ...([["blue", 1.75], ["green", 0], ["gold", -1.75]] as const).flatMap(([tone, y], k): Part[] => [2.7, 7.5].map((x) => state([x, y], S_STATES[k], tone, "states"))),
  ...([["⟨j | φ⟩", 1.1, "in"], ["⟨i | A | j⟩", 5.1, "through"], ["⟨χ | i⟩", 9.1, "out"]] as const).map(([text, x, name]): Part => ({ text, at: [x, -3.1], tone: "orange", name })),
] };

/** Two filters in one order or in the other, and what is counted behind them. */
const inOrder = (first: "S" | "T", count: string): Of<"sorters"> => {
  const s = { label: "S", ways: S_STATES, open: ["+S"] }, t = { label: "T", ways: T_STATES, open: ["0T"], tilt: 90 };
  return { kind: "sorters", machines: first === "S" ? [s, t] : [t, s], end: count, also: [{ text: "1,000", at: [-2.1, 0], tone: "orange", name: "start" }] };
};

export const LESSON = lesson("spin-one", "Sorting atoms", "Can you know which way an atom points?", "Learn quantum states by sorting spin-one atoms with magnets, why asking a new question erases the old answer, and the general rules behind it all.", 93, [
  read("A sorting machine",
    "How do you ask an atom which way it points? It is far too small to look at. But if the atom is a tiny magnet, another magnet can ask for you.",
    "Take such atoms and send a beam of them between the poles of a magnet whose field is stronger near one pole than near the other. An atom that points up is pulled one way, an atom that points down the other way, and an atom lying sideways goes straight on.",
    pulls,
    "Why must the field be stronger on one side? A little magnet has two ends, and the field pulls one end up and the other end down. These pulls are the purple arrows. If the field is equally strong everywhere, the two pulls cancel. If it is uneven, the end in the stronger part wins, and the atom moves. An atom lying sideways has both ends in the same field, so neither wins. (Its two pulls would twist a compass needle upright. But an atom is spinning, and a twist only makes a spinning thing circle around the field, as you saw with magnets in matter. So it stays sideways.)",
    "If atoms could point anywhere, they would smear out into a broad band. They do not. They come out in separate beams."),
  read("Three beams",
    "How many beams depends on the kind of atom. For one kind, called spin one, there are exactly three: up, middle and down. They are the orange beams in the sketch. The pale fan is the broad band you would get if the atoms could point anywhere.",
    beams,
    "The number comes from a rule you met in the lesson on magnetism in matter. An atom's magnetism goes with its turning: the more it turns about a line, the stronger the magnet along that line. This turning is counted in units of ħ (Planck's constant divided by 2π), and it changes only in whole steps. If the most it can have is one unit, the list is short: +1, 0 and −1, where the minus means turning the other way around. That is what the “one” in spin one means. Three strengths of the magnet, three pulls, three beams.",
    "An example is helium with one electron raised to a higher level and its spin parallel to the other's. Each electron has half a unit, and two halves pointing the same way make one. (In ordinary helium the two spins are opposite and make zero, so there is nothing to sort.) This lesson is about such atoms of spin one."),
  read("From a sorter to a filter",
    "Now improve the machine. Add a second and a third magnet that bend the three beams back until they join again. In the second one the north pole (orange) and the south pole (blue) have changed places, so it pushes the upper beam down and the lower beam up. It is twice as long as the first, because it must stop the beams and then send them back. The third is like the first. It stops this motion just when the beams meet. So one beam goes in and one beam comes out.",
    { kind: "pair", stacked: true, names: ["All three open", "Two shut: a filter"], left: three(false), right: three(true), alt: "Two pictures to compare. In both a beam of atoms flies through three magnets in a row. The second is twice as long as the others, and its two poles have changed places. In the first picture the beam splits into three, which are farthest apart in the middle of the second magnet and meet again behind the third. In the second picture a wall stands in the way of the middle and the lower beam, and only the upper one gets through." },
    "Alone, that does nothing. But where the beams are apart, we can put a wall in front of any of them. Shut two and leave one open, as in the lower picture, and every atom that comes out is of one kind. It is a filter.",
    "We call our first machine S, and say the atoms are in a definite state: +S, 0S or −S, for the upper, middle and lower beam. A state is all that can be said about how an atom has been prepared. Here it is one short note: “came out of the upper beam of S”."),
  ask("You keep only the +S atoms and send them through a second, identical sorter. What comes out?", 0, [["Only +S", "Right. Asking the same question again gives the same answer. That is what we mean by a definite state."], ["All three, equally", "Then the first sorting would have told us nothing."], ["Nothing", "They have not been destroyed. They are sorted once more."]]),
  read("Turn the second machine",
    "Now take a second sorter, the same in every way, but tilted sideways by an angle θ (theta) around the line along which the beam flies. Call it T.",
    "Look along the beam, as if you were flying with the atoms. So you see the two machines in the sketch, with their beams as orange dots. The arrow painted on S, from its lower to its upper beam, points straight up. The arrow on T leans to the right by the angle θ. T pulls the beams apart along its own arrow, not along ours. So +T means “came out of the beam at the tip of T's arrow”.",
    { kind: "pair", names: ["Machine S", "Machine T"], left: face("S", 0), right: face("T", 35), alt: "Two pictures to compare, both seen along the beam. On machine S an arrow points straight up. Its three beams lie along the arrow: +S at the tip, 0S in the middle and −S at the lower end. Machine T is the same, but leaning to the right by the angle θ, its arrow and its three beams +T, 0T and −T with it." },
    "What will the +S atoms do there? They split again into three, +T, 0T and −T. We cannot say which way a single atom will go. Two atoms prepared in exactly the same way may go different ways.",
    "How do we know that they were the same? Both came out of the upper beam of S, and as you have just seen, sorting them once more with S finds no difference. Only when T asks a new question do they part."),
  read("Nine amplitudes",
    "All we can give is the chance, and a chance is the square of an amplitude, the square of an arrow's length. We write that amplitude with the brackets from the lesson on amplitudes:",
    "⟨+T | +S⟩",
    "Read it from right to left: the amplitude that an atom which was in +S is found in +T. The chance is |⟨+T | +S⟩|². The bars mean the length of the arrow.",
    "An atom can start in +S, 0S or −S, and from each start it can end in +T, 0T or −T. Each of three starts can end in each of three states, so there are nine such amplitudes. The three chances from one start must add up to 1, because the atom has to go somewhere.",
    "The amplitudes do not depend on how you made the +S beam, how fast the atoms fly, or what happened to them long before. Only the tilt between S and T matters. Experiments show it, and it is a great help. We can study the nine numbers once, and then use them for every beam."),
  graph("Tilt the second sorter", "What do the “up” atoms do in the tilted machine? Try 0, 90 and 180 degrees, then the angles between.", "spinone", "At 0 degrees nothing changes. At 90 degrees a quarter go up, half go to the middle and a quarter down. At 180 the machine is upside down, and all come out in its lower beam. At every angle the three add up to 100%. The curve for “up again” is ((1 + cos θ)/2)². At 90 degrees cos θ is 0, and that is (½)² = ¼, the quarter you just read off. At 0 degrees cos θ is 1 and it gives 1, at 180 degrees cos θ is −1 and it gives 0. Where the formula comes from we find out in the next lesson."),
  number("The chance for “up” to be up again is ((1 + cos θ)/2)². The second sorter is tilted by 60°, where cos θ = 0.5. Of 1,600 atoms in +S, how many come out in +T?", 900, "atoms", "First (1 + 0.5) ÷ 2, then square it.", "0.75² = 0.5625, and 0.5625 × 1,600 = 900, on average."),
  read("Forgetting",
    "Here is the strange part. Take +S atoms, send them through T, and keep only one of its beams, say 0T. Then ask the first question again with a third machine, tilted back like S. In the sketch each machine is a box with its three ways, and a thick bar is a wall. The purple arrow under T is its painted arrow, tilted by 60°. Every atom that got to the last box was once in +S. Do they all come out in +S?",
    { kind: "sorters", machines: [{ label: "S", ways: ["+S", "0S", "−S"], open: ["+S"] }, { label: "T", ways: ["+T", "0T", "−T"], open: ["0T"], tilt: 60 }], also: lastSorter(7.9), alt: "A beam goes through three sorting machines. The first, S, lets only +S through. The second, T, is tilted by 60 degrees and lets only 0T through. The third stands like S again and splits the beam into three: +S, 0S and −S." },
    "No! Many come out in 0S or −S. Asking the T question has wiped out the S answer. It is as if you sorted people by the color of their hair, then by their height, and then found that some of the redheads had turned blond."),
  work("Does the end remember the start?", [
    "Is a little of the old answer left, perhaps? Let us count. T is tilted by 60°, and only its middle beam is open. First we send in atoms from +S, and then atoms from 0S.",
    "The chances come from a table that you will see later in this lesson. Into 0T go 37.5% of the atoms from +S, and 25% of those from 0S. After that, an atom in 0T comes out of the last machine in +S with 37.5%, in 0S with 25% and in −S with 37.5%.",
    "We draw a bar for each number, blue for the atoms that started in +S and green for those from 0S.", memory,
  ], [
    ["1,600 atoms from +S: 600 get into 0T", "37.5% of 1,600. The others hit the wall.", point("+blue through", "floor")],
    ["At the end: 225 in +S, 150 in 0S, 225 in −S", "37.5%, 25% and 37.5% of the 600. All of them once were +S, and now more than half of them are not.", point("blue through", "+blue end", "floor")],
    ["1,600 atoms from 0S: 400 get into 0T", "Now the other start. 25% of 1,600, so fewer get through.", point("+green through", "floor")],
    ["At the end: 150 in +S, 100 in 0S, 150 in −S", "The same three shares, now of the 400: 150 is 37.5% of 400, as 225 was of 600. The green bars are lower than the blue ones, but they stand in the same pattern.", "How will these 400 be shared out?", point("blue end", "+green end", "floor")],
  ], "If someone hands you the atoms behind the wall, nothing you can do with them will tell you whether they once were +S or 0S."),
  read("One step after another",
    "Start with +S, 0S or −S, it makes no difference. More or fewer may get through the filter 0T, but among those that do, the shares after the last machine are always the same. The filter leaves the atoms in the state 0T, with no memory of what came before.",
    "In amplitudes, one step after another means multiply:",
    "⟨+S | 0T⟩ ⟨0T | +S⟩",
    "Read from the right: first from +S to 0T, then from 0T to +S. The last step knows nothing about the first. With one way only, the chances multiply too, for the square of a product is the product of the squares."),
  number("At 90°, a quarter of the +S atoms come out in +T, and half of the +T atoms then come out in 0S. You start with 1,000 atoms in +S, keep only +T, and send those through a third machine set like S. How many end in 0S?", 125, "atoms", "Take a quarter of 1,000. Then half of those.", "1,000 × ¼ × ½ = 125. Not one of them was in 0S at the start. Remember this number."),
  read("Base states",
    "Let us say it more carefully. The three states +S, 0S and −S have two special properties.",
    "First, they exclude each other: an atom in one is never found in another. Second, they are complete: an atom always comes out in one of the three beams, and once we know which, there is nothing more to know about how it points. A set like that is called a set of base states.",
    "Leave out 0S, and the set is no longer complete: some atoms would come out in a beam that is not on your list. Take +S, 0S and +T, and they do not exclude each other: an atom in +S is often found in +T.",
    "In symbols, let i and j stand for any of them. Then ⟨i | j⟩ is 1 if i and j are the same, and 0 if not. So ⟨+S | +S⟩ = 1, for an atom in +S is surely found in +S. And ⟨0S | +S⟩ = 0, for it is never found in 0S."),
  read("Another set, just as good",
    "The set +T, 0T, −T is just as good. An atom in +T is in a perfectly definite state. It simply is not one of the S base states. It is a mixture of them, with an amplitude for each.",
    { kind: "pair", names: ["A bag of marbles", "The beam +T"], left: twelve(true), right: twelve(false), alt: "Two pictures to compare. In the bag there are twelve rings, each of one color: three blue, six green and three gold. In the beam +T there are twelve rings that are all the same, and each of them has all three colors." },
    "Be careful with the word mixture. It does not mean that some of the atoms are +S, some 0S and some −S, as in a bag of blue, green and gold marbles. That is the left picture. In the right one every single atom is in the same state +T, and every single one has all three amplitudes. We shall soon see an experiment that tells the two kinds of mixture apart."),
  read("Going deeper: Could something be hidden?",
    "How do we know that nothing else is hidden, some extra label that goes along with +S and that we have not noticed? Only from experience.",
    "Suppose one day a new machine could split the +S beam in two, and both halves were still surely +S. Then we would have to enlarge the set. This has happened with other particles.",
    "We also left out things on purpose, such as the speed of the atom and where it is. They do not matter for the pointing."),
  read("And yet",
    "Now do the experiment again, but open all three beams of T. They split, run apart, and come together again, and nothing records which atom went where. Then ask the S question.",
    "All the atoms are in +S. Every one of them. It is as if T were not there!",
    { kind: "pair", stacked: true, names: ["One way open", "All three open"], left: doors(["+T"], ["+S", "0S: 125", "−S"], 3), right: doors(undefined, ["+S: all", "0S: none", "−S: none"], 1), alt: "Two pictures to compare. In both, 1,000 atoms from +S go through the tilted machine T and then through a last one that stands like S. In the first only the way +T is open. Atoms come out in all three beams, 125 of them in 0S. In the second all three ways of T are open. All the atoms come out in +S, none in 0S and none in −S." },
    "Think about what that means. In the upper picture only the +T beam is open, and 125 of 1,000 atoms end in 0S, as you worked out. Now open the other two beams as well. You have only given the atoms more ways to go, and none arrive in 0S. More doors, fewer visitors.",
    "You met this before, with electrons and two holes. It is interference, here with no holes and no screens, only with atoms that can point three ways."),
  work("Three ways to 0S, and they cancel", [
    "The amplitudes show it. (I take them from a table that you will see soon.) T is tilted by 90°. In the sketch each amplitude stands beside its arrow.", cancel,
    "An atom in +S has the amplitude 1/2 to go to +T, −1/√2 to go to 0T, and 1/2 to go to −T. (Their squares are the ¼, ½ and ¼ that you read off the graph.) From these three on to 0S the amplitudes are 1/√2, 0 and −1/√2. With what amplitude does it end in 0S?",
  ], [
    ["Through +T: 1/2 × 1/√2 = 0.354", "First from +S to +T, and then from +T to 0S. One after the other means multiply. And 1/√2 is 0.707.", point("from", "plus", "to", "+first")],
    ["This way alone: 0.354² = 0.125", "The other two beams are shut. Those are your 125 atoms in 1,000.", point("first")],
    ["Through 0T: −1/√2 × 0 = 0", "At 90° an atom in 0T is never found in 0S, so nothing comes this way.", point("from", "zero", "to")],
    ["Through −T: 1/2 × (−1/√2) = −0.354", "The same length with a minus sign. A minus means that the arrow is turned half around. If this way alone were open, you would again count 125 atoms, for the square does not show the minus.", point("from", "minus", "to", "+second")],
    ["All open: 0.354 + 0 − 0.354 = 0", "Three ways to the same end, and nothing tells them apart. So add first. The two arrows are equally long and point opposite ways, so the second one leads back to the start.", "Each of two ways alone brings 125 atoms. How many do you expect with all of them open?", point("first", "second")],
  ], "Add them, and nothing is left. Not one atom ends in 0S. The minus sign that no chance ever shows has done it."),
  read("Where are they all?",
    "If none of the atoms end in 0S, where are they? Go through the ways to +S. From +T back to +S the amplitude is 1/2, from 0T it is −1/√2, and from −T it is 1/2, the same numbers as on the way in. (Why the way back has the same numbers, the third of our rules will say.)", together,
    "Through +T it is 1/2 × 1/2 = ¼. Through 0T it is (−1/√2) × (−1/√2) = ½, for minus times minus is plus. Through −T it is ¼ again. And for ending in +S the three ways give ¼ + ½ + ¼ = 1. That is all of them. Look at the small arrows at the foot of the sketch: this time none points back, so nothing cancels.",
    "It comes out like this for any tilt. With all beams open T has asked nothing, and so it has wiped out nothing."),
  graph("Open and shut the beams", "Atoms in +S go into a tilted T. Open or shut each of its beams. Then a last machine, set like S, counts them. Choose what to count, and compare the two curves.", "threebeams", "With one beam open the two curves are the same, since there is only one way. With all three open and no trace, the count is 100% up and zero for the others, whatever the tilt. If something records the way, chances add instead, and the T machine leaves its mark."),
  ask("Between two sorters set to pass +S stands a tilted one, with all its beams open and rejoined. No trace is left. How many of the +S atoms pass the last one?", 2, [["About a third", "You would get a little more than that at 90° if something had recorded which beam each atom took."], ["None", "Nothing blocks them. Shutting beams would lose atoms, but all are open."], ["All", "Right. If nothing records the way, nothing has happened."]]),
  work("If something keeps a record", [
    "Now suppose that the beams of T all stay open, but something writes down which one each atom took. It may be a flash of light, or an atom of gas that was hit. Then the three ways are three different ends, and we must square each way before we add. T is at 90° again. What share of the +S atoms is still found in +S?",
    "In the sketch the three arrows lie tip to tail along the lower side, and a chance is an area. Without a record you add first and then square. That is the whole large square, 100%.", recorded,
  ], [
    ["Through +T: (1/4)² = 1/16. Through −T: the same", "The amplitudes are those of the last calculation, 1/4 each. The chance is the square, the small one that stands on the arrow.", point("+plus", "+minus")],
    ["Through 0T: (1/2)² = 1/4", "Here the amplitude was 1/2. In sixteenths this is 4/16.", point("+zero")],
    ["1/16 + 4/16 + 1/16 = 6/16 = 37.5%", "Different ends, so add the chances. The three small squares leave a large part of the big one empty.", "Without a record it was 100%. What do you get now?", point("plus", "zero", "minus")],
  ], "The same machine, the same open doors, and yet more than half of the atoms no longer end in +S. Nobody pushed them."),
  number("Now spoil it. T is at 90° with all beams open, but some detector notes which beam each atom takes. The chances are: +S to +T ¼, to 0T ½, to −T ¼. Then +T to 0S ½, 0T to 0S zero, −T to 0S ½. Of 1,000 atoms in +S, how many end in 0S?", 250, "atoms", "With a record, multiply along each way and then add the chances.", "¼ × ½ + ½ × 0 + ¼ × ½ = ¼, so 250. Without the detector it is none. The detector does not need to block or push anything. It only has to hold the answer."),
  read("The rules of the game",
    "Here is all we have found, in three lines. They are not only about atoms with spin. They hold for every quantum system.",
    "The first line says that an open machine changes nothing. To go from any state φ (phi) to any state χ (chi), go through all base states i and add:",
    "⟨χ | φ⟩ = sum over i of ⟨χ | i⟩ ⟨i | φ⟩",
    "In words: the amplitude to get from φ to χ is the sum, over all the base states, of the amplitude to go from φ to that base state times the amplitude to go on to χ.",
    "What are φ and χ? Two names for any states you like. φ says how the atoms were prepared, and χ is what we ask at the end. And i goes through the list +S, 0S, −S, so here the sum has three pieces."),
  read("Why the first line is true",
    "Between the beginning φ and the end χ, put a sorter S with all its beams open. It leaves no trace, so it changes nothing, and the amplitude is ⟨χ | φ⟩, as without it. That is the left side of the line, and the upper picture.",
    "But with the sorter in place, in the lower picture, we can name three ways to the end: by +S, by 0S or by −S. Multiply along each way and add the ways. That is the right side.",
    { kind: "pair", stacked: true, left: between(false), right: between(true), alt: "Two pictures to compare. In the upper one an arrow marked ⟨χ | φ⟩ leads from φ straight to χ. In the lower one a box stands in between, a sorter with its three ways +S, 0S and −S all open. They part and join again, and one beam goes on to χ." },
    "Both describe the same experiment, so they must be equal. And the sorter need not really stand there. We may think of one wherever it helps us to calculate."),
  read("The third line: going backward",
    "The second line is short, and you know it already: ⟨i | j⟩ is 1 for the same base state and 0 for different ones. It says in symbols that base states exclude each other.",
    "The third line is about going backwards. An amplitude is an arrow, a complex number x + iy: x steps across and y steps up. (Here i is the number whose square is −1, not the name of a base state.)",
    { kind: "arrows", arrows: [{ label: "⟨χ | φ⟩", name: "there", to: [3.2, 2], tone: "blue" }, { label: "", name: "back", to: [3.2, -2], tone: "orange" }], axes: [{ names: ["across", "up"] }], also: [{ line: [[3.2, 0], [3.2, 2]], label: "y", dash: true, tone: "blue", side: "right", name: "y" }, { line: [[3.2, 0], [3.2, -2]], label: "−y", dash: true, tone: "orange", side: "right", name: "−y" }, { text: "x", at: [2.1, 0.3], name: "x" }, { text: "⟨φ | χ⟩", at: [1.25, -1.45], tone: "orange", name: "back" }] },
    "To go from χ back to φ, take the same number with y turned into −y: the orange arrow has the same length as the blue one and the opposite angle, as if the line across were a mirror. That is called the complex conjugate and marked with a star, so",
    "⟨φ | χ⟩ = ⟨χ | φ⟩*",
    "The length is the same, so the chance is the same there and back. If a quarter of the +S atoms are found in +T, then a quarter of the +T atoms are found in +S. We used that in the last lesson, when an atom took in light and gave it out.",
    "An ordinary number has no part up or down, so for it the star does nothing."),
  work("Why the star?", [
    "Could the way back not have the very same number? Let us try it on an atom in a state φ with the amplitudes 0.6 for +S and 0.8 i for 0S, and nothing for −S. (0.8 i is an arrow 0.8 long that points straight up. Inside a bracket, i is still the name of a base state.)",
    "Take χ to be φ itself.",
  ], [
    ["⟨φ | φ⟩ = 1", "An atom in φ is surely found in φ. The same question twice gives the same answer."],
    ["⟨φ | i⟩ ⟨i | φ⟩, added up, is 1", "The first line then says so: go from φ to each base state i and back to φ, and add."],
    ["0.6² + 0.8² = 0.36 + 0.64 = 1", "The chances |⟨i | φ⟩|² also add up to 1, because the atom has to be somewhere. So the two sums must agree."],
    ["No star: 0.6 × 0.6 + 0.8 i × 0.8 i = 0.36 − 0.64", "Suppose the way back had the same number as the way there. Then i × i makes −1, and the sum is −0.28. It should be 1, so this cannot be right.", "Suppose there were no star. What would the sum be?"],
    ["With the star: 0.6 × 0.6 + (−0.8 i) × 0.8 i = 0.36 + 0.64", "Now i × i makes −1, and the minus of the conjugate turns it into +1. The sum is 1."],
    ["A number's size squared is the number times its conjugate", "You know this from the lesson on algebra. So with the star it works for every arrow, not only for ours."],
  ], "So it all fits if ⟨φ | i⟩ is the conjugate of ⟨i | φ⟩. We have not proved that nature had to do it this way. But it is what makes the chances add up, and no experiment has ever disagreed."),
  number("An atom in the state φ has the amplitudes 0.6 for +S, 0.8 for 0S and 0 for −S. For a state χ, the amplitudes ⟨χ | i⟩ are 0.5, 0.5 and 0.707. What is the chance to find the atom in χ?", 0.49, "", "Multiply the pairs, add the three products, then square.", "0.6 × 0.5 + 0.8 × 0.5 + 0 × 0.707 = 0.7, and 0.7² = 0.49. Notice what we did not need: any picture of how the atom points. The three numbers for φ hold all there is to know about it.", 0.01),
  read("Translate from one base to another",
    "Say you know the amplitudes of an atom for the S states. Write them C₊, C₀ and C₋. So C₊ is short for ⟨+S | φ⟩, the amplitude that your atom, whatever its state φ is, will be found in +S.",
    "A friend works with the machine T and wants C₊′, C₀′ and C₋′ (read “C plus prime” and so on). These are the amplitudes for +T, 0T and −T. It is the same atom in the same state. Only the questions are different.",
    "Must your friend measure everything again? No. You can translate, with the first rule: go through all the base states and add. It is as when two people describe the same arrow on a map, and one of them has turned the paper."),
  work("The first rule does the work", [
    "We know C₊, C₀ and C₋, and we know the nine amplitudes from the S states to the T states. We want C₊′, the amplitude to be found in +T.", translate,
  ], [
    ["C₊′ = ⟨+T | φ⟩", "This is only what the short name means. We want to get from φ to +T.", point("phi", "end plus")],
    ["⟨+T | φ⟩ = ⟨+T | +S⟩⟨+S | φ⟩ + ⟨+T | 0S⟩⟨0S | φ⟩ + ⟨+T | −S⟩⟨−S | φ⟩", "The first rule, with +T as the end χ. Three ways lead to +T, one through each S state.", "How many ways lead from φ to +T, if we go through the S states?", point("phi", "in", "+to plus", "end plus")],
    ["C₊′ = ⟨+T | +S⟩ C₊ + ⟨+T | 0S⟩ C₀ + ⟨+T | −S⟩ C₋", "Now put in the short names again, C₊ for ⟨+S | φ⟩ and so on.", point("in", "to plus", "end plus")],
    ["C₀′ = ⟨0T | +S⟩ C₊ + ⟨0T | 0S⟩ C₀ + ⟨0T | −S⟩ C₋", "And the same for the other two. Now the end is 0T.", point("in", "+to zero", "end zero")],
    ["C₋′ = ⟨−T | +S⟩ C₊ + ⟨−T | 0S⟩ C₀ + ⟨−T | −S⟩ C₋", "And now it is −T.", point("in", "+to minus", "end minus")],
  ], "Three lines with three numbers each. So nine numbers translate every state there is. Such a square table of numbers is called a matrix."),
  read("The nine numbers",
    "Here is the table for a tilt of θ, one row for each line of the translation:",
    "Row +T: (1 + cos θ)/2, then sin θ/√2, then (1 − cos θ)/2.",
    "Row 0T: −sin θ/√2, then cos θ, then sin θ/√2.",
    "Row −T: (1 − cos θ)/2, then −sin θ/√2, then (1 + cos θ)/2.", nine,
    "How do you read it? The row says where the atom ends. The place in the row says where it starts: the first number belongs to +S, the second to 0S, the third to −S. So ⟨0T | +S⟩ is the first number of the second row, −sin θ/√2, in the orange cell. Square the first number of the first row, and you have the ((1 + cos θ)/2)² of the graph.",
    "We cannot derive it yet. In the next lesson we build the first column out of two smaller spins, and the lesson on hydrogen's radio wave builds the rest. But you can test it."),
  work("Test the table", [
    "First test: the squares in each row must add up to 1. Second test: two different rows, multiplied number by number and added, must give 0. Try it at 90°, where cos θ is 0, sin θ is 1 and 1/√2 is 0.707.",
    "We write the two rows into the sketch, one above the other. Numbers that will be multiplied with each other get the same color, and their products come below.", twoRows,
  ], [
    ["Row +T: 0.5, 0.707, 0.5. Row 0T: −0.707, 0, 0.707", "Put 0 for cos θ and 1 for sin θ into the first two rows.", point("+first", "+second")],
    ["0.25 + 0.5 + 0.25 = 1", "The squares of the row +T.", point("first")],
    ["0.5 + 0 + 0.5 = 1", "The squares of the row 0T. The minus sign is gone.", point("second")],
    ["−0.354 + 0 + 0.354 = 0", "Multiply the rows number by number: 0.5 × (−0.707), then 0.707 × 0, then 0.5 × 0.707. The two outer products cancel.", "Now multiply first with first, second with second, third with third, and add. What do you get?", point("first", "second", "+products")],
  ], "Square the entries of any row or any column and add: always 1. Multiply two different rows, number by number, and add: always 0."),
  work("Going deeper: The tests for any angle", [
    "At 90° it worked. Is it so for every θ? Work with the letters and see. You need only that cos² θ + sin² θ is 1, which is Pythagoras in a triangle with the long side 1.",
  ], [
    ["Row +T squared: (1 + cos θ)²/4 + sin² θ/2 + (1 − cos θ)²/4", "The square of √2 is 2, and the square of 2 is 4."],
    ["First and last together: (2 + 2 cos² θ)/4 = (1 + cos² θ)/2", "(1 + cos θ)² is 1 + 2 cos θ + cos² θ, and the other is 1 − 2 cos θ + cos² θ. The middle pieces cancel."],
    ["(1 + cos² θ + sin² θ)/2 = 1", "Add the middle number of the row. The row 0T gives sin² θ + cos² θ, and that is 1 at once.", "Now add sin² θ/2. What is cos² θ + sin² θ?"],
    ["Row +T times row 0T: (sin θ/√2) × (−(1 + cos θ)/2 + cos θ + (1 − cos θ)/2)", "The second test. All three products contain sin θ/√2, so take it out in front."],
    ["The bracket is 0", "It holds −½ and +½, and −½ cos θ + cos θ − ½ cos θ. Nothing is left, whatever the angle."],
  ], "The other rows and the columns go the same way."),
  read("What the tests mean",
    "Why must these sums come out so? The 1 is easy. The squares in a column are the chances from one start to the three T beams, and the atom has to go somewhere. The squares in a row are the chances of the way back, from one T state to the three S beams.",
    "And the 0? Ask for the amplitude from +T to 0T, and go through the S states. The numbers along the row +T take you back to the S states, and the numbers along the row 0T take you on to 0T. Multiply them in pairs and add, and you have ⟨0T | +T⟩. That must be 0, since the two T states exclude each other.",
    "One more test. Set θ = 0: ones down the middle and zeros elsewhere, so nothing changes. A machine that is not tilted is S itself."),
  read("Flip the table to go back",
    "The table leads from S to T. Your friend with the machine T can use it too, to translate back to S. Flip the table over its long diagonal, and put a star on each number.",
    "The long diagonal, the dotted line in the sketch, runs from the upper left corner to the lower right. Flipped over it, rows become columns. At 90° the first row is 0.5, 0.707, 0.5, on blue in the sketch. In the flipped table these three stand below each other, in the first column. And the old first column in the gold frame, 0.5, −0.707, 0.5, is now the first row.",
    { kind: "pair", stacked: true, names: ["From S to T", "Flipped: from T to S"], left: flipped(false), right: flipped(true), alt: "Two tables to compare. The first leads from +S, 0S and −S to +T, 0T and −T. Its rows are 0.5, 0.707, 0.5, then −0.707, 0, 0.707, then 0.5, −0.707, 0.5. A dotted line marks the diagonal from the upper left to the lower right. The second is the same table flipped over this line. Its rows are 0.5, −0.707, 0.5, then 0.707, 0, −0.707, then 0.5, 0.707, 0.5. The first row, on blue, has become the first column, and the first column, in a gold frame, the first row." },
    "Why does that lead back? It is just the third rule. ⟨0S | +T⟩ is ⟨+T | 0S⟩ with a star. The two ends have changed places, so what was the row is now the column. Our nine numbers are ordinary ones, so here the star does nothing."),
  read("A third machine",
    "If a third friend uses machine U, translate from S to T and then from T to U. For each entry of the new table, go through all T states, multiply and add. For example, for the way from +S to −U:",
    "⟨−U | +S⟩ = ⟨−U | +T⟩⟨+T | +S⟩ + ⟨−U | 0T⟩⟨0T | +S⟩ + ⟨−U | −T⟩⟨−T | +S⟩", rowTimesColumn,
    "The three left factors are a row of the second table, the one that ends in −U, and the three right factors are a column of the first, the one that starts in +S. So go along the row and down the column, multiply in pairs and add: blue times blue, green times green, gold times gold, and the sum goes into the orange cell. That is how matrices are multiplied, and it is nothing but our first rule."),
  work("Going deeper: Two quarter tilts make a half", [
    "Try it where we know the answer. T is tilted by 90° against S, and U by 90° more against T. Together that is 180°, and U stands upside down. Atoms from +S should all come out in its lowest beam.",
    "Both steps use the table for 90°. Its rows are 0.5, 0.707, 0.5, then −0.707, 0, 0.707, then 0.5, −0.707, 0.5. In the sketch it stands on the left, for the step from T to U. In the empty columns we write what the first step gives, and then the result.", quarterAgain,
  ], [
    ["From +S to +T, 0T, −T: 0.5, −0.707, 0.5", "The column that belongs to +S. Take the first number of each row.", point("+first step")],
    ["To +U: 0.5 × 0.5 + 0.707 × (−0.707) + 0.5 × 0.5 = 0", "Go along the first row, and multiply by these three: blue by blue, green by green, gold by gold. That is 0.25 − 0.5 + 0.25.", point("row0", "first step", "+out0")],
    ["To 0U: −0.707 × 0.5 + 0 × (−0.707) + 0.707 × 0.5 = 0", "The same with the second row.", point("row1", "first step", "+out1")],
    ["To −U: 0.5 × 0.5 + (−0.707) × (−0.707) + 0.5 × 0.5 = 1", "And with the third: 0.25 + 0.5 + 0.25.", "Two of the three came out as zero. What must the last one be?", point("row2", "first step", "+out2")],
    ["The table for 180°: first column 0, 0, 1", "Check it with θ = 180° put in directly. There cos θ is −1 and sin θ is 0. So (1 + cos θ)/2 is 0, −sin θ/√2 is 0, and (1 − cos θ)/2 is 1. It agrees.", point("out0", "out1", "out2")],
  ], "All the atoms are in −U, as they should be. The table for 90°, multiplied by itself, has made the table for 180°."),
  work("Work one through", [
    "Let us put the table to work. Atoms in +S enter T, which is tilted by 90°. Its upper and middle beams are open and rejoin without a trace. Its lowest beam is shut. What will the last machine, set like S, find?",
    "We need two rows, with the columns for +S, 0S and −S. The row for +T is 0.5, 0.707, 0.5, and the row for 0T is −0.707, 0, 0.707. For each end we draw what comes through +T in blue, what comes through 0T in green, and their sum in orange. The blue and the orange arrow start at the dotted line, and the green one goes on where the blue one ends.", twoWays,
  ], [
    ["Going in: 0.5 to +T and −0.707 to 0T", "The atoms start in +S, so take the first number of each row."],
    ["To +S: 0.5 × 0.5 + (−0.707) × (−0.707) = 0.25 + 0.5 = 0.75", "Coming out, go backward, as in the flipped table: from +T to the three S states the amplitudes stand along the row +T, and from 0T along the row 0T. (All the numbers are real, so the stars change nothing.) Multiply along each way, and add the two ways, because nothing tells them apart.", "Two ways lead to +S. What do you do with the numbers?", point("to0", "+end0")],
    ["To 0S: 0.5 × 0.707 + (−0.707) × 0 = 0.354", "The way in stays the same, 0.5 and −0.707. Only the last number of each way is new, now the second of each row.", point("to1", "+end1")],
    ["To −S: 0.5 × 0.5 + (−0.707) × 0.707 = 0.25 − 0.5 = −0.25", "And now the third of each row. The green arrow points back, and it is the longer one.", point("to2", "+end2")],
    ["Square them: 56.25%, 12.5% and 6.25%", "0.75² = 0.5625, 0.354² = 0.125 and 0.25² = 0.0625. The square comes last.", point("sum")],
    ["Together that is 75%", "Is it right? Of the +S atoms a quarter go to +T and half go to 0T, so 75% get past the wall in T. None is lost on the way out and none is made up."],
  ], "Always do that last check. It catches most slips."),
  number("Now shut only the middle beam of T, at 90° again. The upper and the lower beam are open, and nothing records the way. What percent of the +S atoms come out of the last machine in +S?", 25, "%", "Two ways: by +T and by −T. Into each the amplitude is 0.5, and from each back to +S it is 0.5 again.", "0.5 × 0.5 + 0.5 × 0.5 = 0.5, and 0.5² = 0.25, or 25 percent. Another 25 percent come out in −S and none in 0S. Together 50 percent, just the share that got past the wall. If something recorded the way, +S would get only 0.0625 + 0.0625, or 12.5 percent."),
  read("Turn it without tilting",
    "There is a second kind of turn. Leave T upright and swing it by an angle φ around the vertical, as you would turn an office chair. (Here φ is an angle, not a state. Both uses are common. And the beam must be led around, so that it still enters the machine from the front.) In the sketch the dotted frame is S.",
    { kind: "pair", names: ["A tilt", "A swing"], left: turned(false), right: turned(true), alt: "Two pictures to compare, each with an upright frame, dotted, and the turned machine in blue. In a tilt the machine leans to the right by θ, and the orange arrow on it, its up, leans too. In a swing the machine turns by φ around the upright line, and its orange arrow still points up." },
    "In a tilt the orange arrow, the machine's up, leans. In a swing it stays where it was. So now +T is the same beam as +S, and nothing mixes. An atom from +S is never found in 0T or −T, and it is the same with the other two. So six of the nine numbers are zero. The three that are left take each state to itself. They have the length 1, for the atom surely goes there. But they are not all 1:",
    "⟨+T | +S⟩ = e^(iφ), ⟨0T | 0S⟩ = 1, ⟨−T | −S⟩ = e^(−iφ)",
    "Here e^(iφ) is an arrow of length 1 turned by the angle φ, and e^(−iφ) is turned by the same angle the other way. (Take these three on trust as well. The next lesson shows where the turning comes from.)",
    "So no chance of up, middle or down has changed. But the arrows have turned against each other, and you notice it as soon as you tilt the machine afterwards. Then the arrows are added, and it matters how they lie.",
    "Every other turn can be put together from these two kinds, tilts and swings. For each of them we have the table, and tables of steps in a row are multiplied."),
  work("Going deeper: A turn that shows only later", [
    "Take atoms that are surely up in a machine tilted by 90°. By the third rule their amplitudes for +S, 0S and −S stand along the row +T of the table: 0.5, 0.707, 0.5. Now measure them in two ways: tilt the machine at once, or swing it by φ = 180° first and then tilt it.",
    "For each end three products are added. We lay them tip to tail from the dotted line, blue for +S, green for 0S and gold for −S, and draw the sum in orange.", onlyLater,
  ], [
    ["Tilt at once, up: 0.5 × 0.5 + 0.707 × 0.707 + 0.5 × 0.5 = 1", "The row +T times the three amplitudes. All the atoms are up, as we knew.", point("names once", "+once")],
    ["Swing by 180° first: −0.5, 0.707, −0.5", "e^(iφ) at 180° is −1, an arrow turned half around. e^(−iφ) is −1 too. So the first and the last amplitude change their sign, and the middle one stays."],
    ["Chances of up, middle and down: still ¼, ½, ¼", "The squares do not show the signs. After the swing alone, nobody can see a difference."],
    ["Then tilt, up: 0.5 × (−0.5) + 0.707 × 0.707 + 0.5 × (−0.5) = 0", "The row +T once more, now with the new amplitudes. The blue and the gold arrow point back and undo the green one.", "Now tilt the machine by 90°. How many atoms are up?", point("names up", "+up")],
    ["Then tilt, down: 0.5 × (−0.5) + (−0.707) × 0.707 + 0.5 × (−0.5) = −1", "The row −T. Now all three point back. The length is 1, so all the atoms are down.", point("names down", "+down")],
  ], "The swing has turned “surely up” into “surely down”. And that is right. If you turn around on your heel and then lean to your right, you lean the opposite way. So the turned arrows do tell something real: which way the machine faces."),
  ask("An atom is in the state +T, with T tilted by 90°. Is it also in one of the states +S, 0S and −S?", 1, [["Yes, but we do not know which", "That was a natural guess. But then opening all three beams would give the same counts as opening them one at a time and adding. Experiments say no."], ["No. It has an amplitude for each of them, and only a measurement with S puts it into one", "Right. Its amplitudes are ½, 0.71 and ½ in size. With T it has a definite answer, with S it has only chances."], ["Yes, in 0S, because it lies sideways", "A classical arrow lying sideways would go through the middle. These atoms do so only half of the time."]]),
  read("Any machine at all",
    "Between the beginning and the end we can put any apparatus: a field, a filter, a whole laboratory. Call it A. How do we describe what it does? Use base states before it and after it:",
    "⟨χ | A | φ⟩ = sum over i and j of ⟨χ | i⟩ ⟨i | A | j⟩ ⟨j | φ⟩",
    "In words: enter A in some base state j, leave it in some base state i, and add up all the ways. There are nine. The orange one in the sketch goes in as +S and comes out as 0S.", anyMachine,
    "Under each piece of the orange way stands its amplitude. The formula has the same three, but read it from the right, piece by piece. ⟨j | φ⟩ is the amplitude that the atom enters in j. ⟨i | A | j⟩ is the amplitude that A takes an atom which enters in j and lets it out in i. And ⟨χ | i⟩ takes it from there to the end. It is the first rule, used twice: an open sorter just before A, and another just after it.",
    "For spin one there are three choices for j and three for i. So the machine is completely described by the nine numbers ⟨i | A | j⟩. You do not need to know what is inside the box."),
  read("Easy machines, and two in a row",
    "Some are easy. An open machine has 1 for i = j and 0 elsewhere. What goes in comes out.",
    "A filter that passes only +S has a single 1, from +S to +S, and zeros everywhere else. An atom that enters in 0S does not come out at all, and one that enters in +S does not change.",
    "Two machines in a row, first A and then B: multiply their tables, that is, go through every state k that the atom may have between them.",
    "⟨i | B A | j⟩ = sum over k of ⟨i | B | k⟩ ⟨k | A | j⟩",
    "Again you read from the right. That is why the first machine, A, stands on the right in B A."),
  work("Does the order matter?", [
    "A filter for +S and then one for 0T is not the same as first 0T and then +S. Let us count. T is tilted by 90° against S, and 1,000 atoms come in, all in +S. From +S to 0T the chance is one half, and back from 0T to +S it is one half too.",
    { kind: "pair", stacked: true, names: ["First +S, then 0T", "First 0T, then +S"], left: inOrder("S", "500"), right: inOrder("T", "250") },
  ], [
    ["First +S, then 0T: 500 pass, in the state 0T", "All of them are in +S already, so they all pass the first filter. Half of them get through the second.", point("left.start", "left.machine0", "left.machine1", "left.beam", "+left.end")],
    ["First 0T: 500 pass", "The other order. Again half get through.", point("right.start", "right.machine0")],
    ["Then +S: 250 pass, in the state +S", "They have forgotten that they were once in +S. So only half of the 500 pass.", "They were all in +S at the start. How many pass the filter for +S now?", point("right.machine1", "+right.end")],
  ], "The same two filters, and you get 500 atoms in 0T or 250 atoms in +S. With ordinary numbers 2 × 3 is 3 × 2. With tables the order matters: B A and A B can be different, and here you see what it means."),
  read("Not only for spin",
    "Atoms of spin one have three base states. Other things have other numbers. The spin of an electron has two, and we turn to that next.",
    "If you want to say where an electron is, there is a base state for every point of space, so there are endlessly many, and the sum over them becomes an integral, a sum over ever smaller pieces.",
    "Or use a state for every momentum. That is another base for the same electron, as T is another base for S. Where is it, and how fast does it go: two questions, like S and T, and the answer to one wipes out the answer to the other. You know that already, as the uncertainty principle.",
    "In every case the three rules are the same."),
  read("Has anybody done it?",
    "Are we sure of all this? We told it as a story with ideal machines. To split a beam of atoms and join it again without leaving a trace is very hard, because the slightest unevenness spoils it. But it has been done.",
    "In 1983 a beam of neutrons was split into one half with spin up and one with spin down. Rejoined, they came out with their spins sideways, just as the adding of amplitudes says. If each neutron had been up or down, and we only did not know which, then half of them would have been found pointing to one side and half to the other. But all together they pointed to one side.",
    "Around 2020 a whole loop of splitting and joining with magnets was done with very cold atoms.",
    "With light it is easy. Its base states are two directions in which it can shake, its polarization. A crystal of calcite splits a beam in two, by its polarization. A second one, turned around, joins the two again, and the light comes out as it went in. It is our open machine, small enough for your desk."),
  read("What nobody knows",
    "What we do not know is what the atom does between the magnets when nobody asks.",
    "The rules do not say. They give the chance for each answer, and so far they have always been right."),
  ask("Which of these can wipe out what you know about an atom's S state?", 0, [["Finding out which T beam it is in", "Right. After that it is in a T state, and for S it has only chances. If the beams rejoin without a trace, the S state comes back whole."], ["Sending it through a T machine with all beams open", "The beams are rejoined, and it leaves in the state in which it came."], ["Measuring S a second time", "The same question again gives the same answer, and changes nothing."]]),
], ["Sorting puts atoms into definite states. The same question twice gives the same answer.", "Which beam of a tilted sorter an atom takes, nobody can say. There are only chances, squares of amplitudes ⟨T | S⟩.", "A different question erases what you knew. If the paths rejoin without a trace, nothing was lost.", "Base states exclude each other and cover everything.", "⟨χ | φ⟩ is the sum over all base states i of ⟨χ | i⟩ ⟨i | φ⟩. Going backwards means taking the conjugate.", "A table of numbers, a matrix, translates from one base to another, or describes any machine."]);

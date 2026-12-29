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

export const LESSON = lesson("spin-one", "Sorting atoms", "Can you know which way an atom points?", "Sort atoms with magnets to see what a quantum state is, why a new question can erase an old answer, and which rules hold for every quantum system.", 97, [
  read("A sorting machine",
    "How would you find out which way an atom points? You can't look, because it's far too small. But some atoms are tiny magnets, and you can find out a lot about a magnet by holding another magnet near it.",
    "So let's make a beam of these atoms and send it between the poles of a magnet. We shape the poles so that the field is stronger near one of them than near the other. An atom that points up gets pulled one way, an atom that points down gets pulled the other way, and an atom lying sideways flies straight through.",
    pulls,
    "The uneven field is what makes this work. Every little magnet has two ends, and the field pulls one end up and the other one down. In an even field those two pulls (the purple arrows) would cancel. In an uneven field, the end that sits in the stronger part wins, and the whole atom moves. If the atom lies sideways, both ends sit in equally strong field, so neither one wins.",
    "You might worry that the field would simply twist every atom upright, the way it twists a compass needle. It doesn't, because the atom is spinning. As we saw with magnetism in matter, a twist only makes a spinning thing circle around the field, so its tilt stays what it was.",
    "Now, atoms come out of an oven pointing every which way. You'd expect them to smear out into one broad band, with every amount of push from all the way up to all the way down. What actually comes out is a few separate beams."),
  read("Three beams",
    "How many beams you get depends on the kind of atom. In this lesson we'll use a kind called spin one, and it always gives exactly three: up, middle and down. In the drawing, the pale fan shows where the atoms would land if they could point anywhere, and the orange beams show where they really go.",
    beams,
    "Why three? An atom's magnetism comes from its angular momentum, and we found earlier that angular momentum along any line changes only in whole steps of ħ (Planck's constant divided by 2π). If the most an atom can have is one unit, the only possibilities are +1, 0 and −1, where the minus sign means it's turning the other way around. That “one unit” is the one in the name spin one. Each possibility makes a different magnet that feels a different pull, so we get three beams.",
    "One example is a helium atom with one electron lifted to a higher level and the two electron spins parallel. Each electron contributes half a unit, and together they make one. In ordinary helium the spins are opposite and add up to zero, so there's nothing to sort."),
  read("From a sorter to a filter",
    "So far our machine just splits the beam. It'll be much more useful if it also puts the beam back together, so we add two more magnets. The second one has its poles switched, so it pushes the outer beams back toward the middle. It's twice as long as the first, because it has to stop them moving outward and then get them moving inward. The third is just like the first, and it stops that inward motion right where the beams meet.",
    { kind: "pair", stacked: true, names: ["All three open", "Two shut: a filter"], left: three(false), right: three(true), alt: "Two pictures to compare. In both a beam of atoms flies through three magnets in a row. The second is twice as long as the others, and its two poles have changed places. In the first picture the beam splits into three, which are farthest apart in the middle of the second magnet and meet again behind the third. In the second picture a wall stands in the way of the middle and the lower beam, and only the upper one gets through." },
    "One beam goes in and one beam comes out, which sounds like a lot of trouble for nothing. But in the middle, where the beams are apart, we can block any of them we like. Block two, as in the lower picture, and every atom that comes out took the third one. We've made a filter.",
    "Let's call this machine S. Atoms that came through its upper, middle or lower beam are in the state +S, 0S or −S. By a state we mean everything there is to say about how an atom has been prepared, and here that's one short note: “came out of the upper beam of S”."),
  ask("You keep only the +S atoms and send them through a second, identical sorter. What comes out?", 0, [["Only +S", "Right. If you ask the same question again, you get the same answer. That's why it makes sense to say these atoms are in a definite state."], ["All three, equally", "If that happened, the first sorting would have told us nothing about the atoms."], ["Nothing", "The atoms are still there. They just get sorted once more."]]),
  read("Turn the second machine",
    "Asking the same question twice isn't very exciting, so let's ask a different one. Take a second sorter, built exactly like S, and tilt it sideways by an angle θ (theta), turning it around the line of the beam. We'll call it T.",
    "The drawing shows what you'd see if you flew along with the atoms. The arrow painted on S points straight up, while the one on T leans to the right. T spreads its beams along its own arrow, so +T means “came out of the beam at the tip of T's arrow”.",
    { kind: "pair", names: ["Machine S", "Machine T"], left: face("S", 0), right: face("T", 35), alt: "Two pictures to compare, both seen along the beam. On machine S an arrow points straight up. Its three beams lie along the arrow: +S at the tip, 0S in the middle and −S at the lower end. Machine T is the same, but leaning to the right by the angle θ, its arrow and its three beams +T, 0T and −T with it." },
    "What happens when +S atoms arrive at T? They split into three beams again. And for any single atom, nobody can tell you in advance which beam it will take. Two atoms prepared in exactly the same way can go different ways.",
    "Maybe they weren't really the same to begin with? Well, both came out of the upper beam of S, and if you check them with another S, they both go up again, every time. We've never found any difference between them. They only part when T asks its new question."),
  read("Nine amplitudes",
    "The best we can do is give the chance of each beam. As always in quantum mechanics, a chance is the square of an amplitude, meaning the square of an arrow's length. We'll write the amplitude with the same brackets as before:",
    "⟨+T | +S⟩",
    "Read it from right to left: it's the amplitude for an atom that was in +S to be found in +T. The chance is |⟨+T | +S⟩|², where the bars stand for the length of the arrow.",
    "An atom can start in any of the three S states and end in any of the three T states, so there are nine of these amplitudes. For each start, the three chances have to add up to 1, because the atom has to go somewhere.",
    "Experiments also tell us something very convenient. These amplitudes don't care how you made the beam, how fast the atoms are flying, or what happened to them earlier. They depend only on how T is turned compared with S. So we can work out nine numbers once and use them for every beam of spin-one atoms."),
  graph("Tilt the second sorter", "What do +S atoms do in the tilted machine? Try 0, 90 and 180 degrees first, and then the angles in between.", "spinone", "At 0 degrees nothing changes. At 90 degrees a quarter go up, half go to the middle and a quarter go down. At 180 degrees the machine is upside down, so everything comes out of its lower beam. The curve for “up again” is ((1 + cos θ)/2)². You can check it against what you just saw: at 90 degrees cos θ is 0, and (½)² is ¼. At 0 degrees it gives 1, and at 180 degrees, where cos θ is −1, it gives 0. We'll find out where the formula comes from in the next lesson."),
  number("The chance for “up” to be up again is ((1 + cos θ)/2)². The second sorter is tilted by 60°, where cos θ = 0.5. Of 1,600 atoms in +S, how many come out in +T?", 900, "atoms", "Work out (1 + 0.5) ÷ 2 first, and then square it.", "0.75² = 0.5625, and 0.5625 × 1,600 = 900. That's the average. In any one run you might get a few more or a few less."),
  read("Forgetting",
    "Now for the strange part. Take +S atoms, send them through T, and keep only one of its beams, say 0T. Then ask the first question again, using a third machine that stands upright like S.",
    "In the drawing, a thick bar means that a beam is blocked, and the purple arrow shows that T is tilted by 60°. Every atom that reaches the last machine was once in +S, because the first machine let nothing else through. So will they all come out in +S?",
    { kind: "sorters", machines: [{ label: "S", ways: ["+S", "0S", "−S"], open: ["+S"] }, { label: "T", ways: ["+T", "0T", "−T"], open: ["0T"], tilt: 60 }], also: lastSorter(7.9), alt: "A beam goes through three sorting machines. The first, S, lets only +S through. The second, T, is tilted by 60 degrees and lets only 0T through. The third stands like S again and splits the beam into three: +S, 0S and −S." },
    "They won't. Many of them come out in 0S or −S. Getting an answer to the T question has wiped out the answer to the S question. Imagine picking out all the redheads in a crowd, then keeping only the tall ones, and finding that some of your tall redheads are now blond."),
  work("Does the end remember the start?", [
    "Maybe the old answer isn't completely gone, and a trace of it survives in the numbers. We can check by counting. Keep T at 60° with only its middle beam open, and compare atoms that start in +S with atoms that start in 0S.",
    "The chances come from a table we'll meet later in this lesson. Of the +S atoms, 37.5% get into 0T, and of the 0S atoms, 25% do. After that, an atom in 0T comes out of the last machine in +S, 0S or −S with chances of 37.5%, 25% and 37.5%.",
    "In the drawing, the blue bars are for the atoms that started in +S and the green ones for those that started in 0S.", memory,
  ], [
    ["1,600 atoms from +S: 600 get into 0T", "That's 37.5% of them. The rest hit the wall.", point("+blue through", "floor")],
    ["At the end: 225 in +S, 150 in 0S, 225 in −S", "The 600 atoms split up in the shares 37.5%, 25% and 37.5%. They were all +S once, and now more than half of them aren't.", point("blue through", "+blue end", "floor")],
    ["1,600 atoms from 0S: 400 get into 0T", "With the other start only 25% get through, so we have fewer atoms to work with.", point("+green through", "floor")],
    ["At the end: 150 in +S, 100 in 0S, 150 in −S", "These 400 split up in exactly the same shares as the 600 did. The green bars are all lower than the blue ones, but the pattern is the same.", "How will these 400 be shared out?", point("blue end", "+green end", "floor")],
  ], "So if someone hands you atoms that came through the wall, no measurement on them can tell you whether they started in +S or in 0S."),
  read("One step after another",
    "The start decides how many atoms get through the filter, and that's all it decides. Once an atom has come out of the 0T beam, it's in the state 0T, and it carries no memory of what it was before.",
    "That makes the amplitudes easy to handle. For one step after another, we multiply:",
    "⟨+S | 0T⟩ ⟨0T | +S⟩",
    "Starting from the right, the atom goes from +S to 0T, and then from 0T to +S. What happens in the second step doesn't depend at all on how the atom got to 0T, which is just what having no memory means. And as long as there's only one path, the chances multiply too, because the square of a product is the product of the squares."),
  number("At 90°, a quarter of the +S atoms come out in +T, and half of the +T atoms then come out in 0S. You start with 1,000 atoms in +S, keep only +T, and send those through a third machine set like S. How many end in 0S?", 125, "atoms", "Take a quarter of 1,000, and then half of that.", "1,000 × ¼ × ½ = 125. None of these atoms was in 0S at the start. Remember the 125, because something surprising is about to happen to it."),
  read("Base states",
    "Before we get to that, let's be careful about what makes the three states +S, 0S and −S so useful. They have two special properties.",
    "First, they exclude each other: an atom in one of them is never found in another. Second, they're complete: an atom always comes out in one of the three beams, and once you know which one, there's nothing more to learn about how it points. A set of states like that is called a set of base states.",
    "You can't pick just any three. If you leave out 0S, some atoms will come out in a beam that isn't on your list. And +S, 0S and +T don't work together, because an atom in +S is often found in +T.",
    "We can write the first property in symbols. Let i and j stand for any of the base states. Then ⟨i | j⟩ is 1 if i and j are the same state and 0 if they're different. For example, ⟨+S | +S⟩ = 1, because an atom in +S is sure to be found in +S, and ⟨0S | +S⟩ = 0, because it's never found in 0S."),
  read("Another set, just as good",
    "There's nothing special about S, of course. The states +T, 0T and −T make an equally good set. An atom in +T is in a perfectly definite state. It just isn't one of the S states; it's a mixture of them, with an amplitude for each.",
    { kind: "pair", names: ["A bag of marbles", "The beam +T"], left: twelve(true), right: twelve(false), alt: "Two pictures to compare. In the bag there are twelve rings, each of one color: three blue, six green and three gold. In the beam +T there are twelve rings that are all the same, and each of them has all three colors." },
    "The word mixture can easily mislead you here. In a bag of blue, green and gold marbles, every marble has one color, and you just don't know which one you'll pull out. The +T beam isn't like that. It doesn't contain some +S atoms, some 0S atoms and some −S atoms. Every atom in it is in the same state, and every atom has all three amplitudes.",
    "You could fairly ask whether that's a real difference or only a way of talking. It's real, and we're about to see an experiment that tells the two apart."),
  read("Going deeper: Could something be hidden?",
    "We said the three states are complete. But how do we know there isn't some extra label on the +S atoms that nobody has noticed yet?",
    "We only know it from experience. If someone built a machine tomorrow that split the +S beam in two, with both halves still testing as +S every time, we'd have to make our list longer. That kind of thing has happened. Physicists thought they had a complete list of states for the electron in an atom, until its spin turned up and doubled the list.",
    "We've also left some things out on purpose, like where the atom is and how fast it's going. They're real enough, but they don't affect how it points."),
  read("And yet",
    "Now let's do the forgetting experiment once more with one change: we open all three beams of T. The atoms split up, travel apart and come back together, and nothing keeps track of which atom took which beam. Then we ask the S question.",
    "Every single atom comes out in +S. T might as well not be there!",
    { kind: "pair", stacked: true, names: ["One way open", "All three open"], left: doors(["+T"], ["+S", "0S: 125", "−S"], 3), right: doors(undefined, ["+S: all", "0S: none", "−S: none"], 1), alt: "Two pictures to compare. In both, 1,000 atoms from +S go through the tilted machine T and then through a last one that stands like S. In the first only the way +T is open. Atoms come out in all three beams, 125 of them in 0S. In the second all three ways of T are open. All the atoms come out in +S, none in 0S and none in −S." },
    "Look at how odd that is. With only the +T beam open, 125 of our 1,000 atoms ended up in 0S, as you worked out yourself. Then we opened two more beams. All we did was give the atoms extra paths, and now not one of them arrives in 0S.",
    "You've seen this before, with electrons and two holes, where opening the second hole made some places go dark. This is the same interference, except that the paths are now three ways of pointing instead of two holes in a wall."),
  work("Three ways to 0S, and they cancel", [
    "Let's see how the amplitudes manage that. T is tilted by 90°, and the numbers in the drawing come from the table we'll meet soon.", cancel,
    "An atom in +S has the amplitudes 1/2, −1/√2 and 1/2 to go to +T, 0T and −T. Square them and you get the ¼, ½ and ¼ you read off the graph. From those three states, the amplitudes to go on to 0S are 1/√2, 0 and −1/√2. We want the amplitude for the whole trip.",
  ], [
    ["Through +T: 1/2 × 1/√2 = 0.354", "The atom goes to +T and then on to 0S, and for one step after another we multiply.", point("from", "plus", "to", "+first")],
    ["This way alone: 0.354² = 0.125", "With the other two beams blocked, this is the only path, so we can square it right away. There are your 125 atoms out of 1,000.", point("first")],
    ["Through 0T: −1/√2 × 0 = 0", "At 90° an atom in 0T is never found in 0S, so this path contributes nothing.", point("from", "zero", "to")],
    ["Through −T: 1/2 × (−1/√2) = −0.354", "This arrow is as long as the first one, but the minus sign turns it around. If this were the only open path you'd count 125 atoms again, because squaring hides the sign.", point("from", "minus", "to", "+second")],
    ["All open: 0.354 + 0 − 0.354 = 0", "Nothing tells us which path an atom took, so we have to add the amplitudes before we square. The two arrows point opposite ways and bring us right back to where we started.", "Each of two ways alone brings 125 atoms. How many do you expect with all of them open?", point("first", "second")],
  ], "So no atoms end up in 0S. Counting atoms on one path at a time would never have shown you that minus sign, but it decides what happens when the paths are open together."),
  read("Where are they all?",
    "If no atoms end up in 0S, they must be somewhere else, so let's add up the paths that lead back to +S. The amplitudes from +T, 0T and −T back to +S are 1/2, −1/√2 and 1/2, the same numbers as on the way in. (We'll see why when we get to the third rule.)", together,
    "Through +T we get 1/2 × 1/2 = ¼. Through 0T we get (−1/√2) × (−1/√2) = ½, which is positive because the two minus signs cancel. Through −T it's ¼ again. This time all three arrows point the same way, and ¼ + ½ + ¼ = 1. So every atom ends up in +S.",
    "It works out like this for any tilt. When all the beams are open and nothing records the path, T hasn't really asked its question, so it hasn't erased anything either."),
  graph("Open and shut the beams", "Atoms in +S go into a tilted T, and you decide which of its beams are open. A last machine, set like S, counts what comes out. Choose which beam to count, and compare the two curves.", "threebeams", "With only one beam open, the two curves are the same, because there's only one path. With all three open and no record, you always count 100% up and nothing in the other two beams, whatever the tilt. But if something records the path, the chances add instead of the amplitudes, and T leaves its mark."),
  ask("A tilted sorter stands between two sorters that pass only +S. All its beams are open, and they rejoin with no record of the path. How many of the atoms from the first sorter get through the last one?", 2, [["About a third", "You'd get a little more than that at 90° if something had recorded which beam each atom took."], ["None", "Nothing blocks them. You'd lose atoms if some beams were shut, but here they're all open."], ["All", "Right. If nothing records the path, the tilted machine might as well not be there."]]),
  work("If something keeps a record", [
    "We keep adding the words “with no record”, so let's see how much depends on them. Leave all the beams of T open, still at 90°, but suppose something notes which one each atom took. It could be a flash of light, or a gas atom that got bumped.",
    "Now the three paths lead to three different outcomes, so we have to square each amplitude first and add afterward. How many atoms are still found in +S? In the drawing the three amplitudes lie along the bottom, and a chance is an area. Adding first and then squaring gives the whole big square, or 100%.", recorded,
  ], [
    ["Through +T: (1/4)² = 1/16. Through −T: the same", "We found an amplitude of 1/4 for each of these paths. Its square is the small square standing on that arrow.", point("+plus", "+minus")],
    ["Through 0T: (1/2)² = 1/4", "The amplitude for the middle path was 1/2. We'll write the 1/4 as 4/16 so that it's easy to add.", point("+zero")],
    ["1/16 + 4/16 + 1/16 = 6/16 = 37.5%", "These are different outcomes, so we add their chances. You can see how much of the big square is left empty.", "Without a record it was 100%. What do you get now?", point("plus", "zero", "minus")],
  ], "It's the same machine with the same beams open, and yet more than half of the atoms no longer end up in +S. The only difference is that somewhere there's a record of the path."),
  number("Now spoil it. T is at 90° with all beams open, but some detector notes which beam each atom takes. The chances are: +S to +T ¼, to 0T ½, to −T ¼. Then +T to 0S ½, 0T to 0S zero, −T to 0S ½. Of 1,000 atoms in +S, how many end in 0S?", 250, "atoms", "With a record, multiply the chances along each path and then add the results.", "¼ × ½ + ½ × 0 + ¼ × ½ = ¼, so 250 atoms. Without the detector there were none. The detector doesn't have to block any atoms or push them into 0S. It's enough that the path can be known."),
  read("The rules of the game",
    "We now have everything we need to write down the rules. There are three of them, and each fits on one line. They aren't only about atoms with spin, either. As far as anyone knows, they hold for every quantum system.",
    "The first line comes from the open machine that changes nothing. To get from any state φ (phi) to any state χ (chi), go through all the base states i and add:",
    "⟨χ | φ⟩ = sum over i of ⟨χ | i⟩ ⟨i | φ⟩",
    "Here φ and χ can be any states you like. φ says how the atoms were prepared, and χ is the state we look for at the end. In between, i runs through the list +S, 0S, −S, so for our atoms the sum has three terms. Each one is the amplitude to go from φ to a base state, times the amplitude to go on from there to χ."),
  read("Why the first line is true",
    "You can see why this has to be right by describing one experiment in two ways. In the upper drawing, atoms go from φ straight to χ, and the amplitude is ⟨χ | φ⟩. In the lower one we've put a sorter S in between with all its beams open.",
    { kind: "pair", stacked: true, left: between(false), right: between(true), alt: "Two pictures to compare. In the upper one an arrow marked ⟨χ | φ⟩ leads from φ straight to χ. In the lower one a box stands in between, a sorter with its three ways +S, 0S and −S all open. They part and join again, and one beam goes on to χ." },
    "The open sorter leaves no record, so it can't change the result. But now we can name three paths, through +S, 0S and −S. Multiplying along each path and adding them up gives the right side of the rule, and it has to equal the left side.",
    "The sorter doesn't even have to be there. Since it wouldn't change anything, we're free to imagine one wherever it helps us calculate, and we'll do that a lot."),
  read("The third line: going backward",
    "The second rule is one you already know: ⟨i | j⟩ is 1 for the same base state and 0 for different ones. It just says that base states exclude each other.",
    "The third rule is about going backward. An amplitude is an arrow, and we can write it as a complex number x + iy, with x steps across and y steps up. (In this formula i is the number whose square is −1, not the name of a base state. Unfortunately, physicists use the letter for both.)",
    { kind: "arrows", arrows: [{ label: "⟨χ | φ⟩", name: "there", to: [3.2, 2], tone: "blue" }, { label: "", name: "back", to: [3.2, -2], tone: "orange" }], axes: [{ names: ["across", "up"] }], also: [{ line: [[3.2, 0], [3.2, 2]], label: "y", dash: true, tone: "blue", side: "right", name: "y" }, { line: [[3.2, 0], [3.2, -2]], label: "−y", dash: true, tone: "orange", side: "right", name: "−y" }, { text: "x", at: [2.1, 0.3], name: "x" }, { text: "⟨φ | χ⟩", at: [1.25, -1.45], tone: "orange", name: "back" }] },
    "To get the amplitude for going from χ back to φ, take the same number and change y to −y. The orange arrow is the mirror image of the blue one, with the same length and the opposite angle. This is called the complex conjugate, and we mark it with a star:",
    "⟨φ | χ⟩ = ⟨χ | φ⟩*",
    "Because the length stays the same, the chance is the same in both directions. If a quarter of the +S atoms are found in +T, then a quarter of the +T atoms are found in +S. We used this in the last lesson, for an atom absorbing light and giving it out again.",
    "If an amplitude is an ordinary number, with no part pointing up or down, the star changes nothing. That's why we could use the same numbers in both directions earlier."),
  work("Why the star?", [
    "Why can't the amplitude for going back be exactly the same number? Let's try it and see what goes wrong. Take an atom in a state φ with the amplitudes 0.6 for +S, 0.8 i for 0S, and nothing for −S. The 0.8 i is an arrow of length 0.8 that points straight up.",
    "Now ask for the amplitude to go from φ to φ itself. (Inside a bracket, i is still the name of a base state.)",
  ], [
    ["⟨φ | φ⟩ = 1", "An atom in φ is sure to be found in φ, because the same question gives the same answer."],
    ["⟨φ | i⟩ ⟨i | φ⟩, added up, is 1", "By the first rule, we can go from φ to each base state, back to φ, and add up the paths. That has to give the same 1."],
    ["0.6² + 0.8² = 0.36 + 0.64 = 1", "The chances |⟨i | φ⟩|² add up to 1 as well, because the atom has to be found somewhere. So the sum over paths and the sum of chances must agree."],
    ["No star: 0.6 × 0.6 + 0.8 i × 0.8 i = 0.36 − 0.64", "If going back had the same number as going there, i × i would give −1. The total would be −0.28 instead of 1, so that can't be right.", "Suppose there were no star. What would the sum be?"],
    ["With the star: 0.6 × 0.6 + (−0.8 i) × 0.8 i = 0.36 + 0.64", "Now the extra minus sign from the conjugate cancels the one from i × i, and we get 1."],
    ["A number's size squared is the number times its conjugate", "We saw this in the lesson on algebra. It means that the star fixes the sum for every possible set of amplitudes, not only for ours."],
  ], "So everything fits if ⟨φ | i⟩ is the conjugate of ⟨i | φ⟩. That doesn't prove nature had to work this way. But it does make the chances add up, and no experiment has ever disagreed with it."),
  number("An atom in the state φ has the amplitudes 0.6 for +S, 0.8 for 0S and 0 for −S. For a state χ, the amplitudes ⟨χ | i⟩ are 0.5, 0.5 and 0.707. What is the chance to find the atom in χ?", 0.49, "", "Multiply the amplitudes in pairs, add the three products, and square the result.", "0.6 × 0.5 + 0.8 × 0.5 + 0 × 0.707 = 0.7, and 0.7² = 0.49. Notice that you never had to picture how the atom points. The three numbers for φ contain everything there is to know about it.", 0.01),
  read("Translate from one base to another",
    "So three amplitudes tell you everything about how an atom points. But they're the amplitudes for one particular machine. Let's write them C₊, C₀ and C₋ for the S states, so C₊ is short for ⟨+S | φ⟩, the amplitude for an atom in the state φ to be found in +S.",
    "Now suppose a friend works with the machine T and needs the amplitudes for +T, 0T and −T. We'll call those C₊′, C₀′ and C₋′, and read them “C plus prime” and so on. It's the same atom in the same state, but your friend is asking it different questions.",
    "Does your friend have to measure everything again? No, because your numbers can be translated. Think of two people describing the same arrow on a map, when one of them has turned the paper. Their numbers are different, but if you know how the paper was turned, you can get from one set to the other."),
  work("The first rule does the work", [
    "We know C₊, C₀ and C₋, and we know the nine amplitudes that lead from the S states to the T states. We'd like C₊′, the amplitude to be found in +T.", translate,
  ], [
    ["C₊′ = ⟨+T | φ⟩", "This is just what the short name stands for. We need to get from φ to +T.", point("phi", "end plus")],
    ["⟨+T | φ⟩ = ⟨+T | +S⟩⟨+S | φ⟩ + ⟨+T | 0S⟩⟨0S | φ⟩ + ⟨+T | −S⟩⟨−S | φ⟩", "Here we imagine an open S in between and use the first rule, with +T as the final state. There's one path through each S state.", "How many ways lead from φ to +T, if we go through the S states?", point("phi", "in", "+to plus", "end plus")],
    ["C₊′ = ⟨+T | +S⟩ C₊ + ⟨+T | 0S⟩ C₀ + ⟨+T | −S⟩ C₋", "The amplitudes that start from φ are our three known numbers, so we put their short names back in.", point("in", "to plus", "end plus")],
    ["C₀′ = ⟨0T | +S⟩ C₊ + ⟨0T | 0S⟩ C₀ + ⟨0T | −S⟩ C₋", "The same argument works when the atom ends up in 0T.", point("in", "+to zero", "end zero")],
    ["C₋′ = ⟨−T | +S⟩ C₊ + ⟨−T | 0S⟩ C₀ + ⟨−T | −S⟩ C₋", "And it works for −T.", point("in", "+to minus", "end minus")],
  ], "So nine numbers are enough to translate any state at all. A square table of numbers used like this is called a matrix."),
  read("The nine numbers",
    "Here's the table I've been borrowing numbers from. This is what it looks like for a tilt of θ, with one row for each line of the translation:",
    "Row +T: (1 + cos θ)/2, then sin θ/√2, then (1 − cos θ)/2.",
    "Row 0T: −sin θ/√2, then cos θ, then sin θ/√2.",
    "Row −T: (1 − cos θ)/2, then −sin θ/√2, then (1 + cos θ)/2.", nine,
    "The row tells you where the atom ends up, and the column tells you where it starts. So ⟨0T | +S⟩ is the first number in the second row, the −sin θ/√2 in the orange cell. And if you square the first number in the first row, you get ((1 + cos θ)/2)², the curve from the graph.",
    "We can't derive the table yet. In the next lesson we'll build its first column out of two smaller spins, and the lesson on hydrogen's radio wave takes care of the rest. But we don't have to take it completely on faith, because there are ways to test it."),
  work("Test the table", [
    "The table should pass two tests. The squares in each row should add up to 1. And if you take two different rows, multiply them number by number and add, you should get 0. We'll try both at 90°, where cos θ is 0, sin θ is 1 and 1/√2 is 0.707, and then ask what the tests mean.",
    "In the drawing, numbers of the same color get multiplied together.", twoRows,
  ], [
    ["Row +T: 0.5, 0.707, 0.5. Row 0T: −0.707, 0, 0.707", "These are the first two rows of the table with cos θ = 0 and sin θ = 1.", point("+first", "+second")],
    ["0.25 + 0.5 + 0.25 = 1", "The squares in the row +T pass the first test.", point("first")],
    ["0.5 + 0 + 0.5 = 1", "So do the squares in the row 0T, where squaring gets rid of the minus sign.", point("second")],
    ["−0.354 + 0 + 0.354 = 0", "For the second test we multiply the two rows number by number. The middle product is zero, and the outer two cancel.", "Now multiply first with first, second with second, third with third, and add. What do you get?", point("first", "second", "+products")],
  ], "Any other rows give the same results, and so do the columns."),
  work("Going deeper: The tests for any angle", [
    "Maybe 90° was just a lucky choice. Let's do the tests again with letters, so that they cover every angle. All we'll need is cos² θ + sin² θ = 1.",
  ], [
    ["Row +T squared: (1 + cos θ)²/4 + sin² θ/2 + (1 − cos θ)²/4", "We square each of the three numbers in the row and add them."],
    ["First and last together: (2 + 2 cos² θ)/4 = (1 + cos² θ)/2", "When we multiply out the two squares, one contains + 2 cos θ and the other − 2 cos θ, so those terms cancel."],
    ["(1 + cos² θ + sin² θ)/2 = 1", "Adding the middle number completes the pair cos² θ + sin² θ, which is 1. The row 0T is even quicker, because its squares add up to sin² θ + cos² θ right away.", "Now add sin² θ/2. What is cos² θ + sin² θ?"],
    ["Row +T times row 0T: (sin θ/√2) × (−(1 + cos θ)/2 + cos θ + (1 − cos θ)/2)", "For the second test, all three products contain sin θ/√2, so we can pull it out in front."],
    ["The bracket is 0", "The −½ and +½ cancel, and so do −½ cos θ, + cos θ and −½ cos θ. It didn't matter what the angle was."],
  ], "The other rows and the columns work the same way."),
  read("What the tests mean",
    "These sums don't come out right by accident. The 1 is the easier one to understand. The squares in a column are the chances for an atom from one S state to go into the three T beams, and it has to go somewhere. The squares in a row are the chances for the reverse trip, from one T state to the three S beams.",
    "For the 0, ask for the amplitude to go from +T to 0T by way of the S states. The numbers in the row +T take you back to the S states, and the numbers in the row 0T take you on to 0T. Multiply them in pairs and add, and you have ⟨0T | +T⟩. That has to be 0, because the two T states exclude each other.",
    "There's one more easy check. Set θ = 0, and the table has ones down the middle and zeros everywhere else, which means that every state stays what it was. That's right, because a T that isn't tilted is just S."),
  read("Flip the table to go back",
    "Your friend with the machine T may want to translate the other way, from T back to S. You don't need a new table for that. Flip the old one over its long diagonal, and put a star on each number.",
    "In the drawing the dotted line is that diagonal. Flipping turns rows into columns, so the blue row 0.5, 0.707, 0.5 becomes the first column. In the same way, the column in the gold frame, 0.5, −0.707, 0.5, becomes the first row.",
    { kind: "pair", stacked: true, names: ["From S to T", "Flipped: from T to S"], left: flipped(false), right: flipped(true), alt: "Two tables to compare. The first leads from +S, 0S and −S to +T, 0T and −T. Its rows are 0.5, 0.707, 0.5, then −0.707, 0, 0.707, then 0.5, −0.707, 0.5. A dotted line marks the diagonal from the upper left to the lower right. The second is the same table flipped over this line. Its rows are 0.5, −0.707, 0.5, then 0.707, 0, −0.707, then 0.5, 0.707, 0.5. The first row, on blue, has become the first column, and the first column, in a gold frame, the first row." },
    "This is the third rule at work. ⟨0S | +T⟩ is ⟨+T | 0S⟩ with a star, so start and end trade places, and in the table that means rows and columns trade places. Our nine numbers are all ordinary ones, so here the star makes no difference."),
  read("A third machine",
    "What if there's a third friend, with a machine U? You can translate from S to T, and then from T to U. For each entry of the combined table you go through all the T states, multiply and add. For example, from +S to −U:",
    "⟨−U | +S⟩ = ⟨−U | +T⟩⟨+T | +S⟩ + ⟨−U | 0T⟩⟨0T | +S⟩ + ⟨−U | −T⟩⟨−T | +S⟩", rowTimesColumn,
    "On the right side, the first factors are the row of the table “T to U” that ends in −U, and the second factors are the column of “S to T” that starts in +S. So you go along the row and down the column, multiply blue by blue, green by green and gold by gold, and add. The result goes into the orange cell.",
    "If you've ever learned to multiply matrices, you may have wondered who came up with such an odd recipe. Here you can see a good reason for it: it adds up all the paths through the states in the middle."),
  work("Going deeper: Two quarter tilts make a half", [
    "Let's try this in a case where we know what has to happen. Tilt T by 90° compared with S, and U by another 90° compared with T. That makes 180° in all, so U is upside down, and every +S atom should come out of its lowest beam.",
    "Both steps use the table for 90°. In the drawing it stands on the left for the step from T to U, and we'll fill in the two columns next to it as we go.", quarterAgain,
  ], [
    ["From +S to +T, 0T, −T: 0.5, −0.707, 0.5", "Our atoms start in +S, so the first step is the +S column of the table.", point("+first step")],
    ["To +U: 0.5 × 0.5 + 0.707 × (−0.707) + 0.5 × 0.5 = 0", "We go along the first row and multiply it by the column we just wrote down. That gives 0.25 − 0.5 + 0.25, and the paths cancel.", point("row0", "first step", "+out0")],
    ["To 0U: −0.707 × 0.5 + 0 × (−0.707) + 0.707 × 0.5 = 0", "The second row does the same for the middle beam, and the paths cancel here too.", point("row1", "first step", "+out1")],
    ["To −U: 0.5 × 0.5 + (−0.707) × (−0.707) + 0.5 × 0.5 = 1", "In the third row all the products are positive, so the paths help each other.", "Two of the three came out as zero. What must the last one be?", point("row2", "first step", "+out2")],
    ["The table for 180°: first column 0, 0, 1", "We can check this by putting θ = 180° straight into the table. With cos θ = −1 and sin θ = 0, the first column is indeed 0, 0, 1.", point("out0", "out1", "out2")],
  ], "All the atoms end up in −U, just as they should. Multiplying the 90° table by itself gave us the table for 180°."),
  work("Work one through", [
    "Now let's use the table on something we couldn't have guessed. Atoms in +S enter T, tilted by 90°. Its upper and middle beams are open and rejoin without a record, and its lowest beam is blocked. What will the last machine, set like S, find?",
    "We need two rows of the table: 0.5, 0.707, 0.5 for +T, and −0.707, 0, 0.707 for 0T. In the drawing, blue is the path through +T, green is the path through 0T, and orange is their sum.", twoWays,
  ], [
    ["Going in: 0.5 to +T and −0.707 to 0T", "The atoms start in +S, so we take the first number of each row."],
    ["To +S: 0.5 × 0.5 + (−0.707) × (−0.707) = 0.25 + 0.5 = 0.75", "On the way out we go backward, from T to S, so by the third rule we use the same rows again. We multiply along each path, and we add the two because nothing tells them apart.", "Two ways lead to +S. What do you do with the numbers?", point("to0", "+end0")],
    ["To 0S: 0.5 × 0.707 + (−0.707) × 0 = 0.354", "The way in hasn't changed. Only the way out is different, and now it's the second number of each row.", point("to1", "+end1")],
    ["To −S: 0.5 × 0.5 + (−0.707) × 0.707 = 0.25 − 0.5 = −0.25", "This time it's the third number of each row. The two arrows point opposite ways, and the green one is longer.", point("to2", "+end2")],
    ["Square them: 56.25%, 12.5% and 6.25%", "Only now, with all the adding done, do we square to get the chances.", point("sum")],
    ["Together that is 75%", "Let's check that. A quarter of the +S atoms go to +T and half go to 0T, so 75% should get past the wall. All of them show up at the end."],
  ], "It's worth doing that last check every time, because it catches most mistakes."),
  number("Now block only the middle beam of T, still tilted by 90°. The upper and lower beams are open, and nothing records the path. What percent of the +S atoms come out of the last machine in +S?", 25, "%", "There are two paths, through +T and through −T. The amplitude into each is 0.5, and from each back to +S it's 0.5 again.", "0.5 × 0.5 + 0.5 × 0.5 = 0.5, and 0.5² = 0.25, or 25 percent. Another 25 percent come out in −S and none in 0S. That makes 50 percent, which is just the share that got past the wall. If something had recorded the path, +S would get only 0.0625 + 0.0625, or 12.5 percent."),
  read("Turn it without tilting",
    "So far we've only tilted our machine sideways. There's a second way to turn it: leave it upright and swing it around the vertical by an angle φ, like an office chair. (Here φ is an angle and not a state. And we have to steer the beam around too, so that it still enters from the front.)",
    { kind: "pair", names: ["A tilt", "A swing"], left: turned(false), right: turned(true), alt: "Two pictures to compare, each with an upright frame, dotted, and the turned machine in blue. In a tilt the machine leans to the right by θ, and the orange arrow on it, its up, leans too. In a swing the machine turns by φ around the vertical line, and its orange arrow still points up." },
    "A tilt makes the machine's orange arrow lean, but a swing leaves it pointing up. So +T is still the same beam as +S, and an atom from +S is never found in 0T or −T. The same is true for the other two, so six of the nine amplitudes are zero. The other three must have length 1, because the atom is sure to go there. But the arrows don't all point the same way:",
    "⟨+T | +S⟩ = e^(iφ), ⟨0T | 0S⟩ = 1, ⟨−T | −S⟩ = e^(−iφ)",
    "Here e^(iφ) is an arrow of length 1 turned by the angle φ, and e^(−iφ) is turned just as far the other way. You'll have to trust me on these for now. The next lesson shows where the turning comes from.",
    "The swing hasn't changed any chance for up, middle or down, so it might seem to do nothing at all. But it has turned the three arrows compared with each other. If you now tilt the machine, those arrows get added up, and then their directions make all the difference.",
    "Any other turn can be put together from tilts and swings. We have a table for each, and for turns that follow each other we multiply the tables."),
  work("Going deeper: A turn that shows only later", [
    "Here's an example. Take atoms that are sure to be up in a machine tilted by 90°. By the third rule, their amplitudes for +S, 0S and −S are the row +T of the table: 0.5, 0.707, 0.5. We'll measure them in two ways. Either we tilt the machine right away, or we first swing it by φ = 180° and then tilt it.",
    "In the drawing, the contributions of +S, 0S and −S are blue, green and gold, and their sum is orange.", onlyLater,
  ], [
    ["Tilt at once, up: 0.5 × 0.5 + 0.707 × 0.707 + 0.5 × 0.5 = 1", "We multiply the row +T by the three amplitudes. All the atoms are up, which is how we chose them.", point("names once", "+once")],
    ["Swing by 180° first: −0.5, 0.707, −0.5", "Half a turn either way makes an arrow point backward, so e^(iφ) and e^(−iφ) are both −1 here. The first and last amplitudes change sign, and the middle one doesn't."],
    ["Chances of up, middle and down: still ¼, ½, ¼", "Squaring hides the signs, so right after the swing nobody could tell that anything had happened."],
    ["Then tilt, up: 0.5 × (−0.5) + 0.707 × 0.707 + 0.5 × (−0.5) = 0", "We use the row +T again, now with the new amplitudes. The blue and gold arrows point backward and cancel the green one.", "Now tilt the machine by 90°. How many atoms are up?", point("names up", "+up")],
    ["Then tilt, down: 0.5 × (−0.5) + (−0.707) × 0.707 + 0.5 × (−0.5) = −1", "With the row −T, all three arrows point backward. Together they have length 1, so every atom comes out down.", point("names down", "+down")],
  ], "The swing turned atoms that were certain to be up into atoms that are certain to be down. That makes sense if you try it with your own body: turn around to face the other way, then lean to your right, and you're leaning in the opposite direction from before. The directions of those arrows were keeping track of which way the machine was facing."),
  ask("An atom is in the state +T, with T tilted by 90°. Is it also in one of the states +S, 0S and −S?", 1, [["Yes, it's in one of them, but we don't know which one", "That's the natural guess. But then opening all three beams would give the same counts as opening them one at a time and adding. In experiments the counts are different."], ["No, it only has an amplitude for each of them", "Right. The sizes of its amplitudes are ½, 0.71 and ½. The T question has a definite answer, but the S question has only chances, until a measurement with S puts the atom into one of the three states."], ["Yes, it's in 0S, because it lies sideways", "An ordinary little magnet lying sideways would go straight through the middle. These atoms do that only half of the time."]]),
  read("Any machine at all",
    "We've talked about sorters and filters, but you could put anything between the start and the finish: a magnetic field, a row of filters, a whole laboratory. Let's call it A. How could we describe what it does to an atom without knowing what's inside?",
    "We imagine an open sorter just before A and another one just after it, and use the first rule twice:",
    "⟨χ | A | φ⟩ = sum over i and j of ⟨χ | i⟩ ⟨i | A | j⟩ ⟨j | φ⟩",
    "Read it from the right. The atom starts in φ and enters A in some base state j. The machine does whatever it does, and the atom comes out in some base state i. From there it goes on to χ. Then we add up all the paths.", anyMachine,
    "For spin one there are three choices for j and three for i, so there are nine paths. The orange one in the drawing goes in as +S and comes out as 0S.",
    "The only part that depends on the machine is ⟨i | A | j⟩, the amplitude for an atom that enters in j to come out in i. There are nine of those numbers, and as long as nothing in the box keeps a record of the path, they tell you everything A can do to the atom's spin. You never have to look inside."),
  read("Easy machines, and two in a row",
    "For some machines you can write down the nine numbers right away. An open sorter has 1 where i = j and 0 everywhere else, because whatever goes in comes out.",
    "A filter that passes only +S has a single 1, from +S to +S, and zeros everywhere else. An atom that enters in +S comes out unchanged, and one that enters in 0S or −S doesn't come out at all.",
    "What if an atom goes through A and then through B? You add up the paths through every state k it could have in between, which means multiplying the two tables:",
    "⟨i | B A | j⟩ = sum over k of ⟨i | B | k⟩ ⟨k | A | j⟩",
    "We still read from the right, and that's why the first machine, A, is written on the right in B A."),
  work("Does the order matter?", [
    "It does, and two filters are enough to show it. One passes only +S and the other passes only 0T, with T tilted by 90°. We send in 1,000 atoms, all in +S, and try both orders. The chance to go from +S to 0T is one half, and so is the chance to go from 0T back to +S.",
    { kind: "pair", stacked: true, names: ["First +S, then 0T", "First 0T, then +S"], left: inOrder("S", "500"), right: inOrder("T", "250") },
  ], [
    ["First +S, then 0T: 500 pass, in the state 0T", "All the atoms are already in +S, so the first filter lets every one of them through. The second stops half of them.", point("left.start", "left.machine0", "left.machine1", "left.beam", "+left.end")],
    ["First 0T: 500 pass", "In the other order, the first filter already stops half of them.", point("right.start", "right.machine0")],
    ["Then +S: 250 pass, in the state +S", "These atoms are now in 0T and have no memory of having been +S, so the second filter stops half of them again.", "They were all in +S at the start. How many pass the filter for +S now?", point("right.machine1", "+right.end")],
  ], "With the same two filters you end up with either 500 atoms in 0T or 250 atoms in +S. With ordinary numbers, 2 × 3 is the same as 3 × 2. With matrices, B A and A B can be different, and now you know what that difference can look like in a laboratory."),
  read("Not only for spin",
    "Everything we've done with three states works for other numbers of states too. The spin of an electron has only two base states, and we'll study it next.",
    "To say where an electron is, you need a base state for every point in space. That's infinitely many, so the sum over base states turns into an integral, but the rule is the same.",
    "You could also use a base state for every momentum. That's a different set for the same electron, just as T was a different set for the same atom. So asking where an electron is and asking how fast it's moving are like the S question and the T question, and a sharp answer to one wipes out the answer to the other. You've met that before as the uncertainty principle."),
  read("Has anybody done it?",
    "I've told all this as if we had perfect machines. In a real lab, it's extremely hard to split a beam of atoms and join it again without leaving any trace, because the tiniest unevenness in the magnets spoils it. But people have managed it.",
    "In 1983, physicists split a beam of neutrons into one half with spin up and one half with spin down, and brought the halves back together. If each neutron had been either up or down, and we just didn't know which, a test for sideways spin would have found half of them pointing to one side and half to the other. Instead the spins all pointed the same way sideways, just as you get by adding amplitudes. Around 2020 another group did the full loop of splitting and joining with magnets, using very cold atoms.",
    "With light it's easy. The two base states are two directions of polarization, and a crystal of calcite splits a beam into those two. A second crystal, turned around, joins them again, and the light comes out as it went in. That's our open machine, and it fits on a desk.",
    "What the atom is doing between the magnets, when nothing is keeping track, nobody knows. The rules don't say. They only give the chance for every answer you could get, and so far they've always been right."),
  ask("Which of these can wipe out what you know about an atom's S state?", 0, [["Finding out which T beam it is in", "Right. After that the atom is in a T state, and the S question has only chances. If the beams rejoin without a record, though, the S state comes back whole."], ["Sending it through a T machine with all beams open", "The beams rejoin without a record, so the atom leaves in the same state it came in."], ["Measuring S a second time", "If you ask the same question again, you get the same answer, and nothing changes."]]),
], ["Sorting puts atoms into definite states. If you ask the same question twice, you get the same answer.", "When a tilted sorter asks a new question, nobody can say which beam an atom will take. There are only chances, the squares of amplitudes like ⟨+T | +S⟩.", "The answer to a new question erases the old one. But if the paths rejoin and nothing recorded them, nothing is lost.", "Base states exclude each other, and together they cover every possible answer.", "⟨χ | φ⟩ is the sum over all base states i of ⟨χ | i⟩ ⟨i | φ⟩. To go backward, take the complex conjugate.", "A matrix is a table of amplitudes. It can translate from one set of base states to another, or describe what any machine does."]);

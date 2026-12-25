import type { Part, Sketch } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

type Place = [right: number, up: number];
const count = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
/** So many places along a curve, evenly from one end to the other. */
const along = (from: number, to: number, steps: number, at: (t: number) => Place): Place[] => count(0, steps).map((i) => at(from + ((to - from) * i) / steps));
const polar = (r: number, degrees: number): Place => [r * Math.cos((degrees * Math.PI) / 180), r * Math.sin((degrees * Math.PI) / 180)];

const BOX: Sketch = {
  kind: "free", shows: "A tiny box with an arrow into it and one out of it",
  alt: "A tiny box, seen from the front. An arrow, the slope along x, goes in through its left side. A longer arrow, the slope one side farther on, comes out through its right side.",
  parts: [
    { line: [[-1, -0.9], [1, -0.9], [1, 0.9], [-1, 0.9]], closed: true, fill: true, tone: "blue", label: "tiny box", side: "in" },
    { arrow: [[-2.3, 0], [-1.08, 0]], tone: "purple", weight: "thick", label: "slope in", side: "above" }, { arrow: [[1.08, 0], [3.1, 0]], tone: "orange", weight: "thick", label: "slope out", side: "above" }, { arrow: [[-2.3, -1.25], [3.1, -1.25]], tone: "quiet", weight: "thin", label: "x", side: "below" },
  ],
};

/**
 * The voltage x² − y² as a landscape, 1 step in every direction from the middle. It is laid with tiles, three to a step,
 * from the back to the front. So the near side covers what lies behind it, and one sees which way the ground bends.
 */
const height = (x: number, y: number): [number, number, number] => [x, y, 0.55 * (x * x - y * y)];
const tile = (x: number, y: number): Part => ({
  line: ([[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 2], [0, 2], [0, 1]] as Place[]).map(([a, b]) => height(x + a / 6, y + b / 6)), closed: true, fill: true, tone: "quiet", weight: "thin",
});
const SADDLE: Sketch = {
  kind: "free", shows: "A saddle", view: { turn: 22, lift: 35 },
  alt: "A landscape shaped like a saddle. An orange line runs along x. It goes down to the middle and up again. A blue line runs along y, across the first. It goes up to the middle and down again on the far side. The two cross at the middle.",
  parts: [
    ...[2, 1, 0, -1, -2, -3].flatMap((row): Part[] => [...count(-3, 2).map((i) => tile(i / 3, row / 3)), { line: count(0, 4).map((i) => height(0, (row + i / 4) / 3)), tone: "blue", weight: "thick", name: "across" }]),
    { line: count(-8, 8).map((i) => height(i / 8, 0)), tone: "orange", weight: "thick", name: "along" }, { dot: height(0, 0), size: 1.4 }, { text: "x", at: [1.1, 0, 0.82] }, { text: "y", at: [0, -1.04, -0.7] },
  ],
};

/** Three heights in a row, one step apart. */
const HEIGHTS: Sketch = {
  kind: "free", shows: "Three posts in a row",
  alt: "Three posts in a row, one step apart, with the heights 10, 16 and 18. From the first to the second it goes up by 6, from the second to the third by 2. A dotted line joins the tops of the first and the third. In the middle it is at 14, below the top of the second post.",
  parts: [
    { line: [[-1.5, 0], [19.5, 0]], tone: "quiet" },
    ...([[0, 10], [9, 16], [18, 18]] as Place[]).map(([x, y]): Part => ({ line: [[x, 0], [x, y]], tone: "blue", weight: "thick", label: String(y), side: x > 9 ? "right" : "left" })),
    { line: [[0, 10], [8.3, 10]], dash: true, tone: "quiet" }, { line: [[8.3, 10], [8.3, 16]], tone: "purple", weight: "thick", label: "6", side: "left" },
    { line: [[9, 16], [18.7, 16]], dash: true, tone: "quiet" }, { line: [[18.7, 16], [18.7, 18]], tone: "purple", weight: "thick", label: "2", side: "right" },
    { line: [[0, 10], [18, 18]], dash: true, tone: "orange", name: "average" }, { dot: [9, 14], tone: "orange", size: 1.6, label: "14", side: "right", name: "average" },
  ],
};

/** Nine points between two plates, and their voltages after some rounds. */
const rounds = (y: number, name: string, first: string, volts: number[], old: number): Part[] => [
  { text: first, at: [-1.75, y], small: true, name }, ...volts.map((v, i): Part => ({ text: String(v), at: [v === 62.5 ? 9.12 : i + 1, y], small: true, tone: i < old ? "quiet" : "orange", name })),
];
const ROUNDS: Sketch = {
  kind: "free", shows: "Nine points between two plates",
  alt: "Two upright plates, the left one at 0 volts and the right one at 100. Between them nine points in a row, numbered from the left. Below are their voltages. The guess: all 0. After round 1: point 9 has 50, the others 0. After round 2: point 8 has 25 and point 9 has 62.5, the others 0. At the end: 10, 20, 30 and so on up to 90.",
  parts: [
    { line: [[0, 1.4], [0, -4.6]], tone: "blue", weight: "thick", label: "0 V", side: "above", name: "left plate" }, { line: [[10, 1.4], [10, -4.6]], tone: "orange", weight: "thick", label: "100 V", side: "above", name: "right plate" },
    { line: [[0, 0], [10, 0]], tone: "quiet", weight: "thin" }, ...count(1, 9).map((i): Part => ({ dot: [i, 0], size: 1.3, label: String(i), side: "above", name: `points, point ${i}` })),
    ...rounds(-1, "guess", "guess", count(1, 9).map(() => 0), 9), ...rounds(-2, "round 1", "round 1", [0, 0, 0, 0, 0, 0, 0, 0, 50], 8), ...rounds(-3, "round 2", "round 2", [0, 0, 0, 0, 0, 0, 0, 25, 62.5], 7), ...rounds(-4, "end", "end", count(1, 9).map((i) => 10 * i), 0),
  ],
};

/** The long trough, and its front end, which is the cut. */
const TROUGH: Sketch = {
  kind: "free", shows: "A long metal trough with a flat lid", view: { turn: 27, lift: 20 },
  alt: "A long metal trough with a flat lid above it that does not quite touch it. The lid is at 100 volts, the trough at 0 volts. The front end is the cut: a rectangle, three squares wide and two squares high. Two crossings of the grid lie inside it, A on the left and B on the right.",
  parts: [
    { line: [[3, 0, 0], [3, 7, 0], [3, 7, 1.88], [3, 0, 1.88]], closed: true, fill: true, tone: "blue", weight: "thin", name: "trough" },
    { line: [[0, 0, 2.06], [3, 0, 2.06], [3, 7, 2.06], [0, 7, 2.06]], closed: true, fill: true, tone: "orange", weight: "thin", name: "lid" },
    { line: [[0, 0, 0], [3, 0, 0], [3, 0, 2], [0, 0, 2]], closed: true, fill: true, tone: "quiet", weight: "none", name: "cut" },
    ...[1, 2].map((x): Part => ({ line: [[x, 0, 0], [x, 0, 2]], tone: "quiet", weight: "thin", name: "cut" })), { line: [[0, 0, 1], [3, 0, 1]], tone: "quiet", weight: "thin", name: "cut" },
    { line: [[0, 0, 1.88], [0, 0, 0], [3, 0, 0], [3, 0, 1.88]], tone: "blue", weight: "thick", name: "trough" }, { line: [[0, 0, 2.06], [3, 0, 2.06]], tone: "orange", weight: "thick", name: "lid" },
    { text: "100 V", at: [1.5, 3.5, 2.06], tone: "orange", name: "lid" }, { text: "0 V", at: [3, 3.2, 0.95], tone: "blue", name: "trough" },
    { dot: [1, 0, 1], size: 1.6, label: "A", name: "A" }, { dot: [2, 0, 1], size: 1.6, label: "B", name: "B" },
  ],
};

/** The cut from the front, with the values of the three rounds. */
const GRID: Sketch = {
  kind: "free", shows: "The cut through the trough",
  alt: "The cut through the trough from the front. The lid on top is at 100 volts, the floor and both walls at 0. Lines lead from A to the lid, the floor, the left wall and B, and from B to the lid, the floor, the right wall and A. The values of A in the three rounds are 25, 32.8 and 33.3, those of B are 31.25, 33.2 and 33.3.",
  parts: [
    { line: [[0, 1.94], [0, 0], [3, 0], [3, 1.94]], tone: "blue", weight: "thick", name: "floor, walls" }, { line: [[0, 2.02], [3, 2.02]], tone: "orange", weight: "thick", label: "100", side: "above", name: "lid" },
    { text: "0", at: [1.5, -0.17], tone: "blue", name: "floor, walls" }, { text: "0", at: [-0.14, 1], tone: "blue", name: "floor, walls" }, { text: "0", at: [3.14, 1], tone: "blue", name: "floor, walls" },
    ...([[1, "A", "gold", 0], [2, "B", "purple", 3]] as const).flatMap(([x, name, tone, wall]): Part[] => [{ line: [[x, 0.05], [x, 1.97]], tone, name }, { line: [[x, 1], [wall, 1]], tone, name }]),
    { line: [[1, 1], [2, 1]], tone: "ink", name: "A, B" }, { dot: [1, 1], size: 1.7, name: "A" }, { dot: [2, 1], size: 1.7, name: "B" }, { text: "A", at: [1.15, 1.16], name: "A" }, { text: "B", at: [1.85, 1.16], name: "B" },
    ...([[0.5, "A", ["25", "32.8", "33.3"]], [2.5, "B", ["31.25", "33.2", "33.3"]]] as const).flatMap(([x, name, volts]) => volts.map((v, i): Part => ({ text: v, at: [x, 0.8 - 0.27 * i], name: `${name}${i + 1}` }))),
  ],
};

/** A step along x and a step along y, and what they do to z². */
const STEPS: Sketch = {
  kind: "pair", names: ["The sheet: z", "The value: z²"], rough: "Not to scale. The changes on the right are 6 times as long as the steps, and all are tiny.",
  alt: "Two pictures to compare. On the left the point z = 3 on the sheet, with a step of 0.01 to the right and a step of 0.01 i upward. On the right the value z² = 9, with a change of 0.06 to the right and a change of 0.06 i upward. The step along y is the step along x with a quarter turn, and the change has made the same quarter turn.",
  left: { kind: "free", shows: "A point with two steps", parts: [{ angle: [[2, 0], [0, 0], [0, 2]], tone: "quiet", name: "up" }, { arrow: [[0, 0], [2, 0]], tone: "orange", label: "0.01", side: "below", name: "right" }, { arrow: [[0, 0], [0, 2]], tone: "blue", label: "0.01 i", side: "left", name: "up" }, { dot: [0, 0], size: 1.6, label: "3", side: "below" }] },
  right: { kind: "free", shows: "A value with two changes", parts: [{ angle: [[2, 0], [0, 0], [0, 2]], tone: "quiet", name: "up" }, { arrow: [[0, 0], [2, 0]], tone: "orange", label: "0.06", side: "below", name: "right" }, { arrow: [[0, 0], [0, 2]], tone: "blue", label: "0.06 i", side: "left", name: "up" }, { dot: [0, 0], size: 1.6, label: "9", side: "below" }] },
};

/** The two slopes for z² at x = 2, y = 1. */
const QUARTER: Sketch = {
  kind: "free", shows: "Two arrows at a right angle",
  alt: "Two arrows from one point. The slope of U goes 4 across and 2 down. The slope of W goes 2 across and 4 up. They are equally long and stand at a right angle. A dotted line on which W stays the same runs through the point, straight along the slope of U.",
  points: { O: [0, 0], U: [4, -2], W: [2, 4] },
  parts: [
    { line: [[-3, 1.5], [5.4, -2.7]], dash: true, tone: "green", name: "level" }, { text: "W stays the same", at: [-2.6, -0.45], tone: "green", name: "level" },
    { line: [[0, 0], [4, 0]], tone: "quiet", weight: "thin", label: "4", side: "above", name: "U" }, { line: [[4, 0], [4, -2]], tone: "quiet", weight: "thin", label: "−2", side: "right", name: "U" },
    { line: [[0, 0], [0, 4]], tone: "quiet", weight: "thin", label: "4", side: "left", name: "W" }, { line: [[0, 4], [2, 4]], tone: "quiet", weight: "thin", label: "2", side: "above", name: "W" },
    { angle: "U O W", name: "turn" }, { arrow: "O U", tone: "orange", label: "slope of U", side: "below", name: "U" }, { arrow: "O W", tone: "blue", label: "slope of W", side: "right", name: "W" },
  ],
};

/** Four rods whose faces are the curves x² − y² = 1 and −1, and a charge in the middle. */
const face = along(-1.35, 1.35, 16, (y) => [Math.sqrt(1 + y * y), y]);
const RODS: Sketch = {
  kind: "free", shows: "Four metal rods seen from their ends",
  alt: "Four long metal rods, seen from their ends, with round faces toward the middle. Those on the right and on the left are plus, those at the top and at the bottom are minus. A plus charge flies along the center line, toward you. Arrows left and right of it point in, toward the center. Arrows above and below it point out, away from the center.",
  parts: [
    ...[1, -1].flatMap((side): Part[] => [
      { line: [...face, [2.1, 1.35], [2.1, -1.35]].map(([x, y]): Place => [side * x, y]), closed: true, fill: true, tone: "orange", name: "rods" }, ...[-0.65, 0, 0.65].map((y): Part => ({ text: "+", at: [side * 1.72, y], tone: "orange", name: "rods" })),
      { line: [...face, [2.1, 1.35], [2.1, -1.35]].map(([x, y]): Place => [y, side * x]), closed: true, fill: true, tone: "blue", name: "rods" }, ...[-0.65, 0, 0.65].map((x): Part => ({ text: "−", at: [x, side * 1.72], tone: "blue", name: "rods" })),
      { arrow: [[side * 0.88, 0], [side * 0.3, 0]], tone: "purple", name: "in" }, { arrow: [[0, side * 0.3], [0, side * 0.88]], tone: "green", name: "out" },
    ]),
    { dot: [0, 0], sign: "+", name: "charge" },
  ],
};

/** A particle through two lenses. Up in the sketch is the distance from the center line, twice as large as along the line. */
const mm = (m: number, high: number): Place => [8 * m, 2 * high];
const LENSES: Sketch = {
  kind: "free", shows: "The way of a particle through two lenses", rough: "Not to scale: 1 mm up is as long as 25 cm along.",
  alt: "A center line with two lenses on it, 1 meter apart. A particle comes in 4 millimeters away from the line. Along x the first lens turns it inward, and at the second lens it is 2 millimeters away. After that it goes on inward, but less steeply. Along y the first lens turns it outward, and at the second lens it is 6 millimeters away. After that it goes inward too, just as steeply.",
  parts: [
    { line: [mm(-0.7, 0), mm(2.1, 0)], tone: "quiet", dash: true, name: "center line" }, { text: "center line", at: mm(1.62, -0.42), tone: "quiet", name: "center line" },
    ...[0, 1].map((m): Part => ({ line: [mm(m, -0.3), mm(m, 6.6)], tone: "purple", weight: "thin", label: m ? "lens 2" : "lens 1", side: "above", name: m ? "lens 2" : "lens 1" })),
    { arrow: [mm(0, 0), mm(1, 0)], both: true, tone: "ink", weight: "thin", label: "1 m", side: "below" },
    { line: [mm(-0.7, 4), mm(0, 4)], weight: "thick", name: "start" }, { span: [mm(-0.45, 0), mm(-0.45, 4)], label: "4 mm", side: "left", name: "start" },
    { line: [mm(0, 4), mm(1, 2)], tone: "orange", weight: "thick", label: "along x", side: "below", name: "x1" }, { arrow: [mm(1, 2), mm(2, 1)], tone: "orange", name: "x2" },
    { line: [mm(0, 4), mm(1, 6)], tone: "blue", weight: "thick", label: "along y", side: "above", name: "y1" }, { arrow: [mm(1, 6), mm(2, 5)], tone: "blue", name: "y2" },
    { span: [mm(1, 0), mm(1, 2)], away: 14, label: "2 mm", side: "left", name: "x at 2" }, { span: [mm(1, 0), mm(1, 6)], away: -14, label: "6 mm", side: "right", name: "y at 2" },
  ],
};

/** A bent sheet along two half diagonals, and the push of the field on a plus charge inside: toward the metal, twice as strong at twice the distance. */
const CORNER: Sketch = {
  kind: "free", shows: "A bent sheet of metal along two half diagonals",
  alt: "Two dotted diagonals that cross at a right angle. A bent sheet of metal lies along the right half of each, so it makes a corner with its opening to the right. Arrows inside show the field. They are long far out, short near the corner, and in the corner there is nothing.",
  parts: [
    { line: [[-1.3, -1.3], [0, 0]], dash: true, tone: "quiet", name: "diagonals" }, { line: [[-1.3, 1.3], [0, 0]], dash: true, tone: "quiet", name: "diagonals" },
    ...[0.7, 1.5, 2.3, 3.1].flatMap((r) => (r < 1 ? [0] : [-28, 0, 28]).map((a): Part => {
      const [x, y] = polar(r, a);
      return { arrow: [[x + 0.13 * x, y - 0.13 * y], [x - 0.13 * x, y + 0.13 * y]], tone: "orange", name: "field" };
    })),
    { line: [[2.7, 2.7], [0, 0], [2.7, -2.7]], tone: "blue", weight: "thick", label: "metal", name: "metal" }, { angle: [[1, 1], [0, 0], [1, -1]], tone: "blue" },
  ],
};

/** The two parts of ln z around a wire at the middle. From one circle to the next the voltage ln r climbs by the same step, so each is 1.6 times as large. */
const AROUND: Sketch = {
  kind: "free", shows: "A minus wire with its field lines and its lines of equal voltage",
  alt: "A long wire with minus charge, seen from its end. Dotted circles around it are the lines of equal voltage. They lie close together near the wire and farther apart outside. Twelve straight lines with arrows run in to the wire from all sides, at even angles. These are the field lines. The angle θ is the one between two of them.",
  parts: [
    ...count(0, 2).map((i): Part => ({ circle: [0, 0], r: 1.1 * 1.6 ** i, dash: true, tone: "blue", name: "circles" })), ...count(0, 11).map((i): Part => ({ arrow: [polar(3.4, 30 * i), polar(0.4, 30 * i)], tone: "purple", weight: "thin", name: "lines" })),
    { arc: [0, 0], r: 2, from: 0, to: 30, tone: "orange" }, { text: "θ", at: polar(2.38, 15), tone: "orange" }, { dot: [0, 0], sign: "−", size: 1.2, name: "wire" }, { text: "same voltage", at: [3.5, -2.75], tone: "blue", name: "circles" }, { text: "field line", at: [4.35, 0], tone: "purple", name: "lines" },
  ],
};

/** Two wires seen from their ends, and you. */
const WIRES: Sketch = {
  kind: "free", shows: "Two wires and your distances from them",
  alt: "Two wires seen from their ends: a minus wire at −b and a plus wire at b, on a level line. You are up on the right. The line r₁ leads to you from the wire at −b, the shorter line r₂ from the wire at b. You are y above the level line, and x + b to the right of the wire at −b.",
  points: { L: [-1, 0], R: [1, 0], you: [1.75, 1.55], foot: [1.75, 0], O: [0, 0] },
  parts: [
    { line: [[-1.6, 0], [2.4, 0]], tone: "quiet", weight: "thin" }, { line: "foot you", dash: true, tone: "ink", label: "y", side: "right", name: "y" }, { angle: "L foot you", tone: "quiet", name: "y" }, { span: "L foot", away: -34, label: "x + b", side: "below", name: "x + b" },
    { line: "L you", tone: "orange", weight: "thick", label: "r₁", side: "above" }, { line: "R you", tone: "gold", weight: "thick", name: "r₂" }, { text: "r₂", at: [1.5, 0.5], tone: "gold", name: "r₂" }, { arrow: "O you", dash: true, tone: "purple", weight: "thin", label: "z", side: "below" },
    { dot: "L", sign: "−", label: "−b", side: "left" }, { dot: "R", sign: "+", label: "b", side: "below" }, { dot: "O", tone: "quiet" }, { dot: "you", size: 1.6, label: "you", side: "above" },
  ],
};

/** The circle for m = 3, with b = 1, and its twin on the other side. */
const CIRCLES: Sketch = {
  kind: "free", shows: "Two wires with a circle around each",
  alt: "Two wires at −b and b, and a circle around the wire at b. Its middle lies at 1.25 b, a little beyond the wire, and its radius is 0.75 b. It crosses the line through the wires at b/2 and at 2b. The same circle is drawn on the other side, around the wire at −b.",
  points: { M: [1.25, 0], N: [-1.25, 0] },
  parts: [
    { circle: "N", r: 0.75, dash: true, tone: "quiet", name: "twin" }, { circle: "M", r: 0.75, fill: true, tone: "gold", name: "circle" }, { line: [[-2.1, 0], [2.35, 0]], tone: "quiet", weight: "thin" },
    ...[0, 1.25].map((x): Part => ({ line: [[x, 0], [x, 0.7]], dash: true, tone: "quiet", name: "middle" })), { line: ["M", [1.25 + 0.75 * Math.cos(0.9), 0.75 * Math.sin(0.9)]], tone: "orange", weight: "thick", name: "radius", is: 0.75 }, { text: "0.75 b", at: [2.02, 0.84], tone: "orange", name: "radius" }, { span: [[0, 0], [1.25, 0]], away: 62, label: "1.25 b", side: "above", name: "middle", is: 1.25 }, { dot: "M", tone: "orange", size: 1.3, name: "middle" }, { dot: [0, 0], tone: "quiet" },
    { dot: [-1, 0], sign: "−", label: "−b", side: "below", name: "wires" }, { dot: [1, 0], sign: "+", label: "b", side: "below", name: "wires" },
    { dot: [0.5, 0], tone: "purple", size: 1.6, label: "b/2", side: "left", name: "near" }, { dot: [2, 0], tone: "purple", size: 1.6, label: "2b", side: "right", name: "far" },
  ],
};

/** On the circle r = a, z and its mirror number differ by an upright arrow. */
const MIRROR: Sketch = {
  kind: "free", shows: "A circle with two arrows from its middle",
  alt: "A circle of radius a. The arrow z = x + i y leads from its middle up to the right, to the circle. The arrow x − i y is its mirror image, down to the right. The difference of the two is an arrow that runs straight up, from the tip of the second to the tip of the first. It is 2 i y long, with nothing to the side.",
  points: { O: [0, 0], z: polar(1, 40), m: polar(1, -40) },
  parts: [
    { circle: "O", r: 1, fill: true, tone: "gold", name: "circle" }, { line: [[-1.45, 0], [1.6, 0]], tone: "quiet", weight: "thin" }, { line: ["O", polar(1, 135)], tone: "quiet", weight: "thin", label: "a", name: "circle" },
    { arrow: "m z", tone: "purple", weight: "thick", name: "difference" }, { text: "2 i y", at: [1.28, 0.17], tone: "purple", name: "difference" }, { arrow: "O z", tone: "orange", label: "x + i y", side: "above", name: "z" }, { arrow: "O m", tone: "blue", label: "x − i y", side: "below", name: "mirror" }, { dot: "O" },
  ],
};

/** z and its square, for r = 1.4 and θ = 28°. */
const POWER: Sketch = {
  kind: "free", shows: "The arrow z and a power of it",
  alt: "Two arrows from one point. The arrow z has the length r and makes the angle θ with the level line. The arrow z to the power p is longer and makes the angle p θ, here twice as large. A dotted line leads from its tip straight down to the level line. Its length is W, how far up the arrow reaches.",
  points: { O: [0, 0], z: polar(1.4, 28), p: polar(1.96, 56), foot: [polar(1.96, 56)[0], 0] },
  parts: [
    { line: [[-0.15, 0], [2, 0]], tone: "quiet", weight: "thin" }, { line: "foot p", tone: "green", dash: true, name: "W" }, { text: "W", at: [polar(1.96, 56)[0] + 0.14, 1.12], tone: "green", name: "W" },
    { arc: "O", r: 0.42, from: 0, to: 28, tone: "orange" }, { text: "θ", at: polar(0.55, 13), tone: "orange" }, { arc: "O", r: 0.78, from: 0, to: 56, tone: "blue" }, { text: "p θ", at: polar(0.98, 42), tone: "blue" }, { arrow: "O z", tone: "orange", name: "z" }, { arrow: "O p", tone: "blue", name: "power" },
    { text: "z", at: polar(1.53, 28), tone: "orange", name: "z" }, { text: "z^p", at: polar(2.12, 58), tone: "blue", name: "power" },
  ],
};

/** Two sheets at the angle α, and a place between them. */
const ANGLE: Sketch = {
  kind: "free", shows: "Two sheets of metal that meet at an angle",
  alt: "Two sheets of metal that meet at the angle α. The first lies level, along θ = 0. The second rises to the right, along θ = α. A place between them is r away from where they meet, in the direction θ.",
  points: { O: [0, 0], A: [4.2, 0], B: polar(4.2, 65), P: polar(3, 28) },
  parts: [
    { angle: "A O B", label: "α", tone: "purple", is: 65, out: 1.1 }, { line: "O P", tone: "orange", dash: true, label: "r", name: "place" }, { dot: "P", tone: "orange", size: 1.5, name: "place" }, { angle: "A O P", label: "θ", tone: "orange", out: 1.6, name: "place" },
    { line: "O A", tone: "blue", weight: "thick", label: "W = 0", side: "below", name: "first" }, { line: "O B", tone: "blue", weight: "thick", label: "W = 0", side: "left", name: "second" },
  ],
};

/** Lines of equal voltage around the edge of a plate: x = y²/(4W²) − W². */
const wrapped = (w: number): Place[] => {
  const far = Math.min(2, 2 * w * Math.sqrt(3 + w * w));
  return along(-far, far, 40, (y) => [(y * y) / (4 * w * w) - w * w, y]);
};
const EDGE: Sketch = {
  kind: "free", shows: "The edge of a plate, seen from the side",
  alt: "A thin plate seen from the side. It begins in the middle and runs to the right. A bow with an arrow goes from its upper face all the way around the edge to its lower face. Three parabolas are wrapped around the edge, one outside the other. Their tips lie to the left of the edge, and their arms run back along the two faces of the plate. The tip of the outer one is at −W².",
  parts: [
    ...[0.4, 0.7, 1].map((w): Part => ({ line: wrapped(w), tone: "blue", name: "lines" })), { dot: [-1, 0], tone: "blue", size: 1.4, label: "−W²", side: "left", name: "tip" },
    { arc: [0, 0], r: 0.74, from: 6, to: 354, tip: true, tone: "purple", name: "around" }, { text: "360°", at: [1.25, 0.36], tone: "purple", name: "around" },
    { line: [[0, 0], [3, 0]], tone: "orange", weight: "thick", name: "plate" }, { text: "plate", at: [2.4, -0.34], tone: "orange", name: "plate" }, { dot: [0, 0], tone: "orange", size: 1.4, name: "plate" },
  ],
};

/** Two blocks of charge, one pushed over by s. */
const BLOCKS: Sketch = {
  kind: "free", shows: "Two blocks of charge, one shifted to the right", rough: "The shift s is drawn much too large.",
  alt: "Two blocks of the same shape, one of ions and one of electrons. The block of electrons has been pushed to the right by s. In most of the picture the two still cover each other, and there plus and minus cancel. On the left a layer of bare ions with plus charge is uncovered, s thick. On the right a layer of extra electrons with minus charge sticks out, just as thick.",
  parts: [
    { line: [[0, 0], [7, 0], [7, 3.4], [0, 3.4]], closed: true, fill: true, tone: "orange", name: "ions" }, { line: [[0.9, 0], [7.9, 0], [7.9, 3.4], [0.9, 3.4]], closed: true, fill: true, tone: "blue", name: "electrons" },
    { line: [[0.9, 0], [7, 0], [7, 3.4], [0.9, 3.4]], closed: true, fill: true, tone: "quiet", weight: "thin", name: "both" }, { text: "plus and minus\ncancel", at: [3.95, 1.7], name: "both" },
    ...[0.55, 1.7, 2.85].flatMap((y): Part[] => [{ dot: [0.45, y], sign: "+", size: 0.85, name: "ions" }, { dot: [7.45, y], sign: "−", size: 0.85, name: "electrons" }]),
    { span: [[0, 3.4], [0.9, 3.4]], away: 14, label: "s", side: "above", name: "s" }, { arrow: [[2.4, 3.95], [5.5, 3.95]], tone: "blue", label: "electrons pushed over", side: "above", name: "electrons" },
    { text: "bare ions", at: [0.45, -0.42], tone: "orange", name: "ions" }, { text: "electrons", at: [7.35, -0.42], tone: "blue", name: "electrons" },
  ],
};

/** The two layers alone, a piece of 1 meter by 1 meter, and one electron between them. */
const slab = (x: number, tone: "orange" | "blue", name: string): Part[] => [
  { line: [[x, 0, 1], [x + 0.28, 0, 1], [x + 0.28, 1, 1], [x, 1, 1]], closed: true, fill: true, tone, weight: "thin", name },
  { line: [[x, 0, 0], [x + 0.28, 0, 0], [x + 0.28, 0, 1], [x, 0, 1]], closed: true, fill: true, tone, weight: "thin", name },
  { line: [[x + 0.28, 0, 0], [x + 0.28, 1, 0], [x + 0.28, 1, 1], [x + 0.28, 0, 1]], closed: true, fill: true, tone, weight: "thin", name },
];
const LAYERS: Sketch = {
  kind: "free", shows: "Two charged layers and an electron between them", view: { turn: 24, lift: 18 }, rough: "The layers are drawn much too thick.",
  alt: "A piece of the two uncovered layers, 1 meter wide and 1 meter high. The left one is s thick and has plus charge, the right one has minus charge. The field E runs from the left layer to the right one. An electron between them is pulled the other way, to the left, back toward the bare ions.",
  parts: [
    ...slab(0, "orange", "layer"), { text: "+", at: [0.28, 0.5, 0.72], tone: "orange", name: "layer" }, { text: "+", at: [0.28, 0.5, 0.28], tone: "orange", name: "layer" },
    ...[0.2, 0.86].map((z, i): Part => ({ arrow: [[0.42, 0.5, z], [2.2, 0.5, z]], tone: "purple", weight: "thin", name: "E", ...(i && { label: "E", side: "above" as const }) })),
    ...slab(2.5, "blue", "other layer"), { text: "−", at: [2.78, 0.5, 0.72], tone: "blue", name: "other layer" }, { text: "−", at: [2.78, 0.5, 0.28], tone: "blue", name: "other layer" },
    { arrow: [[1.75, 0.5, 0.53], [0.95, 0.5, 0.53]], tone: "orange", weight: "thick", label: "q E", side: "left", name: "pull" }, { dot: [1.85, 0.5, 0.53], sign: "−", name: "electron" },
    { span: [[0, 0, 0], [0.28, 0, 0]], away: -12, label: "s", side: "below", name: "s" }, { span: [[0, 0, 0], [0, 0, 1]], away: 12, label: "1 m", side: "left", name: "layer" },
  ],
};

/** A grain with its cloud: six plus on the grain and six minus ions around it, spread out or drawn close. */
const cloud = (thick: number, pairs: [number, number, string][]): Sketch & { kind: "free" } => ({
  kind: "free", shows: "A grain and its cloud",
  parts: [
    { circle: [0, 0], r: 0.9 + 1.55 * thick, fill: true, dash: true, tone: "blue", name: "cloud" }, { thing: "ball", at: [0, 0], size: 1.8, tone: "orange", name: "grain" }, ...count(0, 5).map((i): Part => ({ text: "+", at: polar(0.58, 60 * i + 30), name: "grain" })),
    ...[0.5, 1.15, 0.4, 0.85, 0.6, 1.2].map((far, i): Part => ({ dot: polar(0.9 + Math.max(0.22, far * thick), 60 * i + 12), sign: "−", size: 0.62, name: "cloud" })),
    ...pairs.map(([x, y, sign]): Part => ({ dot: [x, y], sign: sign === "+" ? "+" : "−", size: 0.62, name: "water" })), { line: [[-2.7, -2.7], [2.7, 2.7]], weight: "none" },
  ],
});
const CLOUDS: Sketch = {
  kind: "pair", names: ["Little salt", "Much salt"],
  alt: "Two grains with the same plus charge in water, each in a cloud of minus ions. On the left, with little salt, the cloud reaches far out. On the right, with much salt, it is a thin skin around the grain. Farther out there are as many plus ions as minus ions, few on the left and many on the right.",
  left: cloud(1, [[2.55, 1.9, "+"], [2.1, 2.5, "-"], [-2.5, -1.9, "+"], [-2.1, -2.45, "-"]]),
  right: cloud(0.36, [[2.4, 0.9, "+"], [2.1, 2.2, "-"], [0.9, 2.3, "+"], [-0.6, 2.5, "-"], [-2.1, 2.0, "+"], [-2.4, 0.7, "-"], [-2.3, -0.8, "+"], [-1.8, -2.1, "-"], [-0.3, -2.4, "+"], [1.1, -2.2, "-"], [2.2, -1.9, "+"], [2.4, -0.6, "-"]]),
};

const FADES: Sketch = {
  kind: "curves", x: [0, 3.5], y: [0, 2.1], names: ["x", "V"], curves: [{ of: "exp(-x)", label: "", name: "falls", tone: "orange" }, { of: "exp(x)", to: 0.74, tone: "blue", dash: true, label: "grows", name: "grows" }],
  ticks: { x: [[1, "D"], [2, "2 D"], [3, "3 D"]], y: [[1, "V₀"]] }, marks: [{ x: 1, label: "37%", name: "marks" }, { x: 2, label: "14%", name: "marks" }, { x: 3, label: "5%", name: "marks" }],
  alt: "A graph of the voltage V against the distance x from the grain. The curve starts at V₀ and falls, quickly at first and then slowly. At D it is down to 37 percent of V₀, at 2 D to 14, at 3 D to 5. A dotted curve starts at V₀ as well, but it grows and grows.",
};

/** The slope at the surface, drawn on, reaches zero after the length D. */
const SURFACE: Sketch = {
  kind: "curves", x: [0, 3.5], y: [0, 1.15], names: ["x", "V"], curves: [{ of: "exp(-x)", label: "", name: "voltage", tone: "orange" }, { of: "1 - x", to: 1, tone: "blue", dash: true, label: "", name: "slope" }], ticks: { x: [[1, "D"]], y: [[1, "V₀"]] },
  alt: "A graph of the voltage V against the distance x from the grain. The curve starts at V₀ and falls, quickly at first and then slowly. A dotted straight line sets out from V₀ with the same slope as the curve. It reaches zero at x = D.",
};

/** Field lines above a fence. Far up they stand evenly, so each is known by the place where it ends up. */
const FENCE: Sketch = {
  kind: "free", shows: "A fence of charged wires with its field",
  alt: "Four wires of a fence, seen from their ends, all with plus charge and a distance a apart. The arrow x runs along the fence, the arrow z up from it. Field lines come out of each wire and bend upward. Close to the fence they crowd at the wires and leave gaps between them. At the height a they run straight up, evenly spaced.",
  parts: [
    ...count(0, 3).flatMap((wire) => [-3, -1, 1, 3].map((k): Part => ({ arrow: along(0.05, 1.15, 24, (t) => [wire + Math.atan(Math.tanh(Math.PI * t * t) * Math.tan((Math.PI * k) / 8)) / Math.PI, t * t]), tone: "purple", weight: "thin", name: "field" }))),
    { arrow: [[-0.62, 0], [3.75, 0]], tone: "ink", weight: "thin", name: "x" }, { text: "x", at: [3.86, 0] }, { arrow: [[-0.62, 0], [-0.62, 1.32]], tone: "ink", weight: "thin", name: "z" }, { text: "z", at: [-0.8, 1.2] },
    ...count(0, 3).map((wire): Part => ({ dot: [wire, 0], sign: "+", name: "wires" })), { span: [[1, 0], [2, 0]], away: -22, label: "a", side: "below", name: "a" },
  ],
};

const RIPPLE: Sketch = {
  kind: "curves", x: [-0.12, 2.15], y: [-1.35, 1.45], names: ["", ""], curves: [{ of: "cos(2 pi x)", tone: "orange", label: "", name: "ripple" }],
  ticks: { x: [[0.5, "a/2"], [1, "a"], [1.5, ""], [2, "2 a"]] }, points: { foot: [1, 0], crest: [1, 1] },
  also: [{ arrow: "foot crest", tone: "blue", name: "F" }, { text: "F", at: [1, 1.2], tone: "blue", name: "F" }, { text: "x", at: [2.29, 0.02] }, ...[0, 1, 2].map((x): Part => ({ dot: [x, 0], sign: "+", size: 0.9, name: "wires" }))],
  alt: "A wave along x, with a wire at 0, at a and at 2 a. The wave is highest above each wire and lowest halfway between two wires. An arrow F measures how high it is.",
};

/** The voltage straight up from one wire of the fence, with a = 1 and a wire of radius 0.05, and the ramp that it runs into. */
const [SKIN_UP, ABOVE] = [0.05, "-ln(exp(pi x) - exp(-pi x))"];
const STAND_OFF: Sketch = {
  kind: "curves", x: [0, 1.15], y: [-3.6, 1.7], names: ["", "U"], curves: [{ of: ABOVE, from: SKIN_UP, tone: "orange", label: "", name: "voltage" }, { of: "-pi x", tone: "blue", dash: true, label: "", name: "ramp" }],
  ticks: { x: [[1, "a"]] }, also: [{ text: "y", at: [1.24, 0] }, { line: [[SKIN_UP, 0], [SKIN_UP, 1.157]], tone: "purple", weight: "thick", name: "skin" }, { dot: [SKIN_UP, 1.157], tone: "orange", size: 1.4, name: "skin" }, { text: "skin of the wire", at: [0.34, 1.2], tone: "orange", name: "skin" }],
  alt: "A graph of the voltage U against the height y above a wire of the fence. The curve starts high, at the skin of the wire. It falls steeply at first, and from half a spacing on it is a straight ramp. A dotted line carries this ramp on to y = 0. There it arrives at zero. An upright line at the skin shows how far above zero the curve begins.",
};

/** How far the nearest wire is, from above a wire and from above a gap, at two heights. */
const NEAREST: Sketch = {
  kind: "free", shows: "Distances to the nearest wire at two heights",
  alt: "A row of wires, seen from their ends, a distance a apart, and four places above them. At half a spacing the nearest wire is 0.5 a away if you stand above a wire, and 0.71 a if you stand above a gap. Two spacings up it is 2 a and 2.06 a, nearly the same.",
  parts: [
    { line: [[-0.4, 0], [4.9, 0]], tone: "quiet", weight: "thin" }, { line: [[0, 0.5], [0, 0]], tone: "orange", weight: "thick", label: "0.5 a", side: "left", is: 0.5, name: "close" }, { line: [[1.5, 0.5], [1, 0]], tone: "blue", weight: "thick", is: 0.707, name: "close" }, { text: "0.71 a", at: [2.05, 0.5], tone: "blue", name: "close" },
    { line: [[3, 2], [3, 0]], tone: "orange", weight: "thick", label: "2 a", side: "left", is: 2, name: "far" }, { line: [[3.5, 2], [4, 0]], tone: "blue", weight: "thick", label: "2.06 a", side: "right", is: 2.06, name: "far" },
    ...([[0, 0.5, "close"], [1.5, 0.5, "close"], [3, 2, "far"], [3.5, 2, "far"]] as const).map(([x, y, name]): Part => ({ dot: [x, y], size: 1.5, name })), ...count(0, 4).map((x): Part => ({ dot: [x, 0], sign: "+", size: 0.9, name: "wires" })),
  ],
};

/** A round cage across an even field. The lines end on it as on a round rod: r sin θ + sin θ / r stays the same along each of them. */
const toCage = (high: number, from: number, to: number, side = -1): Place[] => along(from, to, 16, (r) => {
  const [x, y] = polar(r, (Math.asin(Math.min(1, high / (r + 1 / r))) * 180) / Math.PI);
  return [side * x, y];
});
const CAGE: Sketch = {
  kind: "free", shows: "A cage of wires in a field from outside", rough: "The arrows inside are drawn much too long, and a real cage has more wires.",
  alt: "A round cage of wires, seen from their ends, in an even field that runs to the right. The field lines bend toward the cage and end on its wires on the left, and new ones begin on its wires on the right. Inside there is only a weak, even field, which also runs to the right.",
  parts: [
    ...[-1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8].flatMap((high): Part[] => [{ arrow: toCage(high, 2.8, 1.08), tone: "purple", weight: "thin", name: "outside" }, { arrow: toCage(high, 1.08, 2.8, 1), tone: "purple", weight: "thin", name: "outside" }]),
    ...[-2.4, 2.4].map((high): Part => ({ arrow: [...toCage(high, 2.8, 1.864), ...toCage(high, 1.864, 2.8, 1)], tone: "purple", weight: "thin", name: "outside" })),
    ...[-0.45, 0, 0.45].map((y): Part => ({ arrow: [[-0.2, y], [0.2, y]], tone: "orange", weight: "thin", name: "inside" })),
    ...count(0, 21).map((i): Part => ({ dot: polar(1, (360 / 22) * i), tone: "ink", size: 0.8, name: "wires" })),
  ],
};

export const LESSON = lesson("finding-fields", "Tricks for finding fields", "How do you solve a problem when the charges won't stay put?", "Let a computer average its way to a field, draw fields with complex numbers, and meet electrons that ring like a bell, charge that hides in salt water, and a wire fence that works almost like a wall.", 176, [
  read("The real difficulty",
    "In the last lesson we met the real difficulty. If the charges stay where you put them, you only add up their pushes. But the charges in a piece of metal move until the field suits them. So to find the field you must know where they went, and where they went depends on the field. You seem to need the answer before you can begin.",
    "Image charges got us out of it for a plate and a ball. The metal acts as if a second charge stood behind its surface, like a picture in a mirror, and then you only add up again. But what about a metal box, or a gas of loose electrons, or salt water? No mirror helps there."),
  read("A bag of tricks",
    "No single method solves every such problem. People have collected a bag of tricks. You can guess, as we did with the images. You can let a computer grind out numbers. You can collect formulas that are known to be fields and look for one that fits your metal. Or you can use the physics: ask how the charges themselves move, and solve for charges and field together.",
    "This lesson shows the last three. We begin with the computer. Then comes a supply of ready-made fields that costs nothing. After that we follow charges that are free to move, first in a hot gas and then in salt water. And at the end we see how well a fence of wires can stand in for a wall."),
  read("The rule for empty space",
    "First, what must be true of the voltage where there is no charge? (We called it φ. From now on we write V, as most people do.)",
    "Field lines begin and end only on charges. So at an empty spot no field lines begin or end, and as much field goes out of it as comes in. And the field is the slope of the voltage, downhill. Put the two together: the slope of the voltage has no outflow there. The sign ∇² stands for “take the slope, then ask how much flows out”, so in the last lesson we wrote it as ∇²φ = 0.",
    "How do you count that outflow? Think of a tiny box around the spot, and of the slope as if it were flowing water. Along x it comes in through one side of the box and goes out through the other. More comes out than went in if the slope along x has grown from the one side to the other, as in the sketch. This growth is written ∂²V/∂x².",
    BOX,
    "It is the same along y and along z. So there are three pieces, and together they must be zero. This is Laplace's equation:",
    "∂²V/∂x² + ∂²V/∂y² + ∂²V/∂z² = 0",
    "What does such a line say about the voltage?"),
  read("The shape of a saddle",
    "Think of V as the height of a landscape. Walk along x and watch the slope, how much you climb with each step. The symbol ∂²V/∂x² is the slope of the slope. It says how the slope changes as you go.",
    "In a dip you first go down and then up. The slope goes from minus to plus, so it grows, and ∂²V/∂x² is positive. Over a bump you first go up and then down. The slope shrinks, and ∂²V/∂x² is negative. On an even ramp the slope stays as it is, and ∂²V/∂x² is zero. So the symbol means how the landscape bends as you walk along x: positive in a dip, negative over a bump.",
    "Laplace's equation, in words: the bends in the three directions add up to zero. If the bend is 3 along x and 1 along y, it has to be −4 along z. If the voltage curves like a dip one way, it must curve like a bump another way. It is a saddle.",
    SADDLE,
    "Along the horse's back, the orange line, a saddle goes down and up again. Across the horse, the blue line, it goes up and down."),
  work("Bends and neighbors", ["There is a simpler way to say it. In the lesson on fields we saw what a bend means: it compares a point with the average of its two neighbors along a line. Let us see that once more with numbers, and then use it in all three directions.", HEIGHTS], [
    ["Three heights in a row: 10, 16, 18", "One step apart along x. From the first to the second you climb 6, from the second to the third 2.", point("10", "16", "18")],
    ["Bend: 2 − 6 = −4", "The bend is how much the slope changes over one step. It is negative, so we are on a bump.", point("6", "2")],
    ["Average of the two neighbors: (10 + 18) / 2 = 14", "Now look at the same three numbers in another way. The middle one is 16, so its neighbors lie 2 lower on average.", "How does the middle one compare with its two neighbors?", point("+average", "16")],
    ["Neighbors less middle = half the bend", "Here −2 is half of −4. It is always so. For any heights V₁, V₂ and V₃ the bend is (V₃ − V₂) − (V₂ − V₁), which is V₁ + V₃ − 2 V₂. Half of that is the average of V₁ and V₃, less V₂.", point("average", "16")],
    ["Do this along x, along y and along z", "Each direction has two neighbors and one bend. In empty space the three bends add up to zero, as long as the steps are so small that a bend stays the same from one point to the next. So the three differences add up to zero too: what the neighbors along one line have too much, the others have too little."],
    ["V = the average of all six neighbors", "The averages of the three pairs lie above and below V, and those differences cancel. So the average of them all is V itself."],
  ], "If all the bends together come to zero, then the voltage at each point is the average of the voltages all around it."),
  read("A rule that a computer can use",
    "A computer can live on that rule. Fix the voltages on the metal, for those you know. Lay a fine grid of points over the space between and guess the rest. Any guess will do. Then replace each value by the average of its neighbors, again and again, until nothing changes.",
    "Why should the end be right? If nothing changes any more, every point is the average of its neighbors, and that is the rule for empty space. And the metal has had its right voltages all the time. So the result passes both tests, in the space and on the metal.",
    "And why does it settle at all? Look at the errors, the guess less the true value. On the metal the error is zero, and it stays zero. In between, each round replaces an error by the average of the errors around it. (The true values are averages already, so they drop out.) An average is never larger than the largest number in it. So no error can grow, and the zeros at the metal eat into them from the edges, round after round.",
    "Any shape of metal will do. The price is that you get a table of numbers for one case, and not a formula that shows you why."),
  work("Two rounds by hand", ["Take two wide plates, 10 mm apart, the left one at 0 volts and the right one at 100. Between them we take nine points, 1 mm apart, and number them 1 to 9 from the left. The plates are wide, so nothing changes up, down or sideways. In those directions the neighbors have the same voltage as the point itself, and we may leave them out. Only the left and the right neighbor count. We guess 0 volts for every point and go from left to right.", ROUNDS], [
    ["Round one, point 9: (0 + 100) / 2 = 50", "Points 1 to 8 still have a zero on both sides, so they stay at 0. Only the last one has the plate at 100 volts for a neighbor.", "Which point is the first to notice the right plate?", point("+round 1", "right plate")],
    ["Round two: point 8 gets (0 + 50) / 2 = 25, and point 9 gets (25 + 100) / 2 = 62.5", "The news has come one point farther in. And point 9 already sees the new value of point 8.", point("+round 2", "right plate")],
    ["After very many rounds: 10, 20, 30 and so on up to 90", "Test one of them. Point 5 should be the average of points 4 and 6, and (40 + 60) / 2 = 50. It is so for every point, and these numbers change no more.", point("+end")],
  ], "In the end the voltage climbs by the same 10 volts with every step. That is a straight line. And the field is the slope of the voltage, so it is equally strong everywhere."),
  graph("Watch it settle", "Here are the same two plates, 10 mm apart, one at 0 and one at 100 volts. The computer knows nothing and guesses 0 volts for every point between them. In each round it goes from left to right and replaces each point by the average of its two neighbors. Add rounds.", "relaxing", "At first only the points next to the right plate notice it. Round by round the news creeps inward, and the curve settles on a straight line. That is the even field between two plates, and nobody told the computer. The last few volts take the longest. With a million points it is very slow, so real programs use quicker ways to spread the news, but the idea is the same."),
  read("Work one through: a trough with a lid",
    "Here is the method by hand, for a shape that is not so dull. A long metal trough is kept at 0 volts. Its flat lid, which does not quite touch it, is at 100 volts. (If the two touched, they would be one piece of metal, all at one voltage.) What is the voltage in the space inside?",
    "The trough looks the same all along its length, so the voltage does not change in that direction, and we can forget about it. Cut across the trough, and a flat picture is left, the front end in the sketch.",
    TROUGH,
    "Lay a grid of squares over the cut, three squares wide and two squares high. That is so coarse that only two crossings, A and B, lie inside, side by side. Each has four neighbors: the lid above at 100, the floor below at 0, a side wall at 0, and the other point. So the rule says: A is the average of its four neighbors, and so is B."),
  work("Three rounds with two points", ["Guess 0 for both. In each round we first do A and then B.", GRID], [
    ["Round one, A: (100 + 0 + 0 + 0) / 4 = 25", "Lid, floor, wall, and B, which is still at 0.", point("A", "lid", "floor", "walls", "+A1")],
    ["B: (100 + 0 + 0 + 25) / 4 = 31.25", "B already sees the new A.", point("B", "A1", "lid", "floor", "walls", "+B1")],
    ["Round two, A: (100 + 31.25) / 4 = 32.8", "Now A sees the new B. Floor and wall add nothing, so we stop writing the zeros.", point("A", "B1", "lid", "+A2")],
    ["B: (100 + 32.8) / 4 = 33.2", "The steps get smaller. In the first round B rose by 31, now it rises by 2.", point("B", "A2", "lid", "+B2")],
    ["Round three, A: (100 + 33.2) / 4 = 33.3", "And B, with (100 + 33.3) / 4, gives 33.3 as well.", point("A", "B", "lid", "+A3", "+B3")],
  ], "One more round changes nothing that we can see. It has settled, at 33.3 volts for both."),
  work("Can we trust it?", ["For this small grid there is a clever way as well. Left and right are alike, so in the end A and B must have the same voltage. Call it V."], [
    ["V = (100 + V) / 4", "This is the rule for A. The lid gives 100, floor and wall give 0, and its partner B has V too."],
    ["4 V = 100 + V", "Multiply both sides by 4."],
    ["3 V = 100", "Take away one V on both sides.", "V stands on both sides. How do you get it onto one?"],
    ["V = 33.3", "Divide by 3. The patient way and the clever way agree."],
    ["With a very fine grid: 34.3", "But is the grid itself good enough? Real space has points everywhere, and we used two. Let a computer do the same with thousands of points, and the voltage at the same place comes out as 34.3."],
  ], "So two points were already good to about 1 volt."),
  number("On a flat grid, one point in empty space has four neighbors at 100, 40, 20 and 0 volts. What voltage does the averaging rule give it?", 40, "V", "Add the four and divide by four.", "160 / 4 = 40 V. Next its neighbors get new values, and so on round the grid until the numbers settle."),
  ask("A computer's table, or a lucky guess, fits the voltage on every piece of metal and obeys the averaging rule in between. Could the true field still be a different one?", 2, [["Yes, there may be several fields for the same metal", "Take two of them and subtract. What is left is zero on all the metal, and everywhere between it is the average of its surroundings. Can it have a hill anywhere?"], ["Yes, a guess can never be trusted", "It does not matter how you found it. What matters is whether it passes both tests."], ["No, only one field passes both tests", "Right. The difference of two answers would be zero on every edge, with no peaks and no pits in between. So it is zero everywhere. If you find one answer, you have found the answer."]]),
  read("Complex numbers draw fields",
    "Now a supply of ready-made fields. Some objects are long and look the same all along their length, such as wires and rods, and our trough. Nothing changes along the length, so there is no bend in that direction. Then only two directions matter, x and y, and the rule for empty space is short: the bend along x and the bend along y must cancel.",
    "For such flat problems there is a surprising trick. Take the complex number z = x + i y, where i² = −1. In the lesson “Numbers that turn” it was a point on a sheet of paper, x across and y up. (So for now z is not a third direction in space.)",
    "Take almost any smooth formula of z, such as z² or 1/z, and call it f(z). Put in the z of a point, and a number comes out. So f has a value at each point of the sheet. We want to find how it bends along x and how it bends along y. Before the bends come the slopes."),
  work("One small step, two ways", ["Take f = z² and stand at z = 3. Take a step of 0.01 along x. Then go back and take a step of 0.01 along y. How much does f change each time?", STEPS], [
    ["Along x: z = 3.01, and z² = 9.0601", "Before the step it was 9. The change is 0.06, apart from a tiny rest. Divide by the step of 0.01, and the slope is 6.", point("left.right", "+right.right")],
    ["Along y: z = 3 + 0.01 i", "A step up on the sheet adds i times the length of the step.", point("left.up")],
    ["z² = 9 + 0.06 i − 0.0001", "Square 3 + 0.01 i. That is 9, then twice 3 × 0.01 i, then 0.0001 i², and i² is −1.", point("+right.up")],
    ["The slope along y is 6 i", "The change is 0.06 i, again apart from a tiny rest. Divide it by the step of 0.01.", "Compare the two changes, 0.06 and 0.06 i. What is new?", point("right.right", "right.up")],
    ["For any small step dz: f changes by the slope times dz", "It does not matter which way dz points. For z² you can see it: (z + dz)² is z² + 2 z dz and a tiny rest, and 2 z is the slope. Every smooth formula of z does the same."],
    ["For any f(z): the slope along y is i times the slope along x", "A step dy along y is the step dz = i dy. So f changes i times as much as for a step of the same length along x.", point("left.up", "right.up")],
  ], "Each slope along y brings a factor i. That is all we need."),
  work("Take the slope twice", ["A bend is the slope of the slope. So let us take slopes a second time, for any smooth f(z)."], [
    ["Along x, once: f′", "We write f′ for the slope along x. For z² it is 2 z, and at z = 3 that is the 6 we just found."],
    ["Along x, twice: f″", "The slope of the slope. It is called the second derivative."],
    ["Along y, once: i f′", "The rule from the last screen."],
    ["Along y, twice: i × i f″ = −f″", "The slope f′ is a formula of z too. So its own slope along y brings one more i, and the slope of the slope brings i² = −1.", "What happens when you take the slope along y once more?"],
    ["f″ − f″ = 0", "Add the bend along x and the bend along y. They cancel. That is Laplace's equation."],
    ["For z²: 2 − 2 = 0", "The slope of z² is 2 z, and the slope of 2 z is 2. So z² bends by 2 along x and by −2 along y."],
  ], "We never asked what the formula was. It is so for all of them."),
  read("Two voltages from every formula",
    "Every formula f(z) has an ordinary part and a part with i. Call them U and W, so f = U + i W. At each point of the sheet U and W are plain numbers, like a voltage.",
    "The two bends of f add up to zero. But a complex number is zero only if both of its parts are zero. So the bends of U add up to zero by themselves, and so do the bends of W. Each of them alone obeys the equation, so each is a possible voltage in empty space.",
    "Every formula solves some problem, for nothing. You then look at which one. (Only stay away from places where the formula blows up, as 1/z does at z = 0. That spot is not empty. A charge sits there.)"),
  work("The simplest that is not dull", ["The formula f = z has U = x. That is an even slope, the field between two plates, and we know it well. Try the simplest that is not dull, z²."], [
    ["(x + i y)² = x² + i x y + i x y + i² y²", "Each piece of the first bracket meets each piece of the second."],
    ["z² = (x + i y)² = (x² − y²) + i (2 x y)", "The two pieces in the middle are the same, and i² is −1. Then sort: first what has no i, then what has one."],
    ["U = x² − y² and W = 2 x y", "The ordinary part, and the part with i."],
    ["Bends of U: 2 along x, −2 along y", "The slope of x² is 2 x, and the slope of that is 2. For −y² it is −2. Together they make zero, as promised.", "Test U yourself. How does it bend along x, and how along y?"],
    ["Bends of W: 0 along x, 0 along y", "Walk along x, and y stays fixed. Then 2 x y grows by the same amount with each step, an even ramp. Along y it is the same."],
  ], "Take U = x² − y² as the voltage. What is W = 2 x y good for? It draws the field lines, as we now see."),
  work("Why the two parts belong together", ["A smooth formula has one slope at each point, whichever way you step: the change of f divided by the change of z. So find this one slope in two ways, once by a step along x and once by a step along y, and compare. (Remember that ∂U/∂x is the slope of U along x while y stays fixed.)"], [
    ["Step along x: the slope is ∂U/∂x + i ∂W/∂x", "The change of f is the change of U plus i times the change of W, and z has changed by dx."],
    ["Step along y: (∂U/∂y + i ∂W/∂y) / i", "Now z changes by i dy. So you must divide by i as well."],
    ["1/i = −i", "Because i × (−i) is −i², and that is 1."],
    ["That gives ∂W/∂y − i ∂U/∂y", "Multiply both pieces by −i. In the second, −i × i makes 1, and the i is gone. The first piece had none, so it gets one.", "Multiply the bracket by −i. Which of the two pieces keeps an i?"],
    ["∂U/∂x = ∂W/∂y", "Both ways must give the same number. So compare the ordinary parts."],
    ["∂W/∂x = −∂U/∂y", "And then the parts with i."],
    ["For z²: 2 x = 2 x and 2 y = 2 y", "U = x² − y² has the slope 2 x along x and −2 y along y. W = 2 x y has 2 y along x and 2 x along y. It fits."],
  ], "So U and W are not two strangers. The slopes of the one tell you the slopes of the other."),
  work("A quarter turn", ["We found two rules, ∂U/∂x = ∂W/∂y and ∂W/∂x = −∂U/∂y. What do they look like on the sheet? Join the two slopes of U into one arrow, the gradient. It points the way U climbs fastest. Do the same with W. How do the two arrows lie?", QUARTER], [
    ["For z² at x = 2, y = 1: U has the arrow (4, −2)", "That is 2 x across and −2 y up. The minus means down.", point("U")],
    ["W has the arrow (2, 4)", "That is 2 y across and 2 x up. It is just as long as the other.", point("+W")],
    ["In words: the slope of W is the slope of U, turned by a quarter circle", "The 4 that went across now goes up. The −2 that went up now goes across, as +2. In the lesson on numbers that turn, a quarter turn did just that.", "How do you get from the arrow (4, −2) to (2, 4)?", point("U", "W", "+turn")],
    ["It is so for every formula", "The two rules say it. The slope of W upward is the slope of U across. The slope of W across is the slope of U upward, with the sign turned around."],
    ["A line of constant W runs at right angles to the slope of W", "Along such a line W neither rises nor falls. On a hill, too, a path that stays level runs straight across the steepest way up.", point("W", "+level")],
    ["So it runs along the slope of U", "The slope of U and the line of constant W both lie a quarter turn from the slope of W.", point("U", "level")],
    ["That is the direction of the field", "If U is the voltage, the field runs along its slope, downhill."],
  ], "So the lines of constant W are the field lines. You may also swap them. Take W as the voltage, and U draws the field lines. Each formula solves two problems."),
  graph("Two families of curves", "Here are the two families for f = z². One curve joins points of equal voltage, x² − y² = c. The other is a field line, 2 x y = k. Change c and k. How do they meet?", "saddlefield", "They always meet at a right angle: the two slopes multiply to −1. (A line that climbs 2 for each 1 across, turned by a quarter circle, falls 1 for each 2 across. So its slope is −½, and 2 × (−½) = −1.) Your screen may stretch the picture, but on evenly ruled paper you could check it with a set square. At c = 0 the equal-voltage line is a straight diagonal."),
  number("With U = x² − y² as the voltage in volts, and x and y in meters, the slope is 2 x along x and −2 y along y. How strong is the field at x = 3, y = 4?", 10, "V/m", "The two parts are at right angles: 6 and 8.", "√(6² + 8²) = 10 V/m. In general it is 2 √(x² + y²), twice the distance from the center. It is zero in the middle and grows evenly as you go out."),
  read("What is it good for?",
    "Can one build this field? Metal is all at one voltage, so we need pieces of metal shaped like the curves x² − y² = c. If c is plus, they open to the right and to the left. If c is minus, they open upward and downward. So shape four metal rods like those curves, and make them plus on the right and left, minus at the top and bottom. Between them you get exactly this field. It is zero on the center line and grows evenly as you move out.",
    RODS,
    "What does it do to a plus charge? Along x the voltage x² − y² rises on both sides, so the charge sits in a valley. The field pushes it back to the center along x, the purple arrows. Along y the voltage falls on both sides, so there the charge sits on a hill, and it is pushed away from the center, the green arrows.",
    "Send a beam of charged particles along the center line, and you have a lens. But it is an odd one. It squeezes the beam from right and left and spreads it up and down."),
  work("Two lenses in a row", ["Now put two such lenses in a row, the second turned by a quarter. What the first one squeezes, the second one spreads. You might expect that nothing is gained. Try it with numbers. A particle comes in parallel to the center line, 4 mm away from it. Say that each lens turns it by half of its distance: at 4 mm it comes away moving 2 mm sideways for each meter that it flies. The second lens is 1 meter behind the first. Up in the sketch means away from the center line.", LENSES], [
    ["Along x, first the squeeze: 2 mm inward for each meter", "Half of 4 mm.", point("start", "+x1")],
    ["At the second lens it is at 2 mm", "It has flown 1 meter, and 4 − 2 = 2.", point("x1", "+x at 2")],
    ["This lens spreads: 1 mm outward for each meter", "Half of 2 mm. The particle is closer to the center line now, and there the push is weaker.", "Is the spread as strong as the squeeze was?"],
    ["Together: 2 inward, 1 outward, so 1 inward", "The squeeze has won.", point("+x2")],
    ["Along y, first the spread: 2 mm outward for each meter", "In this direction the two lenses act the other way around.", point("start", "+y1")],
    ["At the second lens it is at 6 mm", "4 + 2 = 6. It has moved away from the center line.", point("y1", "+y at 2")],
    ["This lens squeezes: 3 mm inward for each meter", "Half of 6 mm. Together: 2 outward, 3 inward, so 1 inward.", point("+y2")],
  ], "So the two together squeeze a beam of particles both ways. The push grows with the distance from the center line. A beam that has just been spread is wide, so it is squeezed hard. A beam that has just been squeezed is narrow, so it is spread only a little. Accelerators use the same idea, mostly with magnets."),
  read("A trap and a corner",
    "Or leave the particle where it is and swap plus and minus, millions of times a second. Then it is pushed in and pulled out by turns, and again the pushing in wins, for the same reason. That is the trap for single atoms from the lesson on Gauss's law.",
    "The same formula also answers another question. Where is the voltage x² − y² zero? Wherever x and y are equally large, and that is on the two diagonals. They cross at a right angle. And you may always lay a sheet of metal along a line of equal voltage: it was at one voltage already, so nothing changes.",
    CORNER,
    "So lay a bent sheet of metal along one half of each diagonal. Now we know the field inside a right-angled corner. It is twice the distance from the center, and here the center is where the two sides meet. So the field dies away to nothing as you go in: the arrows get shorter and shorter."),
  read("A small catalog",
    "Other formulas give other fields. Let us look at three that belong to things you can build: a long wire, two wires, and a rod.",
    "In these, r is the distance from the center, and θ is the direction in which you see the point from the center. A length and a direction: that is how we wrote complex numbers in “Numbers that turn”, z = r e^(iθ). The first factor is how long the arrow is. The second turns it by the angle θ."),
  work("The logarithm draws a wire", ["The first formula is the logarithm, ln z. The logarithm of a number asks: to what power must I raise e to get it? What could that mean for a complex number?"], [
    ["r = e^(ln r)", "For the ordinary number r that is just what ln r means."],
    ["z = e^(ln r) × e^(iθ) = e^(ln r + iθ)", "z is r times e^(iθ). When you multiply powers of e, the powers add."],
    ["ln z = ln r + iθ", "So this is the power that gives z. Its ordinary part is ln r, which is the same all around a circle. Its part with i is the angle θ.", "To what power must you raise e to get z?"],
    ["The slope of ln r is 1/r", "Go from r to r + dr. That multiplies r by 1 + dr/r. For a tiny s, 1 + s is the same as e^s, so this is e^(dr/r). The logarithm is the power, so it grows by dr/r. Divide by the step dr."],
    ["At r = 10: from 2.3026 to 2.3125 for a step of 0.1", "Try it with a calculator. The logarithm grows by 0.0099, so its slope is 0.099, very nearly 1/10."],
  ], "Take U = ln r as the voltage, and the field falls as 1/r. That is the field around a long wire, as Gauss's law told us."),
  read("Plus or minus, and the lines",
    "What kind of wire is it? The voltage ln r grows as you go out. A plus charge rolls downhill, so it rolls inward, to the wire. So this is the voltage around a long wire with minus charge. For plus charge, take −ln z.",
    AROUND,
    "The dotted circles are the lines of equal voltage, for ln r depends only on the distance r. The part with i is the angle θ, and it draws the field lines, the purple ones. Lines of constant θ run straight outward, as field lines should. (The arrows on them point inward here, because the wire is minus.) That is all there is to a wire."),
  read("Add formulas, add fields",
    "Fields can be added, so formulas can too. Put z − b in place of z, and the whole picture moves over to the point b, because there z − b is zero. So −ln(z − b) is a plus wire at b. In the same way ln(z + b) is a minus wire at −b, because z + b is zero there. Together, ln(z + b) − ln(z − b) is a plus wire at b and a minus wire at −b.",
    "Seen from far off, that turns into 1/z, apart from a fixed factor: a dipole in the flat world. (The deeper part that comes next shows how.)"),
  read("Going deeper: three of them worked out",
    "Which metal does each of these formulas fit? Look for its lines of equal voltage, because you may lay a sheet of metal along any of them.",
    "We take them one at a time. Here come the two wires, and the dipole that they turn into from far away. The third is the rod, and we work it out when we have met it."),
  work("Going deeper: two wires", ["The formula is ln(z + b) − ln(z − b). Where is its ordinary part U the same?", WIRES], [
    ["z + b is as long as your distance r₁ from the wire at −b", "The arrow z leads from the center to you. Start at −b instead, and you have b more to go across. In the same way z − b has the length r₂, your distance from the wire at b.", point("z", "r₁", "r₂")],
    ["U = ln r₁ − ln r₂ = ln(r₁/r₂)", "The ordinary part of a logarithm is the ln of the length. And when you subtract logarithms, the numbers divide.", point("r₁", "r₂")],
    ["U is the same wherever r₁ = m r₂", "U depends only on r₁ divided by r₂. So pick a fixed number m, and look for all the points that are m times as far from the one wire as from the other."],
    ["(x + b)² + y² = m² (x − b)² + m² y²", "Square that, with Pythagoras for the distances. From the wire at −b you are x + b across and y up.", point("r₁", "x + b", "y")],
    ["(m² − 1) x² + (m² − 1) y² − 2 b (m² + 1) x + (m² − 1) b² = 0", "Multiply out. On the left you get x² + 2 b x + b² + y², and on the right m² times x² − 2 b x + b² + y². Take the left from the right and sort. The x² and the y² stand there with the same factor, m² − 1."],
    ["x² + y² − 2 x₀ x + b² = 0, with x₀ = b (m² + 1)/(m² − 1)", "Divide by that factor. The number in front of x gets the short name 2 x₀."],
    ["(x − x₀)² + y² = x₀² − b²", "The square of x − x₀ is x² − 2 x₀ x + x₀². So add x₀² on both sides, and take b² to the right.", "x² − 2 x₀ x is the beginning of a square. What is missing?"],
  ], "That is Pythagoras again: all points at one fixed distance from x₀. So the line of equal voltage is a circle around the point x₀, and its radius is the root of x₀² − b²."),
  work("Going deeper: one of the circles", ["Take m = 3, all the points that are three times as far from the wire at −b as from the wire at b. Where is this circle?", CIRCLES], [
    ["x₀ = b × (9 + 1) / (9 − 1) = 1.25 b", "Here m² is 9. So its middle is at 1.25 b, a little beyond the wire at b.", point("middle")],
    ["Radius = √(1.5625 b² − b²) = 0.75 b", "x₀² is 1.5625 b². Take away b², and 0.5625 b² is left. Its root is 0.75 b.", point("radius", "circle")],
    ["It crosses the line through the wires at b/2 and at 2b", "1.25 b − 0.75 b is b/2, and 1.25 b + 0.75 b is 2b.", point("+near", "+far")],
    ["At x = b/2 the distances are 3b/2 and b/2", "Check the first crossing. From −b to b/2 it is one and a half b. Three times as far, as it should be.", "How far is that point from each of the two wires?", point("near", "wires")],
    ["At x = 2b they are 3b and b", "Three times as far once more.", point("far", "wires")],
  ], "Make the circle metal, and do the same on the other side. Now you have the field of two thick round rods, for nothing. The wires that stand in for them lie closer together than the middles of the rods, at b and not at 1.25 b, because plus and minus pull each other to the sides that face."),
  work("Going deeper: a flat dipole", ["Now go far away from the two wires, so that b is small beside z. What becomes of ln(z + b) − ln(z − b)?"], [
    ["ln(1 + b/z) − ln(1 − b/z)", "Take z out of both brackets: z + b is z times 1 + b/z. The logarithm of a product is a sum, so ln z turns up twice, once with plus and once with minus, and cancels."],
    ["For a small s, ln(1 + s) is nearly s", "Because e^s is nearly 1 + s. Try it: ln 1.01 is 0.00995."],
    ["b/z − (−b/z) = 2b/z", "In the first logarithm s is b/z, in the second it is −b/z.", "What is s in each of the two?"],
    ["1/z = (x − i y)/r²", "To see the parts, multiply 1/z above and below by x − i y. Below that makes x² + y², which is r²."],
    ["The voltage goes as x/r²", "That is the ordinary part. Look along one direction, and x is always the same share of r. So along one direction it falls as 1/r."],
    ["x/r² = 1/(2R) means x² + y² = 2 R x", "Where is the voltage the same? Give x/r² a fixed value and call it 1/(2R). Then multiply both sides by 2 R r²."],
    ["(x − R)² + y² = R²", "Bring 2 R x to the left and add R² on both sides, as we did before. You have a circle again, with its middle at x = R and the radius R."],
  ], "The distance from its middle to the center of the sheet is R as well, so every one of these circles passes through the center. They all touch there. You can lay metal along any of them."),
  work("A rod in an even field", ["The third formula of our catalog is z − a²/z, with a fixed length a. Which metal does it fit?", MIRROR], [
    ["Far away: z − a²/z ≈ z", "When z is much longer than a, the second piece is as good as nothing. So the ordinary part is x, an even ramp. Far away there is an even field."],
    ["(x + i y)(x − i y) = x² + y² = r²", "Now look at the circle r = a. A number times its mirror number is its length squared.", point("z", "mirror")],
    ["On the circle a²/z = x − i y", "There r² is a², so z times x − i y is a². Divide by z.", point("mirror")],
    ["z − a²/z = (x + i y) − (x − i y) = 2 i y", "The x drops out, so only a part with i is left.", "Subtract it from z. What is left?", point("z", "mirror", "+difference")],
    ["U = 0 on the whole circle r = a", "The ordinary part is zero there, all the way around. The whole circle is at one voltage.", point("circle")],
  ], "So the circle may be the skin of a piece of metal. It is a metal rod of radius a lying across an even field, and you see its round end."),
  work("Going deeper: in front of the rod", ["We stay with the rod, z − a²/z. How strong is the field in front of it?"], [
    ["U = x − a² x/r²", "The ordinary part of z is x. For 1/z, multiply above and below by x − i y. That makes (x − i y)/r², with the ordinary part x/r². So far away U is x, the even field, and on the circle r = a it is zero."],
    ["Straight out along x: U = x − a²/x", "There y is 0 and r is x. So x/r² is 1/x."],
    ["The slope of −a²/x is a²/x²", "We know that 1/x has the slope −1/x². The two minus signs make a plus."],
    ["E = 1 + a²/x²", "Add the slope of x, which is 1. So the field is counted in units of the even field."],
    ["At the skin, x = a: E = 2", "There a²/x² is 1.", "How strong is it right at the skin of the rod?"],
  ], "So a long rod doubles the field at its front, however thin it is. The radius has dropped out. The round ball in “Pairs of charges” made it three times as strong."),
  work("Going deeper: what the rod catches", ["The part with i draws the field lines. Follow one of them in."], [
    ["W = y + a² y/r²", "The part with i of z is y. In 1/z it is −y/r², so in −a²/z the two minus signs make a plus, and it is a² y/r²."],
    ["Far away W is just y", "There a²/r² is as good as nothing. So W is the height at which the line comes in."],
    ["On the rod W is 2 y", "There r is a, so a²/r² is 1."],
    ["Along a field line W stays the same", "That is what a field line is here, a line of constant W. So a line that ends on the rod at height y has come in at twice that height.", "A line ends on the rod at height y. At what height did it come in?"],
  ], "So the rod catches every line from a strip twice as wide as itself. That is the doubled field once more, seen in another way."),
  graph("Lines around a rod", "The rod has radius 1 and lies across an even field, so you see its round end. One field line comes in from the left. Choose how high it starts. Only the upper left quarter is drawn, since the other three look the same.", "rodlines", "A low line bends toward the rod and ends on it, at half the height it came from. A line that starts at 2 just reaches the top. Any higher, and it is pulled down a little as it passes over, and then goes on its way."),
  number("For those who went deeper: a long metal rod, 1 cm in radius, lies across an even field of 800 volts per meter. How strong is the field straight in front of it, 2 cm from its middle?", 1000, "V/m", "It is 1 + a²/x² times the even field, with a = 1 and x = 2.", "1 + 1/4 = 1.25, and 1.25 × 800 = 1,000 V/m. At the skin it would be 1,600 V/m. Two rod widths away the rod is almost forgotten."),
  read("Only for flat problems",
    "Before we go on, see where the trick has its limit. It needs a flat problem. A sheet has two directions and a complex number has two parts, and that is why they fit together so well.",
    "For a real box or a needle in three directions you would want numbers with three parts that can still be multiplied and divided. It has been proved that there are none. So there is no such magic for them."),
  read("Any angle you like",
    "Now powers of z. A complex number has a length r and an angle θ. In the lesson on numbers that turn we saw that multiplying two of them multiplies the lengths and adds the angles. So z² has the length r² and the angle 2θ, z³ has r³ and 3θ, and any power z^p has the length r^p and the angle p θ. (The power p may be a fraction too. The square root of z has half the angle.)",
    POWER,
    "How far up does such an arrow reach, the green line in the sketch? Its length times the sine of its angle. So the part with i is",
    "W = r^p sin(p θ)",
    "Let us take this W as the voltage. We look for the lines along which it is zero, because there we can put metal."),
  work("Fit it to any corner", ["Two sheets of metal, both at 0 volts, are to meet at an angle α. Which power p do we need?", ANGLE], [
    ["W is zero along the line θ = 0", "The sine of 0 is 0, at every distance r. Lay the first sheet along this line.", point("first")],
    ["It is zero again where p θ reaches 180°", "An arrow at 180° points straight to the left and does not reach up at all. So its sine is 0 too. Lay the second sheet along this line.", "Turn on from θ = 0. At what angle is the sine zero again?", point("+second", "+α")],
    ["p = 180° / α", "The second line should lie at θ = α. So p α must be 180°.", point("α", "second")],
    ["The field goes as r^(p − 1)", "The field is the slope of the voltage. The slope of r² goes as r, that of r³ goes as r². Taking a slope always lowers the power by one. (That is the slope outward. For a step sideways you divide by its length r dθ, and that takes away one r as well.)"],
    ["A right angle: p = 180 / 90 = 2", "We are back at z². The field goes as r, and it dies away toward the corner, as we found before."],
  ], "That solves every corner at one stroke."),
  work("The edge of a plate", ["What about a plate that just ends? Let its edge lie at the center, and let the plate run from there to the right. You start on its upper face, at θ = 0, and go all the way around to its lower face. So the angle between its two sides is 360°.", EDGE], [
    ["p = 180 / 360 = ½", "The formula is the square root of z.", point("around", "plate")],
    ["The field goes as 1/√r", "p − 1 is −½, and r to the power −½ is 1/√r. Go 100 times closer to the edge, and the field is 10 times as strong. It grows without limit as you approach the edge."],
    ["√z = U + i W, so x + i y = (U + i W)²", "What do the lines of equal voltage look like there? Give the root its two parts, and square."],
    ["x = U² − W² and y = 2 U W", "The square of U + i W, sorted as before. The parts without i must agree, and so must the parts with i."],
    ["U = y / (2 W)", "On a line of equal voltage W is a fixed number. So hold W fixed and get rid of U, with the second line."],
    ["x = y² / (4 W²) − W²", "The square of y / (2 W) is y² / (4 W²). Then W² is taken away.", "Now put this U into the line for x. What do you get?", point("+lines", "+tip")],
  ], "These are parabolas, the blue lines in the sketch. The tip of each lies at x = −W², in front of the edge, and its two arms run back along the two faces of the plate. So they are wrapped around the edge of the plate one outside the other."),
  graph("Corners and edges", "Two sheets of metal meet at an angle. You walk away from where they meet, along the middle. Start with 90°, then open the angle to 180°, 270° and 360°.", "cornerfield", "Below 180° you are in a corner, and the field fades to nothing as you go in. The narrower the corner, the faster it fades. At 180° the metal is flat and the field even. Beyond that you are outside a bend, and the field shoots up close to the metal, most of all at the edge of a thin sheet, 360°. Fields hide from inside corners and crowd at outside edges. Real edges are a little rounded, so the field gets large there, but not infinite."),
  ask("You want to protect a small instrument from strong fields without closing it in completely. Where should you put it?", 1, [["At the edge of a metal plate", "The field is strongest there. Lines crowd at outside edges."], ["Deep in the inner corner of a bent metal plate", "Right. The field fades to zero as you go into the corner."], ["On a metal spike", "A spike is worse than an edge. The field gathers there from all sides."]]),
  read("Electrons that ring",
    "Now a case where the charges are free to move and we follow them. A plasma is a gas whose atoms have been split into electrons and heavy positive ions. The Sun is one, and so is the glow in a neon tube. On average it is neutral. What happens if you push all the electrons in one region a small distance s to the side?",
    "The ions are thousands of times heavier, so they stay. Picture two blocks of the same shape in the same place, one made of electrons and one of ions. Slide the block of electrons over by s. In most of it plus and minus still cancel. But on one side extra electrons stick out, and on the other bare ions are left. Two thin layers with opposite charge: it looks like a charged capacitor.",
    BLOCKS),
  work("How hard are they pulled back?", ["Say there are n electrons in each cubic meter. Each has a charge of size q and the mass m. The sketch shows a piece of the two layers.", LAYERS], [
    ["Charge of the uncovered layer: n q s on each square meter", "Cut out one square meter of the layer. It is s thick, so its volume is s. It holds n s electrons, each with the charge q.", point("layer", "s")],
    ["E = n q s / ε₀", "Between two flat layers with opposite charge the field is the charge on each square meter over ε₀. We found that with Gauss's law.", point("E")],
    ["The pull on each electron: q E", "The field reaches all through the region. It pulls every electron back toward the bare ions.", point("electron", "+pull")],
    ["m a = −(n q² / ε₀) s", "Mass times acceleration is force. Put in E, and there are two q now. The minus says that the pull points against the shift s.", point("pull")],
    ["a = −ω² s for a spring", "It is a spring. For a spring we know the acceleration. There ω is 2π times the number of swings in a second.", "The pull back is proportional to the distance. Does this look familiar?"],
    ["ω² = n q² / (ε₀ m)", "Divide our line by m and lay the two side by side. The number in front of s must be the same. So we can read it off."],
  ], "So the electrons do not just go home. They rush back, overshoot, and swing to and fro."),
  read("What sets the rhythm",
    "In words: the more tightly packed the electrons, the faster the whole crowd rings. Put in the charge and the mass of an electron, and it comes to about 9 √n swings in a second, with n counted per cubic meter. (The deeper part that comes next shows where the 9 comes from.)",
    "The shift s does not stand in the formula. So the size of the push does not matter, just as for a pendulum with small swings.",
    "Nor does it matter if some layers are pushed farther than others. Think of one flat layer of electrons that has been pushed over by s. On its way it has passed over n s ions for each square meter, and they are now behind it. By Gauss's law the field at any place depends only on how many electrons have crossed that place. So this layer feels the pull that belongs to its own s, whatever the others do, and each layer feels its own spring.",
    "We left one thing out. The electrons of a hot gas also fly about by themselves. That does little harm as long as the region that swings is much wider than the distance an electron flies in one swing. If it is not, the fast ones wander off and blur the rhythm."),
  work("Going deeper: where the 9 comes from", ["Put in the numbers for electrons: q = 1.6 × 10⁻¹⁹ C, m = 9.1 × 10⁻³¹ kg, and ε₀ = 8.85 × 10⁻¹². Only n stays open."], [
    ["q² = 2.56 × 10⁻³⁸", "1.6 × 1.6 is 2.56, and the powers of ten add up to −38."],
    ["ε₀ m = 8.05 × 10⁻⁴²", "8.85 × 9.1 is 80.5, and 10⁻¹² times 10⁻³¹ is 10⁻⁴³."],
    ["q² / (ε₀ m) = 3,180", "2.56 / 8.05 is 0.318, and 10⁻³⁸ over 10⁻⁴² is 10⁴."],
    ["ω = √(3,180 n) = 56.4 √n", "ω² is 3,180 times n. Take the root of both."],
    ["f = 56.4 √n / 6.28 = 9 √n", "ω is 2π times the number of swings in a second. So divide by 2π.", "How do you get from ω to the number of swings in a second?"],
  ], "So in swings per second it is about 9 √n."),
  ask("Why do the electrons in the plasma swing instead of just returning to their places?", 2, [["They bounce off the heavy ions that stayed behind", "Collisions would only spoil the rhythm. No bouncing is needed."], ["The push from outside keeps driving them to and fro", "One push at the start is enough. After that nothing outside acts."], ["They arrive back with speed, and their inertia carries them past", "Right. The electric pull is the spring and the electrons' own mass is the weight on it."]]),
  graph("A mirror in the sky", "High above us sunlight splits the thin air and makes a plasma, the ionosphere. A radio wave shakes its electrons. Set the number of electrons and the frequency of a station sending straight up.", "plasmaring", "Below the natural frequency the electrons can keep up with the wave and throw it back. They have time to shift until their own field cancels that of the wave, as in a piece of metal. Above it they are too slow, and the wave goes through. A shortwave station at 6 MHz bounces off and is heard far around the curve of the Earth. FM radio at 100 MHz, or a satellite at thousands, goes straight through."),
  number("In a year when the Sun is very active, a layer of the ionosphere above the tropics can have 4 × 10¹² electrons per cubic meter. At what frequency does it ring? Use f = 9 √n.", 18, "MHz", "√(4 × 10¹²) = 2 × 10⁶. One MHz is a million swings per second.", "9 × 2 × 10⁶ = 18 million per second, 18 MHz. Turned around, this is how the layers were first counted: send up higher and higher frequencies and see when the echo stops."),
  read("The same bell in metal",
    "The free electrons in a metal are a plasma too, with about 10²⁹ in each cubic meter. The root of that is 3.2 × 10¹⁴, and 9 times this is nearly 3 × 10¹⁵. So the formula gives more than 10¹⁵ swings per second, beyond visible light, which has 0.4 to 0.75 × 10¹⁵.",
    "So visible light is slower than the bell, and it is thrown back, like the shortwave station from the sky. That is one reason why metals shine. And light that shakes faster than the bell should go through. Some metals, such as sodium, really do become transparent far enough into the ultraviolet. (Why the change comes just at the frequency of the bell takes the full theory of light in matter. We work it out in the lesson “Light in dense matter”.)"),
  work("The bell rings in lumps", ["Quantum mechanics adds a twist. Something that swings with frequency ω can take up energy only in lumps of ħ ω, where ħ is Planck's constant divided by 2π. Since ω is 2π times f, this is the same as h f, with Planck's constant h = 6.63 × 10⁻³⁴. How large is a lump in aluminum?"], [
    ["n = 3 × 6.02 × 10²⁸ = 1.81 × 10²⁹", "There are 6.02 × 10²⁸ atoms in a cubic meter of aluminum, and each gives three electrons to the crowd."],
    ["f = 8.98 × √n = 3.82 × 10¹⁵", "The root is 4.25 × 10¹⁴. The 9 in our formula is really 8.98, and here we want to be a little more exact."],
    ["h f = 2.53 × 10⁻¹⁸ J", "6.63 × 10⁻³⁴ times 3.82 × 10¹⁵."],
    ["2.53 × 10⁻¹⁸ / (1.6 × 10⁻¹⁹) = 15.8 eV", "An electron volt, eV, is the energy an electron gets from 1 volt, and that is 1.6 × 10⁻¹⁹ joules. So for aluminum the formula gives lumps of 15.8 electron volts."],
    ["Measured: losses of about 15 eV, or 30, or 45", "Shoot electrons through a thin aluminum foil, and that is how much energy they have lost when they come out: one lump, two lumps, three.", "Fast electrons fly through a foil and set the bell ringing. How much energy can they lose?"],
  ], "So the electrons of the metal really do swing together, as one crowd."),
  read("Why muddy water stays muddy",
    "Fine clay stirred into fresh water can float for weeks. The grains are tiny, and each carries electric charge, so they push each other away and never clump. Such a mixture is called a colloid. Paint, ink and milk are others.",
    "But where a muddy river meets the sea, the clay clumps and sinks, and helps to build a delta. The sea is salty. What does salt do?"),
  read("A grain wrapped in a cloud",
    "Salt in water splits into positive and negative ions that wander freely. Take a grain with positive charge. (Clay is mostly negative. Then swap all the signs, and the story is the same.) Negative ions gather near it and positive ones stay away. The grain wraps itself in a cloud of opposite charge, and from outside it looks neutral.",
    CLOUDS,
    "With much salt the cloud is thin, as on the right. Then two grains can come so close that they stick, by the short-range pull that all atoms have for each other. So everything depends on one question: how thick is the cloud?"),
  read("How thick is the cloud?",
    "Why don't the ions fall right onto the grain and cancel it? Because heat keeps shaking them loose. Two effects fight: the electric pull and the jiggling.",
    "For that contest we have Boltzmann's rule. It says that places which cost energy are rare: the number falls as e to the power of minus the cost over k T. Here k is Boltzmann's constant and T the temperature, so k T measures the energy of the jiggling. And the cost? A charge q at a place with the voltage V has the energy q V. So the number of ions of charge q in a cubic meter is",
    "n = n₀ e^(−q V / k T)",
    "with n₀ the number far away, where V is zero.",
    "Salt brings as many positive ions as negative ones. So far from the grain there are n₀ of each in a cubic meter, and their charges cancel. Closer in we have to count."),
  work("Count the ions near the grain", ["We stand near a positive grain, where V is plus. To see what happens, let V be so small that q V is a tenth of k T. That is about 2.5 thousandths of a volt."], [
    ["Positive ions: e^(−0.1) = 0.905 times n₀", "For them the place costs energy, so they are rarer here."],
    ["Negative ions: e^(+0.1) = 1.105 times n₀", "Their charge is −q, so the power changes its sign. For them this is a cheap place.", "What changes in the formula for an ion with the charge −q?"],
    ["e^(−q V / k T) is nearly 1 − q V / k T", "0.905 is nearly 1 − 0.1, and 1.105 is nearly 1 + 0.1. It is the rule for small powers of e. So near a positive grain the positive ions are fewer by the share q V / k T, and the negative ones are more by the same share."],
    ["ρ = q n₀ (1 − q V / k T) − q n₀ (1 + q V / k T)", "The net charge in a cubic meter, written ρ, is the positive ions minus the negative ones, each times its charge."],
    ["The ones cancel", "q n₀ × 1 stands there once with a plus and once with a minus. That is the salt far away, which is neutral. The two shares both have a minus, so they add up."],
    ["ρ = −2 n₀ q² V / (k T)", "This is what is left: twice n₀ times q times the share q V / k T."],
  ], "The cloud is negative where V is positive, and it is thickest where V is largest. (All this is for small V, which means well under k T / q, about 25 thousandths of a volt at room temperature. Right at a strongly charged grain that may fail, but farther out it holds.)"),
  work("Close the circle", ["The voltage decides where the charge is. But this charge itself bends the voltage, by Gauss's law. So there are two rules for two unknowns, V and ρ, and we can put one into the other. Say the grain is much larger than the cloud is thick, so that its surface looks flat and only the distance x from it matters."], [
    ["d²V/dx² = −ρ / ε", "This is ∇²φ = −ρ / ε₀ from the last lesson, Poisson's equation. Where there is charge, the bends do not add up to zero. Here only the bend along x is left, and so we write d and not ∂. And ε stands in the place of ε₀: in water it is about 80 times as large, because the water molecules turn their ends toward each charge and hide most of it."],
    ["−ρ / ε = 2 n₀ q² V / (ε k T)", "Put in the ρ that we found. Two minus signs make a plus.", "Put in the ρ from the last screen. What becomes of the minus?"],
    ["d²V/dx² = V / D², with D² = ε k T / (2 n₀ q²)", "In front of V stands one fixed number. We call it 1/D². On the left are volts for each square meter, so D² is in square meters, and D is a length."],
  ], "The two together say one thing: the bend of the curve is proportional to the curve itself."),
  work("A curve that bends like itself", ["Which curve has a bend proportional to itself, and fades far away?", FADES], [
    ["e^(−x / D) has the slope −1/D times itself", "Go on by a small step dx, and the curve is multiplied by e^(−dx/D), nearly 1 − dx/D. So it loses the share dx/D of itself. Divide by the step.", point("falls")],
    ["Its bend is 1/D² times itself", "Take the slope of the slope, and the factor −1/D comes in once more. Minus times minus is plus."],
    ["e^(+x / D) has the same bend, but it grows", "It would be larger and larger the farther you go from the grain. A real voltage fades out there. So we throw this one out.", "A plus in the power would give the same bend. Why can it not be our curve?", point("+grows")],
    ["V = V₀ e^(−x / D)", "The falling exponential. At x = 0 the power of e is 1, so V₀ is the voltage of the grain itself.", point("falls")],
    ["At x = D 37% is left, at 2 D 14%, at 3 D 5%", "The powers e⁻¹, e⁻² and e⁻³.", point("+marks", "falls", "tick D", "tick 2 D", "tick 3 D")],
  ], "In words: the voltage shrinks by the same share in each equal step, and D, called the Debye length, is the thickness of the cloud. The formula for D² tells you what changes it. n₀ stands below the line, so more salt makes it thinner. T stands above, so more heat shakes the ions farther out. (In water you hardly notice that, because ε falls as water warms, and the two nearly cancel.)"),
  work("Going deeper: how long is D?", ["Let us put in numbers, for a glass of salt water, with about 6 grams of table salt in a liter, at 25 °C. That is 100 mmol per liter, or 100 moles in a cubic meter."], [
    ["n₀ = 100 × 6.02 × 10²³ = 6.0 × 10²⁵", "A mole is 6.02 × 10²³ pieces. So there are that many ions of each kind in a cubic meter."],
    ["ε = 80 × 8.85 × 10⁻¹² = 7.1 × 10⁻¹⁰", "Eighty times ε₀, because we are in water."],
    ["k T = 1.38 × 10⁻²³ × 298 = 4.1 × 10⁻²¹ J", "25 °C is 298 kelvin."],
    ["Top: ε k T = 2.9 × 10⁻³⁰", "7.1 × 4.1 is 29."],
    ["Bottom: 2 n₀ q² = 3.1 × 10⁻¹²", "2 × 6.0 × 10²⁵ × 2.56 × 10⁻³⁸."],
    ["D² = 9.4 × 10⁻¹⁹, so D = 9.7 × 10⁻¹⁰ m", "Divide, and take the root."],
  ], "The cloud is about 1 nanometer thick, a few molecules of water."),
  work("The voltage of the grain itself", ["What about V₀, the voltage of the grain itself? It is not given to us. What we may know is σ, the charge on each square meter of its surface.", SURFACE], [
    ["The field at its surface is V₀ / D", "The field is the slope of the curve, downhill. At the surface the slope of V₀ e^(−x / D) is V₀ / D. Go straight on with this slope, along the dotted line, and the voltage would be gone at the distance D.", point("+slope", "tick V₀", "tick D")],
    ["By Gauss's law it is also σ / ε", "As at the skin of a piece of metal, with ε for water. All the field goes out into the water."],
    ["V₀ = σ D / ε", "The two must be the same. Multiply both by D.", "Two expressions for one field. What is V₀?"],
    ["A capacitor has V = σ d / ε₀", "Compare it with two metal plates, a gap d apart, from the last lesson. It is the same line, with D for the gap.", point("slope", "tick D")],
  ], "That is just a capacitor with a gap D. The grain is one plate, and the cloud is the other. The charges and the field have been found together, though we never knew beforehand where the charges were."),
  graph("Add salt", "This is the voltage in the water next to a charged grain, whose own charge stays the same. Add salt and watch how far its influence reaches. Sea water would be about 600 on this scale, off the end of the slider.", "saltcloud", "With almost no salt the grain is felt 10 nanometers and more away. With 100 the cloud is only 1 nanometer thick, a few molecules of water. The electric push now begins too late to keep two grains apart. Yet the field right at the grain has not become weaker. It only reaches less far, so the voltage at the surface is lower too."),
  number("In slightly salty water the cloud around a grain is 3 nm thick. You make the water 4 times as salty. How thick is it now?", 1.5, "nm", "D² goes as 1 / n₀. So D goes as one over the square root of the salt.", "√4 = 2, so half as thick: 1.5 nm."),
  ask("A protein is a long, bendy chain of atoms. Often charges of one kind sit all along it. In water with little salt such chains stay stretched out and apart. What happens if you add a lot of salt?", 1, [["Nothing, since the charges on the chain are still there", "They are, but each now hides in a thin cloud of opposite ions. How far does its push still reach?"], ["The chains can curl up, come close and clump together", "Right. The parts no longer feel each other's charge from far away, so other, short-range pulls take over, and the protein can drop out of the water. (That is only part of the story. A lot of salt also competes with the protein for water, and a little salt can even help some proteins to dissolve.) Tofu makers do something like it when they add mineral salts to soy milk. In life it goes on all the time: a cell keeps its salt within narrow limits, and much depends on it."], ["The chains stretch out even more", "That would need a stronger push between their charges. Salt screens it."]]),
  read("A fence of wires",
    "Last trick. Stretch many parallel wires side by side, a distance a apart, and charge them all alike. Far away it must look like an even sheet, with an even field. Close by it is lumpy, strong near a wire and weak between two. How far do you have to go before the lumps are gone?",
    FENCE,
    "The purple lines show the field. Let x run along the fence, from wire to wire, and let z be the height above it. (We are done with complex numbers, so z is an ordinary direction again.) The field is an even one with a ripple on top of it. The ripple is what we want to follow, as z grows."),
  work("Write the ripple as a wave", ["The pattern repeats from wire to wire. In the lesson on harmonics we saw that any repeating pattern is a sum of simple waves. So write the ripple as waves along x that fit the spacing, and begin with the longest one.", RIPPLE], [
    ["cos(2π x / a)", "Above the wire at x = 0 it is 1. Halfway to the next wire it is −1. At x = a it has gone once around and is 1 again. So it repeats from wire to wire, as it should.", point("ripple", "wires")],
    ["V = F(z) cos(2π x / a)", "How strong is it? That may depend on the height z, in a way that we do not know yet. So give it an unknown strength F that depends on the height z.", point("+F")],
    ["Along x it bends by −(2π / a)² times itself", "Take the slope of a cosine twice, and it comes back upside down. Each time the factor 2π / a comes out in front.", point("ripple")],
    ["Along the wires it does not bend at all", "Nothing changes in that direction."],
    ["So F must bend by +(2π / a)² times itself", "Between the wires and above them the space is empty, and Laplace says that the bends must add to zero. Only the bend along z is left to make up for the one along x.", "What must the bend along z be, so that all of them add up to zero?"],
    ["F = F₀ e^(−2π z / a)", "Again that is an exponential, as in the salt water, with a / 2π in the place of D. And again we take the falling one, because far away the ripple must be gone."],
  ], "So nothing has to weaken the ripple. In empty space a wave along x cannot keep its strength as you go up. The bends would not add to zero."),
  work("How fast does it fade?", ["Now put in some heights, counted in spacings from wire to wire. In the sketch each black dot is a place above the fence, with a line to its nearest wire.", NEAREST], [
    ["At half a spacing: e^(−π) = 1/23", "The power is −2π × ½.", point("close")],
    ["At one spacing, z = a: e^(−2π) = 1/535", "In words: for every wire spacing you move away, the ripple shrinks by a factor e^(2π), which is 535."],
    ["Finer waves, 2, 3 or n ripples to each spacing, fade as e^(−2π n z / a)", "The pattern also holds finer waves. They bend more sharply, n × 2π / a in the place of 2π / a, and so they fade faster still.", "The pattern also has finer waves in it. Do they fade faster or more slowly?"],
    ["With n = 2: 535 × 535, more than 280,000 for each spacing", "The wave with two ripples to each spacing loses the factor 535 twice."],
  ], "What remains is the even field. It has no bend in any direction, so nothing makes it fade. You can see the reason in the sketch, too. Half a spacing above the fence it matters whether you stand over a wire, the orange line, or over a gap, the blue one. From far off, the nearest wires are all at nearly the same distance, and it no longer matters."),
  graph("Step back from the fence", "You move along the fence at a fixed height. There is a wire at each whole number. Change the height.", "wirefence", "At a tenth of the spacing the field is over three times the average above a wire, and a third of it between two. At half a spacing the ripple is still 9 percent up and down. At one spacing it is less than half a percent. From there on you cannot tell a charged fence from a charged sheet."),
  read("Does a mesh screen like a wall?",
    "So a fence can stand in for a solid sheet. Old radio tubes used that. A grid of wires sets the voltage in its place almost like a plate would, and yet electrons can fly through between the wires.",
    "Now bend the fence into a cage and put it in a field from outside.",
    CAGE,
    "Is the inside free of field? The ripples are gone a few hole-widths in. But something else is left. The metal of thin wires covers only a small part of the wall, so it cannot quite hold the whole wall at one voltage. A weak, even field leaks through, the orange arrows, and it does not fade as you step away from the mesh. Why should it? The ripples had to fade because they bend. An even field has no bend."),
  read("How much leaks in?",
    "For a cage 20 cm across, made of parallel wires 1 mm thick and 1 cm apart, about 3.5 percent of the outside field gets in. Halve the spacing, and it is under 1 percent. Thicker wires help as well.",
    "Where does the leak come from? To keep the outside field out, the wires must carry charge. But a thin wire with charge on it is at a different voltage from the gaps beside it, because the field close to a thin wire is so strong. So the wall is only nearly at one voltage. The finer the mesh and the thicker the wires, the smaller the difference, and the less leaks in. (The deeper part that comes next works out both numbers.)",
    "For many years the leak was often overlooked, because the ripples die away so beautifully. A careful calculation was published as late as 2015. Old problems can still hold surprises."),
  work("Going deeper: the voltage of a fence", ["How far is a wall of wires from being at one voltage? Complex numbers can tell us. A plus wire is −ln of something, and it sits where that something is zero. So for a whole fence we want a formula that is zero at 0, a, 2a and so on, and −a, −2a too. (Here z is x + i y once more, x along the fence and y up.) The orange curve in the sketch will be the voltage straight above one wire.", STAND_OFF], [
    ["f = e^(iπ z/a) − e^(−iπ z/a)", "At z = 0 both pieces are 1, so f is 0. At z = a the one has turned half a circle forward and the other half a circle back. Both are −1, and f is 0 again. So it goes on from wire to wire."],
    ["U = −ln(length of f)", "The ordinary part of −ln f. This is the voltage of the fence, one plus wire at each zero.", point("voltage")],
    ["High up, the length of f is e^(π y/a)", "Put in z = x + i y. Since i × i y is −y, the first piece has the length e^(−π y/a) and the second e^(π y/a). High up only the second counts."],
    ["So high up U = −π y/a", "The logarithm gives back the power. This is the even field, π/a in our units, and it runs downhill away from the fence. Follow this ramp back down to y = 0, along the dotted line, and it arrives at 0. That is the voltage a smooth sheet would have.", "What is the logarithm of a power of e?", point("+ramp", "voltage")],
    ["At the skin of a wire the length of f is 2π w/a", "Let w be the radius of a wire. Close to z = 0 we may write 1 + s for e^s. Then f is (1 + iπ z/a) − (1 − iπ z/a), which is 2 iπ z/a, and at the skin z has the length w."],
    ["So a wire is at U = ln(a/(2π w))", "−ln of a number is ln of one over it. The smooth sheet would be at 0. So a plus wire lies higher than the wall as a whole, by this much, the purple line.", point("+skin", "voltage", "ramp")],
    ["Too high by δ × σ/ε₀, with δ = a/(2π) × ln(a/(2π w))", "Now for any charge. σ is the charge on each square meter of the wall, and by Gauss's law σ/ε₀ is the field above and the field below together, here 2π/a. Multiply this by δ, and you have the logarithm again."],
  ], "So the wires stand off from their own wall by a voltage. It is as if there were a gap of the width δ in between, with the field σ/ε₀ in it."),
  work("Going deeper: the leak in numbers", ["Now the cage. It is round, 20 cm across, so its radius is R = 100 mm. The wires are 1 mm thick, so w = 0.5 mm, and a = 10 mm. All the wires are joined, at one voltage. Call it 0. Outside there is an even field E₀."], [
    ["2π w = 3.14 mm, and ln(10/3.14) = 1.158", "First the logarithm in δ."],
    ["δ = 10/6.28 × 1.158 = 1.84 mm", "The spacing over 2π, times the logarithm."],
    ["At the front of the cage σ/ε₀ is 2 E₀", "A perfect cage is like a metal rod across the field, and we found that a rod doubles the field at its front. Inside there is almost none. So the charge has to make the whole step from 0 to 2 E₀."],
    ["The wall is off by 2 E₀ δ at the front, and by as much the other way at the back", "The wires are at 0, so the wall as a whole is not. At the front the charge is of one sign, at the back of the other.", "The charge at the back has the other sign. What does that do to the voltage of the wall?"],
    ["Field inside = 4 E₀ δ / (2R) = 2 E₀ δ / R", "From front to back the voltage differs by 4 E₀ δ, over the distance 2R. In between, the charge on the wall goes in step with the distance from the middle, and so does the voltage of the wall. An even field fits that, and we know that only one field can."],
    ["2 × 1.84 / 100 = 3.7 percent", "In parts of E₀. It is a little less, for the wires need not carry the charge for the part of the field that they let in. Take 3.5 percent off the 3.7, and 3.55 is left."],
    ["Half the spacing: δ = 5/6.28 × 0.465 = 0.37 mm, and 0.7 percent leaks in", "Now ln(5/3.14) is 0.465. The spacing in front is halved, and the logarithm shrinks as well. That is why the leak falls to a fifth and not only to a half.", "What does halving a do to δ?"],
  ], "Thicker wires make the logarithm smaller. With wires of 2 mm in place of 1 mm, but the old spacing, only about 1.5 percent gets in. And you see why the leak was easy to miss. It does not come from the lumps close to the mesh, but from the voltage of the wall as a whole."),
  ask("You want a cage of wire mesh to keep steady electric fields from an instrument. Which one do you build?", 0, [["Holes small compared with the cage, sturdy wires, and the instrument not right at the mesh", "Right. Distance from the mesh takes care of the ripples. Small holes and thick wires keep down the even field that leaks through."], ["Large holes, but with the instrument in the middle, far from the mesh", "That cures the ripples. But the weak even field that leaks in does not fade with distance, and it grows with the size of the holes."], ["The holes must be as small as atoms, or it is useless", "Holes of a few millimeters already keep out nearly all of it. What counts is their size compared with the cage."]]),
], [
  "Metal rearranges its charge, so charges and field must be found together.",
  "In empty space the voltage is everywhere the average of its surroundings. A computer can use that, and an answer that fits all the edges is the only one.",
  "Any smooth formula in x + i y solves some flat problem. One part is the voltage, the other draws the field lines.",
  "Fields are weak in inside corners and strong at outside edges.",
  "The electrons of a plasma swing together, with ω² = n q² / (ε₀ m). Slower radio waves are thrown back.",
  "In salt water a charge wraps itself in a cloud of thickness D. More salt, thinner cloud, and grains clump.",
  "The ripples of a wire grid die away as e^(−2π z / a). A mesh screens almost like a sheet, but a weak even field leaks through.",
  "What comes next: how much work it takes to put charges in their places, and where that energy is kept.",
]);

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
  kind: "free", shows: "The path of a particle through two lenses", rough: "Not to scale: 1 mm up is as long as 25 cm along.",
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
  alt: "Two wires seen from their ends: a minus wire at −b and a plus wire at b, on a horizontal line. You are up on the right. The line r₁ leads to you from the wire at −b, the shorter line r₂ from the wire at b. You are y above the horizontal line, and x + b to the right of the wire at −b.",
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
  alt: "Two arrows from one point. The arrow z has the length r and makes the angle θ with the horizontal line. The arrow z to the power p is longer and makes the angle p θ, here twice as large. A dotted line leads from its tip straight down to the horizontal line. Its length is W, how far up the arrow reaches.",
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
  kind: "pair", names: ["A little salt", "A lot of salt"],
  alt: "Two grains with the same plus charge in water, each in a cloud of minus ions. On the left, with a little salt, the cloud reaches far out. On the right, with a lot of salt, it is a thin skin around the grain. Farther out there are as many plus ions as minus ions, few on the left and many on the right.",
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
  alt: "A graph of the voltage U against the height y above a wire of the fence. The curve starts high, at the skin of the wire. It falls steeply at first, and from half a spacing on it is a straight ramp. A dotted line carries this ramp on to y = 0. There it arrives at zero. A vertical line at the skin shows how far above zero the curve begins.",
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

export const LESSON = lesson("finding-fields", "Tricks for finding fields", "How do you solve a problem when the charges won't stay put?", "Let a computer average its way to a field, draw fields with complex numbers, and meet electrons that ring like a bell, charge that hides in salt water, and a wire fence that works almost like a wall.", 180, [
  read("The real difficulty",
    "If somebody tells you where all the charges are, finding the field is just a matter of adding up pushes. The trouble is that in most real problems nobody can tell you. The charges in a piece of metal move around until they're in balance, so to find the field you need to know where they went, and where they went depends on the field. It seems you need the answer before you can start.",
    "In the last lesson we got out of this with a clever guess. The charge on a metal plate or a metal ball acts just like a second charge sitting behind the surface, like your reflection in a mirror, and once you know that, you're back to adding. But that only works for a few simple shapes. What do you do with a metal box, or a gas full of loose electrons, or a glass of salt water?"),
  read("A bag of tricks",
    "Nobody has found one method that handles everything. What we have is a collection of tricks, and a good part of the skill is knowing which one to reach for. In this lesson we'll add three of them to the guessing we already know.",
    "The first is to let a computer grind out the numbers. The second goes backward: you start with formulas that are guaranteed to be fields, and then look for the piece of metal each one fits. The third is to follow the charges themselves, work out how they move, and solve for the charges and the field together. We'll do that for a hot gas and for salt water, and finish with a fence of wires that behaves almost like a solid wall."),
  read("The rule for empty space",
    "All of these tricks rest on one fact about the voltage in places where there's no charge. We called the voltage φ in the last lesson, but from here on we'll write V, as most people do.",
    "Field lines start and end only on charges. So in an empty spot, whatever field goes in must come out again. And since the field is just the slope of the voltage, pointing downhill, the slope can't have any outflow there either. That's what we wrote as ∇²φ = 0, where ∇² means “take the slope, then ask how much of it flows out.”",
    "To count the outflow, put a tiny box around the spot and imagine the slope as flowing water. Along x, it comes in through the left side and leaves through the right. If the slope is bigger on the right than on the left, as in the drawing, more comes out than went in. So the outflow along x is the amount by which the slope grows, and we write that as ∂²V/∂x².",
    BOX,
    "The same goes for y and z. In empty space the three outflows have to add up to zero, and that's Laplace's equation:",
    "∂²V/∂x² + ∂²V/∂y² + ∂²V/∂z² = 0"),
  read("The shape of a saddle",
    "What does an equation like that look like? Think of V as the height of a landscape, and walk across it along x. If you go through a dip, the ground first falls and then rises, so its slope goes from minus to plus. It has grown, and ∂²V/∂x² is positive. Over a bump it's the other way around, and ∂²V/∂x² is negative. On an even ramp the slope never changes, so you get zero. In other words, ∂²V/∂x² tells you how the ground bends.",
    "Now Laplace's equation says something you can picture: the bends in the three directions add up to zero. If the bend is 3 along x and 1 along y, it has to be −4 along z. Wherever the voltage curves up like a dip in one direction, it must curve down like a bump in another. That's the shape of a saddle.",
    SADDLE,
    "Go along the horse's back, on the orange line, and you pass through a dip. Go across the horse, on the blue line, and you climb over a bump."),
  work("Bends and neighbors", ["There's another way to say the same thing, and it turns out to be the useful one. A bend compares a point with the average of its two neighbors. We saw that in the lesson on fields, but let's check it with three numbers, and then use it in all three directions.", HEIGHTS], [
    ["Three heights in a row: 10, 16, 18", "They're one step apart along x. You climb 6 on the first step and only 2 on the second.", point("10", "16", "18")],
    ["Bend: 2 − 6 = −4", "The bend is how much the slope changes from one step to the next. It's negative, so we're going over a bump.", point("6", "2")],
    ["Average of the two neighbors: (10 + 18) / 2 = 14", "The middle one is 16, so on average its neighbors are 2 lower.", "How does the middle one compare with its two neighbors?", point("+average", "16")],
    ["Neighbors' average − middle = half the bend", "Here −2 is half of −4, and it works for any heights. The bend is (V₃ − V₂) − (V₂ − V₁), or V₁ + V₃ − 2 V₂, and half of that is the average of V₁ and V₃ minus V₂.", point("average", "16")],
    ["Do this along x, along y and along z", "In empty space the three bends add up to zero, so these three differences do too. If the neighbors on one line are too high, the ones on the other lines must be too low by the same amount. (The steps have to be so small that the bend hardly changes from one point to the next.)"],
    ["V = the average of all six neighbors", "The three differences cancel, so when you average all six neighbors, you get exactly V."],
  ], "So this is what empty space does to a voltage: at every point, it's the average of the voltages all around it."),
  read("A rule that a computer can use",
    "Averaging is something a computer does very well, so let's put it to work. You know the voltages on the metal, and those stay fixed. Fill the space in between with a fine grid of points and give each one a voltage, any voltage you like. Then go through the points and replace each value by the average of its neighbors. Do it again, and again, until the numbers stop changing.",
    "When they stop, you have the answer. Every point is now the average of its neighbors, which is the rule for empty space, and the metal has had the right voltages all along.",
    "But why should they ever stop? Look at the errors, meaning how far each value is from the true one. The true values are already averages, so each round simply replaces an error by the average of the errors around it. An average can't be bigger than the biggest number that went into it, so the worst error on the grid can never get any worse. And on the metal the error is always zero. Those zeros keep getting mixed in from the edges, round after round, and in the end they pull every error down to nothing.",
    "The metal can have any shape at all. The price you pay is that you end up with a table of numbers for one particular case, and a table doesn't tell you why things came out as they did."),
  work("Two rounds by hand", ["Let's be the computer for a moment. Take two wide plates, 10 mm apart, with the left one at 0 volts and the right one at 100. We'll use nine points between them, 1 mm apart. The plates are so wide that nothing changes if you move up, down or sideways, so only the left and right neighbors matter. We'll guess 0 volts everywhere and work from left to right.", ROUNDS], [
    ["Round one, point 9: (0 + 100) / 2 = 50", "All the other points have a zero on both sides, so they stay at 0. Only the last one has the 100-volt plate next to it.", "Which point is the first to notice the right plate?", point("+round 1", "right plate")],
    ["Round two: point 8 gets (0 + 50) / 2 = 25, and point 9 gets (25 + 100) / 2 = 62.5", "The news of the plate has moved one point farther in. Point 9 goes last, so it already uses the new value of point 8.", point("+round 2", "right plate")],
    ["After very many rounds: 10, 20, 30 and so on up to 90", "These no longer change. Point 5, for example, should be the average of its neighbors, and (40 + 60) / 2 is indeed 50.", point("+end")],
  ], "The voltage ends up climbing by the same 10 volts at every step, in a straight line. Since the field is the slope of the voltage, it's equally strong everywhere between the plates."),
  graph("Watch it settle", "Here are the same two plates. The computer starts out knowing nothing and guesses 0 volts for every point. Add rounds of averaging and watch the curve.", "relaxing", "At first only the points next to the right plate notice it. Then the news creeps inward, round by round, until the curve settles on a straight line, which is the even field between two plates. The last few volts take the longest. With a million points this would be terribly slow, so real programs have faster ways to spread the news, but the idea is the same."),
  read("Work one through: a trough with a lid",
    "We knew the answer for two plates before we started, so let's try something we don't know. A long metal trough is held at 0 volts. Above it is a flat lid at 100 volts, which doesn't quite touch the trough, because if it did, they'd be one piece of metal with one voltage. What's the voltage inside?",
    "The trough looks the same all along its length, so the voltage doesn't change in that direction. That means we can cut straight across it and work on a flat picture, like the front end in the drawing.",
    TROUGH,
    "Put a grid over the cut, three squares wide and two squares high. It's so coarse that only two crossings, A and B, are inside. Each has four neighbors: the lid above at 100, the floor below at 0, a side wall at 0, and the other point."),
  work("Three rounds with two points", ["We'll guess 0 for both. In each round we do A first and then B.", GRID], [
    ["Round one, A: (100 + 0 + 0 + 0) / 4 = 25", "That's the lid, the floor, the wall, and B, which is still at 0.", point("A", "lid", "floor", "walls", "+A1")],
    ["B: (100 + 0 + 0 + 25) / 4 = 31.25", "B comes second, so it already uses the new A.", point("B", "A1", "lid", "floor", "walls", "+B1")],
    ["Round two, A: (100 + 31.25) / 4 = 32.8", "Now A gets to use the new B. The floor and wall only add zeros, so we'll stop writing them.", point("A", "B1", "lid", "+A2")],
    ["B: (100 + 32.8) / 4 = 33.2", "B rose by 31 volts in the first round and by only 2 in this one, so we must be getting close.", point("B", "A2", "lid", "+B2")],
    ["Round three, A: (100 + 33.2) / 4 = 33.3", "And B comes out as (100 + 33.3) / 4, which is also 33.3.", point("A", "B", "lid", "+A3", "+B3")],
  ], "Another round doesn't change anything we can see, so it has settled, with both points at 33.3 volts."),
  work("Can we trust it?", ["With only two points we can check the result with a bit of algebra. The left and right halves of the trough are alike, so in the end A and B must have the same voltage. Call it V."], [
    ["V = (100 + V) / 4", "This is the averaging rule for A. The lid gives 100, the floor and wall give 0, and its neighbor B has the voltage V too."],
    ["4 V = 100 + V", "Multiply both sides by 4 to get rid of the fraction."],
    ["3 V = 100", "Subtract V from both sides.", "V is on both sides. How do you get it onto one?"],
    ["V = 33.3", "So the averaging really was heading for the right number."],
    ["With a very fine grid: 34.3", "But 33.3 is only right for our coarse grid. Real space has points everywhere, and we used two. If a computer does the same thing with thousands of points, it gets 34.3 volts at the same place."],
  ], "So with just two points and a few minutes of work, we were only 1 volt off."),
  number("On a flat grid, one point in empty space has four neighbors at 100, 40, 20 and 0 volts. What voltage does the averaging rule give it?", 40, "V", "Add the four and divide by four. The one at 0 volts counts too.", "160 / 4 = 40 V. Then its neighbors get their turn, and you keep going around the grid until the numbers settle."),
  ask("A computer's table, or a lucky guess, fits the voltage on every piece of metal and obeys the averaging rule in between. Could the true field still be a different one?", 2, [["Yes, there may be several fields for the same metal", "Suppose there were two, and subtract one from the other. The difference is zero on all the metal, and everywhere in between it's the average of its surroundings. Could it have a hill anywhere?"], ["Yes, a guess can never be trusted", "It doesn't matter how you found it. All that matters is whether it passes both tests."], ["No, only one field passes both tests", "Right. Subtract two answers and the difference is zero on all the metal. In between it can't have a peak or a pit, because the top of a peak is higher than the average around it. So the difference is zero everywhere, and the two answers were the same one."]]),
  read("Complex numbers draw fields",
    "That last point is worth holding on to: if something fits, it's the answer, no matter where you got it. So we're free to collect fields first and ask what they're good for afterward. And there's a wonderful source of them.",
    "It works for things that are long and look the same all along their length, like wires, rods, or our trough. Nothing changes in that direction, so only x and y are left, and the rule for empty space is short: the bend along x and the bend along y have to cancel.",
    "Now take the complex number z = x + i y, where i² = −1. In the lesson “Numbers that turn” we drew it as a point on a sheet of paper, x across and y up. (So for now, z isn't a third direction in space.) Pick almost any smooth formula with z in it, such as z² or 1/z, and call it f(z). At every point of the sheet it gives you a number.",
    "How does that number bend as you move across the sheet? We'll start with its slopes, and the bends will follow."),
  work("One small step, two ways", ["Take f = z² and stand at z = 3. We'll take a step of 0.01 along x, then go back and take a step of 0.01 along y, and see how much f changes each time.", STEPS], [
    ["Along x: z = 3.01, and z² = 9.0601", "Before the step it was 9, so it changed by 0.06, plus a tiny bit we can ignore. Divided by the step of 0.01, that's a slope of 6.", point("left.right", "+right.right")],
    ["Along y: z = 3 + 0.01 i", "Going up on the sheet means adding i times the length of the step.", point("left.up")],
    ["z² = 9 + 0.06 i − 0.0001", "Multiply out the square: 9, then twice 3 × 0.01 i, and then 0.0001 i², where i² is −1.", point("+right.up")],
    ["The slope along y is 6 i", "The change is 0.06 i, again ignoring a tiny bit, and we divide by the same 0.01. It's the slope we had before, with an i in front.", "Compare the two changes, 0.06 and 0.06 i. What is new?", point("right.right", "right.up")],
    ["For any small step dz: f changes by the slope times dz", "This holds whichever direction dz points. For z² you can see it, because (z + dz)² is z² + 2 z dz plus a tiny bit, so the slope is 2 z. Every smooth formula in z works like that."],
    ["For any f(z): the slope along y is i times the slope along x", "A step dy along y is the step dz = i dy, so f changes by i times as much as it does for the same step along x.", point("left.up", "right.up")],
  ], "So every time you take a slope along y instead of along x, you pick up a factor of i. That little i is going to do all the work."),
  work("Take the slope twice", ["A bend is the slope of the slope, so now we just do it a second time, for any smooth f(z)."], [
    ["Along x, once: f′", "This is shorthand for the slope along x. For z² it's 2 z, which is the 6 we found at z = 3."],
    ["Along x, twice: f″", "The slope of the slope, also called the second derivative."],
    ["Along y, once: i f′", "This is what we just found."],
    ["Along y, twice: i × i f″ = −f″", "The slope f′ is a formula in z as well, so taking its slope along y brings in another i. And i times i is −1.", "What happens when you take the slope along y once more?"],
    ["f″ − f″ = 0", "Add the bend along x to the bend along y and they cancel, which is Laplace's equation."],
    ["For z²: 2 − 2 = 0", "The slope of 2 z is 2, so z² bends by 2 along x and by −2 along y."],
  ], "Notice that it never mattered which formula we had. Every smooth formula in z obeys the rule for empty space, simply because i² = −1."),
  read("Two voltages from every formula",
    "A voltage is an ordinary number, though, and f(z) is a complex one. So split it into its two parts and write f = U + i W. At each point of the sheet, U and W are both ordinary numbers.",
    "We know the bends of f add up to zero. But a complex number is only zero if both of its parts are, so the bends of U must add up to zero on their own, and so must the bends of W. That means each formula gives us two voltages that are possible in empty space.",
    "This is a backward way to do physics, because the answer comes first. Any smooth formula in z describes the field of some arrangement of charged metal, and our job is to find out which one. (The one thing to stay away from is a spot where the formula blows up, as 1/z does at z = 0. That spot isn't empty, because there's a charge sitting there.)"),
  work("The simplest that is not dull", ["The formula f = z gives U = x, an even slope, and that's the field between two flat plates. We've had enough of that one, so let's see what we get from z²."], [
    ["(x + i y)² = x² + i x y + i x y + i² y²", "Multiply each piece of the first bracket by each piece of the second."],
    ["z² = (x + i y)² = (x² − y²) + i (2 x y)", "The two middle pieces are the same, and i² is −1. Then we collect the pieces without an i and the ones with it."],
    ["U = x² − y² and W = 2 x y", "These are our two voltages."],
    ["Bends of U: 2 along x, −2 along y", "The slope of x² is 2 x, and the slope of that is 2. The −y² gives −2 in the same way, so together they make zero, as promised.", "Test U yourself. How does it bend along x, and how along y?"],
    ["Bends of W: 0 along x, 0 along y", "If you walk along x, y stays fixed, so 2 x y climbs like an even ramp. The same is true along y, and ramps don't bend."],
  ], "Suppose we take U = x² − y² as our voltage. Then we don't seem to need W at all. But don't throw it away, because it draws the field lines, and next we'll see why."),
  work("Why the two parts belong together", ["To see that, we need to know how U and W are related. A smooth formula has just one slope at each point, the change of f divided by the change of z, and it's the same for a step in any direction. So we'll work it out once with a step along x and once with a step along y, and compare. (Remember that ∂U/∂x is the slope of U along x while y stays fixed.)"], [
    ["Step along x: the slope is ∂U/∂x + i ∂W/∂x", "f changes by the change of U plus i times the change of W, and z changes by dx."],
    ["Step along y: (∂U/∂y + i ∂W/∂y) / i", "This time z changes by i dy, so we have to divide by i as well."],
    ["1/i = −i", "You can check it by multiplying: i × (−i) is −i², which is 1."],
    ["That gives ∂W/∂y − i ∂U/∂y", "Multiply both pieces by −i. The second one already had an i, and −i × i is 1, so its i disappears. The first one didn't have an i, so now it gets one.", "Multiply the bracket by −i. Which of the two pieces keeps an i?"],
    ["∂U/∂x = ∂W/∂y", "It's the same slope both times, so the ordinary parts have to match."],
    ["∂W/∂x = −∂U/∂y", "And so do the parts with i."],
    ["For z²: 2 x = 2 x and 2 y = 2 y", "U = x² − y² has the slopes 2 x and −2 y, and W = 2 x y has the slopes 2 y and 2 x, so both rules hold."],
  ], "So U and W are tied together. Once you know the slopes of one, you know the slopes of the other."),
  work("A quarter turn", ["What do these two rules, ∂U/∂x = ∂W/∂y and ∂W/∂x = −∂U/∂y, look like on the sheet? Put the two slopes of U together into one arrow, the gradient, which points in the direction where U climbs fastest. Do the same for W, and compare the two arrows.", QUARTER], [
    ["For z² at x = 2, y = 1: U has the arrow (4, −2)", "That's 2 x across and −2 y up, so it points to the right and a little down.", point("U")],
    ["W has the arrow (2, 4)", "That's 2 y across and 2 x up. It's the same length as the other one.", point("+W")],
    ["The arrow of W is the arrow of U, turned by a quarter circle", "The 4 that went across now goes up, and the −2 that went up now goes across as +2. That's exactly what a quarter turn does.", "How do you get from the arrow (4, −2) to (2, 4)?", point("U", "W", "+turn")],
    ["The same is true for every formula", "It's what the two rules say. The upward slope of W is the sideways slope of U, and the sideways slope of W is the upward slope of U with its sign flipped."],
    ["A line of constant W is at right angles to the arrow of W", "It's like a path on a hillside that stays level. It has to run at right angles to the steepest way up.", point("W", "+level")],
    ["So it runs along the arrow of U", "The arrow of U and the line of constant W are both at right angles to the arrow of W, so they share the same direction.", point("U", "level")],
    ["That's the direction of the field", "If U is the voltage, the field points straight down its slope."],
  ], "So the lines of constant W are the field lines. And you can swap the roles: take W as the voltage, and U draws the field lines. Every formula solves two problems."),
  graph("Two families of curves", "Here are both kinds of lines for f = z². One curve joins points with the same voltage, x² − y² = c, and the other is a field line, 2 x y = k. Change c and k, and see how the two curves cross.", "saddlefield", "They always cross at a right angle, and you can tell because their slopes multiply to −1. (If a line climbs 2 for each 1 across, a quarter turn makes it fall 1 for each 2 across, so its slope is −½.) Your screen may stretch the picture, so the angle might not look right. At c = 0 the line of equal voltage is a straight diagonal, and we'll use that in a moment."),
  number("With U = x² − y² as the voltage in volts, and x and y in meters, the slope is 2 x along x and −2 y along y. How strong is the field at x = 3, y = 4?", 10, "V/m", "The two parts, 6 and 8, are at right angles to each other.", "√(6² + 8²) = 10 V/m. In general it's 2 √(x² + y²), twice the distance from the center. So the field is zero in the middle and grows steadily as you go out."),
  read("What is it good for?",
    "We've got a field, so now let's find its problem. All of a piece of metal is at one voltage, so to make this field we need metal shaped like the curves x² − y² = c. Those curves open to the right and left if c is positive, and up and down if it's negative. So take four metal rods with faces shaped like that, and make the ones on the right and left plus and the ones at the top and bottom minus. Between them you get exactly our field.",
    RODS,
    "Now put a plus charge near the center. Along x the voltage rises on both sides, so the charge is sitting in a valley, and the field pushes it back toward the center, as the purple arrows show. Along y the voltage falls on both sides. There the charge is on top of a hill, and the field pushes it away, along the green arrows.",
    "If you send a beam of charged particles down the center line, this acts as a lens. It's a strange lens, though, because while it squeezes the beam from the sides, it spreads it up and down."),
  work("Two lenses in a row", ["That sounds useless, and putting a second lens behind it, turned by a quarter circle, sounds no better. Whatever the first one squeezes, the second one spreads. But let's try it with numbers. The push grows in step with the distance from the center line, so say that a particle 4 mm out gets knocked sideways by 2 mm for every meter it flies, a particle 2 mm out by 1 mm, and so on, always half the distance. Our particle comes in 4 mm out, flying parallel to the center line, and the second lens is 1 meter behind the first.", LENSES], [
    ["Along x, first the squeeze: 2 mm inward for each meter", "This is half of 4 mm, and it points toward the center line.", point("start", "+x1")],
    ["At the second lens it is at 2 mm", "It has flown 1 meter, so it has come 2 mm closer.", point("x1", "+x at 2")],
    ["This lens spreads: 1 mm outward for each meter", "The particle is closer to the center line now, where the field is weaker, so it only gets half of 2 mm.", "Is the spread as strong as the squeeze was?"],
    ["Together: 2 inward, 1 outward, so 1 inward", "The squeeze has won.", point("+x2")],
    ["Along y, first the spread: 2 mm outward for each meter", "In this direction the two lenses do their jobs in the opposite order.", point("start", "+y1")],
    ["At the second lens it is at 6 mm", "The particle has moved away from the center line, from 4 mm to 6.", point("y1", "+y at 2")],
    ["This lens squeezes: 3 mm inward for each meter", "Out here the field is stronger, so it gets half of 6 mm. With 2 outward and 3 inward, that leaves 1 inward again.", point("+y2")],
  ], "So the pair squeezes the beam in both directions! It works because the push grows with the distance from the center. A beam that has just been spread is wide, so it gets a hard squeeze, and one that has just been squeezed is narrow, so it's hardly spread at all. Accelerators keep their beams together with the same idea, mostly using magnets."),
  read("A trap and a corner",
    "You can also leave the particle where it is and swap plus and minus on the rods, millions of times a second. Then it gets pushed in, pulled out, pushed in again, and if you swap fast enough, the pushing in wins for the same reason. That's the trap for single atoms we met in the lesson on Gauss's law.",
    "And the same formula solves yet another problem. The voltage x² − y² is zero wherever x and y are the same size, which is on the two diagonals. Those are lines of equal voltage, and you can always lay a sheet of metal along such a line without disturbing anything, because it's already at one voltage.",
    CORNER,
    "So bend a sheet of metal at a right angle and lay it along half of each diagonal. Now we know the field inside a metal corner. We found that its strength is twice the distance from the center, and here the center is where the two sides meet. So as you go into the corner, the field fades away to nothing, as the arrows show."),
  read("A small catalog",
    "That's a lot to get out of z². Let's try three more formulas, for things you could actually build: a long wire, a pair of wires, and a rod.",
    "For these it's easier to describe a point by its distance r from the center and its direction, the angle θ. In “Numbers that turn” we wrote that as z = r e^(iθ). The r says how long the arrow is, and e^(iθ) turns it by the angle θ."),
  work("The logarithm draws a wire", ["The first formula is the logarithm, ln z. The logarithm of a number is the power you have to raise e to in order to get that number. Let's see what that means when the number is complex."], [
    ["r = e^(ln r)", "For the ordinary number r, this is just what ln r means."],
    ["z = e^(ln r) × e^(iθ) = e^(ln r + iθ)", "We know z is r times e^(iθ), and when you multiply powers of e, the exponents add."],
    ["ln z = ln r + iθ", "So this is the power that gives us z. Its ordinary part, ln r, is the same all the way around a circle, and the part with i is just the angle.", "To what power must you raise e to get z?"],
    ["The slope of ln r is 1/r", "Going from r to r + dr multiplies r by 1 + dr/r. For something that tiny, 1 + dr/r is the same as e^(dr/r), so the logarithm grows by dr/r. Divide that by the step dr."],
  ], "So if U = ln r is the voltage, the field falls off as 1/r. That's the field around a long wire, the one we got from Gauss's law."),
  read("Plus or minus, and the lines",
    "Is it a plus wire or a minus wire? The voltage ln r gets higher as you go out, so a plus charge would roll inward, toward the wire. That makes it a minus wire. For a plus wire, use −ln z.",
    AROUND,
    "The dotted circles are the lines of equal voltage, since ln r only depends on the distance. The field lines come from the other part, the angle θ. A line of constant θ runs straight out from the wire, just as a field line should. (The arrows point inward here because the wire is minus.)"),
  read("Add formulas, add fields",
    "Fields add, so we're allowed to add formulas too. If you replace z by z − b, the whole picture slides over to the point b, because that's where z − b is zero. So −ln(z − b) is a plus wire at b, and ln(z + b) is a minus wire at −b. Add them, and ln(z + b) − ln(z − b) gives you both wires at once.",
    "From far away, the two wires almost cancel, and what's left goes as 1/z. That's a dipole in our flat world. (The deeper part that comes next shows how it happens.)"),
  read("Going deeper: three of them worked out",
    "Which pieces of metal do these formulas fit? To find out, you look for the lines of equal voltage, since you can lay a sheet of metal along any of them.",
    "We'll start with the two wires, and then see how they turn into a dipole when you're far away. The third one is the rod, and we'll come back to that after we've met it."),
  work("Going deeper: two wires", ["The voltage of the two wires is U, the ordinary part of ln(z + b) − ln(z − b). We're looking for all the points where it has the same value.", WIRES], [
    ["The length of z + b is r₁, your distance from the wire at −b", "The arrow z goes from the center to you. If you start at −b instead, you have b more to go across, so that arrow is z + b. In the same way, the length of z − b is r₂, your distance from the wire at b.", point("z", "r₁", "r₂")],
    ["U = ln r₁ − ln r₂ = ln(r₁/r₂)", "The ordinary part of a logarithm is the ln of the length, and subtracting logarithms is the same as dividing the numbers.", point("r₁", "r₂")],
    ["U is the same wherever r₁ = m r₂", "Only the ratio of the two distances matters. So pick a number m and look for all the points that are m times as far from one wire as from the other."],
    ["(x + b)² + y² = m² (x − b)² + m² y²", "This is r₁² = m² r₂², with Pythagoras for each distance. From the wire at −b, you're x + b across and y up.", point("r₁", "x + b", "y")],
    ["(m² − 1) x² + (m² − 1) y² − 2 b (m² + 1) x + (m² − 1) b² = 0", "Multiply everything out, bring it all to one side, and collect the terms. It helps that x² and y² end up with the same factor, m² − 1."],
    ["x² + y² − 2 x₀ x + b² = 0, with x₀ = b (m² + 1)/(m² − 1)", "Divide by that factor, and give the clumsy number in front of x a short name, 2 x₀."],
    ["(x − x₀)² + y² = x₀² − b²", "The first two terms of (x − x₀)² are x² − 2 x₀ x, which we already have. Adding x₀² to both sides completes the square.", "x² − 2 x₀ x is the beginning of a square. What's missing?"],
  ], "This is Pythagoras once more, for all the points at one fixed distance from x₀. So the line of equal voltage is a circle centered on x₀, and its radius is the square root of x₀² − b²."),
  work("Going deeper: one of the circles", ["Let's draw one. Take m = 3, so we want all the points that are three times as far from the wire at −b as from the wire at b.", CIRCLES], [
    ["x₀ = b × (9 + 1) / (9 − 1) = 1.25 b", "With m² = 9, the center of the circle is a little beyond the wire at b.", point("middle")],
    ["Radius = √(1.5625 b² − b²) = 0.75 b", "This is the square root of x₀² − b².", point("radius", "circle")],
    ["It crosses the line through the wires at b/2 and at 2b", "Go one radius to the left and one to the right of the center at 1.25 b.", point("+near", "+far")],
    ["At x = b/2 the distances are 3b/2 and b/2", "Let's check that we got the right circle. This point is indeed three times as far from one wire as from the other.", "How far is that point from each of the two wires?", point("near", "wires")],
    ["At x = 2b they are 3b and b", "Three times as far here, too.", point("far", "wires")],
  ], "Make this circle out of metal, and do the same around the other wire, and you have the field of two thick round rods. The wires that stand in for the rods aren't at their centers, though. They're closer together, at b instead of 1.25 b, because the plus and minus charges attract each other and gather on the sides where the rods face each other."),
  work("Going deeper: a flat dipole", ["Now go far away from the two wires, so that b is tiny compared with z, and see what becomes of ln(z + b) − ln(z − b)."], [
    ["ln(1 + b/z) − ln(1 − b/z)", "We can write z + b as z times (1 + b/z), and the logarithm of a product is a sum. That gives us ln z twice, once with a plus and once with a minus, so it cancels."],
    ["For a small s, ln(1 + s) is nearly s", "That's because e^s is nearly 1 + s. On a calculator, ln 1.01 is 0.00995."],
    ["b/z − (−b/z) = 2b/z", "So far away we have 1/z, times a fixed number.", "What is s in each of the two?"],
    ["1/z = (x − i y)/r²", "To separate the two parts, multiply the top and bottom by x − i y. The bottom becomes x² + y², which is r²."],
    ["The voltage goes as x/r²", "This is the ordinary part. If you walk straight out in any one direction, x grows in step with r, so the voltage falls as 1/r."],
    ["x/r² = 1/(2R) means x² + y² = 2 R x", "To find a line of equal voltage, we set x/r² to a fixed value. Calling that value 1/(2R) makes the result come out neatly."],
    ["(x − R)² + y² = R²", "Complete the square as before, and it's a circle again, with its center at x = R and radius R."],
  ], "Each circle's center is exactly one radius away from the middle of the sheet, so every one of these circles passes through that middle point, and they all touch there. You could lay metal along any of them."),
  work("A rod in an even field", ["The last formula in our catalog is z − a²/z, where a is a fixed length. Let's find out which piece of metal it fits.", MIRROR], [
    ["Far away: z − a²/z ≈ z", "When z is much longer than a, the second term is too small to matter. The ordinary part is then just x, so far away we have an even field."],
    ["(x + i y)(x − i y) = x² + y² = r²", "Now look at the circle r = a. A complex number times its mirror image gives the square of its length.", point("z", "mirror")],
    ["On the circle a²/z = x − i y", "On the circle r² is a², so we can put a² on the right side of the last line and divide both sides by z.", point("mirror")],
    ["z − a²/z = (x + i y) − (x − i y) = 2 i y", "The x cancels, and only a part with i is left.", "Subtract it from z. What is left?", point("z", "mirror", "+difference")],
    ["U = 0 on the whole circle r = a", "There's no ordinary part anywhere on the circle, so the whole circle is at one voltage.", point("circle")],
  ], "And that means the circle can be the surface of a piece of metal. We've found the field around a round metal rod lying across an even field. In the drawing you're looking at the end of the rod."),
  work("Going deeper: in front of the rod", ["How strong is the field right in front of the rod? The formula is still z − a²/z."], [
    ["U = x − a² x/r²", "The ordinary part of z is x, and we found that the ordinary part of 1/z is x/r². Check that it makes sense: far away it's just x, and on the circle r = a it's zero."],
    ["Straight out along x: U = x − a²/x", "Here y is 0 and r is x, so x/r² is just 1/x."],
    ["The slope of −a²/x is a²/x²", "The slope of 1/x is −1/x², and the two minus signs make a plus."],
    ["E = 1 + a²/x²", "Add the slope of x, which is 1. That 1 is the even field we started with, so we're measuring the field in units of it."],
    ["At the surface, x = a: E = 2", "The rod adds as much field as there was to begin with.", "How strong is it right at the surface of the rod?"],
  ], "So a long rod doubles the field at its front, no matter how thin it is, because the radius has dropped out. For the round ball in “Pairs of charges” the field came out three times as strong."),
  work("Going deeper: what the rod catches", ["The part with i draws the field lines, so let's follow one of them in."], [
    ["W = y + a² y/r²", "The part with i is y for z and −y/r² for 1/z. We subtract a²/z, so the two minus signs make a plus."],
    ["Far away W is just y", "The second term dies out, so out there W is the height at which the line comes in."],
    ["On the rod W is 2 y", "On the surface r is a, so the two terms are the same size."],
    ["Along a field line W stays the same", "That's what a field line is here. So a line that ends on the rod at height y must have come in at twice that height.", "A line ends on the rod at height y. At what height did it come in?"],
  ], "So the rod collects all the field lines from a strip twice as wide as itself. It fits with what we just found: lines are packed closer where the field is stronger, and here it's doubled."),
  graph("Lines around a rod", "Here's the rod, with radius 1, seen from its end. One field line comes in from the left, and you choose how high it starts. We only draw the upper left quarter, because the other three look the same.", "rodlines", "A low line bends toward the rod and ends on it, at half the height it started from. A line that starts at 2 just reaches the top. If you start any higher, the line dips a little as it passes over the rod and then goes on its way."),
  number("For those who went deeper: a long metal rod, 1 cm in radius, lies across an even field of 800 volts per meter. How strong is the field straight in front of it, 2 cm from its middle?", 1000, "V/m", "It's 1 + a²/x² times the even field, with a = 1 and x = 2.", "1 + 1/4 = 1.25, and 1.25 × 800 = 1,000 V/m. Right at the surface it would be 1,600 V/m, so moving out by just one radius already takes away three quarters of what the rod added."),
  read("Only for flat problems",
    "Before we get carried away, we should be clear about what this trick can't do. It works because a flat sheet has two directions and a complex number has two parts, so they fit together.",
    "For a metal box or a needle, you'd want numbers with three parts that you could still add, multiply and divide like ordinary ones. Mathematicians have proved that there aren't any. So for problems like that there's no such shortcut, and we go back to averaging."),
  read("Any angle you like",
    "For flat problems, though, there's one more family of formulas worth having: the powers of z. When you multiply two complex numbers, their lengths multiply and their angles add. So z² has the length r² and the angle 2θ, z³ has r³ and 3θ, and any power z^p has the length r^p and the angle p θ. The power doesn't even have to be a whole number. The square root of z has half the angle.",
    POWER,
    "The part with i is how far up the arrow reaches, the green line in the drawing. That's its length times the sine of its angle:",
    "W = r^p sin(p θ)",
    "Let's use this W as our voltage. As before, we look for lines where it's zero, because we can put metal there."),
  work("Fit it to any corner", ["We did a right-angled corner with z². Now suppose two sheets of metal, both at 0 volts, meet at some other angle α. Which power p do we need?", ANGLE], [
    ["W is zero along the line θ = 0", "The sine of 0 is 0, no matter how far out you are. So the first sheet can go here.", point("first")],
    ["It is zero again where p θ reaches 180°", "An arrow at 180° points straight to the left, so it doesn't reach up at all. The second sheet can go here.", "Now let θ grow from 0. When does the sine get back to zero?", point("+second", "+α")],
    ["p = 180° / α", "We want the second sheet to be at θ = α, so p α has to be 180°.", point("α", "second")],
    ["The field goes as r^(p − 1)", "The field is the slope of the voltage, and taking a slope lowers the power by one. The slope of r² goes as r, for example, and the slope of r³ goes as r². (That's for a step outward. A step sideways has the length r dθ, and dividing by it takes away one r as well.)"],
    ["A right angle: p = 180 / 90 = 2", "So we're back at z², with a field that goes as r and dies away in the corner, as we found before."],
  ], "Now we can do any corner at all, just by choosing the power."),
  work("The edge of a plate", ["What about a plate that simply ends? You can think of its edge as a very wide corner. Put the edge at the center, with the plate running off to the right. Start on its upper face, at θ = 0, and go all the way around the edge to its lower face. You've turned through 360°, so that's the angle between the two sides.", EDGE], [
    ["p = 180 / 360 = ½", "So this time the formula is the square root of z.", point("around", "plate")],
    ["The field goes as 1/√r", "The power is p − 1 = −½. If you get 100 times closer to the edge, the field gets 10 times as strong, and it keeps growing without limit."],
    ["√z = U + i W, so x + i y = (U + i W)²", "We'd also like to see what the lines of equal voltage look like. To get rid of the root, split it into its two parts and square."],
    ["x = U² − W² and y = 2 U W", "This is the same square we worked out before, and both parts have to match."],
    ["U = y / (2 W)", "On a line of equal voltage W stays the same, so we want an equation without U. The second one tells us what U is."],
    ["x = y² / (4 W²) − W²", "This is the equation of a parabola lying on its side.", "Now put this U into the line for x. What do you get?", point("+lines", "+tip")],
  ], "So the lines of equal voltage are parabolas wrapped around the edge of the plate, one outside the other, the blue curves in the drawing. The tip of each one is just in front of the edge, at x = −W²."),
  graph("Corners and edges", "Here two sheets of metal meet at an angle, and the graph shows the field along the line halfway between them as you walk away from the place where they meet. Start with 90°, then open the angle to 180°, 270° and 360°.", "cornerfield", "Below 180° you're inside a corner, and the field fades to nothing as you go in. The narrower the corner, the faster it fades. At 180° the metal is flat and the field is even. Beyond that you're on the outside of a bend, and the field shoots up near the metal, most of all at the edge of a thin sheet, at 360°. A real edge is always a little rounded, so the field there gets very strong but not infinite."),
  ask("You want to protect a small instrument from strong fields without closing it in completely. Where should you put it?", 1, [["Right at the thin outer edge of a metal plate", "That's one of the worst places, because the field gets very strong near an outside edge."], ["Deep inside the corner of a bent metal plate", "Right. The field fades to zero as you go into the corner."], ["On the sharp tip of a metal spike", "A spike is even worse than an edge, because field lines crowd toward it from all sides."]]),
  read("Electrons that ring",
    "So far the charges have stayed in the background. We only cared about the voltage and let the metal sort out the rest. Now let's follow the charges themselves, starting with a plasma. That's a gas whose atoms have been split into electrons and heavy positive ions, like the gas in the Sun or in a glowing neon tube. Overall, it's neutral.",
    "What happens if you take all the electrons in some region and push them a small distance s to the side? The ions are thousands of times heavier, so they stay put. Picture two blocks in the same place, one of electrons and one of ions, and slide the electron block over. In most of the region plus and minus still cancel. But on one side you've uncovered a thin layer of bare ions, and on the other a layer of extra electrons sticks out. You've made something like a charged capacitor.",
    BLOCKS),
  work("How hard are they pulled back?", ["Say there are n electrons in each cubic meter, each with a charge of size q and a mass m. The drawing shows a piece of the two layers and one of the electrons in between.", LAYERS], [
    ["Charge of the uncovered layer: n q s on each square meter", "One square meter of the layer has a volume of s cubic meters, because it's s thick. So the electrons that left it number n s, and each took a charge q with it.", point("layer", "s")],
    ["E = n q s / ε₀", "Between two flat layers with opposite charge, the field is the charge on each square meter divided by ε₀. That came from Gauss's law.", point("E")],
    ["The pull on each electron: q E", "This field fills the whole region, so every electron in it is pulled back toward the bare ions.", point("electron", "+pull")],
    ["m a = −(n q² / ε₀) s", "This is Newton's law, with our E put in. The minus sign says that the pull is opposite to the shift.", point("pull")],
    ["a = −ω² s for a spring", "The farther you push the electrons, the harder they're pulled back, and that's exactly how a spring behaves. Here ω is 2π times the number of swings in a second.", "The pull back is proportional to the distance. Does this look familiar?"],
    ["ω² = n q² / (ε₀ m)", "Divide our equation by m and compare it with the spring's. The number in front of s has to be the same in both."],
  ], "So the electrons don't just go back where they came from. They rush back, overshoot, get pulled the other way, and keep swinging, all of them together."),
  read("What sets the rhythm",
    "The more tightly the electrons are packed, the faster they ring. If you put in the charge and mass of an electron, you get about 9 √n swings per second, where n is the number of electrons in a cubic meter. (The deeper part that comes next shows where the 9 comes from.)",
    "Notice that the shift s isn't in the formula. A big push and a small one give the same rhythm, like a pendulum with small swings.",
    "It doesn't even matter if some layers are pushed farther than others. Take one thin, flat layer of electrons that has moved over by s. For each square meter, it has passed n s ions, and those are now behind it. By Gauss's law, that's what decides the field pulling on it, as long as the layers don't overtake each other. So each layer feels a spring of its own, and since all the springs are alike, they all keep the same time.",
    "We did leave something out. In a hot gas the electrons are also flying around on their own. That does little harm if the swinging region is much wider than the distance an electron flies during one swing. If it isn't, the fast ones wander off and blur the rhythm."),
  work("Going deeper: where the 9 comes from", ["We'll put in the numbers for an electron: q = 1.6 × 10⁻¹⁹ C, m = 9.1 × 10⁻³¹ kg, and ε₀ = 8.85 × 10⁻¹². We'll leave n as a letter, because it's different for every plasma."], [
    ["q² = 2.56 × 10⁻³⁸", "The formula is ω² = n q² / (ε₀ m), so we start with the top."],
    ["ε₀ m = 8.05 × 10⁻⁴²", "And this is the bottom."],
    ["q² / (ε₀ m) = 3,180", "All those tiny numbers combine into a perfectly ordinary one."],
    ["ω = √(3,180 n) = 56.4 √n", "That was ω², so we take the square root."],
    ["f = 56.4 √n / 6.28 = 9 √n", "ω is 2π times the number of swings per second, so we divide by 2π.", "How do you get from ω to the number of swings in a second?"],
  ], "So if you know how many electrons there are, you know the rhythm, and the other way around."),
  ask("Why do the electrons in the plasma swing instead of just returning to their places?", 2, [["They bounce off the heavy ions that stayed behind", "They don't need to bounce off anything. Collisions would only spoil the rhythm."], ["The push from outside keeps driving them to and fro", "One push at the start is enough. After that, nothing outside is acting on them."], ["They arrive fast, and inertia carries them past", "Right. The electric pull is the spring, and the electrons' own mass is the weight on it."]]),
  graph("A mirror in the sky", "There's a plasma right above our heads. High up, sunlight knocks electrons off the molecules of the thin air, and that layer is called the ionosphere. A radio wave going up shakes those electrons. Set the number of electrons and the frequency of a radio station sending straight up, and see what happens to the wave.", "plasmaring", "If the wave is slower than the natural frequency, the electrons can keep up with it. They have time to shift until their own field cancels the field of the wave, as they would in a piece of metal, and the wave is thrown back. If it's faster, they can't follow, and it goes through. That's why a shortwave station at 6 MHz can bounce off the sky and be heard far around the curve of the Earth, while FM radio at 100 MHz goes straight out into space."),
  number("In a year when the Sun is very active, a layer of the ionosphere above the tropics can have 4 × 10¹² electrons per cubic meter. At what frequency does it ring? Use f = 9 √n.", 18, "MHz", "√(4 × 10¹²) = 2 × 10⁶. One MHz is a million swings per second.", "9 × 2 × 10⁶ = 18 million per second, or 18 MHz. People first counted these electrons by doing this in reverse: they sent up higher and higher frequencies until the echo stopped coming back."),
  read("The same bell in metal",
    "The free electrons in a metal are a plasma too, and a very dense one, with about 10²⁹ electrons in each cubic meter. The square root of that is 3.2 × 10¹⁴, so our formula gives nearly 3 × 10¹⁵ swings per second. Visible light is slower than that, at 0.4 to 0.75 × 10¹⁵.",
    "So the electrons can easily keep up with visible light, and they throw it back, just as the sky throws back the shortwave station. That's one reason metals shine. It also suggests something you might not have guessed: light that's fast enough should go right through a metal. And it does. Sodium, for example, really is transparent if you go far enough into the ultraviolet.",
    "(Why the change comes right at the natural frequency takes the full theory of light in matter, and we'll work that out in the lesson “Light in dense matter”.)"),
  work("The bell rings in lumps", ["Quantum mechanics adds a twist. Something that swings at the frequency ω can only take up energy in lumps of ħ ω, where ħ is Planck's constant h divided by 2π. Since ω is 2π f, a lump is the same as h f, with h = 6.63 × 10⁻³⁴. Let's see how big the lumps are for the electrons in aluminum."], [
    ["n = 3 × 6.02 × 10²⁸ = 1.81 × 10²⁹", "A cubic meter of aluminum has 6.02 × 10²⁸ atoms, and each one gives up three electrons to the crowd."],
    ["f = 8.98 × √n = 3.82 × 10¹⁵", "The 9 in our formula is really 8.98, and here we want to be a bit more exact."],
    ["h f = 2.53 × 10⁻¹⁸ J", "Multiply by Planck's constant to get the energy of one lump."],
    ["2.53 × 10⁻¹⁸ / (1.6 × 10⁻¹⁹) = 15.8 eV", "At this scale people use the electron volt, eV, the energy an electron picks up from 1 volt. It's 1.6 × 10⁻¹⁹ joules."],
    ["Measured: losses of about 15 eV, or 30, or 45", "To test it, you shoot fast electrons through a thin aluminum foil and measure how much energy they're missing when they come out. It's one lump, or two, or three.", "Fast electrons fly through a foil and set the bell ringing. How much energy can they lose?"],
  ], "So the electrons in a metal really do swing together as one crowd, and the simple formula comes within about 5 percent of the measured energy."),
  read("Why muddy water stays muddy",
    "Now for charges that move around in water. Stir some fine clay into a glass of fresh water and it can stay cloudy for weeks. The grains are tiny, and they all carry the same kind of charge, so they push each other away and never clump together. A mixture like that is called a colloid. Paint, ink and milk are colloids too.",
    "But when a muddy river reaches the sea, the clay does clump. It sinks to the bottom, and over the years it helps build a delta. The big difference is that the sea is salty. So what does salt do to the clay?"),
  read("A grain wrapped in a cloud",
    "When salt dissolves, it splits into positive and negative ions that wander around freely. Now put in a grain with a positive charge. (Clay is mostly negative, but then you just swap all the signs.) Negative ions gather around it and positive ones stay away, so the grain ends up wrapped in a cloud of opposite charge. From outside the cloud, it looks neutral.",
    CLOUDS,
    "If there's a lot of salt, the cloud is thin, as on the right. Then two grains can get very close before they feel each other's charge, close enough for the short-range attraction between all atoms to take over, and they stick. So it all comes down to one question: how thick is the cloud?"),
  read("How thick is the cloud?",
    "You might wonder why there's a cloud at all. Why don't the negative ions fall right onto the grain and cancel its charge? It's because of heat, which keeps shaking them loose. The electric force pulls them in, the jiggling spreads them out, and the cloud is the compromise.",
    "Boltzmann's rule tells us how such a contest ends. The more energy it costs to be in a place, the fewer particles you find there, and their number goes as e to the power of minus the cost divided by k T. Here T is the temperature and k is Boltzmann's constant, so k T measures the energy of the jiggling. For a charge q, being at a voltage V costs the energy q V. So the number of these ions in a cubic meter is",
    "n = n₀ e^(−q V / k T)",
    "where n₀ is the number far away from the grain, where V is zero.",
    "Salt brings equal numbers of positive and negative ions, so far away there are n₀ of each and their charges cancel. Near the grain they won't, and that's what we have to work out."),
  work("Count the ions near the grain", ["Near a positive grain, V is positive. We'll assume V is small, and to have some numbers, let's say q V is a tenth of k T. That's about 2.5 thousandths of a volt."], [
    ["Positive ions: e^(−0.1) = 0.905 times n₀", "It costs them energy to be here, so there are fewer of them than far away."],
    ["Negative ions: e^(+0.1) = 1.105 times n₀", "Their charge is −q, so the sign of the exponent flips. Being here lowers their energy, so there are more of them.", "What changes in the formula for an ion with the charge −q?"],
    ["e^(−q V / k T) is nearly 1 − q V / k T", "You can see it in the numbers: 0.905 is nearly 1 − 0.1, and 1.105 is nearly 1 + 0.1. So the positive ions lose the fraction q V / k T, and the negative ones gain the same fraction."],
    ["ρ = q n₀ (1 − q V / k T) − q n₀ (1 + q V / k T)", "The net charge in each cubic meter, called ρ (rho), is the charge of the positive ions minus the charge of the negative ones."],
    ["The ones cancel", "They stand for the salt far away, which is neutral. What's left are the two small changes, and those both have a minus sign, so they add up."],
    ["ρ = −2 n₀ q² V / (k T)", "That's the charge of the cloud at a place where the voltage is V."],
  ], "So where V is positive, the cloud is negative, and it's densest where V is largest. (All this is for small V, well under k T / q, which is about 25 thousandths of a volt at room temperature. Right next to a strongly charged grain that may not be true, but farther out it is.)"),
  work("Close the circle", ["The voltage decides where the charge goes. But that charge also bends the voltage, by Gauss's law. This is the same circle that worried us at the beginning, except that now we have an equation for each half of it, so we can put one into the other. We'll take a grain much larger than the thickness of its cloud. Then its surface looks flat, and only the distance x from it matters."], [
    ["d²V/dx² = −ρ / ε", "This is Poisson's equation from the last lesson, ∇²φ = −ρ / ε₀. Where there's charge, the bends no longer add up to zero. Only the bend along x is left, so we can write d instead of ∂. And we need ε in place of ε₀ because we're in water, where it's about 80 times as large: the water molecules turn their ends toward each charge and hide most of it."],
    ["−ρ / ε = 2 n₀ q² V / (ε k T)", "This is the ρ we just found, and its minus sign cancels the other one.", "Put in the ρ from the last screen. What becomes of the minus?"],
    ["d²V/dx² = V / D², with D² = ε k T / (2 n₀ q²)", "All the constants together make one fixed number in front of V, and we call it 1/D². The left side is in volts per square meter, so D² has to be in square meters, and D is a length."],
  ], "So the charge is gone from the problem, and we have one equation for V alone. It says that the curve bends in proportion to its own height."),
  work("A curve that bends like itself", ["We need a curve whose bend is proportional to itself and that fades away far from the grain.", FADES], [
    ["e^(−x / D) has the slope −1/D times itself", "A small step dx multiplies the curve by e^(−dx/D), which is nearly 1 − dx/D. So it loses the fraction dx/D of itself, and we divide that by the step.", point("falls")],
    ["Its bend is 1/D² times itself", "Taking the slope again brings in another −1/D, and minus times minus is plus. That's just what we need."],
    ["e^(+x / D) has the same bend, but it grows", "This one also solves the equation, but it gets bigger the farther you go from the grain. A real voltage dies out, so we throw it away.", "With a plus in the exponent you'd get the same bend. Why can't that be our curve?", point("+grows")],
    ["V = V₀ e^(−x / D)", "At x = 0 the exponential is 1, so V₀ is the voltage of the grain itself.", point("falls")],
    ["At x = D 37% is left, at 2 D 14%, at 3 D 5%", "Each step of D divides the voltage by e, so it falls quickly.", point("+marks", "falls", "tick D", "tick 2 D", "tick 3 D")],
  ], "So D is the thickness of the cloud, and it's called the Debye length. Look back at the formula for D² and you can see what changes it. Since n₀ is on the bottom, more salt makes the cloud thinner. T is on the top, because more heat shakes the ions farther out. (In water you hardly notice that, because ε falls as the water warms up, and the two effects nearly cancel.)"),
  work("Going deeper: how long is D?", ["Let's work it out for a glass of salt water at 25 °C, with about 6 grams of table salt in a liter. That's 100 mmol per liter, or 100 moles in a cubic meter."], [
    ["n₀ = 100 × 6.02 × 10²³ = 6.0 × 10²⁵", "A mole is 6.02 × 10²³ of anything, so this is how many ions of each kind there are in a cubic meter."],
    ["ε = 80 × 8.85 × 10⁻¹² = 7.1 × 10⁻¹⁰", "We're in water, so it's 80 times ε₀."],
    ["k T = 1.38 × 10⁻²³ × 298 = 4.1 × 10⁻²¹ J", "The temperature has to be in kelvin, and 25 °C is 298 kelvin."],
    ["Top: ε k T = 2.9 × 10⁻³⁰", "This is the top of the fraction for D²."],
    ["Bottom: 2 n₀ q² = 3.1 × 10⁻¹²", "And this is the bottom, with q = 1.6 × 10⁻¹⁹ C."],
    ["D² = 9.4 × 10⁻¹⁹, so D = 9.7 × 10⁻¹⁰ m", "Divide the two and take the square root."],
  ], "So the cloud is only about 1 nanometer thick, which is just a few water molecules."),
  work("The voltage of the grain itself", ["We still don't know V₀, the voltage of the grain. What we're more likely to know is its charge, so let σ be the charge on each square meter of its surface.", SURFACE], [
    ["The field at its surface is V₀ / D", "The field is the slope of the voltage, and at x = 0 our exponential has the slope V₀ / D, pointing downhill. If the voltage kept falling that steeply, along the dotted line, it would reach zero at the distance D.", point("+slope", "tick V₀", "tick D")],
    ["By Gauss's law it is also σ / ε", "This is the same as at the surface of a piece of metal, with ε for water, because all the field goes out into the water."],
    ["V₀ = σ D / ε", "It's the same field both times, so set the two equal and multiply by D.", "Two expressions for one field. What is V₀?"],
    ["A capacitor has V = σ d / ε₀", "That's the voltage between two metal plates a distance d apart, from the last lesson. It's the same formula, with D as the gap.", point("slope", "tick D")],
  ], "So a charged grain in salt water is a tiny capacitor. The grain is one plate and the cloud is the other. And we found the charge and the field together, without anyone telling us where the ions were."),
  graph("Add salt", "This is the voltage in the water next to a grain whose own charge stays the same. Add salt, and watch how far the grain's influence reaches. (Sea water would be about 600 on this scale, well past the end of the slider.)", "saltcloud", "With almost no salt, you can still feel the grain 10 nanometers away. At 100 the cloud is only 1 nanometer thick, so two grains don't start pushing each other apart until it's too late to keep them from sticking. The field right at the surface hasn't gotten any weaker. It just doesn't reach as far, and that's why the voltage of the grain goes down as well."),
  number("In slightly salty water the cloud around a grain is 3 nm thick. You make the water 4 times as salty. How thick is it now?", 1.5, "nm", "D² goes as 1 / n₀, so D goes as one over the square root of the amount of salt.", "√4 = 2, so the cloud is half as thick: 1.5 nm."),
  ask("A protein is a long, bendy chain of atoms. Often charges of one kind sit all along it. In water with little salt such chains stay stretched out and apart. What happens if you add a lot of salt?", 1, [["Nothing, since the charges on the chain are still there", "They're still there, but now each one is hidden in a thin cloud of opposite ions. How far does its push still reach?"], ["The chains can curl up, come close and clump together", "Right. The parts of the chain no longer feel each other's charge from far away, so other attractions with a short range take over, and the protein can drop out of the water. Tofu makers do something like this when they add mineral salts to soy milk. (Screening is only part of the story, though. A lot of salt also competes with the protein for water, and a little salt can even help some proteins dissolve.)"], ["The chains stretch out even more", "For that, the charges would have to push each other harder. Salt does the opposite, because it hides them from each other."]]),
  read("A fence of wires",
    "Our last trick is about a wall that's mostly holes. Stretch a lot of parallel wires side by side, a distance a apart, and give them all the same charge. From far away this fence must look like a solid charged sheet, with an even field. Up close the field is lumpy, strong near a wire and weak between two of them. How far back do you have to go before the lumps disappear?",
    FENCE,
    "The purple lines in the drawing are the field lines. We'll use x for the distance along the fence, from wire to wire, and z for the height above it. (We're done with complex numbers for now, so z is an ordinary direction again.) You can think of the field as an even one with a ripple on top, and what we want to know is what happens to the ripple as z grows."),
  work("Write the ripple as a wave", ["The pattern repeats from wire to wire, and in the lesson on harmonics we saw that any repeating pattern is a sum of simple waves. So let's write the ripple as waves along x that fit the spacing, and start with the longest one.", RIPPLE], [
    ["cos(2π x / a)", "This wave is highest at each wire and lowest halfway between two wires, and it repeats every distance a, as it should.", point("ripple", "wires")],
    ["V = F(z) cos(2π x / a)", "Its strength can depend on the height, in a way we don't know yet. So we'll call it F(z) and let Laplace's equation tell us what it is.", point("+F")],
    ["Along x it bends by −(2π / a)² times itself", "If you take the slope of a cosine twice, you get the cosine back upside down, and each time a factor of 2π / a comes out in front.", point("ripple")],
    ["Along the wires it does not bend at all", "Nothing changes in that direction."],
    ["So F must bend by +(2π / a)² times itself", "The space around the wires is empty, so the bends have to add up to zero. Only the bend along z is left to cancel the one along x.", "What must the bend along z be, so that all of them add up to zero?"],
    ["F = F₀ e^(−2π z / a)", "We've just solved this equation, in the salt water! It's the same exponential, with a / 2π in place of D. And again we keep the one that falls, because the ripple has to be gone far away."],
  ], "There's nothing up there to absorb the ripple or hide it. It fades simply because, in empty space, something that bends one way along x has to bend the other way along z."),
  work("How fast does it fade?", ["Let's put in some heights, measured in wire spacings. Each black dot in the drawing is a place above the fence, with a line to its nearest wire.", NEAREST], [
    ["At half a spacing: e^(−π) = 1/23", "We haven't even gone one spacing up, and the ripple has almost disappeared.", point("close")],
    ["At one spacing, z = a: e^(−2π) = 1/535", "Every wire spacing you move away divides the ripple by e^(2π), which is 535."],
    ["Finer waves, 2, 3 or n ripples to each spacing, fade as e^(−2π n z / a)", "They bend more sharply along x, with 2π n / a in place of 2π / a, so they have to fade faster.", "The pattern also has finer waves in it. Do they fade faster or more slowly?"],
    ["With n = 2: 535 × 535, more than 280,000 for each spacing", "So the longest wave outlasts all the others, and it's the only one we need to worry about."],
  ], "All that's left is the even field, which has no bend in any direction, so nothing makes it fade. The drawing shows why this makes sense. When you're half a spacing up, it matters a lot whether you're above a wire, on the orange line, or above a gap, on the blue one. Farther away, the nearest wire is almost the same distance from you wherever you stand."),
  graph("Step back from the fence", "This is the field you'd measure if you moved along the fence at a fixed height, with a wire at each whole number. Change the height.", "wirefence", "At a tenth of a spacing, the field above a wire is more than three times the average, and between two wires it's about a third of it. At half a spacing it still goes up and down by about 9 percent. At one spacing that's less than half a percent, and from there on you can hardly tell a charged fence from a charged sheet."),
  read("Does a mesh screen like a wall?",
    "This is a very useful thing to know, because it means a fence can stand in for a solid sheet. Old radio tubes were built on that. A grid of wires sets the voltage where it stands almost as well as a metal plate would, but electrons can fly through the gaps.",
    "So let's bend the fence into a closed cage and put it in a field from outside. Is there any field inside?",
    CAGE,
    "The ripples are no problem, because they're gone just a few hole-widths in. But a little field does get through, and it comes from something else. The wires cover only a small part of the wall, so they can't quite hold the whole wall at one voltage. That lets in a weak, even field, the orange arrows, and moving away from the mesh doesn't help. The ripples had to fade because they bend, but an even field has no bend, so it goes right through the cage."),
  read("How much leaks in?",
    "Take a cage 20 cm across, made of parallel wires 1 mm thick and 1 cm apart. About 3.5 percent of the outside field gets in. If you halve the spacing, it drops below 1 percent, and thicker wires help too.",
    "To keep the outside field out, the wires have to carry charge. But the field close to a thin charged wire is very strong, so the voltage at the wire is quite different from the voltage in the gap beside it. That's why the wall as a whole isn't quite at the voltage of its wires. The finer the mesh and the thicker the wires, the smaller this difference is, and the less gets in. (The deeper part that comes next works out both numbers.)",
    "This leak was overlooked for a long time, because everyone could see how quickly the ripples die away, and that seemed to settle the matter. A careful calculation was only published in 2015, for a kind of cage people had been building since the days of Faraday."),
  work("Going deeper: the voltage of a fence", ["Seen from a distance, a fence looks like a smooth sheet at some voltage. How different is that from the voltage of the wires themselves? Complex numbers can tell us, so z is x + i y once more, with x along the fence and y up. We know that a plus wire is −ln of something, and it sits where that something is zero. For a whole fence, then, we need a formula that's zero at 0, a, 2a and so on, and at −a, −2a too. The orange curve in the drawing is the voltage straight above one of the wires.", STAND_OFF], [
    ["f = e^(iπ z/a) − e^(−iπ z/a)", "At z = 0 both terms are 1, so f is 0. At z = a one term has turned forward by half a circle and the other one back by half a circle, so both are −1 and f is 0 again. It keeps doing that at every wire."],
    ["U = −ln(length of f)", "This is the ordinary part of −ln f, and it's the voltage of the whole fence, with a plus wire at every zero.", point("voltage")],
    ["High up, the length of f is e^(π y/a)", "Put in z = x + i y, and the first term has the length e^(−π y/a) and the second e^(π y/a). High up, only the second one matters."],
    ["So high up U = −π y/a", "This is the even field far from the fence, with the strength π/a in our units. Now follow that ramp back down along the dotted line. At y = 0 it arrives at 0, which is the voltage a smooth sheet would have.", "What is the logarithm of a power of e?", point("+ramp", "voltage")],
    ["At the surface of a wire the length of f is 2π w/a", "Here w is the radius of the wire. For a small s, e^s is nearly 1 + s, so close to z = 0 we get f = (1 + iπ z/a) − (1 − iπ z/a) = 2 iπ z/a, and at the surface of the wire z has the length w."],
    ["So a wire is at U = ln(a/(2π w))", "The smooth sheet would be at 0. So the wires are at a higher voltage than the wall as a whole, by the length of the purple line.", point("+skin", "voltage", "ramp")],
    ["Too high by δ × σ/ε₀, with δ = a/(2π) × ln(a/(2π w))", "We want this for any charge. If σ is the charge on each square meter of the wall, then σ/ε₀ is the field above and the field below added together, by Gauss's law. In our units that's 2π/a, and multiplying it by δ gives back the logarithm."],
  ], "So the wires aren't at the same voltage as the wall they make up. It's as if there were a gap of width δ between the two, with the field σ/ε₀ in it."),
  work("Going deeper: the leak in numbers", ["Now for the cage. It's round and 20 cm across, so its radius is R = 100 mm. The wires are 1 mm thick, so w = 0.5 mm, and they're a = 10 mm apart. They're all joined together, at one voltage that we'll call 0. Outside there's an even field E₀."], [
    ["2π w = 3.14 mm, and ln(10/3.14) = 1.158", "We need δ, so we start with its logarithm."],
    ["δ = 10/6.28 × 1.158 = 1.84 mm", "Multiply by the spacing over 2π."],
    ["At the front of the cage σ/ε₀ is 2 E₀", "A good cage is like a metal rod across the field, and we found that a rod doubles the field at its front. There's almost no field inside, so the charge has to account for the whole jump from 0 to 2 E₀."],
    ["The wall is off by 2 E₀ δ at the front, and by the same amount the other way at the back", "The wires are at 0, so the wall as a whole is not. The charge has opposite signs at the front and the back, so the wall is too high on one side and too low on the other.", "The charge at the back has the other sign. What does that do to the voltage of the wall?"],
    ["Field inside = 4 E₀ δ / (2R) = 2 E₀ δ / R", "From front to back the voltage changes by 4 E₀ δ over a distance of 2R. Along the wall it changes in step with the distance from the middle, because the charge does. An even field fits that, and we know only one field can."],
    ["2 × 1.84 / 100 = 3.7 percent", "That's the fraction of E₀ that gets in. It's really a little less, because the wires don't need to carry charge for the part they let through. Taking 3.5 percent off the 3.7 leaves 3.55."],
    ["Half the spacing: δ = 5/6.28 × 0.465 = 0.37 mm, and 0.7 percent leaks in", "The factor a/(2π) is cut in half, and the logarithm shrinks as well, to ln(5/3.14) = 0.465. That's why the leak drops to a fifth and not just to a half.", "What does halving a do to δ?"],
  ], "Thicker wires make the logarithm smaller. With wires 2 mm thick at the old spacing, only about 1.5 percent gets in. And you can see why the leak was easy to miss. It has nothing to do with the lumps near the mesh, where everyone was looking. It comes from the voltage of the wall as a whole."),
  ask("You want a cage of wire mesh to keep steady electric fields from an instrument. Which one do you build?", 0, [["Small holes and sturdy wires, with the instrument away from the mesh", "Right. Keeping your distance from the mesh takes care of the ripples, and small holes with thick wires keep down the even field that leaks through."], ["Large holes, but with the instrument in the middle, far from the mesh", "That takes care of the ripples. But the even field that leaks in doesn't fade with distance, and it gets stronger as the holes get bigger."], ["The holes must be as small as atoms, or it is useless", "Holes a few millimeters across already keep out nearly all of it. What counts is how small they are compared with the cage."]]),
], [
  "The charges in metal move, so you have to find the charges and the field together.",
  "In empty space the voltage at each point is the average of its surroundings. A computer can use that rule, and only one field fits the voltages on the metal.",
  "Any smooth formula in x + i y solves some flat problem. One part is the voltage, and the other draws the field lines.",
  "Fields are weak inside corners and strong at outside edges.",
  "The electrons of a plasma swing together, with ω² = n q² / (ε₀ m). Radio waves slower than that are thrown back.",
  "In salt water a charge wraps itself in a cloud of thickness D. More salt makes the cloud thinner, and then grains can clump.",
  "The ripples of a wire grid die away as e^(−2π z / a). A mesh screens almost like a sheet, but a weak even field leaks through.",
  "What comes next: how much work it takes to put charges in their places, and where that energy is kept.",
]);

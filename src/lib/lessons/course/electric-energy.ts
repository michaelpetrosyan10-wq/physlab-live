import type { Part, Sketch } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

type Place = [right: number, up: number];
const count = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const polar = (r: number, degrees: number): Place => [r * Math.cos((degrees * Math.PI) / 180), r * Math.sin((degrees * Math.PI) / 180)];
/** A ring from one radius to the next, colored. */
const ring = (from: number, to: number, name: string): Part[] => [
  { line: [...count(0, 60).map((i) => polar(to, 6 * i)), ...count(0, 60).map((i) => polar(from, -6 * i))], closed: true, fill: true, tone: "orange", weight: "none", name }, { circle: [0, 0], r: to, tone: "orange", name }, { circle: [0, 0], r: from, tone: "orange", name },
];
/** A ball with something written on it. */
const ball = (at: Place, r: number, label: string, name = label): Part => ({ circle: at, r, fill: true, tone: "gold", label, side: "in", name });

/** The corners of a triangle with equal sides, for three charges. */
const [ONE, TWO, THREE]: Place[] = [[0, 0], [4, 0], [2, 3.464]];
const between = ([ax, ay]: Place, [bx, by]: Place, t: number): Place => [ax + (bx - ax) * t, ay + (by - ay) * t];
const PAIRS: Sketch = {
  kind: "free", shows: "Three charges with a line for each pair",
  alt: "Three charges, 1, 2 and 3, at the corners of a triangle. A line joins each pair, marked with its energy: U₁₂ between 1 and 2, U₁₃ between 1 and 3, U₂₃ between 2 and 3.",
  parts: [
    { line: [between(ONE, TWO, 0.14), between(ONE, TWO, 0.86)], tone: "blue", weight: "thick", label: "U₁₂", side: "below" }, { line: [between(ONE, THREE, 0.14), between(ONE, THREE, 0.86)], tone: "orange", weight: "thick", label: "U₁₃", side: "left" },
    { line: [between(TWO, THREE, 0.14), between(TWO, THREE, 0.86)], tone: "orange", weight: "thick", label: "U₂₃", side: "right" }, ball(ONE, 0.42, "1"), ball(TWO, 0.42, "2"), ball(THREE, 0.42, "3"),
  ],
};

/** The same three charges. Each looks at the two others, so every pair gets two arrows. */
const look = (from: Place, to: Place, tone: "orange" | "blue" | "purple", name: string): Part => {
  const [a, b] = [between(from, to, 0.15), between(from, to, 0.85)], [dx, dy] = [(to[0] - from[0]) / 4, (to[1] - from[1]) / 4];
  const [x, y] = [0.15 * dy, -0.15 * dx];
  return { arrow: [[a[0] + x, a[1] + y], [b[0] + x, b[1] + y]], tone, name };
};
const TWICE: Sketch = {
  kind: "free", shows: "Three charges, each with an arrow to the two others",
  alt: "Three charges, 1, 2 and 3, at the corners of a triangle. From each of them an arrow leads to each of the two others. So between any two charges there are two arrows, one from each end.",
  parts: [
    look(ONE, TWO, "orange", "first"), look(ONE, THREE, "orange", "first"), look(TWO, ONE, "blue", "second"), look(TWO, THREE, "blue", "second"), look(THREE, ONE, "purple", "third"), look(THREE, TWO, "purple", "third"),
    { text: "U₁₂", at: [2, -0.62], tone: "quiet", name: "pairs" }, { text: "U₁₃", at: [0.3, 2.1], tone: "quiet", name: "pairs" }, { text: "U₂₃", at: [3.7, 2.1], tone: "quiet", name: "pairs" }, ball(ONE, 0.42, "1"), ball(TWO, 0.42, "2"), ball(THREE, 0.42, "3"),
  ],
};

const SIGNS: Sketch = {
  kind: "free", shows: "Two plus charges and a minus charge at the corners of a triangle",
  alt: "A triangle with three equal sides of 0.3 meters. The two plus charges sit at the lower corners, the minus charge at the top. The pair of the two plus charges has +0.03 joules, and each plus charge has −0.03 joules with the minus charge.",
  parts: [
    { line: [ONE, TWO, THREE], closed: true, tone: "quiet", weight: "thin", name: "sides" }, { span: [ONE, TWO], away: -52, label: "0.3 m", side: "below", name: "sides" },
    { line: [between(ONE, TWO, 0.1), between(ONE, TWO, 0.9)], tone: "orange", weight: "thick", name: "repel" }, { text: "+0.03 J", at: [2, 0.32], tone: "orange", name: "repel" },
    { line: [between(ONE, THREE, 0.1), between(ONE, THREE, 0.9)], tone: "blue", weight: "thick", label: "−0.03 J", side: "left", name: "attract" }, { line: [between(TWO, THREE, 0.1), between(TWO, THREE, 0.9)], tone: "blue", weight: "thick", label: "−0.03 J", side: "right", name: "attract" },
    { dot: ONE, sign: "+", size: 1.3, name: "plus" }, { dot: TWO, sign: "+", size: 1.3, name: "plus" }, { dot: THREE, sign: "−", size: 1.3, name: "minus" },
  ],
};

/** The ball while it is being built. */
const SNOWBALL: Sketch = {
  kind: "free", shows: "A ball of charge that is being built", rough: "The layer is drawn much too thick.",
  alt: "A ball of charge that is being built, cut through the middle. It has the radius r now and holds the charge q. The next layer lies around it, dr thick, and a bit of charge dq comes in from far away on the right. A dotted circle with the radius a shows how large the finished ball will be.",
  parts: [
    { circle: [0, 0], r: 2.5, dash: true, tone: "quiet", name: "whole" }, { text: "a", at: polar(2.17, 134), tone: "quiet", name: "whole" },
    { circle: [0, 0], r: 1.5, fill: true, tone: "gold", weight: "none", name: "ball" }, ...ring(1.5, 1.75, "layer"), { line: [[0, 0], polar(2.5, 122)], tone: "quiet", weight: "thin", name: "whole" }, { text: "charge q", at: [0, -0.62], name: "ball" }, { line: [[0, 0], polar(1.5, 35)], label: "r", name: "ball" }, { dot: [0, 0], name: "ball" },
    { span: [[1.5, 0], [1.75, 0]], away: 0, tone: "orange", name: "layer" }, { text: "dr", at: [2.08, 0.02], tone: "orange", name: "layer" }, { arrow: [[4.6, 1.35], [1.8, 0.62]], tone: "purple", label: "dq", side: "above", name: "bit" },
  ],
};

/** r⁴ from 0 to 1, in ten strips. */
const STRIPS: Sketch = {
  kind: "curves", x: [0, 1.06], y: [0, 1.1], names: ["", ""], curves: [{ of: "x^4", to: 1, label: "r⁴", tone: "purple" }], area: { from: 0, to: 1, strips: 10, strip: 7 }, ticks: { x: [[1, "a = 1"]], y: [[1, "1"]] },
  also: [{ span: [[0.7, 0], [0.8, 0]], away: -12, label: "dr", side: "below", name: "strip" }, { text: "r", at: [1.14, 0] }],
  alt: "A graph of r⁴ against r. The curve stays close to zero at first and then climbs steeply to 1 at r = 1. Ten upright strips of equal width stand under it, one for each layer. One of them stands out. It is dr wide, and it reaches up to the curve.",
};

/** The voltage while the capacitor is being charged. */
const CHARGING: Sketch = {
  kind: "curves", x: [0, 1.08], y: [0, 1.15], names: ["charge that has crossed", "voltage"], curves: [{ of: "x", to: 1, label: "", name: "line", tone: "orange" }], area: { from: 0, to: 1 }, ticks: { x: [[1, "Q"]], y: [[1, "V"]] },
  marks: [{ x: 0, name: "first" }, { x: 1, name: "last" }], levels: [{ y: 0.5, label: "", name: "average", to: 1 }], also: [{ text: "½ V", at: [-0.09, 0.5], tone: "purple", name: "average" }, { text: "U", at: [0.72, 0.24], name: "area" }],
  alt: "A graph of the voltage against the charge that has crossed. A straight line climbs from zero up to the voltage V, which is reached when all the charge Q has crossed. A level dotted line at half of V marks the average. The area below the slanted line is a triangle, the energy U.",
};

/** Two plates, and the right one pulled away a little. */
const signs = (x: number, sign: "+" | "−", name: string): Part[] => [0.55, 1.5, 2.45].map((y) => ({ dot: [x, y], sign, size: 0.75, name }));
const PULL: Sketch = {
  kind: "free", shows: "Two plates, one of them pulled away a little", rough: "The step dx is drawn much too large.",
  alt: "Two upright plates that face each other, the left one with plus charge, the right one with minus charge. The right one is pulled to the left, toward the other plate. You pull it to the right with the force F, just as hard, and it moves by dx. The dotted line is where it was.",
  parts: [
    { line: [[4, 0], [4, 3]], dash: true, tone: "ink", name: "old place" }, { line: [[1, 0], [1, 3]], tone: "orange", weight: "thick", name: "plates" }, { line: [[4.7, 0], [4.7, 3]], tone: "blue", weight: "thick", name: "plates" }, ...signs(1, "+", "plates"), ...signs(4.7, "−", "plates"),
    { span: [[4, 3], [4.7, 3]], away: 14, label: "dx", side: "above", name: "dx" }, { arrow: [[4.3, 1.5], [2.8, 1.5]], tone: "orange", weight: "thick", label: "pull", side: "above", name: "pull" }, { arrow: [[5.1, 1.5], [6.6, 1.5]], tone: "purple", weight: "thick", label: "F", side: "above", name: "F" },
  ],
};

/** The field of each sheet alone: orange away from the plus sheet, blue toward the minus sheet. */
const SHEETS: Sketch = {
  kind: "free", shows: "Two charged sheets, each with its own field on both sides",
  alt: "Two upright sheets, the left one plus and the right one minus. Orange arrows are the field of the plus sheet alone. They point away from it on both sides. Blue arrows are the field of the minus sheet alone. They point toward it from both sides. All arrows are equally long. Between the sheets the orange and the blue arrows point the same way. Outside they point against each other and cancel.",
  parts: [
    ...([[-1.9, -0.5], [0.8, 2.2], [3.5, 4.9]] as Place[]).flatMap(([a, b], i): Part[] => [
      ...[2.5, 1.1].map((y): Part => ({ arrow: i === 0 ? [[b, y], [a, y]] : [[a, y], [b, y]], tone: "orange", name: i === 1 ? "between, plus field" : "outside, plus field" })), ...[1.9, 0.5].map((y): Part => ({ arrow: i === 2 ? [[b, y], [a, y]] : [[a, y], [b, y]], tone: "blue", name: i === 1 ? "between, minus field" : "outside, minus field" })),
    ]),
    { line: [[0, 0], [0, 3]], tone: "orange", weight: "thick", name: "plus sheet" }, { line: [[3, 0], [3, 3]], tone: "blue", weight: "thick", name: "minus sheet" }, ...signs(0, "+", "plus sheet"), ...signs(3, "−", "minus sheet"),
    { text: "cancel", at: [-1.3, 3.3], name: "outside" }, { text: "add up", at: [1.5, 3.3], name: "between" }, { text: "cancel", at: [4.4, 3.3], name: "outside" },
  ],
};

/** An old voltmeter, seen along its axle. The movable blade has turned 50 degrees into the fixed one. */
const sector = (r: number, from: number, to: number): Place[] => [[0, 0], ...count(0, 45).map((i) => polar(r, from + ((to - from) * i) / 45))];
const METER: Sketch = {
  kind: "free", shows: "The blades of an old voltmeter, seen along the axle",
  alt: "The blades of an old voltmeter, seen along the axle. The fixed blade is a half disc on the left. The movable blade is a half disc on the same axle. It has turned a part of the way in front of the fixed one, and this part is colored. An arrow shows how it is drawn farther in. A small spring sits on the axle, and a pointer that turns with the blade shows a mark on a scale.",
  parts: [
    { line: sector(2, 90, 270), closed: true, fill: true, tone: "blue", name: "fixed" }, { line: sector(1.75, -40, 140), closed: true, fill: true, tone: "orange", name: "movable" }, { line: sector(1.75, 90, 140), closed: true, fill: true, tone: "gold", weight: "thick", name: "facing" },
    { arc: [0, 0], r: 2.35, from: 100, to: 142, tip: true, tone: "purple", name: "twist" }, { arc: [0, 0], r: 3.35, from: -48, to: 20, tone: "quiet", weight: "thin", name: "scale" }, ...count(0, 4).map((i): Part => ({ line: [polar(3.23, -46 + 16 * i), polar(3.47, -46 + 16 * i)], tone: "quiet", weight: "thin", name: "scale" })),
    { line: [[0, 0], polar(3.12, -14)], weight: "thick", name: "pointer" }, { line: count(0, 40).map((i) => polar(0.1 + 0.011 * i, 24 * i)), smooth: true, tone: "ink", weight: "thin", name: "spring" }, { dot: [0, 0] },
    { text: "fixed", at: [-1.1, -0.9], tone: "blue", name: "fixed" }, { text: "movable", at: [0.86, 0.72], tone: "orange", name: "movable" }, { text: "pointer", at: [2.53, -0.2], name: "pointer" }, { text: "spring", at: [0.55, -1.05], name: "spring" },
  ],
};

/** A row of ions with your own in the middle. */
const ROW: Sketch = {
  kind: "free", shows: "A row of ions, plus and minus in turn",
  alt: "A row of ions, plus and minus in turn, with your own ion, a plus, in the middle. The neighbors to the right are at the distances 1, 2, 3 and 4. Above them stands what each adds: 1, −1/2, +1/3 and −1/4. To the left the row goes on in the same way.",
  parts: [
    { line: [[-3.5, 0], [4.5, 0]], dash: true, tone: "quiet" }, { circle: [0, 0], r: 0.46, tone: "gold", weight: "thick", name: "yours" }, { text: "you", at: [0, 0.95], tone: "gold", name: "yours" },
    ...count(-3, 4).map((i): Part => ({ dot: [i, 0], sign: i % 2 ? "−" : "+", size: 1.05, name: i > 0 ? `right, ion ${i}` : i < 0 ? "left" : "yours" })),
    ...["1", "−1/2", "+1/3", "−1/4"].flatMap((adds, i): Part[] => [{ text: adds, at: [i + 1, 0.95], small: true, tone: i % 2 ? "blue" : "orange", name: `right, ion ${i + 1}` }, { text: String(i + 1), at: [i + 1, -0.85], small: true, tone: "quiet", name: "distance" }]),
    { text: "distance", at: [-0.45, -0.85], small: true, tone: "quiet", name: "distance" },
  ],
};

/** The middle layer of the smallest cube, from above. The dark part of an ion lies inside the cube. */
const inside = ([x, y]: Place, r: number): Place[] => {
  const [from, to] = x && y ? (x > 0 ? (y > 0 ? [180, 270] : [90, 180]) : y > 0 ? [270, 360] : [0, 90]) : x ? (x > 0 ? [90, 270] : [-90, 90]) : y > 0 ? [180, 360] : [0, 180];
  return [[x, y], ...count(0, 18).map((i): Place => { const [a, b] = polar(r, from + ((to - from) * i) / 18); return [x + a, y + b]; })];
};
const AROUND: Place[] = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, 1], [-1, -1], [1, -1]];
const SHARES: Sketch = {
  kind: "free", shows: "The middle layer of a cube of ions, seen from above",
  alt: "The middle layer of the cube, seen from above. It is a square with your own plus ion in the middle. A minus ion sits in the middle of each side, and the side cuts it in half. A plus ion sits at each corner, which is an edge of the cube seen from its end, and only a quarter of it lies inside.",
  parts: [
    { line: [[-1, -1], [1, -1], [1, 1], [-1, 1]], closed: true, tone: "ink", name: "cube" }, { circle: [0, 0], r: 0.3, fill: true, tone: "orange", weight: "thick", name: "yours" }, { text: "+", at: [0, 0], name: "yours" }, { text: "you", at: [0, -0.46], name: "yours" },
    ...AROUND.flatMap(([x, y]): Part[] => {
      const tone = x && y ? "orange" : "blue", name = x && y ? "edge" : "face";
      return [{ circle: [x, y], r: 0.3, dash: true, tone, name }, { line: inside([x, y], 0.3), closed: true, fill: true, tone, weight: "thick", name }];
    }),
    { text: "½", at: [1.52, 0], tone: "blue", name: "face" }, { text: "¼", at: [1.45, 1.2], tone: "orange", name: "edge" }, { text: "−", at: [0.84, 0], name: "face" }, { text: "−", at: [-0.84, 0], name: "face" }, { text: "−", at: [0, 0.84], name: "face" }, { text: "−", at: [0, -0.84], name: "face" },
  ],
};

/** The smallest cube, with all 27 ions. The nearer an ion is to us, the larger it is drawn. */
const CORNERS = [-1, 1].flatMap((z) => [1, -1].flatMap((y) => [-1, 1].map((x): [number, number, number] => [x, y, z])));
const IONS = [1, 0, -1].flatMap((y) => [-1, 0, 1].flatMap((z) => [-1, 0, 1].map((x): [number, number, number] => [x, y, z])));
const KIND = ["yours", "faces", "edges", "corners"];
const CUBE: Sketch = {
  kind: "free", shows: "The smallest cube of ions", view: { turn: 14, lift: 26 },
  alt: "A cube of 27 ions. Your own plus ion sits in the middle. The six minus ions in the middle of the faces are at the distance 1. The twelve plus ions in the middle of the edges are at the distance √2. The eight minus ions at the corners are at the distance √3.",
  parts: [
    ...CORNERS.flatMap((a, i) => CORNERS.slice(i + 1).filter((b) => a.filter((c, k) => c !== b[k]).length === 1).map((b): Part => ({ line: [a, b], tone: "quiet", weight: "thin", name: "cube" }))),
    { line: [[0, 0, 0], [1, 0, 0]], tone: "blue", weight: "thick", label: "1", side: "below", name: "faces" }, { line: [[0, 0, 0], [1, 0, 1]], tone: "orange", weight: "thick", name: "edges" }, { text: "√2", at: [0.56, 0, 0.22], tone: "orange", name: "edges" }, { line: [[0, 0, 0], [-1, -1, 1]], tone: "purple", weight: "thick", label: "√3", side: "left", name: "corners" },
    ...IONS.map((at): Part => { const far = at.filter(Boolean).length; return { dot: at, sign: far % 2 ? "−" : "+", size: far ? 0.74 - 0.16 * at[1] : 1.25, name: KIND[far] }; }),
  ],
};

/** Six protons and all pairs. The sixth brings five of them. */
const PROTONS = count(0, 5).map((i) => polar(2, 60 * i + 30));
const SIX: Sketch = {
  kind: "free", shows: "Six protons with a line for each pair",
  alt: "Six protons in a ring, with a line for each pair. Ten thin blue lines join the first five protons. Five orange lines lead from the sixth proton to each of the others.",
  parts: [
    ...count(1, 4).flatMap((i) => count(i + 1, 5).map((j): Part => ({ line: [PROTONS[i], PROTONS[j]], tone: "blue", weight: "thin", name: "ten" }))), ...count(1, 5).map((i): Part => ({ line: [PROTONS[0], PROTONS[i]], tone: "orange", weight: "thick", name: "five" })),
    ...PROTONS.map((at, i): Part => ({ dot: at, sign: "+", size: 1.15, name: i ? "ten" : "sixth, five" })), { text: "the sixth", at: [2.35, 1.5], tone: "orange", name: "sixth, five" },
  ],
};

/** The lowest steps of energy of the twins, in millions of electron volts. */
const rungs = (x: number, name: string, energies: number[], side: "left" | "right"): Part[] => [
  ...energies.map((energy): Part => ({ line: [[x, energy], [x + 2, energy]], tone: side === "left" ? "orange" : "blue", weight: "thick", name })), ...energies.map((energy): Part => ({ text: energy ? energy.toFixed(1) : "lowest", at: [side === "left" ? x - (energy ? 0.62 : 0.95) : x + (energy ? 2.62 : 2.95), energy + (energy > 4.5 ? 0.06 : energy > 4 ? -0.06 : 0)], name })), { text: name, at: [x + 1, -0.5], tone: side === "left" ? "orange" : "blue", name },
];
const TWINS: Sketch = {
  kind: "free", shows: "The steps of energy of two nuclei side by side",
  alt: "Two ladders of energy side by side, in millions of electron volts above the lowest state. The first steps of boron-11 are at 2.1, 4.4 and 5.0, those of carbon-11 at 2.0, 4.3 and 4.8. Dotted lines join each step to its partner, and they are nearly level.",
  parts: [...[[0, 0], [2.1, 2], [4.4, 4.3], [5, 4.8]].map(([a, b]): Part => ({ line: [[2, a], [3, b]], dash: true, tone: "quiet" })), ...rungs(0, "boron-11", [0, 2.1, 4.4, 5], "left"), ...rungs(3, "carbon-11", [0, 2, 4.3, 4.8], "right"), ...[-0.62, 5.62].map((x): Part => ({ text: "MeV", at: [x, 5.65], small: true, tone: "quiet" }))],
};

/** One ball of radius 1 becomes two with half its volume, so 0.794 of its radius. */
const SPLIT: Sketch = {
  kind: "free", shows: "One ball of charge, and the two balls it splits into",
  alt: "On the left one large ball with 92 charges e. On the right the two balls it splits into, each with 46 charges e. Their radius is 0.79 of the old one, though each has only half the volume. Arrows show that they push each other apart.",
  parts: [
    { circle: [0, 0], r: 1, fill: true, tone: "gold", name: "before" }, { text: "92 e", at: [0, -0.32], name: "before" }, { line: [[0, 0], [1, 0]], label: "1", side: "above", name: "before" }, { arrow: [[1.25, 0], [2.05, 0]], tone: "quiet" },
    ...[1, -1].flatMap((side): Part[] => [{ circle: [3.1, side * 0.86], r: 0.794, fill: true, tone: "orange", name: "halves" }, { text: "46 e", at: [3.1, side * 0.86 - 0.3], name: "halves" }, { arrow: [[4.15, side * 0.45], [4.15, side * 1.35]], tone: "purple", name: "push" }]),
    { line: [[3.1, 0.86], [3.894, 0.86]], label: "0.79", side: "above", name: "radius" },
  ],
};

/** A block of space between two plates. */
const BLOCK: Sketch = {
  kind: "free", shows: "The space between two plates", view: { turn: 26, lift: 20 },
  alt: "Two level plates, one above the other. Each has the area A, and the gap between them is d. The field E runs straight down from the upper plate to the lower one, equally strong everywhere. The space between the plates is a block with the volume A times d.",
  parts: [
    { line: [[0, 0, 0], [3, 0, 0], [3, 2.4, 0], [0, 2.4, 0]], closed: true, fill: true, tone: "blue", name: "lower plate" }, ...([[0, 0], [3, 0], [3, 2.4], [0, 2.4]] as Place[]).map(([x, y]): Part => ({ line: [[x, y, 0], [x, y, 1.7]], dash: true, tone: "gold", name: "volume" })),
    { line: [[0, 0, 0], [3, 0, 0], [3, 0, 1.7], [0, 0, 1.7]], closed: true, fill: true, weight: "none", tone: "gold", name: "volume" }, { line: [[3, 0, 0], [3, 2.4, 0], [3, 2.4, 1.7], [3, 0, 1.7]], closed: true, fill: true, weight: "none", tone: "gold", name: "volume" },
    ...[0.5, 1.5, 2.5].map((x, i): Part => ({ arrow: [[x, 0, 1.68], [x, 0, 0.05]], tone: "purple", name: "E", ...(i === 1 && { label: "E", side: "right" as const }) })), { line: [[0, 0, 1.7], [3, 0, 1.7], [3, 2.4, 1.7], [0, 2.4, 1.7]], closed: true, fill: true, tone: "orange", label: "A", name: "A" },
    { span: [[0, 0, 0], [0, 0, 1.7]], away: 12, label: "d", side: "left", name: "d" },
  ],
};

/**
 * Two round pieces of metal, the foils between them, and one tube of field lines. For two round pieces all of these are
 * circles, and a place is known by two numbers: t says on which foil it lies, and s (in degrees) on which field line.
 */
const place = (t: number, s: number): Place => {
  const under = Math.cosh(t) - Math.cos((s * Math.PI) / 180);
  return [Math.sinh(t) / under, Math.sin((s * Math.PI) / 180) / under];
};
const SKIN = Math.log(3), [LOW, HIGH] = [128, 100];
const fieldLine = (s: number, from: number, to: number) => count(0, 20).map((i) => place(from + ((to - from) * i) / 20, s));
const foil = (t: number, from: number, to: number) => count(0, 20).map((i) => place(t, from + ((to - from) * i) / 20));
const FOILS: Sketch = {
  kind: "free", shows: "Two pieces of metal with foils between them and a tube of field lines",
  alt: "Two round pieces of metal, the left one with charge +Q, the right one with −Q. Three thin foils stand between them, each along a surface of equal voltage. A narrow tube of field lines bends from a small patch on the left piece to a small patch on the right one. The foils cut it into four short boxes. The field lines meet every foil and the metal at right angles.",
  parts: [
    { circle: [-1.25, 0], r: 0.75, fill: true, tone: "orange", label: "+Q", name: "metal" }, { circle: [1.25, 0], r: 0.75, fill: true, tone: "blue", label: "−Q", name: "metal" },
    ...[-1, 0, 1].map((k): Part => ({ line: foil((k * SKIN) / 2, 62, 298), smooth: true, tone: "gold", name: "foils" })), { text: "foils", at: [0, 1.88], tone: "gold", name: "foils" },
    { line: [...fieldLine(LOW, -SKIN, SKIN), ...fieldLine(HIGH, SKIN, -SKIN)], closed: true, fill: true, tone: "purple", weight: "none", name: "tube" }, { arrow: fieldLine(LOW, -SKIN, SKIN), tone: "purple", weight: "thin", name: "tube" }, { arrow: fieldLine(HIGH, -SKIN, SKIN), tone: "purple", weight: "thin", name: "tube" },
    ...[-1, 0, 1].map((k): Part => ({ line: foil((k * SKIN) / 2, LOW, HIGH), tone: "gold", weight: "thick", name: "foils" })),
  ],
};

/** One tube, drawn straight, with its four boxes. */
const TUBE: Sketch = {
  kind: "free", shows: "One tube of field lines, cut into four boxes",
  alt: "One tube of field lines, drawn straight. Metal closes it at both ends, and three foils cut it into four boxes. Every box has the charge q on its left end and −q on its right end, and the field runs from the one to the other. The small voltages of the four boxes add up to V, the voltage between the two pieces of metal.",
  parts: [
    { line: [[2, 0], [4, 0], [4, 1.6], [2, 1.6]], closed: true, fill: true, tone: "purple", weight: "none", name: "box" }, ...[0, 1.6].map((y): Part => ({ line: [[0, y], [8, y]], tone: "purple", weight: "thin", name: "tube" })),
    ...count(0, 3).map((i): Part => ({ arrow: [[2 * i + 0.6, 0.8], [2 * i + 1.2, 0.8]], tone: "purple", weight: "thin", name: i === 1 ? "field, box" : "field" })),
    { line: [[-0.35, 0], [0, 0], [0, 1.6], [-0.35, 1.6]], closed: true, fill: true, tone: "ink", name: "metal" }, { line: [[8.35, 0], [8, 0], [8, 1.6], [8.35, 1.6]], closed: true, fill: true, tone: "ink", name: "metal" }, ...[2, 4, 6].map((x): Part => ({ line: [[x, -0.15], [x, 1.75]], tone: "gold", weight: "thick", name: "foils" })),
    ...count(0, 3).flatMap((i): Part[] => [{ text: "q", at: [2 * i + 0.34, 0.8], tone: "orange", name: i === 1 ? "charges, box" : "charges" }, { text: "−q", at: [2 * i + 1.56, 0.8], tone: "blue", name: i === 1 ? "charges, box" : "charges" }]),
    ...count(0, 3).map((i): Part => ({ span: [[2 * i + 0.1, 0], [2 * i + 1.9, 0]], away: -17, name: i === 1 ? "small voltages, box" : "small voltages" })), { span: [[0, 0], [8, 0]], away: -34, tone: "ink", label: "V", side: "below", name: "V" },
  ],
};

/** V times V′ as a rectangle, and what is added when both grow a little. */
const PRODUCT: Sketch = {
  kind: "free", shows: "A rectangle that grows a little on two sides", rough: "The strips are drawn much too thick.",
  alt: "A rectangle. Its lower side is V and its left side V′, so its area is V times V′. When both sides grow a little, two thin strips are added. The one on the right is the change of V, as high as V′. The one on top is the change of V′, as wide as V. The tiny corner between them is left empty.",
  parts: [
    { line: [[0, 0], [4, 0], [4, 2.3], [0, 2.3]], closed: true, fill: true, tone: "blue", label: "V × V′", side: "in", name: "area" }, { text: "V", at: [2, -0.35], name: "area" }, { text: "V′", at: [-0.35, 1.15], name: "area" },
    { line: [[4.06, 0], [4.45, 0], [4.45, 2.3], [4.06, 2.3]], closed: true, fill: true, tone: "orange", name: "right" }, { text: "change of V\ntimes V′", at: [5.85, 1.15], tone: "orange", name: "right" }, { line: [[0, 2.36], [4, 2.36], [4, 2.7], [0, 2.7]], closed: true, fill: true, tone: "purple", name: "top" }, { text: "V times change of V′", at: [2, 3.05], tone: "purple", name: "top" },
  ],
};

/** The space around a point charge, cut like an onion. */
const ONION: Sketch = {
  kind: "free", shows: "Thin shells around a point charge", rough: "The shells are drawn much too thick.",
  alt: "A point charge with shells around it like the skins of an onion, cut through the middle. A dotted circle with the radius a marks where we begin to count. One shell farther out stands out in orange. It has the radius r and is dr thick.",
  parts: [
    ...[3.35, 3, 1.6, 1.2].map((r): Part => ({ circle: [0, 0], r, tone: "blue", weight: "thin", name: "shells" })), ...ring(2, 2.6, "shell"), { circle: [0, 0], r: 0.8, fill: true, tone: "quiet", dash: true, name: "start" },
    { line: [[0, 0], polar(0.8, 260)], name: "start" }, { text: "a", at: [-0.38, -0.38], name: "start" }, { line: [[0, 0], polar(2, 40)], tone: "ink", name: "shell" }, { text: "r", at: polar(1.4, 53), name: "shell" }, { dot: [0, 0], sign: "+", size: 0.95, name: "charge" }, { text: "dr", at: polar(2.3, -5), small: true, tone: "ink", name: "shell" },
  ],
};

/** The energy in each shell of the charged ball, in units of Q² / (4π ε₀ a), with a = 1. The areas end a hair below the curves, so that they do not cover them. */
const PROFILE: Sketch = {
  kind: "curves", x: [0, 4], y: [0, 0.6], names: ["r", "energy in a shell"], curves: [{ of: "0.5 / x^2", from: 1, label: "", name: "outside", tone: "orange" }, { of: "0.5 x^4", to: 1, label: "", name: "inside", tone: "blue" }], ticks: { x: [[1, "a"]] },
  also: [
    { line: [[1, 0], ...count(0, 30).map((i): Place => [1 + i / 10, 0.5 / (1 + i / 10) ** 2 - 0.004]), [4, 0]], closed: true, fill: true, weight: "none", tone: "orange", name: "half" }, { text: "½", at: [1.45, 0.09], tone: "orange", name: "half" },
    { line: [...count(0, 20).map((i): Place => [i / 20, Math.max(0, 0.5 * (i / 20) ** 4 - 0.004)]), [1, 0]], closed: true, fill: true, weight: "none", tone: "blue", name: "tenth" }, { text: "1/10", at: [0.4, 0.2], tone: "blue", name: "tenth" }, { line: [[1, 0], [1, 0.5]], dash: true, tone: "ink", name: "skin" }, { dot: [1, 0.5], size: 1.3, name: "skin" }, { text: "surface", at: [1.5, 0.54], name: "skin" },
  ],
  alt: "A graph of the energy in a shell against its radius r. Inside the ball it rises, slowly at first and then steeply, up to the surface of the ball at r = a. Outside it falls, quickly at first and then slowly. Both curves meet at the surface. The area under the inner curve is 1/10, that under the outer one, all the way out, is ½.",
};

/** The two fields at a place close by and at one farther out. Between them lies the ball that has the two charges at its ends. */
const fields = (up: number): Part[] => {
  const size = 1.15 / (1 + up * up) ** 1.5;
  return [{ arrow: [[0, up], [size, up + size * up]], tone: "orange", label: "E₁", side: "above", name: up < 1 ? "help" : "against" }, { arrow: [[0, up], [size, up - size * up]], tone: "blue", label: "E₂", side: "below", name: up < 1 ? "help" : "against" }, { dot: [0, up], name: up < 1 ? "help" : "against" }];
};
const WEAKER: Sketch = {
  kind: "free", shows: "A plus and a minus charge with their two fields at two places",
  alt: "A plus charge on the left and a minus charge on the right. A dotted circle has them at the two ends of its width. At a place inside it E₁, the field away from the plus charge, and E₂, the field toward the minus charge, both point mostly to the right and help each other. At a place above it E₁ points steeply up and E₂ steeply down, so they work against each other.",
  parts: [{ circle: [0, 0], r: 1, dash: true, tone: "quiet", name: "ball" }, ...fields(0.5), ...fields(1.75), { dot: [-1, 0], sign: "+", size: 1.2, name: "plus" }, { dot: [1, 0], sign: "−", size: 1.2, name: "minus" }, { text: "help", at: [-0.38, 0.5], name: "help" }, { text: "against", at: [-0.5, 1.75], name: "against" }],
};

export const LESSON = lesson("electric-energy", "Energy in electric fields", "Where does a charged cloud keep its energy?", "Count the energy of charges pair by pair, use it to find forces, salt crystals and the size of a nucleus, and then ask where the energy really is.", 160, [
  read("Pushing charges together",
    "Take two charges of the same kind and push them toward each other. They fight you the whole way, so you're doing work. Then let go, and they fly apart and give all of it back. So while you were holding them there, the energy must have been stored somewhere. In this lesson we'll find out how much there is, use it to understand salt crystals and atomic nuclei, and finally ask the hard question of where it was.",
    "The amount is the easy part, because we already know the voltage around a charge. At a distance r from the charge q₁ it's q₁ / (4π ε₀ r), and voltage is the work it takes to bring in one coulomb from far away. You're bringing in q₂ coulombs, so you multiply by q₂:",
    "U = q₁ q₂ / (4π ε₀ r)",
    "This looks a lot like Coulomb's law, with the same constant, 1 / (4π ε₀) = 9 × 10⁹. But here we divide by r only once instead of squaring it. The force tells you how hard the push is at one spot, while the energy is the work added up over the whole trip in.",
    "We count the energy as zero when the charges are very far apart. If they have opposite signs, U comes out negative, and that makes sense: they pull each other in and give energy away as they come, so they end up with less than zero. To separate them again, you'd have to put that energy back."),
  work("One after another", ["What if there are more than two charges? Then we bring them in one at a time, each from far away, and pay for each one as it arrives. Let's do it with three, and write U₁₂ for the energy of charges 1 and 2 as a pair.", PAIRS], [
    ["The first costs nothing", "There's nothing around yet to push back on it.", point("1")],
    ["The second costs U₁₂", "The only thing it feels is the first charge.", point("+2", "+U₁₂")],
    ["The third costs U₁₃ + U₂₃", "It feels both of the others. Their voltages add at the place where it ends up, so the two costs add as well.", "Which charges does the third one feel?", point("+3", "+U₁₃", "+U₂₃")],
    ["U = U₁₂ + U₁₃ + U₂₃", "So three charges give us three pairs. If you'd brought them in a different order, you'd have ended up with the same three.", point("U₁₂", "U₁₃", "U₂₃")],
  ], "The same thing works with any number of charges. Every pair gets counted exactly once, so the electric energy of the whole collection is the sum over all its pairs."),
  number("Four equal charges sit so that each is equally far from the three others. Each pair holds 2 joules. What is the total energy?", 12, "J", "Count the pairs, not the charges.", "The first charge has 3 partners, the second adds 2 new pairs, and the third adds 1 more. That's 6 pairs, and 6 × 2 = 12 J. You could also say that each of the 4 charges has 3 partners, which makes 12, and then take half, because you've counted every pair from both ends. That half is going to come up again and again."),
  work("Charge times voltage, halved", ["Listing all the pairs gets tedious when there are a lot of charges, so here's another way to get the same sum. Pick one charge, find the voltage that all the others make where it sits, and multiply the two. That's its energy with all the others. Now do this for every charge and add up the results. With three charges, we can see exactly what that gives. In the drawing, each charge has an arrow to every partner it's counted with.", TWICE], [
    ["q₁ V₁ = U₁₂ + U₁₃", "V₁ is the voltage that the other charges make at the place of q₁. So this is the energy the first charge has with the second and with the third.", point("+first", "1")],
    ["q₂ V₂ = U₁₂ + U₂₃", "We do the same for the second charge, whose partners are the first and the third.", point("+second", "2")],
    ["q₃ V₃ = U₁₃ + U₂₃", "And the third charge has the first two as partners.", point("+third", "3")],
    ["The sum is 2 U₁₂ + 2 U₁₃ + 2 U₂₃", "Every pair shows up twice, because each of its two charges counted it.", "How often does each pair turn up in the three lines?", point("first", "second", "third", "pairs")],
    ["U = ½ (q₁ V₁ + q₂ V₂ + q₃ V₃ + …)", "So we take half of the sum. The dots are there because nothing in the argument depended on having only three charges."],
  ]),
  read("Charge like jam",
    "Often the charge is smeared out, like jam on bread, instead of sitting in separate lumps. Then we cut it into tiny bits dq and add up ½ V dq over all of them.",
    "There's one thing to worry about, though. In our formula, V was the voltage made by all the other charges. In the jam, we'd like to use the voltage of everything, including the bit we're looking at. Is that allowed?",
    "It is, as long as the bits are small enough. If you make a bit half as wide, it holds only an eighth of the charge. Everything in it is twice as close together, which doubles the voltage again, so altogether the voltage the bit makes for itself drops to a quarter. Keep cutting and it fades away to nothing. But if the charge came in true points, we couldn't keep cutting, and that's going to cause real trouble at the end of this lesson."),
  work("Work one through: three charges, counted twice", ["Three small charges sit at the corners of a triangle with sides of 0.3 m. Two of them are +1 millionth of a coulomb and one is −1 millionth. How much energy do they have? We have two ways to count, so let's use both and see if they agree. We'll start with the pairs.", SIGNS], [
    ["10⁻⁶ × 10⁻⁶ = 10⁻¹²", "Every charge here is a millionth of a coulomb, so this is q₁ q₂ for any of the pairs, except for the sign."],
    ["9 × 10⁹ × 10⁻¹² / 0.3 = 0.03 J", "All the sides are the same length, so every pair has this much energy, and the only thing left to settle is whether it's plus or minus.", point("sides")],
    ["Plus and plus: +0.03 J", "The two plus charges repel, so their energy is positive. There's just one pair like that.", point("+repel")],
    ["Plus and minus: −0.03 J, twice", "The minus charge attracts both of the plus charges, which gives us two pairs with negative energy.", "How many pairs attract?", point("+attract")],
    ["0.03 − 0.03 − 0.03 = −0.03 J", "When we add up the three pairs, the attraction wins.", point("repel", "attract")],
  ]),
  work("The same by voltages", ["Now let's take half of charge times voltage for each of the three. If we've done this right, we should get −0.03 J again."], [
    ["9 × 10⁹ × 10⁻⁶ / 0.3 = 30,000 V", "This is the voltage that one of the plus charges makes at the next corner. The minus charge makes −30,000 V."],
    ["At each plus charge: 30,000 − 30,000 = 0 V", "A plus charge has one plus and one minus for neighbors, and their voltages cancel."],
    ["At the minus charge: 30,000 + 30,000 = 60,000 V", "Both of its neighbors are plus, so here the voltages add."],
    ["½ × (−10⁻⁶) × 60,000 = −0.03 J", "The two plus charges sit at zero volts and add nothing, so the minus charge gives us the whole answer. It matches.", "Which of the three charges adds anything to the sum?"],
  ], "The minus sign tells you that these charges would rather be together. As they came in from far away, they gave you 0.03 J overall, and you'd have to pay it back to take them apart."),
  read("A ball of charge",
    "What does it cost to build a whole ball, of radius a, filled evenly with a charge Q? We'll need the answer for atomic nuclei. Let's build the ball like a snowball, bringing in one thin layer after another from far away and spreading it over what's already there.",
    "The first layers are nearly free, because there's hardly any charge to push them back. The later ones cost more and more. So we'll first find the cost of a single layer, at the moment when the ball has grown to some radius r, and then add up all the layers."),
  work("The cost of one layer", ["Suppose the ball has grown to a radius r so far. What does it cost to bring in the next bit of charge, dq?", SNOWBALL], [
    ["So far the ball holds q = Q r³ / a³", "The charge is spread evenly, so the part we've built has the same share of the charge as it has of the volume, and volume goes as the cube of the radius. When the ball is half its final size, it holds only an eighth of the charge.", point("ball", "whole")],
    ["dU = q dq / (4π ε₀ r)", "From the outside, a ball of charge acts as if all of it were at the center. The new bit ends up on the surface, a distance r from there, so this is just the energy of two charges, q and dq.", point("ball", "bit")],
    ["The next layer has the volume 4π r² dr", "Now we need to know how big dq is. The layer covers a ball whose surface is 4π r², and it's dr thick.", point("layer")],
    ["That is the share 3 r² dr / a³ of the whole ball", "We divide the volume of the layer by the volume of the finished ball, (4/3)π a³.", "The whole ball has the volume (4/3)π a³. What share of it is the layer?", point("layer", "whole")],
    ["So it holds dq = 3 Q r² dr / a³", "An even ball again means the same share of the charge."],
    ["dU = 3 Q² r⁴ dr / (4π ε₀ a⁶)", "We put q and dq into the energy. The r³ and r² multiply to r⁵, and dividing by r leaves r⁴."],
  ], "So now we know what the next layer costs, no matter how far along we are."),
  work("Add up all layers", ["In dU, everything except r⁴ dr is a fixed number. So all we have to do is add up r⁴ dr for all the layers from the center out to a. In the drawing, each layer is a strip that's dr wide and r⁴ high, like the orange one.", STRIPS], [
    ["With a = 1 and ten layers: about 0.198", "Let's do it the crude way first, so we know what to expect. Each layer is 0.1 thick. Take r at the middle of each one, 0.05, 0.15 and so on up to 0.95, raise it to the fourth power, add them all up, and multiply by 0.1.", point("area")],
    ["r⁵ / 5 is the formula whose slope is r⁴", "For the exact answer, we look for something that climbs at the rate r⁴. The slope of r⁵ is 5 r⁴, so a fifth of r⁵ will do."],
    ["The sum of r⁴ dr is a⁵ / 5", "Slope times a small step is how much you climb in that step. So all the little pieces r⁴ dr together are the whole climb of r⁵ / 5, which goes from 0 at the center to a⁵ / 5 at the surface. With a = 1 that's 0.2, so our ten layers weren't bad at all.", "Each r⁴ dr is a small climb of r⁵ / 5. How high do all the climbs take you, from 0 to a?", point("area", "r⁴")],
    ["U = 3 Q² / (4π ε₀ a⁶) × a⁵ / 5", "Now we put the fixed numbers back in front."],
    ["U = (3/5) Q² / (4π ε₀ a)", "The a⁵ on top cancels five of the six factors of a below, so only one is left."],
  ], "It's three fifths of the energy that two charges Q would have at a distance a from each other."),
  read("What the formula says",
    "Putting twice as much charge into the ball costs four times the energy, because there's twice as much to bring in and it's pushed back twice as hard.",
    "And if you squeeze the same charge into a ball half the size, the energy doubles, since everything is now twice as close together. So crowding charge into a small ball is expensive. A nucleus is about the smallest ball there is, so this formula will be worth remembering when we get there."),
  read("Capacitors",
    "The most common way to store electric energy on purpose is a capacitor, which is just two metal plates close together, one with extra electrons and the other missing the same number. If you double the charge on them, the field between them doubles, and so does the voltage. The charge and the voltage always go up together.",
    "We write that as Q = C V, where Q is the charge on one plate and V is the voltage between the two. The number C is called the capacitance, and it tells you how much charge the plates take for each volt. It's measured in farads (F), so a capacitor of one millionth of a farad takes one millionth of a coulomb for every volt."),
  work("Charge it bit by bit", ["To charge a capacitor, we carry charge from one plate to the other, a little at a time. How much work does that take in all?", CHARGING], [
    ["The first bit costs nothing", "The plates are still neutral, so there's no voltage to work against.", point("first")],
    ["The last bit crosses at the full voltage V", "By then almost all the charge is in place, and it's pushing back.", point("last")],
    ["On average it is half of V", "The voltage rises in step with the charge that has crossed, so its average is halfway between 0 and V.", "The voltage climbs evenly from 0 to V. What is its average?", point("+average", "line")],
    ["U = ½ Q V", "The work is all the charge times the average voltage. In the drawing it's the triangle under the line.", point("+area")],
    ["U = ½ Q V = ½ C V² = ½ Q² / C", "Since Q = C V, we can trade Q for C V, or V for Q / C, and write the same energy in two other ways. We'll use whichever one has the things we know in it."],
    ["½ (Q V₁ − Q V₂) = ½ Q V", "We can check this with our rule about half of charge times voltage. One plate has the charge Q at the voltage V₁ and the other has −Q at V₂, and the difference between the two voltages is V."],
  ], "The flash in a camera works like this. A small battery takes a few seconds to fill the capacitor, and then the lamp empties it all at once."),
  graph("Charge it up", "Slide the voltage up and watch what the stored energy does. What happens when you double the voltage?", "capacitor", "Doubling the voltage stores four times the energy. You've moved twice as much charge, and on average you've pushed it across twice the voltage."),
  number("A 100 µF capacitor is charged to 10 V. How many millijoules does it hold?", 5, "mJ", "Use ½ C V², with C = 0.0001 F.", "½ × 0.0001 × 100 = 0.005 J, which is 5 mJ."),
  read("Forces from energy",
    "The two plates of a capacitor have opposite charges, so they pull on each other. How hard? You could add up the pull between every bit of charge on one plate and every bit on the other. But now that we know the energy, there's a much lazier way.",
    "Imagine pulling the plates apart by a tiny distance dx. If you pull with a force F, you do the work F dx. As long as the plates aren't connected to anything, that work has nowhere to go except into the stored energy. So the force is just the change in the energy divided by the distance you moved.",
    PULL,
    "Notice that we never have to ask where each bit of charge is sitting. We only have to know how the energy changes when the gap gets a little wider."),
  work("The pull between two plates", ["Let's try it. The plates have an area A and a gap x between them. They carry Q and −Q, and none of that charge can leave. How does the energy change with x?"], [
    ["C = ε₀ A / x", "This is the capacitance of two plates, from the lesson on pairs of charges. A wider gap makes it smaller."],
    ["U = ½ Q² x / (ε₀ A)", "The charge is what stays fixed, so ½ Q² / C is the form to use. We put C into it.", "We have three forms of the energy. Which one is best when Q cannot change?"],
    ["A small step dx adds ½ Q² dx / (ε₀ A)", "The energy is just x times a fixed number, so it grows evenly as the gap widens."],
    ["F = ½ Q² / (ε₀ A)", "Dividing by the distance dx gives us the force."],
    ["Q / (ε₀ A) = E", "Part of this looks familiar. The field between the plates is the charge on each square meter divided by ε₀."],
    ["F = Q² / (2 ε₀ A) = ½ Q E", "So we can write E for that part of the force."],
  ], "The pull on a plate is half of its charge times the field between the plates."),
  read("Why only half?",
    "The force on a charge is supposed to be the charge times the field. So where does the half come from? It's there because no charge can pull on itself. A single charged sheet makes a field on both of its sides, and that field can't move the sheet that made it.",
    SHEETS,
    "In the drawing, the orange arrows are the field of the plus sheet and the blue arrows are the field of the minus sheet. Between the plates they point the same way and add up, and outside they cancel. So each plate supplies half of the field between them, and each one feels only the half that comes from the other.",
    "There's another way to see it. The charge on a plate sits in a very thin skin at the surface of the metal. The field is E at the outer edge of that skin and zero inside the metal, and on the way in it drops in step with the charge you've already passed. So the outermost charge feels all of E, the innermost feels nothing, and the average is half."),
  read("It works for any machine",
    "This trick of imagining a small movement works for any electric machine, no matter how awkward its shape is. All you need is how the capacitance changes when something moves, and if you can't calculate that, you can measure it.",
    "But there's a trap. We said the plates weren't connected to anything, so that all of your work had to go into the capacitor. What if they are connected? The next few questions will take you there."),
  number("Two plates carry +2 µC and −2 µC, and the field between them is 1,000,000 volts per meter. How hard do they pull on each other?", 1, "N", "The pull is half of charge times field, and 2 µC is 2 × 10⁻⁶ C.", "½ × 2 × 10⁻⁶ × 10⁶ = 1 N. If you got 2 N, you let each plate pull on itself."),
  ask("You pull the plates of a charged, disconnected capacitor farther apart. What happens to the stored energy?", 0, [["It goes up", "Right. The plates attract each other, so you had to do work to separate them. The field is as strong as before, but now it fills more space."], ["It goes down", "You were pulling against an attraction, so you put work in. Where did it go?"], ["It stays the same", "The charge stays the same, but the voltage rises as the gap widens, and so does the energy."]]),
  ask("Now the capacitor stays connected to a battery while you pull. The voltage is fixed, the capacitance falls, so ½ C V² falls. But you did work. Where did the energy go?", 1, [["It's lost, so energy isn't conserved here", "Whenever energy seems to disappear, look for a part of the system you've left out."], ["Into the battery", "Right. Charge flows back into the battery, and it takes along both your work and the energy the capacitor lost. If you forget the battery, you get the wrong sign for the force and think the plates repel."], ["The plates now repel, so you did no work", "They still have opposite charges, so they attract each other just as before."]]),
  work("Count the battery too", ["Let's do that sum properly. The plates are connected to a battery, so the voltage V stays fixed. This time we'll let them move a little closer together, by a distance dx, so the capacitance grows by a small amount dC. Where does all the energy go?"], [
    ["The capacitor gains ½ V² dC", "Its energy is ½ C V², and C is the only thing that changes."],
    ["Its charge grows by V dC", "The charge is C V, and again only C changes."],
    ["The battery gives V² dC", "It has to push that extra charge V dC through V volts, and the work for that is charge times voltage. So the battery pays exactly twice what the capacitor gains."],
    ["½ V² dC is left over", "The other half must have gone somewhere, and the only thing left is the work done by the force as it pulled the plates together.", "The battery gives V² dC and the capacitor keeps ½ V² dC. How much is left, and who gets it?"],
    ["F dx = ½ V² dC", "That work is the force times the distance the plates moved."],
    ["F = ½ V² dC/dx", "We divide by dx to get the force."],
  ], "So the force is half the voltage squared, times how fast the capacitance grows as the plates move, and it always pulls toward more capacitance. If you pull the plates apart instead, everything runs in reverse: charge flows back, and it's the battery that gets paid."),
  work("Is it the same pull?", ["Without the battery, we found that the pull was ½ Q E. The new formula had better give the same thing, because a plate can't tell whether there's a battery attached. For this check, let x be the gap again, so that a bigger x means farther apart."], [
    ["dC/dx = −ε₀ A / x²", "The capacitance is ε₀ A / x, and the slope of 1/x is −1/x². It's negative because a wider gap means less capacitance."],
    ["F = −½ V² ε₀ A / x²", "We put that into the formula for the force."],
    ["V / x = E and ε₀ A V / x = Q", "The field is the voltage divided by the gap, and the charge is C V. Both of these are hiding in our force."],
    ["F = −½ Q E", "One factor of V / x is the field, and everything that's left, except for the −½, is the charge.", "Can you find E and Q in it?"],
  ], "It's the same pull as before. The minus sign says that it points toward a smaller gap, so the plates attract."),
  read("Weighing volts",
    "The same trick works for something that turns. For a turn, the work is the twist times the angle, just as it's force times distance for a push. So if you divide the change in energy by a small angle, you get the twist, which is called the torque.",
    "One old kind of voltmeter is built on this. Movable metal blades are free to swing in between fixed ones. The farther they swing in, the more metal faces metal (the gold part in the drawing) and the larger the capacitance gets. So the voltage pulls the blades in while a small spring holds them back, and a pointer shows where they come to rest.",
    METER,
    "Once the pointer has settled, a steady voltage doesn't have to supply any current to hold it there. The meter works on alternating voltage too, because the twist depends on V², and that stays positive when plus and minus trade places."),
  number("In such a meter the blades are twisted with a certain force at 200 volts. How many times stronger is the twist at 600 volts, with the blades in the same place?", 9, "times", "The voltage comes in squared.", "600 is 3 times 200, and 3² = 9. That's why the marks on this kind of meter are crowded together at the low end of the scale."),
  read("What holds salt together?",
    "So far we've used energy to find forces. It can also tell us how strong a piece of matter is, and ordinary table salt is a good test. In salt, every sodium atom has given one electron to a chlorine atom, so the crystal is made of charged atoms, called ions. The plus and minus ions alternate like the squares of a chessboard, but in three dimensions. X-rays tell us that neighbors are 2.81 × 10⁻¹⁰ meters apart.",
    "Can plain electric attraction explain how much energy it takes to pull a crystal like that apart? All we have to do is add up the pairs. We'll start with one pair of neighbors, go on to a single row, and then take on the whole crystal."),
  work("One pair of neighbors", ["At this scale a joule is absurdly large, so we'll use the electron volt (eV), the energy one electron gets from 1 volt. It suits this problem perfectly. Each ion is missing exactly one electron or has one extra, so its energy in electron volts is the same number as the voltage where it sits."], [
    ["9 × 10⁹ × 1.6 × 10⁻¹⁹ = 1.44 × 10⁻⁹", "This is the usual constant times the charge of one ion. Dividing it by a distance gives the voltage there."],
    ["1.44 × 10⁻⁹ / 10⁻¹⁰ = 14.4 V", "Let's take 10⁻¹⁰ m first, because it's about the size of an atom and makes the arithmetic easy."],
    ["Two such ions that far apart have 14.4 eV", "One of them sits in the voltage of the other. This is a good number to hang on to, because we'll use it again for nuclei."],
    ["14.4 / 2.81 = 5.12 eV", "The energy goes as one over the distance, so the real spacing in salt makes it 2.81 times smaller.", "Our neighbors are 2.81 times as far apart. What is their energy?"],
    ["−5.12 eV", "A plus ion and a minus ion attract, so the energy is negative."],
  ], "To keep the numbers simple from here on, we'll use 5.12 eV as our unit of energy and the gap between neighbors as our unit of length."),
  work("One row", ["Now imagine sitting on one ion and looking along its row to one side. The neighbor at distance 1 attracts you, the next one at distance 2 repels you, the one at 3 attracts you, and so on. We want to know how tightly you're held, so we'll count attraction as plus.", ROW], [
    ["1 − 1/2 + 1/3 − 1/4 + …", "In our units, the energy of each pair is just one over its distance.", point("right", "yours")],
    ["After one, two, three, four terms: 1, 0.5, 0.833, 0.583", "Let's add them one at a time. The total jumps up and down, which doesn't look promising."],
    ["After five and six: 0.783 and 0.617", "But each jump is smaller than the one before it, so the total is getting squeezed toward some number in between.", "Next come +1/5 and −1/6. Do the jumps grow or shrink?"],
    ["It settles at 0.693", "If you go on long enough, you can get as close to this as you like. The number turns out to be ln 2, the power you have to raise e to if you want to get 2."],
    ["2 (1 − 1/2 + 1/3 − 1/4 + …) = 1.386", "The row goes on in the other direction too, so we double it.", point("left", "right", "yours")],
  ], "So if the crystal were just a single row, each ion would be held with 1.386 of our units of energy."),
  work("Going deeper: why the row gives ln 2", ["The sum 1 − 1/2 + 1/3 − 1/4 + … closes in on 0.693. But how can anyone know where a sum ends up if it never ends? The trick is to get each fraction from the area under a curve, the way we got 1/5 from the layers of the ball."], [
    ["The sum of xⁿ dx from 0 to 1 is 1/(n + 1)", "With r⁴ we got 1/5. In the same way, 1 gives 1, x gives 1/2, x² gives 1/3, and so on."],
    ["So the row is the sum of (1 − x + x² − x³ + …) dx from 0 to 1", "Each term in the parentheses gives us one term of the row, with the right sign."],
    ["(1 + x) (1 − x + x² − x³) = 1 − x⁴", "This is where it gets nice. Stop after four terms and multiply by 1 + x, and everything in the middle cancels. The same thing happens however many terms you take.", "Multiply it out. Which terms are left?"],
    ["1 − x + x² − x³ = 1/(1 + x) − x⁴/(1 + x)", "We divide by 1 + x again. So those four terms are the same as 1/(1 + x), apart from a leftover."],
    ["The leftover shrinks to nothing", "After 4 terms it's x⁴/(1 + x), which is never more than x⁴, so its sum from 0 to 1 is at most 1/5. After 100 terms it's at most 1/101, and you can make it as small as you want."],
    ["The sum of dx/(1 + x) from 0 to 1 is ln 2", "In the last lesson we saw that the slope of ln r is 1/r, so 1/(1 + x) is the slope of ln(1 + x). As x goes from 0 to 1, that climbs from ln 1, which is 0, to ln 2."],
  ], "So the endless row adds up to exactly ln 2 = 0.693, and both sides together give 1.386."),
  read("How to add up forever",
    "Now we need all the other rows, near and far, and here we have to be careful. The obvious plan is to work outward by distance. You'd have 6 neighbors that attract, then 12 ions that repel, then 8 that attract, and the total jumps around and never makes up its mind.",
    "The way out is to add the ions in groups that are neutral as a whole. We saw in the lesson on pairs of charges that a neutral lump has almost no effect far away. So if every group is neutral, the distant ones hardly matter and the total settles down quickly.",
    "To get neutral groups, draw a cube around your ion and let its surface cut right through the middle of the outer ions. Then count only the part of each ion that's inside: half of an ion on a face, a quarter on an edge, and an eighth at a corner. If you include your own ion, the cube has no charge left over.",
    SHARES,
    "The drawing shows the middle layer of the smallest cube, seen from above, with the parts inside the cube colored in. What looks like a corner here is really an edge of the cube seen end-on, so a quarter of that ion is inside."),
  work("The smallest cube", ["Your ion sits in the center, and the cube reaches just as far as its nearest neighbors in every direction. Let's see how much of the answer we get from this one little cube.", CUBE], [
    ["On the 6 faces: 6 × ½ = 3 ions, at distance 1", "These are your nearest neighbors, and they attract you.", point("faces", "yours")],
    ["On the 12 edges: 12 × ¼ = 3 ions, at distance √2 = 1.414", "To get to one of these you go one gap over and one gap up, so by Pythagoras the distance is √(1 + 1). They have the same charge as you and repel.", point("edges", "yours")],
    ["On the 8 corners: 8 × 1/8 = 1 ion, at distance √3 = 1.732", "Here you go one gap in each of the three directions. These attract you again.", point("corners", "yours")],
    ["Charge: 1 − 3 + 3 − 1 = 0", "Before we go on, let's check that the cube is neutral. We count your own ion, then the faces, the edges and the corners, and it is.", "Is the cube really neutral? Count your own ion too."],
    ["3 / 1 − 3 / 1.414 + 1 / 1.732 = 1.456", "Now we divide each group by its distance, with attraction as plus."],
    ["The next cube gives 1.752, the third 1.747", "Bigger cubes that reach out two gaps and three gaps work the same way. There are just more ions to count, so we let a computer do it."],
    ["It settles at 1.748", "The totals barely move anymore, and even our smallest cube wasn't far off."],
  ], "So all the other ions together hold each ion with 1.748 of our units of energy."),
  read("Whose energy is it?",
    "Before we compare this with an experiment, we have to be careful about the counting. If every ion has 1.748 units, can we just multiply by the number of ions? No, because then each pair gets counted twice, once from each end. It's the same half we met with charge times voltage. So each ion really gets half of 1.748, and the full 1.748 belongs to one sodium and one chlorine together.",
    "That means it should take 1.748 × 5.12 = 8.95 eV per pair to pull the whole crystal apart into separate ions. The measured value is about 8 eV. We used nothing but Coulomb's law and the spacing between the atoms, and we came within about ten percent."),
  number("Potassium chloride, sold as a substitute for table salt, is stacked in just the same pattern, but its neighbors are 3.15 × 10⁻¹⁰ m apart. By electricity alone, how many eV should it take to pull it apart, for each pair of ions?", 7.99, "eV", "The pattern is the same, so the number 1.748 is the same, and only the distance is new. Start with one pair of neighbors: 14.4 / 3.15.", "One pair of neighbors has 14.4 / 3.15 = 4.57 eV, and 1.748 × 4.57 = 8.0 eV. The measured value is about 7.4 eV, so once again electricity alone comes out a little too high, by about ten percent. Potassium ions are bigger than sodium ions, so everything sits farther apart and holds together more loosely."),
  graph("The missing ten percent", "Our answer was a little too high for both salts, so we must have left something out. If the ions only attracted each other, the crystal would shrink to a point. What stops it is that the electron clouds of neighboring ions push back very steeply once they touch, and the ions settle where the total energy is lowest. Try changing how steep that push is.", "saltwell", "The lowest point stays at 2.81, but the steeper the push, the closer its depth gets to the purely electric 8.95 eV. From how hard it is to squeeze salt, we know the steepness is about 8 or 9, and then the push takes back an eighth or a ninth of the energy. That leaves about 8 eV, just as measured."),
  work("Going deeper: why just one ninth?", ["Why does a steepness of 9 take back exactly one ninth? A steepness of 9 means that the energy of the push goes as 1/r⁹, where r is the distance between neighbors. To find its share, we can use our trick of the small imagined movement once more."], [
    ["Stretch every gap by 1 percent", "We only do this in our imagination, and we ask what happens to each of the two energies."],
    ["The electric energy changes by 1 percent of 8.95 eV", "It goes as 1/r, so making r 1 percent bigger makes the energy 1 percent smaller."],
    ["The energy of the push changes by 9 percent of itself", "In 1/r⁹ the distance is a factor nine times over, and each of those factors changes by 1 percent."],
    ["The two changes are equally large", "The ions have settled where the total energy is lowest. The bottom of a valley is flat, so a tiny step there doesn't change your height, and whatever one energy loses, the other must gain.", "At the lowest point a tiny step does not change the total. What does that say about the two changes?"],
    ["The push has 1/9 of 8.95 eV, about 1 eV", "If 9 percent of the push energy equals 1 percent of the electric energy, the push energy must be nine times smaller."],
    ["8.95 − 1 = about 8 eV", "The push works against the attraction, so this is what's left holding the crystal together."],
  ], "With a steepness of 8, the push would take back an eighth instead. So the missing ten percent is the electron clouds pushing on each other where they touch."),
  read("Electric energy inside a nucleus",
    "Salt was a success, so let's try the same idea on something a hundred thousand times smaller. A nucleus is a ball of protons and neutrons only a few times 10⁻¹⁵ meters across. The protons repel each other fiercely at that distance, and what holds them together is a different force, the strong nuclear force, which only reaches a very short way. Does that force care whether a particle is a proton or a neutron?",
    "Nature gives us a perfect way to find out. Boron-11 has 5 protons and 6 neutrons, and carbon-11 has 6 protons and 5 neutrons. If you could turn every proton into a neutron and every neutron into a proton, one nucleus would become the other.",
    "If the nuclear force treats both kinds alike, it gives these twins the same energy. Then, apart from the masses of the particles themselves, they differ only in electric energy. We can calculate that difference and see whether it's what people measure."),
  work("Count the pairs of protons", ["Only the protons are charged, so the electric energy is a sum over pairs of protons. How many pairs are there, and how much does each one cost?", SIX], [
    ["Six protons: 5 + 4 + 3 + 2 + 1 = 15 pairs", "The first proton has 5 partners, the second adds 4 new pairs, and so on.", point("ten", "five")],
    ["Five protons: 4 + 3 + 2 + 1 = 10 pairs", "So the sixth proton brings 5 more pairs, one with each of the others.", point("ten")],
    ["A whole ball costs 3/5 of Q² / (4π ε₀ a)", "To find the cost of one pair, we treat the protons as if they were spread evenly over the nucleus. Then we can use our snowball formula."],
    ["In Q × Q each pair is counted twice", "Think of Q as a lot of small charges e, where e is the charge of a proton. When you multiply Q by Q, every charge meets every other one: the first meets the second, and later the second meets the first.", "When you multiply Q by Q, how often does each pair of charges e turn up?"],
    ["So each pair has 6/5 of e² / (4π ε₀ a)", "Each meeting contributes 3/5, and each pair meets twice. In Q × Q every charge also meets itself. With a huge number of tiny charges that hardly matters, but with only five or six protons it would, and a proton doesn't push on itself. So we count only the real pairs."],
  ]),
  work("What one pair costs", ["The radius of these nuclei is a = 3.1 × 10⁻¹⁵ m, which we know from shooting particles at them. We don't have to start from scratch, because salt already taught us that two charges e have 14.4 eV when they're 10⁻¹⁰ m apart."], [
    ["10⁻¹⁰ / (3.1 × 10⁻¹⁵) = 32,300", "This is how many times smaller the distance is now."],
    ["14.4 × 32,300 = 465,000 eV", "The energy goes as one over the distance, so it's bigger by the same factor. This is e² / (4π ε₀ a)."],
    ["465,000 eV = 0.465 MeV", "A million electron volts is called an MeV, and it's the natural unit for nuclei."],
    ["6/5 × 0.465 = 0.56 MeV", "So this is what each pair of protons in the nucleus costs."],
  ], "In salt, a pair of neighbors had about 5 eV. Here it's a hundred thousand times more, only because everything is so much closer together. That's why chemistry deals in a few electron volts and nuclear physics deals in millions."),
  number("So how much more electric energy should carbon-11 have than boron-11?", 2.8, "MeV", "There are 5 more pairs, at 0.56 MeV each.", "5 × 0.56 = 2.8 MeV. Now for the measurement. The carbon nucleus has 1.47 MeV more energy than the boron nucleus. But it also has a proton where boron has a neutron, and a proton by itself has 1.29 MeV less than a neutron. So the difference we have to explain is 1.47 + 1.29 = 2.76 MeV. That's an almost suspiciously good match for such a rough picture of a nucleus."),
  read("What the twins tell us",
    "Carbon-11 has more pairs of protons, and boron-11 has more pairs of neutrons. If two protons held on to each other more strongly than two neutrons do, that would show up as an extra difference between the twins. As far as our rough ball can tell, there isn't one. Electric energy accounts for all of it.",
    "So apart from the electric push, the nuclear force between two protons is the same as the force between two neutrons. More precise experiments have since found a difference, but it's very small."),
  read("The notes of a nucleus",
    "There's a second way to check. A nucleus can be excited, meaning it has more energy than it needs, but it can only take on certain amounts, like a bell that can only ring certain notes. For boron-11, the first of these steps are 2.1, 4.4 and 5.0 MeV above the lowest state. For carbon-11, they're 2.0, 4.3 and 4.8.",
    TWINS,
    "The notes of a bell depend on how it's made. These two nuclei have almost the same notes, so the force inside them must be almost the same too."),
  read("A proton with a neutron",
    "What about a proton and a neutron? Here the twins can't help us. Boron has 5 × 6 pairs of that kind and carbon has 6 × 5, so both have 30. To compare that kind of pair with the others, you need three nuclei in a row, such as boron-12, carbon-12 and nitrogen-12. Or you can fire protons at protons, fire neutrons at protons, and compare how they scatter.",
    "It turns out that when a proton and a neutron move in a way that two protons could also move, they attract just as strongly, to within a few percent. But they have extra possibilities, ways of moving together that quantum mechanics forbids for two identical protons. In one of those the attraction is stronger, strong enough to hold a single proton and a single neutron together as the simplest nucleus made of more than one particle.",
    "Why is the force so nearly the same, but not exactly? Today we trace it to the quarks inside protons and neutrons. The two kinds of quark differ slightly in mass, and they have different charges."),
  ask("Protons in a nucleus repel strongly. Why doesn't it fly apart?", 1, [["Gravity holds it together, because the particles are so close", "Even at that distance, gravity is far too weak, by an enormous factor."], ["The strong nuclear force pulls harder at very short range", "Right. But each particle is held only by its close neighbors, while every proton repels all the others. So the more protons there are, the more the push catches up with the pull."], ["The electrons all around it hold it together", "They're far outside the nucleus and pull equally in all directions."]]),
  read("What drives an atomic reactor",
    "Now go to the other end of the list of elements. In uranium, with its 92 protons, the electric push has almost won. If one extra neutron gets in, the nucleus can split into two smaller balls, which push each other away at enormous speed.",
    "How much energy does that release? We have the formula for a ball of charge, and we know that a uranium nucleus has a radius of about 7.4 × 10⁻¹⁵ m. So we can work out the electric energy before and after the split and take the difference."),
  work("Split a uranium nucleus", ["Before the split we have one ball with 92 charges e and a radius of 7.4 × 10⁻¹⁵ m. To keep it simple, let's say that it breaks into two equal balls.", SPLIT], [
    ["14.4 eV × 13,510 = 0.195 MeV", "This is e² / (4π ε₀ a) for uranium. We scale up our number from salt again, since the radius is 13,510 times smaller than 10⁻¹⁰ m."],
    ["3/5 × 92² × 0.195 = 990 MeV", "The ball formula gives us the electric energy of the whole nucleus. It's so large because the charge of 92 comes in squared.", point("before")],
    ["Each half has a quarter of Q²", "Half the charge, squared, is a quarter.", point("halves")],
    ["Its radius is 0.79 of the old one", "Each half has half the volume, and volume goes as the cube of the radius. So we need the number whose cube is ½, which is 0.794.", "Half the volume. Is the radius half as large too?", point("halves", "+radius")],
    ["¼ ÷ 0.794 = 0.315 of the old energy", "The energy of a ball goes as Q² divided by the radius, so this is what one of the halves has."],
    ["Two halves: 0.63 of the old energy", "The other 37 percent is set free as the two halves push each other apart. That's about 360 MeV.", point("halves", "push")],
  ]),
  read("What is left of it",
    "We don't get to keep all of that. Two small balls have more surface than one big one, and a particle at the surface has fewer neighbors to hold on to it. Making that extra surface uses up almost half of the energy.",
    "What remains is about 200 MeV for every nucleus that splits, and it ends up as heat in the water of the reactor. So the name nuclear energy is a little misleading. What heats the water is mostly protons pushing on protons, the same push that drives any two like charges apart. The nuclear force had been holding it back like a latch, and the extra neutron opened the latch."),
  read("Where is it?",
    "Counting pairs has taken us from salt to nuclear reactors. But we still haven't answered the question we started with: where is the energy? Is it in the charges, or in the space between them? So far we've only talked about charges and the voltage where they sit, and we've never asked what the space around them is doing.",
    "To find out, let's go back to the capacitor. We know that its energy is ½ Q V. What does that look like if we get rid of the charge and the voltage, and write it using nothing but the field?"),
  work("Energy in each cubic meter", ["The field between the plates is E, and it's the same everywhere in the gap. The gap is d wide, and each plate has an area A.", BLOCK], [
    ["V = E d", "In an even field, the voltage is just the field times the distance.", point("E", "d")],
    ["Q = ε₀ E A", "The field is the charge on each square meter divided by ε₀. We turn that around and multiply by the area to get the whole charge.", point("E", "A")],
    ["½ Q V = ½ × ε₀ E A × E d", "With these two, we can write the energy without the charge or the voltage."],
    ["U = ½ ε₀ E² × (A d)", "We've only changed the order here, but look at what's in the parentheses. Area times gap is the volume of the space between the plates.", "What is A times d?", point("volume")],
    ["u = ½ ε₀ E²", "So the energy is proportional to the volume, and dividing by it gives the energy in each cubic meter. We write that with a small u."],
  ], "It looks as if the empty space itself were holding the energy, with ½ ε₀ E² in every cubic meter where there's a field."),
  read("The same number in disguise",
    "We've actually run into this number before. The pull on a plate was ½ Q E, and each square meter of the plate has the charge ε₀ E. So the pull on each square meter is ½ ε₀ E², exactly the same as the energy in each cubic meter.",
    "That isn't a coincidence. If you pull a square meter of plate back by a small distance dx, you fill another dx cubic meters of space with field, and that space holds the energy ½ ε₀ E² dx. The energy came from your work, which is the pull times dx. So the two numbers have to match.",
    "But all of this was for two flat plates with an even field between them. Is it true in general?"),
  read("Any shape at all",
    "Take two pieces of metal of any shape, with charges +Q and −Q. The field between them is strong in some places and weak in others, and it bends around. The plan is to cut that complicated space into boxes so tiny that each one is just a little flat capacitor.",
    FOILS,
    "First, slip in some very thin sheets of metal foil, the gold lines in the drawing, each one lying exactly along a surface of equal voltage. That doesn't disturb anything. All a piece of metal does is keep its surface at one voltage, and that surface was at one voltage already.",
    "Next, pick a narrow tube of field lines, like the purple one, running from a small patch of charge q on one piece to −q on the other. The field runs along the tube and never crosses its sides. The foils chop the tube into short boxes, and if the boxes are small enough, the field inside each one is practically even."),
  work("Box by box", ["Now we can add up the energy one box at a time. Here's a single tube, drawn straight, with foil or metal at both ends of every box.", TUBE], [
    ["Each box has q on one end and −q on the other", "No field lines leave through the sides of the tube, so the same number passes through every foil. By Gauss's law, wherever those lines end on a foil and start again on its other side, there must be charges −q and q.", point("charges")],
    ["So it is a tiny flat capacitor and holds ½ q times its own small voltage", "That's just ½ Q V for a very small capacitor.", point("box")],
    ["In terms of the field, that is ½ ε₀ E² times its volume", "This is what we just found for flat capacitors.", point("box")],
    ["All the boxes of one tube: ½ q V", "Going along the tube, the small voltages add up to the full voltage V between the two pieces of metal.", "Add the boxes along one tube. What do their small voltages add up to?", point("small voltages", "+V")],
    ["All the tubes: ½ Q V", "Together the tubes cover the whole surface, so the small charges q add up to Q. This is the right total for the whole thing."],
    ["½ ε₀ E² × volume", "And we also know that every single box holds this much. So if we add it up over all of space, we have to get the same total."],
  ], "The rule holds for two pieces of metal of any shape, not just for flat plates."),
  read("Where there is no metal at all",
    "The foil trick needs pieces of metal to stretch between. What if the charge is spread through space like jam, with no metal anywhere? With the tools from the lessons on slopes and outflow, we can settle every case at once.",
    "Write ρ for the charge in each cubic meter. Then a tiny piece of space holds the charge ρ times its volume, and it sits at the voltage V. Adding up half of charge times voltage gives",
    "U = ½ × (sum over all space of ρ V)",
    "where each piece of space counts by its volume. Our goal is to turn this into a sum with nothing in it but E². We'll trade the charge for the voltage, and then the voltage for the field. Along the way, the voltage gets multiplied by its own slope, so let's first learn how to handle a product like that."),
  work("A tool: the slope of a product", ["The voltage V changes from place to place, and so does its slope. How fast does V times its slope change? Let's look along a single line first, and write V′ for the slope of V and V″ for the slope of that slope. We can picture the product as the area of a rectangle.", PRODUCT], [
    ["Slope of V × V′: V′ × V′ + V × V″", "Take a small step, and both sides of the rectangle grow a little. The area gains the orange strip, which is the change of V times V′, and the purple strip, which is V times the change of V′. There's also a corner missing between them, but it's tiny in both directions, so we can ignore it.", point("+right", "+top")],
    ["Test it with V = x²: V′ = 2 x and V″ = 2", "Let's make sure this is true by trying it on an easy voltage."],
    ["V × V′ = 2 x³, with the slope 6 x²", "First we do it directly, by multiplying and then taking the slope. The slope of x³ is 3 x²."],
    ["V′ × V′ + V × V″ = 4 x² + 2 x² = 6 x²", "The rule gives the same thing, so we can trust it.", "And what does the rule give?"],
    ["∇·(V ∇V) = (∇V)² + V ∇²V", "This is the same rule in all three directions, added up. ∇V is the slope written as an arrow, and ∇· tells you how much an arrow field flows out of each place. (∇V)² is the sum of the three squared slopes, and ∇²V is the sum of the three slopes of slopes."],
  ], "All it says is that when a product changes, each of its two factors gets its turn."),
  work("Trade the charge for the field", ["Now we're ready to take ½ ρ V, the thing we have to add up, and rewrite it step by step."], [
    ["ρ = −ε₀ ∇²V", "This is Poisson's equation from the lesson on pairs of charges, solved for the charge. It's Gauss's law written with the voltage."],
    ["½ ρ V = −½ ε₀ V ∇²V", "With that, the charge is gone and everything is written in terms of the voltage."],
    ["−V ∇²V = (∇V)² − ∇·(V ∇V)", "This is the tool we just made, rearranged so that the piece we need stands by itself.", "We have a piece −V ∇²V. Can you get it from the tool, ∇·(V ∇V) = (∇V)² + V ∇²V?"],
    ["(∇V)² = E²", "The field is minus the slope of the voltage, and the minus sign disappears when we square it."],
    ["½ ρ V = ½ ε₀ E² − ½ ε₀ ∇·(V ∇V)", "This is what we get when we multiply the tool by ½ ε₀ and write E² for (∇V)²."],
  ], "The first part is just what we were hoping for. But there's a second part we didn't want, and since it's an outflow, we have a way to deal with it."),
  work("The outflow goes away", ["We have to add up that second part over all of space. So let's draw a huge ball of radius R around all the charges, add up everything inside it, and then let R grow."], [
    ["All the outflow inside = what comes out through the surface", "This is Gauss's theorem. Whatever flows out of one small piece of space flows into the next, so it all cancels except for what leaves the ball."],
    ["At the surface V fades as 1/R, or faster", "From very far away, any clump of charge looks like a single point. If its total charge is zero, the voltage fades even faster."],
    ["Its slope fades as 1/R², so V ∇V fades as 1/R³", "The slope of 1/R goes as 1/R², and we multiply the two together."],
    ["The surface grows only as R²", "The area of a ball's surface is 4π R²."],
    ["Altogether, R² / R³ = 1/R comes out", "So the total outflow shrinks as the ball grows. With ten times the radius you have a tenth of it, and by making the ball big enough, you can get rid of it completely.", "What happens to the flow through the whole surface when R gets ten times as large?"],
    ["U = ½ ε₀ × (sum over all space of E²)", "That leaves only the first part, which is the one we wanted."],
  ], "This time we didn't need any foil, or metal, or a special shape. Wherever the charges are, you can get their energy from the field alone."),
  read("What we have not shown",
    "We should be careful about what we've actually proved. The two totals are equal, but they aren't equal place by place. In the empty space between charges, ρ V is zero, while E² isn't.",
    "So we have two ways of keeping the books. One puts all the energy where the charges are, and the other spreads it out through the field. They agree perfectly on how much there is, and they disagree about where it is."),
  number("Air breaks down in a spark at about 3 million volts per meter. How much energy can a field in air hold in each cubic meter, at most? Take ε₀ = 8.85 × 10⁻¹².", 40, "J", "Use ½ ε₀ E². The square of 3 × 10⁶ is 9 × 10¹².", "½ × 8.85 × 10⁻¹² × 9 × 10¹² = 40 J. That's very little. A single liter of gasoline holds about 30 million joules, so nobody is going to run a car on charged air."),
  ask("Two ways of counting give the same total: energy in the charges, or energy spread through the field. Is there any reason to prefer one?", 2, [["No, and there never can be", "That's true as long as the charges are at rest. But charges don't always rest."], ["Yes, the energy must be in the charges, since empty space is empty", "Then where is the energy of sunlight during the eight minutes it takes to reach us?"], ["Yes, light carries energy through empty space", "Right. Light is a moving field, and it can be very far from any charge. If we want to say where the energy is at every moment, it has to be in the field. In principle gravity could settle it too, because energy has weight, so its pull depends on where the energy really is."]]),
  work("Trouble with a point", ["So let's put the energy in the field. That idea has worked so well that we ought to test it on the simplest thing there is, a single point charge. We'll cut the space around it into thin shells, like the layers of an onion, find the energy in one shell, and add up all the shells from some radius a outward. Then we'll let a shrink to zero.", ONION], [
    ["Its field is E = q / (4π ε₀ r²)", "This is Coulomb's law."],
    ["u = ½ ε₀ E² = q² / (32 π² ε₀ r⁴)", "We square the field and multiply by ½ ε₀, which cancels one of the two factors of ε₀. What matters most is the r⁴: the energy in each cubic meter gets huge as you go in."],
    ["A thin shell has the volume 4π r² dr", "It's the surface of a ball times the thickness of the shell.", point("shell")],
    ["dU = q² dr / (8π ε₀ r²)", "We multiply the two to get the energy in the shell. The shells get smaller as you go in, but that only takes away two of the four factors of r.", "Multiply u by the volume of the shell. What cancels?"],
    ["The sum of dr / r² from a outward is 1/a", "We did this sum in the lesson on charges at rest, when we climbed toward a charge. With each small step outward, 1/r drops by dr / r², and from a out to very far away it drops from 1/a to nothing.", point("start", "shells", "shell")],
    ["U = q² / (8π ε₀ a)", "Now we put the fixed numbers back in front."],
  ], "Now let a shrink. At half the radius you have twice the energy, at a millionth of the radius a million times the energy, and it never stops. For a true point, the energy in the field is infinite."),
  graph("Shrink it", "This is the energy in the field outside a small charged ball. Follow the curve to the left, toward smaller and smaller balls. Does it ever level off?", "selfenergy", "It never does. Every time you cut the radius in half, the energy doubles. If all of an electron's mass were the energy of its field, the electron would have to have a radius of about 1.4 × 10⁻¹⁵ m. But in experiments it still acts like a point at distances far smaller than that."),
  work("Going deeper: where the 1.4 comes from", ["How did we get that radius? Suppose that all of the electron's mass is the energy of its field. By E = m c², that's 0.511 MeV, or 511,000 eV. How big would the electron have to be?"], [
    ["U = ½ × e² / (4π ε₀ a)", "This is the formula we just found, for a charge e. Writing one over 8π as half of one over 4π lets us use a number we already know."],
    ["At a = 10⁻¹⁰ m: ½ × 14.4 = 7.2 eV", "That's our number from the salt crystal again."],
    ["511,000 / 7.2 = 71,000", "We need 71,000 times more energy than that. Since the energy goes as 1/a, the radius has to be smaller by the same factor.", "By what factor must the radius shrink?"],
    ["10⁻¹⁰ / 71,000 = 1.4 × 10⁻¹⁵ m", "That's about half the radius of our carbon nucleus."],
  ], "If the electron were any smaller than this, its field alone would have more energy than the whole electron does. And yet experiments don't find any size at all."),
  number("Take a metal ball of radius 5 cm with some charge on it. The field energy outside a radius r goes as 1 / r. How far from the center must you go so that 90% of the field energy lies inside that distance?", 50, "cm", "Only a tenth of the energy may be farther out than that. The energy outside 5 cm is all of it.", "For only a tenth to be left outside, r has to be ten times as large, which is 50 cm. Half of the energy is already within 10 cm. So the energy of a charged ball is in the space close around it, and there's none in the metal at all."),
  work("Does the field give the same answers?", ["A point charge got us into trouble, so let's make sure the field can be trusted when the charge is spread out. We built a ball like a snowball, and it cost 3/5 of Q² / (4π ε₀ a). Now we'll count the energy in its field, first outside the ball and then inside, in units of Q² / (4π ε₀ a). The drawing shows how much energy is in each shell as you go outward from the center.", PROFILE], [
    ["Outside: ½", "Out there the field is the same as for a point charge. We just added that up from a outward and got Q² / (8π ε₀ a), which is ½ in our units.", point("outside", "+half")],
    ["One shell outside: (½ a / r²) dr", "This is the energy of a single shell in the same units. Right at the surface, where r is a, it's (½ / a) dr, and we'll need that in a moment.", point("outside", "skin")],
    ["Inside, a shell holds something times r⁴ dr", "Inside the ball the field grows in step with r, so its square goes as r². The volume of the shell, 4π r² dr, brings in another r².", point("inside")],
    ["That something is ½ / a⁵", "The field doesn't jump at the surface, so a shell just inside has to hold as much as a shell just outside, (½ / a) dr. And ½ / a⁵ times a⁴ is exactly ½ / a.", "At the surface both shells must hold the same. What number has to go in front of r⁴ dr?", point("inside", "skin")],
    ["Inside: ½ / a⁵ × a⁵ / 5 = 1/10", "We already know the sum of r⁴ dr from building the ball. It's a⁵ / 5.", point("inside", "+tenth")],
    ["½ + 1/10 = 3/5", "Now we add the outside and the inside.", point("half", "tenth")],
  ], "That's exactly what it cost to build the ball. The field accounts for all of it, and five sixths of the energy is outside the ball, where there's no charge at all."),
  read("How can it be negative?",
    "There's one more puzzle. A plus charge and a minus charge attract each other, and we said at the very beginning that the energy of such a pair is negative. But ½ ε₀ E² can never be negative, because E² is a square. How can both be right?",
    "To see how, we'll sort the energy of the field into parts. Some of it belongs to the first charge alone, some belongs to the second alone, and some exists only because both are there. The energy of the pair has to be in that last part."),
  work("Sort the energy of two charges", ["Say the first charge makes the field E₁ and the second makes E₂. Fields add as arrows, so together they make E₁ + E₂."], [
    ["E² = E₁² + E₂² + 2 E₁ · E₂", "This works like (3 + 4)² = 9 + 16 + 2 × 12. The dot is the product of two arrows, which is positive when they point roughly the same way and negative when they point against each other."],
    ["½ ε₀ E₁² and ½ ε₀ E₂²", "These are the energies each charge would have if it were all alone. They're always positive, and they don't depend on how far apart the charges are."],
    ["ε₀ E₁ · E₂", "So this last part is the only one that changes when we move the charges. The ½ and the 2 have canceled. We need its sum over all of space.", "Which of the three parts changes when you move the charges closer together?"],
    ["ε₀ ∇V₁ · ∇V₂ = ε₀ ∇·(V₁ ∇V₂) − ε₀ V₁ ∇²V₂", "Each field is minus the slope of its voltage, and the two minus signs cancel. Then we use our tool again, this time on V₁ ∇V₂. Each factor gets its turn, so ∇·(V₁ ∇V₂) = ∇V₁ · ∇V₂ + V₁ ∇²V₂, and we solve that for the first part."],
    ["The first term goes away", "It's an outflow, and as before, nothing is left of it when the surface is far enough away."],
    ["The second term is V₁ ρ₂", "By Poisson's equation, −ε₀ ∇²V₂ is the charge density that belongs to the second charge. It's zero everywhere except right where that charge is."],
    ["The sum is q₂ V₁ = q₁ q₂ / (4π ε₀ r)", "Since ρ₂ is zero everywhere else, the sum only picks up V₁ at the place where the second charge sits, multiplied by that charge. And that's exactly the energy of the pair."],
  ], "So the field's energy is what each charge has on its own, plus the pair energy, which can be negative. The total never is."),
  read("Where the field gets weaker",
    "You can see this in the two fields themselves. Inside the dotted circle, between the plus and the minus, the two fields point mostly the same way, so there's more energy than the charges would have separately. But everywhere outside it they work against each other, and there's so much more space out there that this effect wins.",
    WEAKER,
    "So when you let the two charges come together, energy leaves the field, but there's always some left. The closer together they are, the better they cancel each other for everyone farther away."),
  ask("When we counted pairs, no infinity turned up. Why does it turn up in the field?", 0, [["The field includes each charge's energy with itself", "Right. Counting pairs leaves out what it takes to make the point charges in the first place, and the field formula includes it. In ordinary problems that part never changes, so it drops out and does no harm. But it's a real flaw in the theory of points. Quantum theory makes the infinity milder, and it has a recipe for working around it by putting in the measured mass, but few people would call that a cure. We'll come back to it in a later lesson."], ["Someone made a mistake with the factor ½", "A factor of 2 can't make something infinite."], ["The field of an electron reaches out to infinity", "It does, but the far part adds very little energy. The trouble comes from close in."]]),
], [
  "Electric energy is a sum over pairs, with q₁ q₂ / (4π ε₀ r) for each one. If you add up charge times voltage instead, you count every pair twice, so take half.",
  "Building an even ball of charge costs (3/5) Q² / (4π ε₀ a). A capacitor holds ½ Q V = ½ C V².",
  "To find a force, imagine a small movement and divide the change in energy by the distance. If a battery is connected, count its energy too.",
  "Salt crystals are held together by plain electric attraction. That alone gives their energy to within about ten percent.",
  "Twin nuclei show that the nuclear force between two protons is the same as between two neutrons. When uranium splits, most of what comes out is electric energy.",
  "Wherever there's an electric field, each cubic meter of space holds the energy ½ ε₀ E².",
  "For a point charge that energy adds up to infinity. We know how to work around it, but nobody fully understands it.",
  "Next we go outdoors, where the air around you is charged like a capacitor, and thunderstorms keep it that way.",
]);

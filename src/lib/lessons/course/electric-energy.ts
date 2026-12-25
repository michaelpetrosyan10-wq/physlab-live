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
    { line: [...count(0, 20).map((i): Place => [i / 20, Math.max(0, 0.5 * (i / 20) ** 4 - 0.004)]), [1, 0]], closed: true, fill: true, weight: "none", tone: "blue", name: "tenth" }, { text: "1/10", at: [0.4, 0.2], tone: "blue", name: "tenth" }, { line: [[1, 0], [1, 0.5]], dash: true, tone: "ink", name: "skin" }, { dot: [1, 0.5], size: 1.3, name: "skin" }, { text: "skin", at: [1.32, 0.54], name: "skin" },
  ],
  alt: "A graph of the energy in a shell against its radius r. Inside the ball it rises, slowly at first and then steeply, up to the skin at r = a. Outside it falls, quickly at first and then slowly. Both curves meet at the skin. The area under the inner curve is 1/10, that under the outer one, all the way out, is ½.",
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

export const LESSON = lesson("electric-energy", "Energy in electric fields", "Where does a charged cloud keep its energy?", "Count the energy of charges pair by pair, use it to find forces, salt crystals and the size of a nucleus, and then ask where the energy really is.", 143, [
  read("Pushing charges together",
    "Hold two charges of the same kind and push them together. They resist all the way, so you do work. Let go, and they fly apart and give it back. So the work was stored. How much?",
    "We have all we need to say it. Around the charge q₁ there is a voltage. At the distance r it is q₁ / (4π ε₀ r), and that is the work for each coulomb that you bring there from far away. Now you bring q₂ coulombs. So multiply by q₂:",
    "U = q₁ q₂ / (4π ε₀ r)",
    "In words: multiply the charges, divide by the distance, and multiply by the fixed number 1 / (4π ε₀) = 9 × 10⁹. The distance comes in once and not squared, because this is the work along the whole way in, and not the push at one place.",
    "Very far apart the two have the energy zero. If the charges are opposite, U is negative: they pull each other together and give energy away as they come. Now they have less than nothing, and you would have to put energy in to pull them apart."),
  work("One after another", ["With many charges, bring them in one after another, each from very far away. Each new one feels all those already there. Take three, and write U₁₂ for the energy of the pair 1 and 2.", PAIRS], [
    ["The first costs nothing", "There is no other charge that could push it.", point("1")],
    ["The second costs U₁₂", "It feels only the first.", point("+2", "+U₁₂")],
    ["The third costs U₁₃ + U₂₃", "It feels both. Their voltages at its place add up, so the two costs add up.", "Which charges does the third one feel?", point("+3", "+U₁₃", "+U₂₃")],
    ["U = U₁₂ + U₁₃ + U₂₃", "Three charges, three pairs. Bring them in another order, and you get the same pairs.", point("U₁₂", "U₁₃", "U₂₃")],
  ], "In the end every pair has been counted once. So the electric energy of any collection is the sum over all pairs."),
  number("Four equal charges sit so that each is equally far from the three others. Each pair holds 2 joules. What is the total energy?", 12, "J", "Count the pairs, not the charges.", "The first has 3 partners, the second 2 new ones, the third 1 more: 6 pairs, 6 × 2 = 12 J. Another way to count is 4 × 3 = 12 partnerships, and then halve it, because each pair was counted from both ends. That half will turn up again and again."),
  work("Charge times voltage, halved", ["There is a handy way to write the same sum. Hold all the charges but one fixed. They make a voltage at the place of that one. Its charge times that voltage is its energy with all the others. Do this for every charge and add. What comes out? Try it with three. In the sketch each charge gets an arrow to every other one.", TWICE], [
    ["q₁ V₁ = U₁₂ + U₁₃", "Here V₁ is the voltage that all the other charges make at the place of q₁, and so on. So this is the energy of the first charge with the second and with the third.", point("+first", "1")],
    ["q₂ V₂ = U₁₂ + U₂₃", "The second charge with the first and with the third.", point("+second", "2")],
    ["q₃ V₃ = U₁₃ + U₂₃", "And the third with the other two.", point("+third", "3")],
    ["The sum is 2 U₁₂ + 2 U₁₃ + 2 U₂₃", "Now each pair has been counted from both ends.", "How often does each pair turn up in the three lines?", point("first", "second", "third", "pairs")],
    ["U = ½ (q₁ V₁ + q₂ V₂ + q₃ V₃ + …)", "So take half. The dots say that it works for any number of charges."],
  ]),
  read("Charge like jam",
    "If the charge is spread out like jam, cut it into little bits dq and add up ½ V dq over all of them.",
    "Is there something to worry about? V should be the voltage of all the other bits, without the bit itself. But the finer you cut, the less a bit does to the voltage at its own place. Make a bit half as wide. It then holds an eighth of the charge, packed within half the distance, so its own voltage is only a quarter. In the end it makes no difference, and V may be the voltage of the whole jam. (For charges that are true points it does make a difference. That will trouble us at the end of this lesson.)"),
  work("Work one through: three charges, counted twice", ["Three small charges sit at the corners of a triangle with sides of 0.3 m. Two are +1 millionth of a coulomb, one is −1 millionth. What is their energy? Let us find it in both ways, so that each checks the other. First by pairs.", SIGNS], [
    ["10⁻⁶ × 10⁻⁶ = 10⁻¹²", "Two charges of a millionth of a coulomb, multiplied."],
    ["9 × 10⁹ × 10⁻¹² / 0.3 = 0.03 J", "Times the fixed number that is 0.009. Divide by the distance. So each pair has 0.03 J, plus or minus.", point("sides")],
    ["Plus and plus: +0.03 J", "One pair of two plus charges. They repel.", point("+repel")],
    ["Plus and minus: −0.03 J, two times", "Each of the two plus charges attracts the minus charge.", "How many pairs attract?", point("+attract")],
    ["0.03 − 0.03 − 0.03 = −0.03 J", "The sum over all three pairs.", point("repel", "attract")],
  ]),
  work("The same by voltages", ["Now take half of charge times voltage, for each of the three. It must give the same −0.03 J."], [
    ["9 × 10⁹ × 10⁻⁶ / 0.3 = 30,000 V", "This is the voltage that a charge of a millionth makes at the next corner. The minus charge makes −30,000."],
    ["At each plus charge: 30,000 − 30,000 = 0 V", "A plus charge gets +30,000 from the other plus and −30,000 from the minus."],
    ["At the minus charge: 30,000 + 30,000 = 60,000 V", "It gets 30,000 from each plus."],
    ["½ × (−10⁻⁶) × 60,000 = −0.03 J", "So only the minus charge adds to the sum. It fits.", "Which of the three charges adds anything to the sum?"],
  ], "What does the minus sign say? Let these charges come together from far apart, and in all they give you 0.03 J. You must pay it back to take them apart again."),
  read("A ball of charge",
    "What does it cost to build a ball of radius a, filled evenly with charge Q? Build it like a snowball, in thin layers. Bring each layer in from far away and spread it over the ball that is there already.",
    "The first layers cost next to nothing, for there is hardly any charge to push them back. The last ones cost most. So we do it in two moves. First we find the cost of one layer, when the ball has grown to some radius r. Then we add up all the layers."),
  work("The cost of one layer", ["The ball has grown to radius r. What does it cost to bring in the next bit of charge dq?", SNOWBALL], [
    ["It holds the charge q = Q r³ / a³", "The charge is spread evenly, so it goes with the volume, and the volume goes with the cube of the radius. A ball half as large as the finished one holds one eighth.", point("ball", "whole")],
    ["dU = q dq / (4π ε₀ r)", "From outside, a ball acts as if all its charge were at the center. The new bit ends on the skin, at the distance r from there. So this is the energy of two charges, q and dq.", point("ball", "bit")],
    ["The next layer has the volume 4π r² dr", "How large is dq? The skin of a ball has the area 4π r², and the layer is dr thick.", point("layer")],
    ["That is the share 3 r² dr / a³ of the whole ball", "Divide it by the volume of the whole ball, (4/3)π a³. The 4π cancels, and the 3 comes up.", "The whole ball has the volume (4/3)π a³. What share of it is the layer?", point("layer", "whole")],
    ["So it holds dq = 3 Q r² dr / a³", "The same share of the whole charge Q."],
    ["dU = 3 Q² r⁴ dr / (4π ε₀ a⁶)", "Put both in. The powers of r combine to r⁴, because r³ × r² / r is r⁴. And a³ × a³ is a⁶."],
  ], "For each radius r on the way this tells us what the next layer costs."),
  work("Add up all layers", ["In dU everything is a fixed number, except r⁴ dr. So we have to add up r⁴ dr for all the layers from 0 to a. In the sketch each layer is a strip, dr wide and r⁴ high, like the orange one.", STRIPS], [
    ["With a = 1 and ten layers: about 0.198", "First try it with plain numbers. Each layer is 0.1 thick. Take r in the middle of each layer, 0.05, 0.15 and so on up to 0.95. Raise each to the fourth power, add them all, and multiply by 0.1.", point("area")],
    ["r⁵ / 5 is the formula whose slope is r⁴", "Now exactly. The slope of r⁵ is 5 r⁴, so take a fifth of it."],
    ["The sum of r⁴ dr is a⁵ / 5", "Slope times step is the climb over this step. All the small climbs together make the whole climb of r⁵ / 5, from 0 at the center to a⁵ / 5 at the skin. For a = 1 that is 0.2, and our ten layers came close.", "Each r⁴ dr is a small climb of r⁵ / 5. How high do all the climbs take you, from 0 to a?", point("area", "r⁴")],
    ["U = 3 Q² / (4π ε₀ a⁶) × a⁵ / 5", "Put the fixed numbers back in front."],
    ["U = (3/5) Q² / (4π ε₀ a)", "a⁵ over a⁶ is 1/a."],
  ], "In words: three fifths of the energy that two charges Q would have at a distance a."),
  read("What the formula says",
    "Twice the charge costs four times the energy. There is twice as much to bring in, and twice as much that pushes back.",
    "The same charge in a ball half as large costs twice the energy, because everything sits at half the distance. So charge does not like to be crowded into a small ball. Keep this formula. We will use it on an atomic nucleus."),
  read("Capacitors",
    "A capacitor is two metal plates close together, one with extra electrons, one lacking them. Put twice as much charge on them, and the field between them is twice as strong, and so is the voltage. Charge and voltage go in step.",
    "If the charge is Q and the voltage between the plates V, then Q = C V. The number C, the capacitance, says how much charge fits per volt. It is measured in farads, F. A capacitor of 1 millionth of a farad takes 1 millionth of a coulomb for each volt."),
  work("Charge it bit by bit", ["To charge a capacitor, carry charge across from one plate to the other, bit by bit. What does that cost in all?", CHARGING], [
    ["The first bit costs nothing", "It crosses at zero voltage, for the plates are still neutral.", point("first")],
    ["The last bit crosses at the full voltage V", "By then all the other charge is there and pushes back.", point("last")],
    ["On average it is half of V", "The voltage grows evenly with the charge that has crossed. So the average lies halfway between 0 and V.", "The voltage climbs evenly from 0 to V. What is its average?", point("+average", "line")],
    ["U = ½ Q V", "All the charge, times the average voltage. In the sketch it is the area below the line: a triangle, half of Q times V.", point("+area")],
    ["U = ½ Q V = ½ C V² = ½ Q² / C", "Put C V in the place of Q, and you have the second form. Put Q / C in the place of V, and you have the third."],
    ["½ (Q V₁ − Q V₂) = ½ Q V", "Check it with half of charge times voltage. One plate has the charge Q at the voltage V₁, the other −Q at V₂. The difference of the two voltages is V."],
  ], "The three forms say the same thing. Take the one whose letters you know. A camera flash uses it: a small battery fills the capacitor slowly, and the lamp empties it all at once."),
  graph("Charge it up", "Change the voltage and see how the energy grows.", "capacitor", "Twice the voltage stores four times the energy. The first charges go in easily. The later ones have to be pushed against all those already there."),
  number("A 100 µF capacitor is charged to 10 V. How many millijoules does it hold?", 5, "mJ", "½ C V², with C = 0.0001 F.", "½ × 0.0001 × 100 = 0.005 J = 5 mJ."),
  read("Forces from energy",
    "How hard do the two plates pull on each other? We could add up the pulls between all bits of charge. There is a lazier way.",
    "Imagine pulling the plates apart by a tiny distance dx. You pull with the force F, so you do the work F dx. If the plates are not connected to anything, all of it must go into the stored energy, for it has nowhere else to go. So the force is the change in energy divided by the distance.",
    PULL,
    "We never need to know where each bit of charge sits. All we need is how the energy changes with the gap."),
  work("The pull between two plates", ["The plates have the area A and are a distance x apart. They hold Q and −Q, and no charge can leave. How does the energy change with x?"], [
    ["C = ε₀ A / x", "The capacitance of two plates, from the lesson on pairs of charges. A wider gap makes it smaller."],
    ["U = ½ Q² x / (ε₀ A)", "Take the form ½ Q² / C, because Q is what stays fixed. Put in C.", "We have three forms of the energy. Which one is best when Q cannot change?"],
    ["A small step dx adds ½ Q² dx / (ε₀ A)", "The energy grows evenly with x. Everything else in it is a fixed number."],
    ["F = ½ Q² / (ε₀ A)", "Divide the change in energy by the distance dx."],
    ["Q / (ε₀ A) = E", "E is the field between the plates, the charge on each square meter over ε₀."],
    ["F = Q² / (2 ε₀ A) = ½ Q E", "So take one Q / (ε₀ A) out of the force and write E for it."],
  ], "In words: the pull is half of charge times field."),
  read("Why only half?",
    "Because no charge pulls itself. A single charged sheet makes a field on both of its sides.",
    SHEETS,
    "The orange arrows are the field of the plus sheet alone, the blue ones that of the minus sheet. Between the plates the fields of the two sheets add up, and outside they cancel. So each plate makes half of the field, and feels only the half made by the other one.",
    "There is a second way to see it. The charge of a plate sits in a very thin skin of the metal. At the outer side of this skin the field is E, at the inner side it is zero, and on the way in it falls in step with the charge that you pass. On average the charge feels half."),
  read("It works for any machine",
    "This trick of a small imagined movement works for any electric machine, even one of awkward shape. If you know how the capacitance changes with position, you know the force. And the capacitance is something you can measure on the bench.",
    "But one thing must be watched. We said that the plates are not connected to anything. What if they are? The next questions lead you there."),
  number("Two plates carry +2 µC and −2 µC, and the field between them is 1,000,000 volts per meter. How hard do they pull on each other?", 1, "N", "Half of charge times field. 2 µC is 2 × 10⁻⁶ C.", "½ × 2 × 10⁻⁶ × 10⁶ = 1 N. If you got 2 N, you let each plate pull on itself."),
  ask("You pull the plates of a charged, disconnected capacitor farther apart. What happens to the stored energy?", 0, [["It goes up", "Right. The plates attract, so you had to do work. The field stays the same but now fills more space."], ["It goes down", "You pulled against an attraction. Where did that work go?"], ["It stays the same", "The charge stays the same, but not the energy. The voltage rises as the gap widens."]]),
  ask("Now the capacitor stays connected to a battery while you pull. The voltage is fixed, the capacitance falls, so ½ C V² falls. But you did work. Where did the energy go?", 1, [["It is lost, so energy is not conserved here", "Whenever energy seems lost, look for a part of the system you left out."], ["Into the battery", "Right. Charge flows back into the battery and gives it energy: your work plus what the capacitor lost. People often forget the battery and get the wrong sign for the force. The plates still attract each other."], ["The plates now repel, so you did no work", "They still have opposite charge, so they attract just as before."]]),
  work("Count the battery too", ["Let us do that sum. The plates hang on a battery, so the voltage V stays fixed. Let them move a little closer, by the distance dx. The capacitance grows by a small amount dC. Now follow the energy."], [
    ["The capacitor gains ½ V² dC", "Its energy is ½ C V², and only C changes."],
    ["Its charge grows by V dC", "The charge is C V, and V is fixed."],
    ["The battery gives V² dC", "It moves the charge V dC through V volts, and the work is charge times voltage. That is exactly twice what the capacitor gains."],
    ["½ V² dC is left over", "V² dC less ½ V² dC. That is the work done by the force as it draws the plates together.", "The battery gives V² dC and the capacitor keeps ½ V² dC. How much is left, and who gets it?"],
    ["F dx = ½ V² dC", "The work is force times distance."],
    ["F = ½ V² dC/dx", "Divide by the small movement dx."],
  ], "In words: half the voltage squared, times how fast the capacitance grows along the way. The force always pulls toward more capacitance. (Pull the plates apart instead, and every line turns around: charge flows back, and now the battery is paid.)"),
  work("Is it the same pull?", ["Without the battery we found ½ Q E for two plates. Check that the new formula agrees. Now let x be the gap again, so that a larger x is farther apart."], [
    ["dC/dx = −ε₀ A / x²", "C is ε₀ A / x, and the slope of 1/x is −1/x². The minus says that a wider gap means less capacitance."],
    ["F = −½ V² ε₀ A / x²", "Put it into the formula."],
    ["V / x = E and ε₀ A V / x = Q", "The field is the voltage over the gap. And Q is C V."],
    ["F = −½ Q E", "One V / x is the E. All the rest is the Q.", "Can you find E and Q in it?"],
  ], "It gives the same pull as before, as it must, for the plates cannot know whether a battery is attached. The minus says that the force points toward a smaller gap."),
  read("Weighing volts",
    "For something that turns, use the angle instead of the distance, and you get the twist. (Work is force times distance, and for a turn it is twist times angle.)",
    "An old kind of voltmeter works that way. Movable metal blades hang between fixed ones. The farther they are turned in, the more plate faces plate, the golden part in the sketch, and the larger the capacitance. So the voltage draws them farther in, against a spring, and a pointer shows how far. No current is needed to hold them there.",
    METER,
    "And since V² is never negative, the pull is the same if you swap the wires, so the meter works for alternating voltage too."),
  number("In such a meter the blades are twisted with a certain force at 200 volts. How many times stronger is the twist at 600 volts, with the blades in the same place?", 9, "times", "The voltage comes in squared.", "600 is 3 times 200, and 3² = 9. That is why the marks on such a meter are crowded together at the low end."),
  read("What holds salt together?",
    "A crystal of salt is just positive and negative ions, stacked in turn like a three-dimensional chessboard. (An ion is an atom with a charge. Sodium has given one electron to chlorine.) X-rays tell us that neighbors are 2.81 × 10⁻¹⁰ meters apart.",
    "Can plain electricity explain how hard it is to pull this apart? Let us add up the pairs. It will take four steps: one pair of neighbors, then one row, then the whole crystal, and at the end the question whom the energy belongs to."),
  work("One pair of neighbors", ["We count in electron volts. An electron volt, eV, is the energy an electron gets from 1 volt. Each of our ions has just one electron too many or too few. So its energy in electron volts is the voltage at its place, in volts."], [
    ["9 × 10⁹ × 1.6 × 10⁻¹⁹ = 1.44 × 10⁻⁹", "The fixed number times the charge of one ion. Divide this by a distance and you have a voltage."],
    ["1.44 × 10⁻⁹ / 10⁻¹⁰ = 14.4 V", "The voltage that one ion with a single charge makes at a distance of 10⁻¹⁰ m, about the size of an atom."],
    ["Two such ions that far apart have 14.4 eV", "One charge sits in the voltage of the other. Keep this number, we will need it for the nucleus too."],
    ["14.4 / 2.81 = 5.12 eV", "The energy goes as one over the distance, and our neighbors are 2.81 times as far apart.", "Our neighbors are 2.81 times as far apart. What is their energy?"],
    ["−5.12 eV", "With a minus sign because they attract."],
  ], "From here on, 5.12 eV is our unit of energy, and the gap between two neighbors is our unit of length."),
  work("One row", ["Now stand on one ion and look along its row to one side. The neighbor at distance 1 attracts, the one at 2 repels, the one at 3 attracts, and so on. Count attraction as plus.", ROW], [
    ["1 − 1/2 + 1/3 − 1/4 + …", "Each pair has the energy one over its distance.", point("right", "yours")],
    ["After one, two, three, four pieces: 1, 0.5, 0.833, 0.583", "Add them up one by one. The sum jumps up and down."],
    ["After five and six: 0.783 and 0.617", "But the jumps get smaller, 1/5 and then 1/6. The sum closes in on a number between them.", "Next come +1/5 and −1/6. Do the jumps grow or shrink?"],
    ["It settles at 0.693", "You get as close as you like if you go on long enough. (It is ln 2, the power to which you must raise e to get 2.)"],
    ["2 (1 − 1/2 + 1/3 − 1/4 + …) = 1.386", "The row goes on to the other side as well, so take it twice.", point("left", "right", "yours")],
  ], "So one row alone binds an ion with 1.386 of our units."),
  work("Going deeper: why the row gives ln 2", ["The sum 1 − 1/2 + 1/3 − 1/4 + … closes in on 0.693. How can anyone know where it ends, without adding forever? The trick is to make each fraction out of a curve, as we did with the layers of the ball."], [
    ["The sum of xⁿ dx from 0 to 1 is 1/(n + 1)", "For r⁴ it was 1/5. In the same way 1 gives 1, x gives 1/2, x² gives 1/3, and so on."],
    ["So the row is the sum of (1 − x + x² − x³ + …) dx from 0 to 1", "Each piece in the bracket gives one piece of the row, with its sign."],
    ["(1 + x) (1 − x + x² − x³) = 1 − x⁴", "Take 1 times the bracket and x times the bracket. All the pieces between the first and the last cancel. With more pieces it goes the same way.", "Multiply it out. Which pieces are left?"],
    ["1 − x + x² − x³ = 1/(1 + x) − x⁴/(1 + x)", "Divide by 1 + x. So the bracket is 1/(1 + x), apart from a small rest."],
    ["The rest shrinks to nothing", "After 4 pieces it is x⁴/(1 + x), which is never more than x⁴. Added up from 0 to 1 that is at most 1/5. After 100 pieces it is at most 1/101, and so on."],
    ["The sum of dx/(1 + x) from 0 to 1 is ln 2", "In the last lesson we saw that the slope of ln r is 1/r. So 1/(1 + x) is the slope of ln(1 + x). And that climbs from ln 1, which is 0, up to ln 2."],
  ], "So the row that never ends adds up to ln 2 = 0.693, and both sides together to 1.386."),
  read("How to add up forever",
    "Then come all the other rows, near and far. How do you add up a sum that goes on forever, with plus and minus terms that almost cancel? If you go out one distance after another, you are in trouble. There are 6 neighbors that attract, then 12 ions that repel, then 8 that attract, and the sum jumps about.",
    "Add them in lumps that are neutral. A neutral lump far away does next to nothing, as we saw with pairs of charges. So once you add only neutral lumps, the far ones hardly matter, and the sum settles quickly.",
    "Take a cube around your ion and cut it through the middle of the outer ions. An ion on a face counts half, on an edge a quarter, on a corner an eighth, because that much of it lies inside. Such a cube has no charge left over, counting your own ion.",
    SHARES,
    "The sketch shows the middle layer of the smallest cube, seen from above. The colored part of each ion lies inside. What looks like a corner here is an edge of the cube, seen from its end, so a quarter is left there."),
  work("The smallest cube", ["Your ion sits in the middle, and the cube reaches out to its nearest neighbors on all sides.", CUBE], [
    ["On the 6 faces: 6 × ½ = 3 ions, at distance 1", "The nearest neighbors. They attract.", point("faces", "yours")],
    ["On the 12 edges: 12 × ¼ = 3 ions, at distance √2 = 1.414", "One gap along and one gap across, so Pythagoras gives √(1 + 1). They are of your own kind and repel.", point("edges", "yours")],
    ["On the 8 corners: 8 × 1/8 = 1 ion, at distance √3 = 1.732", "One gap in each of the three directions. They attract.", point("corners", "yours")],
    ["Charge: 1 − 3 + 3 − 1 = 0", "Your own ion, then faces, edges and corners. The cube is neutral.", "Is the cube really neutral? Count your own ion too."],
    ["3 / 1 − 3 / 1.414 + 1 / 1.732 = 1.456", "Each group over its distance: 3 − 2.121 + 0.577."],
    ["The next cube gives 1.752, the third 1.747", "They reach two gaps out, and three. It is the same counting with more ions, and a computer is glad to do it."],
    ["It settles at 1.748", "Even the smallest cube was not far off."],
  ], "So an ion in the crystal has 1.748 of our units of energy with all the others."),
  read("Whose energy is it?",
    "Is it one share for each ion, or for each pair of ions? Every ion has this energy with all the rest. Add it up for all ions, and you count each partnership twice, once from each end, just as with charge times voltage. So halve it. Then each ion has half of 1.748, and the 1.748 belongs to one ion of each kind together.",
    "So it should take 1.748 × 5.12 = 8.95 eV for each pair of ions to take the crystal apart into single ions. The measured value is about 8 eV. Electricity alone gives the right answer to about ten percent."),
  number("Potassium chloride, sold as a substitute for table salt, is stacked in just the same pattern, but its neighbors are 3.15 × 10⁻¹⁰ m apart. By electricity alone, how many eV should it take to pull it apart, for each pair of ions?", 7.99, "eV", "Only the distance is new. The pattern is the same, so the number 1.748 is the same. Start with one pair of neighbors: 14.4 / 3.15.", "14.4 / 3.15 = 4.57 eV for one pair of neighbors, and 1.748 × 4.57 = 8.0 eV. The measured value is about 7.4 eV. Larger ions sit farther apart and hold each other more loosely. Again electricity alone is right to about ten percent, and a little too high."),
  graph("The missing ten percent", "If the ions only attracted, the crystal would shrink to a point. When their electron clouds touch, they push back, very steeply. The ions settle where the total is lowest. Change how steep that push is.", "saltwell", "The total has its lowest point at 2.81. The steeper the push, the closer the depth comes to the pure electric 8.95 eV. How hard it is to squeeze salt tells us that the steepness is about 8 or 9, and then the push takes back one eighth or one ninth. That leaves about 8 eV, as measured."),
  work("Going deeper: why just one ninth?", ["How can we know what share the push takes back? Say its steepness is 9. That means its energy goes as 1/r⁹, where r is the distance between neighbors. Now use the trick of the small imagined movement once more."], [
    ["Stretch every gap by 1 percent", "In our mind, and just a little."],
    ["The electric energy changes by 1 percent of 8.95 eV", "It goes as 1/r. A distance 1 percent longer makes it 1 percent smaller."],
    ["The energy of the push changes by 9 percent of itself", "In 1/r⁹ the distance is multiplied nine times, so a small share counts nine times."],
    ["The two changes are equally large", "The ions have settled where the total is lowest. At the bottom of a valley the ground is level, and a tiny step changes nothing. So what the one loses the other gains.", "At the lowest point a tiny step does not change the total. What does that say about the two changes?"],
    ["The push has 1/9 of 8.95 eV, about 1 eV", "9 percent of the one is 1 percent of the other. So the one is nine times smaller."],
    ["8.95 − 1 = about 8 eV", "The push stands against the pull. This much is left to hold the crystal together."],
  ], "With a steepness of 8 the push would take back one eighth. So the missing ten percent is the push of the electron clouds that touch."),
  read("Electric energy inside a nucleus",
    "A nucleus is protons and neutrons, packed in a ball a few times 10⁻¹⁵ meters across. The protons repel strongly. What holds them is a different force, the strong nuclear force, which acts only over very short distances. Here is a good question: does that force care whether a particle is a proton or a neutron?",
    "Nature offers a pair of twins to test it. Boron-11 has 5 protons and 6 neutrons. Carbon-11 has 6 protons and 5 neutrons. Swap every proton for a neutron and every neutron for a proton, and one becomes the other.",
    "If the nuclear force treats both alike, the two differ only in electric energy. So let us work out by how much, and then look at what is measured."),
  work("Count the pairs of protons", ["The electric energy is a sum over pairs, and only protons are charged. How many pairs are there, and what does one of them cost?", SIX], [
    ["Six protons: 5 + 4 + 3 + 2 + 1 = 15 pairs", "The first has 5 partners, the second 4 new ones, and so on.", point("ten", "five")],
    ["Five protons: 4 + 3 + 2 + 1 = 10 pairs", "So carbon has 5 more pairs that repel.", point("ten")],
    ["A whole ball costs 3/5 of Q² / (4π ε₀ a)", "Now one pair. The protons are somewhere in the ball, and we take them as spread evenly over it. For that we have the formula of the snowball."],
    ["In Q × Q each pair is counted twice", "Think of Q as many charges e, where e is the charge of a proton. Multiply Q by Q, and each charge meets each other one: the first meets the second, and later the second meets the first. (Each would also meet itself. With as many charges as in jam that hardly counts, and a proton does not push itself.)", "When you multiply Q by Q, how often does each pair of charges e turn up?"],
    ["So each pair has 6/5 of e² / (4π ε₀ a)", "The ball gives 3/5 of e² / (4π ε₀ a) for each meeting. A pair is two meetings."],
  ]),
  work("What one pair costs", ["The radius is a = 3.1 × 10⁻¹⁵ m, known from shooting particles at such nuclei. We need not start from zero. From the salt we know that two charges e have 14.4 eV when they are 10⁻¹⁰ m apart."], [
    ["10⁻¹⁰ / (3.1 × 10⁻¹⁵) = 32,300", "So many times smaller is the nucleus."],
    ["14.4 × 32,300 = 465,000 eV", "The energy goes as one over the distance, so it is that many times larger. This is e² / (4π ε₀ a)."],
    ["465,000 eV = 0.465 MeV", "A million electron volts is called an MeV."],
    ["6/5 × 0.465 = 0.56 MeV", "This is what one pair of protons in the nucleus costs."],
  ], "Compare it with salt, where one pair of neighbors has 5 eV. Here it is a hundred thousand times more. That is why nuclei are a matter of millions of volts and chemistry is a matter of a few."),
  number("So how much more electric energy should carbon-11 have than boron-11?", 2.8, "MeV", "5 more pairs, with 0.56 MeV each.", "5 × 0.56 = 2.8 MeV. Now the measurement. The carbon nucleus has 1.47 MeV more than the boron nucleus, though it has a proton in place of a neutron, and a proton has 1.29 MeV less. Together that makes 2.76 MeV. The fit is almost too good, since the ball is only a rough picture."),
  read("What the twins tell us",
    "In carbon-11 there are more pairs of protons, in boron-11 more pairs of neutrons. If two protons pulled each other harder than two neutrons do, the twins would differ by more or less than the electric energy. As far as our rough ball can tell, nothing is left over.",
    "So, apart from the electric push, the nuclear force between two protons is the same as between two neutrons. Finer measurements since then have found a difference, but a very small one."),
  read("The notes of a nucleus",
    "There is a second check. A nucleus can be excited, which means that it holds more energy than it must. But it takes only certain amounts of energy, like the notes of a bell. For boron-11 the first steps lie at 2.1, 4.4 and 5.0 MeV above the lowest state. For carbon-11 they lie at 2.0, 4.3 and 4.8.",
    TWINS,
    "The notes of a bell tell you how it is built. The two ring almost alike, so they must be built almost alike, by the same force."),
  read("A proton with a neutron",
    "And a proton with a neutron? The number of such pairs is the same in both twins. Boron has 5 × 6 of them and carbon has 6 × 5, and both are 30. So the twins cannot tell us. For that you need three nuclei in a row, such as boron-12, carbon-12 and nitrogen-12, or you shoot protons at protons and neutrons at protons and compare.",
    "The answer: when a proton and a neutron move in the same way as two protons can, their pull is also the same, to within a few percent. (They can also move together in a way that quantum mechanics forbids to two protons. There the pull is stronger, and it holds together the simplest nucleus of more than one part, a proton and a neutron.)",
    "Why so nearly the same, but not quite? Today we put it down to the quarks inside them, which differ a little in mass and charge."),
  ask("Protons in a nucleus repel strongly. Why doesn't it fly apart?", 1, [["Gravity holds it, since the particles are so close", "Even at that distance it is far too weak, by an enormous factor."], ["The strong nuclear force pulls harder at very short range", "Right. But each particle is held only by its close neighbors, while every proton repels all the others. So the more protons there are, the more the push gains on the pull."], ["The electrons all around it hold it together", "They are far outside, and pull equally from all sides."]]),
  read("What drives an atomic reactor",
    "Now go to the other end of the list of atoms. In uranium, with 92 protons, the electric push has nearly won. Let one more neutron in, and the nucleus can split into two balls that fly apart. Its radius is about 7.4 × 10⁻¹⁵ m.",
    "How much energy is set free? We have the formula for a ball of charge. So work out the electric energy before and after, and take the difference."),
  work("Split a uranium nucleus", ["Before, there is one ball with 92 charges e and a radius of 7.4 × 10⁻¹⁵ m. After, let there be two equal balls.", SPLIT], [
    ["14.4 eV × 13,510 = 0.195 MeV", "This is e² / (4π ε₀ a) for uranium. Its radius is 13,510 times smaller than 10⁻¹⁰ m."],
    ["3/5 × 92² × 0.195 = 990 MeV", "The ball formula. 92 × 92 is 8,464, and three fifths of that is 5,080. So this is the electric energy of the whole nucleus.", point("before")],
    ["Each half has a quarter of Q²", "It has half the charge, and ½ × ½ is ¼.", point("halves")],
    ["Its radius is 0.79 of the old one", "It has half the volume, and the volume goes with the cube. 0.794 × 0.794 × 0.794 is ½.", "Half the volume. Is the radius half as large too?", point("halves", "+radius")],
    ["¼ ÷ 0.794 = 0.315 of the old energy", "The energy goes as Q² over the radius. That is one of the halves."],
    ["Two halves: 0.63 of the old energy", "So 37 percent is set free as the halves push each other apart, some 360 MeV.", point("halves", "push")],
  ]),
  read("What is left of it",
    "Not all of it is gain. Two small balls have more surface than one big one, and particles at a surface have fewer neighbors to hold them. That costs nearly half.",
    "The rest, about 200 MeV for each nucleus, heats the water in a reactor. We call it nuclear energy, but it is electric energy that was locked up by the nuclear force."),
  read("Where is it?",
    "Is the energy in the charges or in the space between them? So far we have only counted charges, and the voltages where they sit. The field came in only as a help.",
    "Look at the capacitor once more. We know its energy, ½ Q V. Let us throw out the charge and the voltage, and write the same energy with the field alone. Then see what it looks like."),
  work("Energy in each cubic meter", ["Between the plates the field is E, the same everywhere. The gap is d, and the plates have the area A.", BLOCK], [
    ["V = E d", "The voltage is field times distance.", point("E", "d")],
    ["Q = ε₀ E A", "The field is the charge on each square meter over ε₀. Turn that around, and multiply by the area.", point("E", "A")],
    ["½ Q V = ½ × ε₀ E A × E d", "Put these into ½ Q V."],
    ["U = ½ ε₀ E² × (A d)", "Put the two E together, and A with d. And A d is just the volume between the plates.", "What is A times d?", point("volume")],
    ["u = ½ ε₀ E²", "Divide by the volume. We write a small u for the energy in each cubic meter."],
  ], "So we may say that each cubic meter of space with a field in it holds this energy. In words: half the fixed number of electricity, times the square of the field."),
  read("The same number in disguise",
    "You have met this number before, in disguise. The pull on a plate was ½ Q E. On each square meter the charge Q is ε₀ E. So for each square meter the pull is ½ ε₀ E², the same thing.",
    "It has to be. Pull one square meter of plate back by a small distance dx. You fill dx cubic meters more of space with field, and they hold ½ ε₀ E² dx. Your work paid for it, and your work was the pull times dx.",
    "But does the rule work only between two flat plates?"),
  read("Any shape at all",
    "Take two pieces of metal of any shape, with charges +Q and −Q. Between them the field is strong here and weak there. Now slip in very thin sheets of metal foil, the gold lines in the sketch, each lying exactly along a surface of equal voltage. That changes nothing, because foil only forces its surface to be at one voltage, and it already was.",
    FOILS,
    "Next, look along a narrow tube of field lines, the purple one, from a small patch of charge q on one piece to −q on the other. The field runs along the tube and never through its sides. The foils cut the tube into short boxes, so short and so narrow that in each box the field is as good as even. We will add up the energy box by box."),
  work("Box by box", ["Every box has a piece of foil or metal at each end, and field lines that run straight from the one to the other. Here is one tube, drawn straight.", TUBE], [
    ["Each box has q on one end and −q on the other", "As many lines run through the tube at every place, for none leaves through its sides. And by Gauss's law, where these lines end and begin on a foil there must be the charges −q and q.", point("charges")],
    ["So it is a tiny flat capacitor and holds ½ q times its own small voltage", "That is the formula ½ Q V.", point("box")],
    ["In terms of the field, that is ½ ε₀ E² times its volume", "We just found this for flat capacitors.", point("box")],
    ["All the boxes of one tube: ½ q V", "The small voltages add up to the full voltage V between the two pieces of metal.", "Add the boxes along one tube. What do their small voltages add up to?", point("small voltages", "+V")],
    ["All the tubes: ½ Q V", "The small patches q add up to all of Q. This is the right total."],
    ["½ ε₀ E² × volume", "So the rule holds for any shape. Add this up over all of space, and you get the same energy as from charges and voltages."],
  ]),
  read("Where there is no metal at all",
    "Foil needs pieces of metal to stretch between. What about charge that is spread through space like jam? The tools from the lessons on slopes and outflow settle every case at once.",
    "Write ρ for the charge in each cubic meter. A tiny piece of space holds the charge ρ times its volume, and it sits at the voltage V there. So half of charge times voltage is",
    "U = ½ × (sum over all space of ρ V)",
    "with each piece of space counted by its volume. We want to turn this into a sum over E² alone. First we will trade the charge for the voltage, and then the voltage for the field. On the way we meet the voltage multiplied by its own slope. So let us get one tool ready."),
  work("A tool: the slope of a product", ["The voltage V changes from place to place, and so does its slope. How fast does V times its slope change? Look along one line first. We write V′ for the slope of V, and V″ for the slope of the slope. In the sketch the product is an area.", PRODUCT], [
    ["Slope of V × V′: V′ × V′ + V × V″", "Take a small step. Both factors change, so the area grows by two strips: the change of the first times the second, the orange one, and the first times the change of the second, the purple one. (The corner between them is tiny times tiny, so we may leave it out.)", point("+right", "+top")],
    ["Test it with V = x²: V′ = 2 x and V″ = 2", "An easy voltage, so that we can see whether it is true."],
    ["V × V′ = 2 x³, with the slope 6 x²", "First the straight way. The slope of x³ is 3 x²."],
    ["V′ × V′ + V × V″ = 4 x² + 2 x² = 6 x²", "Now by the rule. It is the same.", "And what does the rule give?"],
    ["∇·(V ∇V) = (∇V)² + V ∇²V", "The same in all three directions, added up. ∇V is the slope as an arrow, and ∇· in front of an arrow asks how much flows out. (∇V)² holds the three squares of the slopes, and ∇²V the three bends."],
  ], "In words: ∇ in front of a product works on both parts."),
  work("Trade the charge for the field", ["Now we look at what has to be added up, ½ ρ V, and rewrite it step by step."], [
    ["ρ = −ε₀ ∇²V", "Gauss's law tells us the charge from the voltage. It is Poisson's equation from the lesson on pairs of charges, turned around."],
    ["½ ρ V = −½ ε₀ V ∇²V", "Put that in, and only the voltage is left."],
    ["−V ∇²V = (∇V)² − ∇·(V ∇V)", "This is our tool, turned around so that the piece we have stands alone.", "We have a piece −V ∇²V. Can you get it from the tool, ∇·(V ∇V) = (∇V)² + V ∇²V?"],
    ["(∇V)² = E²", "The field is the slope of the voltage, and squaring removes the minus sign."],
    ["½ ρ V = ½ ε₀ E² − ½ ε₀ ∇·(V ∇V)", "Put it all together."],
  ], "The first part is just what we hoped for. The second part is an outflow, and we must see what becomes of it."),
  work("The outflow goes away", ["We add up over all of space. So draw a huge ball of radius R around all the charges, add up everything inside, and then let R grow."], [
    ["All the outflow inside = what comes out through the skin", "This is Gauss's theorem. Whatever flows from one small piece into the next cancels."],
    ["At the skin V fades as 1/R, or faster", "From far away the charges look like one point, or like less than that."],
    ["Its slope fades as 1/R², so V ∇V fades as 1/R³", "The slope of 1/R goes as 1/R². Multiply the two."],
    ["The skin grows only as R²", "Its area is 4π R²."],
    ["In all, R² / R³ = 1/R comes out", "At ten times the radius it is a tenth, at a thousand times a thousandth. Make the ball as large as you like, and nothing is left.", "What becomes of the flow through the whole skin when R gets ten times as large?"],
    ["U = ½ ε₀ × (sum over all space of E²)", "Only the first part remains. We are done."],
  ], "No foil, no metal, no special shape. Wherever the charges are, this is their energy."),
  read("What we have not shown",
    "But notice what we have shown and what we have not. The two totals are equal. Place by place they are not: in empty space ρ V is zero, and E² is not.",
    "So there are two ways to keep the books. One puts all the energy where the charges are. The other spreads it through the field. They agree on the sum and disagree on where it is."),
  number("Air breaks down in a spark at about 3 million volts per meter. How much energy can a field in air hold in each cubic meter, at most? Take ε₀ = 8.85 × 10⁻¹².", 40, "J", "½ ε₀ E². The square of 3 × 10⁶ is 9 × 10¹².", "½ × 8.85 × 10⁻¹² × 9 × 10¹² = 40 J. That is very little. A liter of gasoline holds about 30 million joules. So nobody runs cars on charged air."),
  ask("Two ways of counting give the same total: energy in the charges, or energy spread through the field. Is there any reason to prefer one?", 2, [["No, and there never can be", "For charges at rest you cannot tell. But charges do not always rest."], ["Yes, the energy must be in the charges, since empty space is empty", "Then where is the energy of sunlight during its eight minutes on the way to us?"], ["Yes, light carries energy through empty space, far from any charge", "Right. When fields move, energy in the field is the only story that makes sense at each place and moment. The location also matters in principle for gravity, because energy has weight wherever it is."]]),
  work("Trouble with a point", ["The idea works so well that we should test it on the simplest thing there is, one point charge. Cut the space around it into thin shells, like the skins of an onion. Find the energy in one shell, and add up all the shells from a radius a outward. Then let a shrink to zero.", ONION], [
    ["Its field is E = q / (4π ε₀ r²)", "Coulomb's law."],
    ["u = ½ ε₀ E² = q² / (32 π² ε₀ r⁴)", "The square of the field is q² / (16 π² ε₀² r⁴). Multiply by ½ ε₀, and one ε₀ cancels. So u goes as 1 / r⁴."],
    ["A thin shell has the volume 4π r² dr", "Its skin times its thickness.", point("shell")],
    ["dU = q² dr / (8π ε₀ r²)", "Multiply the two. 32 over 4 is 8, one π cancels, and r² takes two of the four r away.", "Multiply u by the volume of the shell. What cancels?"],
    ["The sum of dr / r² from a outward is 1/a", "With each small step outward, 1/r falls by dr / r². From a out to very far away it falls from 1/a to nothing. We did this sum in the lesson on charges at rest, when we climbed the hill around one charge.", point("start", "shells", "shell")],
    ["U = q² / (8π ε₀ a)", "Put the fixed numbers back in front."],
  ], "Now let a shrink to zero. Half the radius gives twice the energy, a millionth of the radius a million times the energy. At a point, the energy is infinite."),
  graph("Shrink it", "This is the field energy outside a small charged ball. Go toward smaller radius, on the left.", "selfenergy", "There is no bottom. Half the radius, twice the energy, forever. If an electron's whole mass were field energy, its radius would be about 1.4 × 10⁻¹⁵ m. But experiments show it acting like a point far below that size."),
  work("Going deeper: where the 1.4 comes from", ["How did we find that radius for the electron? Suppose that all of its mass is the energy of its field. By E = m c² that is 0.511 MeV, or 511,000 eV."], [
    ["U = ½ × e² / (4π ε₀ a)", "Our formula, with the charge e. One over 8π is half of one over 4π."],
    ["At a = 10⁻¹⁰ m: ½ × 14.4 = 7.2 eV", "The number that we know from the salt."],
    ["511,000 / 7.2 = 71,000", "So the energy must be 71,000 times larger. It goes as 1/a, so the radius must be that many times smaller.", "By what factor must the radius shrink?"],
    ["10⁻¹⁰ / 71,000 = 1.4 × 10⁻¹⁵ m", "About half the radius of our carbon nucleus."],
  ], "An electron made of nothing but field would be as large as that. A smaller one would have too much energy. And yet experiments see no size at all."),
  number("Take a metal ball of radius 5 cm with some charge on it. The field energy outside a radius r goes as 1 / r. How far from the center must you go so that 90% of the field energy lies inside that distance?", 50, "cm", "Only a tenth may lie farther out. The energy outside 5 cm is all of it.", "A tenth is left when r is ten times as large: 50 cm. Half of it lies within 10 cm. So the energy of a charged ball sits in the air close around it, and not in the metal at all."),
  work("Does the field give the same answers?", ["Test it on the ball that we built like a snowball. That cost 3/5 of Q² / (4π ε₀ a). Now count the energy in its field, first outside and then inside. We count everything in units of Q² / (4π ε₀ a). The sketch shows the energy in each shell, from the middle outward.", PROFILE], [
    ["Outside: ½", "There the field is that of a point, and we have just found the sum from a outward, Q² / (8π ε₀ a). In our units that is ½.", point("outside", "+half")],
    ["One shell outside: (½ a / r²) dr", "The same, for one shell. Right at the skin, where r is a, it holds (½ / a) dr. We need that in a moment.", point("outside", "skin")],
    ["Inside, a shell holds something times r⁴ dr", "There the field grows in step with r, so u goes as r². The volume of a shell, 4π r² dr, brings two more.", point("inside")],
    ["That something is ½ / a⁵", "The field does not jump at the skin. So at r = a a shell just inside must hold the same (½ / a) dr. And ½ / a⁵ times a⁴ is just ½ / a.", "At the skin both shells must hold the same. What must stand in front of r⁴ dr?", point("inside", "skin")],
    ["Inside: ½ / a⁵ × a⁵ / 5 = 1/10", "The sum of r⁴ dr was a⁵ / 5.", point("inside", "+tenth")],
    ["½ + 1/10 = 3/5", "Outside and inside together.", point("half", "tenth")],
  ], "The field knows the whole cost, to the last joule. And five sixths of it lie outside the ball."),
  read("How can it be negative?",
    "Now a puzzle. A plus and a minus charge attract, and their pair energy is negative. But ½ ε₀ E² can never be negative, for E² is a square. How can both be right?",
    "To find out, sort the energy of the field. Some of it belongs to one charge alone, some to the other, and some to the two together. Then look where the pair energy sits."),
  work("Sort the energy of two charges", ["The first charge makes the field E₁ and the second E₂. Fields add as arrows, so together they make E₁ + E₂."], [
    ["E² = E₁² + E₂² + 2 E₁ · E₂", "Multiply the sum by itself, as in (3 + 4)² = 9 + 16 + 2 × 12. The dot is the product of two arrows: positive if they point the same way, negative if they point against each other."],
    ["½ ε₀ E₁² and ½ ε₀ E₂²", "The first is the energy that the first charge would have all alone, and the second the same for the other. They are always positive, and they do not care how far apart the two charges are."],
    ["ε₀ E₁ · E₂", "Only this last part does. The ½ and the 2 have cancelled. We must add it up over all of space.", "Which of the three parts changes when you move the charges closer together?"],
    ["ε₀ ∇V₁ · ∇V₂ = ε₀ ∇·(V₁ ∇V₂) − ε₀ V₁ ∇²V₂", "Go through the steps of the proof again, but take the voltage V₁ of the first charge and the slope of V₂, the voltage of the second. E₁ · E₂ is ∇V₁ · ∇V₂, for two minus signs cancel."],
    ["The first piece goes away", "It is an outflow, and the flow through the far skin dies out as before."],
    ["The second piece is V₁ ρ₂", "−ε₀ ∇²V₂ is the charge of the second in each cubic meter. It is zero everywhere but at the place of the second charge."],
    ["The sum is q₂ V₁ = q₁ q₂ / (4π ε₀ r)", "What is left is the second charge times the voltage V₁ at its place. That is exactly the pair energy."],
  ], "For opposite charges it is negative. So the field energy of two charges is that of each one alone, plus the pair energy."),
  read("Where the field gets weaker",
    "You can see it in the picture of the two fields. In the region between a plus and a minus, inside the dotted circle, the two fields help each other, and there is more energy than the two would have alone. But in the much larger space around they work against each other, and that wins.",
    WEAKER,
    "So moving the two together takes energy out of the field, but never more than was in it. The nearer they are, the better they cancel for the rest of the world."),
  ask("When we counted pairs, no infinity turned up. Why does it turn up in the field?", 0, [["The field also contains the energy of each charge with itself", "Right. Counting pairs leaves out the work of making the point charges themselves. The field formula includes it. For ordinary problems that part never changes, so it drops out. But it is a real flaw in the theory of points. Quantum theory makes the infinity milder and has a recipe for working around it, by putting in the measured mass. Few would call that a full cure. We come back to it in a later lesson."], ["Someone made a mistake with the factor ½", "Factors of 2 do not make infinities."], ["The field of an electron reaches to infinity", "The far part adds very little. The trouble comes from close in."]]),
], [
  "Electric energy is a sum over pairs, q₁ q₂ / (4π ε₀ r) for each. Charge times voltage counts every pair twice, so take half.",
  "An even ball of charge costs (3/5) Q² / (4π ε₀ a). A capacitor holds ½ Q V = ½ C V².",
  "Move something a little in your mind: change in energy ÷ distance is the force. Don't forget the battery.",
  "Salt crystals are held by plain electricity, to within ten percent.",
  "Twin nuclei show that the nuclear force between two protons is the same as between two neutrons. Splitting uranium sets free electric energy.",
  "Space with a field holds ½ ε₀ E² in each cubic meter.",
  "For a point charge that sum is infinite. We can work around this, but it is not fully understood.",
  "What comes next: out of doors. The air around you is charged like a capacitor, and thunderstorms keep it so.",
]);

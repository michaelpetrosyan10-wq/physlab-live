import type { Part, Sketch } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

type Place = [right: number, up: number];
type InSpace = [right: number, away: number, up: number];
const RAD = Math.PI / 180, HELP = { dash: true, tone: "quiet" } as const;
const upTo = (n: number) => Array.from({ length: n }, (_, i) => i);
/** Where one gets from a place with a step of this length, in degrees against the clock from the right. */
const go = (length: number, degrees: number, [x, y]: Place = [0, 0]): Place => [x + length * Math.cos(degrees * RAD), y + length * Math.sin(degrees * RAD)];

/** The charge shakes up and down, and you are at θ = 50° from that line. */
const SIDEWAYS: Sketch = {
  kind: "free", shows: "A charge with its acceleration a straight up, and the line to you at a slant. The part of a that is square to this line is a sin θ",
  alt: "A charge shakes along an upright dotted line. Its acceleration a points up. A line of length r leads to you, at the angle θ from the line of shaking. The orange arrow a sin θ is the part of a that is square to the line to you.",
  points: { O: [0, 0], a: [0, 2], you: go(4.2, 40), side: go(2 * Math.sin(50 * RAD), 130) },
  parts: [
    { line: [[0, -0.9], [0, 2.9]], ...HELP, name: "shaking" }, { line: "O you", tone: "blue", label: "r", side: "below", name: "r" }, { angle: "a O you", label: "θ", out: 1.25, name: "θ" }, { angle: "you O side", name: "square" }, { line: "a side", ...HELP, name: "sideways" },
    { arrow: "O a", tone: "gold", label: "a", side: "right", name: "a" }, { arrow: "O side", tone: "orange", weight: "thick", label: "a sin θ", side: "left", name: "sideways" },
    { dot: "O", tone: "ink", size: 1.6, name: "charge" }, { dot: "you", tone: "blue", size: 1.4, label: "you", side: "right", name: "you" },
  ],
};

/** The strength in each direction, sin² θ, as far from the charge as it is strong. */
const strength = (angle: number): Place => go(3 * Math.sin(angle * RAD) ** 2, 90 - angle);
const LOBES: Sketch = {
  kind: "free", shows: "A charge that shakes up and down, and arrows for the light it sends in each direction",
  alt: "A charge shakes up and down. An arrow in each direction shows how much light goes there. Straight to the side it is longest. At 45 degrees it is half as long. Straight up and down there is none. The tips lie on two round lobes, one on each side. A dotted circle shows how it would be if all directions got the same.",
  parts: [
    { circle: [0, 0], r: 3, ...HELP, name: "circle" }, { line: upTo(37).map((i) => strength(i * 10)), smooth: true, fill: true, tone: "gold", name: "lobes" },
    { arrow: [[0, 0], strength(90)], tone: "orange", label: "all", side: "above", name: "level" }, { arrow: [[0, 0], strength(45)], tone: "orange", name: "slanted" }, { text: "½", at: [1.3, 1.38], tone: "orange", name: "slanted" }, { arrow: [[0, 0], strength(20)], tone: "orange", name: "slanted" }, { text: "none", at: [0, 2.35], name: "none" },
    { arrow: [[0, -0.95], [0, 0.95]], both: true, name: "charge" }, { dot: [0, 0], tone: "ink", size: 1.6, name: "charge" },
  ],
};

/** One point of a sphere of radius 1 and its three distances. The outline is the circle that faces the reader. */
const VIEW = { turn: 25, lift: 20 };
const FACING: InSpace = [Math.sin(VIEW.turn * RAD) * Math.cos(VIEW.lift * RAD), -Math.cos(VIEW.turn * RAD) * Math.cos(VIEW.lift * RAD), Math.sin(VIEW.lift * RAD)];
const ON_THE_SPHERE: Sketch = {
  kind: "free", shows: "A sphere of radius 1 and one point on it. From the center one gets there by going x to the right, y forward and z up", view: VIEW,
  alt: "A sphere of radius 1 with the charge in its center, and one point on it. From the center one gets there by going x to the right, then y forward, then z up. The line from the center straight to the point is 1 long. It makes the angle θ with the upright line.",
  points: { O: [0, 0, 0], X: [0.48, 0, 0], Y: [0.48, 0.6, 0], P: [0.48, 0.6, 0.64], up: [0, 0, 1] },
  parts: [
    { circle: "O", r: 1, around: FACING, tone: "quiet", name: "sphere" }, { circle: "O", r: 1, around: [0, 0, 1], ...HELP, name: "sphere" }, { line: "O up", ...HELP, name: "upright" },
    { line: "O X", tone: "blue", weight: "thick", label: "x", side: "below", name: "x" }, { line: "X Y", tone: "green", weight: "thick", label: "y", side: "below", name: "y" }, { line: "Y P", tone: "purple", weight: "thick", label: "z", side: "right", name: "z" },
    { line: "O P", tone: "orange", weight: "thick", label: "1", side: "above", name: "one" }, { angle: "up O P", label: "θ", name: "θ" }, { dot: "O", tone: "ink", size: 1.3, name: "center" }, { dot: "P", tone: "orange", size: 1.3, name: "one" },
  ],
};

/** The current along the rod. The distance is counted as an angle, so that the area is truly 2 and the width π. */
const HUMP: Sketch = {
  kind: "curves", x: [-1.75, 1.75], y: [0, 1.2], names: ["", "current"], curves: [{ of: "cos(x)", from: -Math.PI / 2, to: Math.PI / 2, name: "hump" }], area: { from: -Math.PI / 2, to: Math.PI / 2 },
  ticks: { x: [[-Math.PI / 2, "−90°"], [Math.PI / 2, "90°"]], y: [[1, "I₀"]] },
  also: [{ line: [[-Math.PI / 2, 0], [-Math.PI / 2, 2 / Math.PI], [Math.PI / 2, 2 / Math.PI], [Math.PI / 2, 0]], dash: true, tone: "purple", name: "average" }, { text: "2/π", at: [1.42, 0.74], tone: "purple", name: "average" },
    { text: "area 2", at: [-0.55, 0.3], name: "area" }, { text: "along the rod", at: [0, -0.1], small: true, name: "axes" }, { span: [[-Math.PI / 2, 0], [Math.PI / 2, 0]], away: -36, label: "π", side: "below", name: "width" }],
  alt: "The current along the rod is one hump of a cosine. It is zero at −90 degrees and at 90 degrees and has its top, I₀, in the middle. The area under it is 2. A dotted box of the same width and the same area is 2/π high.",
};

/** The rod from its side, with θ = 60°, and beside it the waves of three pieces as arrows. */
const FAR_OFF = 30, TAIL: Place = [2.35, 0.3];
const EARLY_AND_LATE: Sketch = {
  kind: "free", shows: "An upright rod with two ways to you, and beside it the waves of three pieces as arrows",
  alt: "On the left stands an upright rod. Two parallel lines lead from it to you, far away, at the angle θ from the rod. One starts at the middle of the rod, the other at a piece at the height z. The piece is nearer to you by the short stretch s z. On the right are three arrows from one point. The wave from the middle points to the right. The wave from the piece above leans to the left of it by the angle k s z, for it is early. The wave from the piece below leans to the right by the same angle. Both reach equally far along the middle arrow.",
  points: { O: [0, 0], P: [0, 1.25], F: go(0.625, FAR_OFF), T: TAIL, A: go(2, 38, TAIL), B: go(2, -38, TAIL), M: go(2.3, 0, TAIL) },
  parts: [
    { line: [[0, -1.6], [0, 1.6]], weight: "thick", tone: "gold", name: "rod" }, { arrow: ["O", go(1.9, FAR_OFF)], tone: "blue", name: "ways" }, { arrow: ["P", go(1.275, FAR_OFF, [0, 1.25])], tone: "blue", label: "to you", side: "above", name: "ways" },
    { line: "P F", ...HELP, name: "nearer" }, { angle: "P F O", name: "nearer" }, { line: "O F", tone: "orange", weight: "thick", label: "s z", side: "below", name: "nearer" }, { angle: "P O F", label: "θ", name: "θ" }, { span: "O P", away: 14, label: "z", side: "left", name: "z" }, { dot: "P", tone: "ink", name: "piece" }, { dot: "O", tone: "ink", name: "middle" },
    { line: "A B", ...HELP, name: "along" }, { arrow: "T M", tone: "blue", name: "middle" }, { text: "middle", at: [4.45, 0.06], tone: "blue", name: "middle" }, { arrow: "T A", tone: "orange", label: "above", side: "above", name: "above" }, { arrow: "T B", tone: "orange", label: "below", side: "below", name: "below" },
    { angle: "M T A", out: 1.3, name: "angle" }, { text: "k s z", at: go(1.12, 18, TAIL), name: "angle" },
  ],
};

/** Two waves, one with 6 cycles and one with 7 in the same time. One step is a cycle of the slower one. */
const TWO_RHYTHMS: Sketch = {
  kind: "free", shows: "Two waves over the same time, one with 6 cycles and one with 7. In a short stretch at the start they look almost alike",
  alt: "Two waves, one above the other, that start in step. The upper one makes 6 cycles and the lower one 7 in the same time. In the first short stretch, one cycle long, they look almost alike. In the middle they are opposite, and at the end they are in step again, with the lower one a full cycle ahead.",
  parts: [
    { line: [[0, -1.75], [1, -1.75], [1, 1.75], [0, 1.75]], closed: true, fill: true, tone: "gold", weight: "none", name: "short" }, { text: "short train", at: [0.8, 2.1], name: "short" },
    { curve: "0.9 + 0.55 sin(2 pi x)", from: 0, to: 6, tone: "blue", name: "slow" }, { curve: "-0.9 + 0.55 sin(2 pi x * 7 / 6)", from: 0, to: 6, tone: "orange", name: "fast" },
    { line: [[6, -1.75], [6, 1.75]], ...HELP, name: "end" }, { text: "6 cycles", at: [3.6, 1.85], tone: "blue", name: "slow" }, { text: "7 cycles", at: [3.6, -1.85], tone: "orange", name: "fast" },
  ],
};

/** Ten equal arrows, laid tip to tail. The second list is thrown at random, and it ends √10 away, as is typical. */
const chain = (angles: number[], drop: number, sum: string): Sketch & { kind: "free" } => {
  const corners = angles.reduce<Place[]>((list, angle) => [...list, go(1, angle, list[list.length - 1])], [[0, 0]]), end = corners[10];
  return { kind: "free", shows: `Ten equal arrows, and their sum, ${sum} long`, parts: [...upTo(10).map((i): Part => ({ arrow: [corners[i], corners[i + 1]], tone: "blue", name: "waves" })), { arrow: [[0, drop], [end[0], end[1] + drop]], tone: "orange", weight: "thick", label: sum, name: "sum" }] };
};
const TEN_WAVES: Sketch = {
  kind: "pair", stacked: true, names: ["In step", "At random"], left: chain(upTo(10).map(() => 0), -0.45, "10"), right: chain([80, 190, 40, 320, 10, 340, 80, 20, 280, 220], 0, "3.2"),
  alt: "Ten equal arrows of length 1, laid tip to tail in two ways. In step they lie in one straight line, and the sum is 10 long. At random each points another way, the chain doubles back on itself, and its end is only 3.2 away from its start.",
};

/** The pane from above. The light shakes the electrons out of the board and into it. */
const PARTNERS: Sketch = {
  kind: "free", shows: "A pane of glass from above, and light that runs through it from the left. Two atoms half a wave apart are marked, and both are equally far from you at the side",
  alt: "A pane of glass seen from above, with its atoms in even rows. Light runs through it from the left. Two atoms are marked, half a wavelength apart along the light. One is just pushed up, out of the board, the other down, into it. You stand at the side, and the ways from the two to you are equally long.",
  points: { A: [-1, 0], B: [1, 0], you: [0, -3.4] },
  parts: [
    { line: [[-3.4, -0.85], [3.4, -0.85], [3.4, 0.85], [-3.4, 0.85]], closed: true, fill: true, tone: "blue", weight: "thin", name: "glass" },
    ...upTo(3).flatMap((row) => upTo(13).map((i): Part => ({ dot: [(i - 6) / 2, (row - 1) * 0.5], tone: "quiet", size: 0.55, name: "atoms" }))),
    { arrow: [[-5, 0], [-3.7, 0]], tone: "gold", weight: "thick", label: "light", name: "light" }, { arrow: ["A", [-0.13, -2.95]], tone: "orange", name: "first" }, { arrow: ["B", [0.13, -2.95]], tone: "purple", name: "partner" },
    { dot: "A", sign: "out", tone: "orange", size: 1.5, name: "first" }, { dot: "B", sign: "into", tone: "purple", size: 1.5, name: "partner" }, { span: [[-1, 0.85], [1, 0.85]], away: 12, label: "λ/2", side: "above", name: "half" }, { dot: "you", tone: "ink", size: 1.5, label: "you", side: "right", name: "you" },
  ],
};

/** One square meter and a target of a hundredth of it, to scale. */
const TARGET: Sketch = {
  kind: "free", shows: "Light falls on one square meter. A small square in it, a hundredth of its area, is the target", view: { turn: 24, lift: 38 },
  alt: "Light falls straight down on a level square of one square meter, 1,000 watts in all. In it lies a small square with a tenth of the side, so with a hundredth of the area. It catches 10 watts.",
  parts: [
    { line: [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], closed: true, fill: true, tone: "blue", name: "square" }, { line: [[0.45, 0.45, 0], [0.55, 0.45, 0], [0.55, 0.55, 0], [0.45, 0.55, 0]], closed: true, fill: true, tone: "orange", weight: "thick", name: "target" },
    ...[[0.14, 0.12], [0.84, 0.15], [0.1, 0.56], [0.82, 0.8], [0.5, 0.5]].map(([x, y], i): Part => ({ arrow: [[x, y, 0.75], [x, y, 0.06]], tone: i === 4 ? "orange" : "gold", weight: "thin", name: i === 4 ? "target" : "light" })),
    { text: "1 m²: 1,000 W", at: [0.5, -0.35, 0], tone: "blue", name: "square" }, { text: "0.01 m²: 10 W", at: [0.5, 0.5, 0.95], tone: "orange", name: "target" },
  ],
};

/** The rays of the Sun come in side by side, 20° below the level. */
const EYE: Place = [1.4, 0.9], AIR: Place = [3.3, 3];
const BLUE_SKY: Sketch = {
  kind: "free", shows: "Sunlight passes high above you on its way to somewhere else. A molecule of air turns some of it aside, down to you",
  alt: "You stand on the ground. The Sun is at the left. One ray comes straight from it to you. Another passes high above you, on its way to somewhere else. There a molecule of air turns some of it aside, and a blue arrow leads from it down to you.",
  parts: [
    { ground: [[-4.2, 0], [5.4, 0]] }, ...[[-1.6, 1.4], [-0.4, 3.1], [0.9, 2.6], [2.2, 1.2], [4.3, 1.5], [4.9, 3.6], [1.9, 4.1], [3.1, 1.9]].map((at): Part => ({ dot: at as Place, tone: "quiet", size: 0.6, name: "air" })),
    { arrow: [go(5.2, 160, EYE), go(0.25, 160, EYE)], tone: "gold", name: "straight" }, { line: [go(5, 160, AIR), AIR], tone: "gold", label: "sunlight", side: "above", name: "passing" }, { arrow: [AIR, go(2, -20, AIR)], tone: "gold", name: "passing" },
    { arrow: [AIR, go(0.35, 47.9, EYE)], tone: "blue", weight: "thick", label: "blue", side: "right", name: "blue" }, { dot: AIR, tone: "blue", size: 1.5, name: "blue" }, { thing: "sun", at: go(5.6, 160, EYE), size: 0.75, name: "sun" }, { thing: "person", at: [1.4, 0], size: 0.9, name: "you" },
  ],
};

/** Thirty targets that together are as large as the square they lie in. They leave 37 percent of it free. */
const SPOTS: Place[] = [[0.61, 0.75], [0.12, 0.65], [0.38, 0.71], [0.61, 0.24], [0.18, 0.76], [0.17, 0.41], [0.27, 0.25], [0.23, 0.76], [0.43, 0.38], [0.87, 0.67], [0.57, 0.65], [0.61, 0.47], [0.59, 0.23], [0.65, 0.14], [0.83, 0.48], [0.67, 0.59], [0.89, 0.14], [0.72, 0.59], [0.84, 0.84], [0.32, 0.89], [0.53, 0.74], [0.32, 0.58], [0.25, 0.27], [0.21, 0.48], [0.45, 0.54], [0.13, 0.5], [0.27, 0.14], [0.15, 0.2], [0.62, 0.17], [0.4, 0.46]];
const INTO_THE_TUBE: Sketch = {
  kind: "free", shows: "The opening of the tube from the front, with thirty targets in it at random. Many hide behind others, and between them there are gaps",
  alt: "The square opening of the tube, seen from the front, with thirty round targets at random places. Together they are as large as the opening. But many hide behind others, and 37 percent of the opening is still free.",
  parts: [{ line: [[0, 0], [1, 0], [1, 1], [0, 1]], closed: true, weight: "thick", name: "opening" }, ...SPOTS.map((at): Part => ({ circle: at, r: Math.sqrt(1 / 30 / Math.PI), fill: true, tone: "orange", weight: "thin", name: "targets" }))],
};
const TUBE: Sketch = {
  kind: "free", shows: "A long tube of air with a square opening of one square meter. Light goes in at the opening. Molecules lie in it at random places", view: { turn: 22, lift: 20 },
  parts: [
    ...[[0, 0], [1, 0], [1, 1], [0, 1]].map(([y, z]): Part => ({ line: [[0, y, z], [5, y, z]], tone: "quiet", weight: "thin", name: "tube" })), { line: [[5, 0, 0], [5, 1, 0], [5, 1, 1], [5, 0, 1]], closed: true, tone: "quiet", weight: "thin", name: "tube" },
    { line: [[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1]], closed: true, fill: true, tone: "blue", name: "opening" }, { text: "1 m²", at: [-0.1, 0.5, 1.5], tone: "blue", name: "opening" }, { arrow: [[-1.7, 0.5, 0.5], [-0.25, 0.5, 0.5]], tone: "gold", weight: "thick", label: "light", side: "above", name: "light" },
    ...upTo(16).map((i): Part => ({ dot: [0.35 + i * 0.29, SPOTS[i][0], SPOTS[i][1]], tone: "orange", size: 0.9, name: "molecules" })), { span: [[0, 0, 0], [5, 0, 0]], away: -16, label: "L", side: "below", name: "L" },
  ],
};

/** Each thing is a square as wide as its reply α. So the length of a row is N α, and its area N α². */
const squares = (count: number, side: number, up: number, name: string, tone: "orange" | "blue"): Part[] => upTo(count).map((i) => ({ line: [[i * side, up], [(i + 1) * side, up], [(i + 1) * side, up + side], [i * side, up + side]], closed: true, fill: true, tone, weight: "thin", name }));
const FEW_OR_MANY: Sketch = {
  kind: "free", shows: "Ten large squares in a row, and below them twenty squares half as wide. Both rows are equally long",
  alt: "Two rows of squares. The upper one has ten squares that are 2 wide, the lower one twenty squares that are 1 wide. Both rows are 20 long. The upper one has the area 40, the lower one only 20.",
  parts: [
    ...squares(10, 2, 3, "strong", "orange"), { text: "10 strong ones: area 40", at: [10, 5.9], tone: "orange", name: "strong" },
    ...squares(20, 1, 0, "weak", "blue"), { text: "20 weak ones: area 20", at: [10, 1.9], tone: "blue", name: "weak" },
    { span: [[0, 0], [20, 0]], away: -12, label: "N α = 20", side: "below", name: "length" },
  ],
};

/** The Earth has the radius 10 here and its air is 1.2 thick. You stand at the top. */
const EARTH = 10, HIGH = 1.2, LEVEL = Math.sqrt((EARTH + HIGH) ** 2 - EARTH ** 2);
const rim = (radius: number, from: number, to: number): Place[] => upTo(25).map((i) => go(radius, from + ((to - from) * i) / 24, [0, -EARTH]));
const NOON_AND_SUNSET: Sketch = {
  kind: "free", shows: "The round Earth with a layer of air around it. At noon sunlight comes down to you by the shortest way. At sunset it comes in level and has a much longer way through the air",
  alt: "The round Earth with a layer of air around it, and you on the ground. At noon the sunlight comes from straight above and crosses the air by the shortest way. At sunset it comes in level from the left and runs a long way through the air before it reaches you.",
  parts: [
    { line: [...rim(EARTH + HIGH, 124, 56), ...rim(EARTH, 56, 124)], closed: true, fill: true, tone: "blue", weight: "none", name: "air" }, { line: rim(EARTH, 124, 56), weight: "thick", name: "ground" }, { text: "air", at: [3.2, 0.24], tone: "blue", name: "air" },
    { line: [[0, 2.7], [0, HIGH]], tone: "gold", name: "noon" }, { arrow: [[0, HIGH], [0, 0.12]], tone: "orange", weight: "thick", name: "noon" }, { text: "noon", at: [1.15, 2.2], name: "noon" },
    { line: [[-6.6, 0], [-LEVEL, 0]], tone: "gold", name: "sunset" }, { arrow: [[-LEVEL, 0], [-0.12, 0]], tone: "orange", weight: "thick", name: "sunset" }, { text: "sunset", at: [-5.9, 0.45], name: "sunset" }, { dot: [0, 0], tone: "ink", size: 1.4, label: "you", side: "below", name: "you" },
  ],
  rough: "The air is drawn much too thick. In truth it is thinner than this line, and the long way is nearly 40 times the short one.",
};

/** A clump and a block of glass under the same wave, which is 4 long. */
const WAVE_ABOVE: Part = { curve: "1.35 + 0.45 cos(pi (x + 1) / 2)", from: -2.3, to: 2.3, tone: "gold", name: "light" };
const CLUMP_AND_GLASS: Sketch = {
  kind: "pair", names: ["A clump", "Glass"],
  alt: "Two pictures under the same wave of light. On the left ten molecules sit in one clump, much smaller than the wave. On the right is a block of glass, longer than the wave, with atoms in even rows. Two of them are marked, half a wave apart, one under a crest and one under a trough.",
  left: { kind: "free", shows: "Ten molecules in one clump, much smaller than the wave of light above it", parts: [WAVE_ABOVE, ...upTo(10).map((i): Part => ({ dot: [i < 3 ? (i - 1) * 0.17 : i < 7 ? (i - 4.5) * 0.17 : (i - 8) * 0.17, i < 3 ? 0.15 : i < 7 ? 0 : -0.15], tone: "orange", size: 0.75, name: "clump" })), { line: [[-2.3, -0.45], [2.3, -0.45]], weight: "none", name: "clump" }] },
  right: {
    kind: "free", shows: "A block of glass with atoms in even rows. Two atoms half a wave apart are marked",
    parts: [WAVE_ABOVE, { line: [[-2.3, -0.45], [2.3, -0.45], [2.3, 0.45], [-2.3, 0.45]], closed: true, fill: true, tone: "blue", weight: "thin", name: "glass" }, ...upTo(3).flatMap((row) => upTo(9).map((i): Part => ({ dot: [(i - 4) / 2, (row - 1) * 0.27], tone: "quiet", size: 0.5, name: "atoms" }))), { dot: [-1, 0], tone: "orange", size: 1.1, name: "first" }, { dot: [1, 0], tone: "purple", size: 1.1, name: "partner" }, { span: [[-1, -0.45], [1, -0.45]], away: -12, label: "λ/2", side: "below", name: "half" }],
  },
};

/** The same drop under a blue wave and under a red one that is 1.6 times as long. Across the drop the blue one makes half a cycle. */
const across = (long: number, name: string, tone: "blue" | "orange"): Sketch & { kind: "free" } => ({
  kind: "free", shows: `A drop, and a ${name} wave that runs through it. The drop is ${Math.round(200 / long) / 100} of its wavelength across`,
  parts: [{ circle: [0, 0], r: 1, fill: true, tone: "quiet", name: "drop" }, { curve: `0.6 cos(2 pi (x + 1) / ${long})`, from: -2.3, to: 2.3, tone, weight: "thick", name: "wave" }, { dot: [-1, 0.6], tone: "ink", name: "front" }, { dot: [1, 0.6 * Math.cos((4 * Math.PI) / long)], tone: "ink", name: "back" }],
});

/** The glass from above: the beam goes on to the right, and the turned light comes out at the side. */
const MILK: Sketch = {
  kind: "free", shows: "A glass of water with a little milk, seen from above. A lamp shines through it from the left. Behind the glass the light is orange, and at its side it is bluish",
  parts: [
    { circle: [0, 0], r: 1.15, fill: true, tone: "quiet", name: "glass" }, { line: [[-2.9, 0], [0, 0]], tone: "gold", weight: "thick", name: "beam" }, { arrow: [[0, 0], [2.7, 0]], tone: "orange", weight: "thick", label: "orange", side: "above", name: "straight" }, { arrow: [[0, 0], [0, -2.3]], tone: "blue", weight: "thick", label: "bluish", side: "right", name: "side" },
    { thing: "lamp", at: [-3.4, 0], size: 0.9, label: "lamp", side: "below", name: "lamp" }, { thing: "eye", at: [3.4, 0], size: 0.9, name: "straight" }, { thing: "eye", at: [0, -2.75], size: 0.9, name: "side" }, { text: "milky water", at: [0, 1.5], name: "glass" },
  ],
};

export const LESSON = lesson("scattering", "Why the sky is blue", "Where do the colors of the sky come from?", "Learn how much light a shaking charge gives off, how long an atom shines, and why the sky is blue, sunsets are red and clouds are white.", 122, [
  read("Light costs something", "A shaking charge sends light away, and that light carries energy. The energy must come from somewhere. So the charge must be losing it, as if something were dragging on it.", "You can measure this with a radio aerial, a metal rod in which a transmitter pushes electrons up and down. Build it from a perfect metal with no electrical resistance. Then nothing in the rod brakes the electrons. The transmitter gives them energy at one moment and gets it back at the next, like a hand that moves a block on a spring without friction. So on average the rod should take no power from the transmitter.", "Yet it does: it acts as if a resistor were in the wire. (A resistor is a piece of wire that is hard to get through. It uses up power as long as a current flows.) For the usual aerial, half a wave long, this resistor seems to be about 73 ohms. (A few steps on, we work this number out.)", "Nothing in the wire gets hot. The power has gone out into space as radio waves. This is called radiation resistance."),
  read("What pushes back?", "To make a charge give up energy, something must push against its motion. What?", "In an aerial there are many electrons, and they push on each other. If every push arrived at once, the pushes would cancel in pairs. The first electron pushes the second as hard as the second pushes the first, only the other way. A crowd that pushes on itself like that is not braked as a whole.", "But news of each push travels at the speed of light, so it comes a little late. Each electron feels the others where they were a moment ago, and how they moved then. Because of these delays the pushes do not quite balance.", "Why should a late push cost energy? Think of a push that is exactly in step with the swing, like that of a spring. What it takes in one quarter of the swing it gives back in the next. You saw that in “Starting and stopping”: it is only a loan. Let the push come a little late, and the account no longer comes out even. Each time around, something is left over. And since energy goes out into space, it can only be a loss here. That is the drag."),
  read("One electron alone", "But what about one electron alone? Perhaps it is a tiny ball of charge, and its parts push on each other, with the same delays. Work that out, as the lesson “Where theory breaks” in Part 2 does, and you get the right drag.", "But make the ball smaller and smaller and its own field gets endless energy. Like charges push each other apart, so it takes work to squeeze them together, and twice as much for a ball half the size. If the electron is a point, the sum makes no sense. Still, the drag is real, because energy is conserved.", "What is known today? Quantum theory has rules for getting around the endless sum. You put in the measured mass of the electron, and everything else comes out finite and agrees with experiment to many decimal places. But the theory does not say why the mass has the value it has. That part of the puzzle is still open."),
  read("How much power?", "We do not need to know what the drag is made of to know how strong it is. Let us count the energy that leaves. For that we need the field around the charge.", "A charge q with acceleration a makes a field at distance r of size", "E = q a sin θ/(4π ε₀ c² r)", "It is the law from “Shaking charges make light”. (We leave out the minus sign, because we only ask how strong the field is.) ε₀ is the constant of electric force, and c is the speed of light. The acceleration is the one it had a time r/c ago, because the news takes that long.", "And sin θ? Let the charge shake up and down. θ is the angle between the line of shaking and the direction to you. Stand level with the charge, and θ is 90°. You see the whole motion, and sin 90° is 1. Look along the line of shaking, and θ is 0. The charge only comes toward you and goes away again, and sin 0° is 0. So a sin θ is the sideways part of the acceleration, the only part that counts. It is the orange arrow in the sketch.", SIDEWAYS),
  work("The same power through every sphere", ["The energy crossing each square meter in a second is ε₀ c E², as in the last lesson. Put a sphere around the charge. How much energy crosses all of it, and does that depend on how large we make it? The sketch shows the same piece of two spheres, one at the distance r and one at 2 r.",
    { kind: "spread", labels: { near: "r", far: "2 r" } }], [
    ["E goes as 1/r", "In the formula r stands below the line, once. Twice as far, half the field.", point("rays", "near", "far")],
    ["ε₀ c E² goes as 1/r²", "Now the square. Twice as far, a quarter of the energy on each square meter.", point("near", "far")],
    ["The area of the sphere is 4π r²", "It grows as r². Twice as far, four times as many square meters.", point("far")],
    ["1/r² × r² = 1", "Multiply, and r drops out: the same power crosses a small sphere and a huge one.", "Each square meter gets less, but there are more of them. What do the two do together?", point("rays", "near", "far")],
  ], "So the energy has truly left for good. Nothing is lost on the way, and nothing comes back."),
  read("Not the same in all directions", "Now for the total. If every square meter of the sphere got the same, we would multiply by the area and be done. But the light is not equally strong all around, because of sin θ. The energy goes as the square of the field, so it goes as sin² θ. Level with the charge you get all of it. Closer to the line of shaking you get less and less. At 45°, for example, sin θ is 0.71, and its square is ½. In the sketch each arrow is as long as the light is strong in its direction. If it were the same everywhere, all arrows would reach the dotted circle.", LOBES, "So we need the average of sin² θ over a whole sphere. Then the total is the full strength, times this average, times the area. There is a way to get the average with almost no work."),
  work("Adding up all directions", ["Take points spread evenly over a sphere of radius 1, with the charge in the center. Let x, y and z be their distances along three crossed lines through the center: right, forward and up. Let the charge shake along z. The sketch shows one such point.", ON_THE_SPHERE], [
    ["x² + y² + z² = 1", "This is Pythagoras in three directions, and it holds for every point, because every point is at the distance 1 from the center.", point("x", "y", "z", "one")],
    ["The averages of x², y² and z² are equal", "No direction is special. Turn the sphere until up has become right, and the points are spread as evenly as before.", point("x", "y", "z")],
    ["Each average is 1/3", "Together they make 1, for every point and so on average too. And they are equal.", "Three equal averages add up to 1. How large is each?"],
    ["z = cos θ", "θ is the angle between the up line and the line out to the point. That line is 1 long, and cos θ says how much of it goes up.", point("z", "one", "θ")],
    ["cos² θ averages 1/3", "It is z², only with another name.", point("z")],
    ["sin² θ averages 2/3", "Because sin² θ is 1 − cos² θ, and 1 − 1/3 is 2/3."],
  ], "So the whole sphere together gets two thirds of what it would get if the light were as strong everywhere as it is level with the charge."),
  work("The total power", ["Now put it together: the energy on each square meter, averaged over all directions, times the number of square meters."], [
    ["E² = q² a² sin² θ/(16π² ε₀² c⁴ r²)", "Square the formula for the field, one factor after the other. 4² is 16, and the square of c² is c⁴."],
    ["ε₀ c × q² a²/(16π² ε₀² c⁴ r²) × 2/3 × 4π r²", "That is ε₀ c times E², with 2/3 for sin² θ, times the area 4π r²."],
    ["The r², one ε₀ and one c cancel", "They stand above and below the line. Below, ε₀ and c³ are left.", "What cancels?"],
    ["4π × 2/(16π² × 3) = 1/(6π)", "The numbers by themselves: 8 above and 48 below is 1/6. One π above cancels one of the two below."],
    ["P = q² a²/(6π ε₀ c³)", "What is left is the total power."],
  ], "In words: the power goes as the charge squared times the acceleration squared. The acceleration is squared, so slowing down radiates as much as speeding up. The formula holds for charges much slower than light."),
  ask("A charge shakes up and down. Where should you stand to see no light from it at all?", 2, [["Level with it, to the side", "There sin θ is 1 and the light is strongest. You see the shaking from its full width."], ["Very far away", "The light gets weaker with distance, but the total through a bigger sphere stays the same. It never stops."], ["Straight above or below it", "Right. There sin θ is 0. Looking along the line of shaking, you see no sideways motion, and only sideways motion radiates. This will matter again in the next lesson."]]),
  work("Faster shaking, far more light", ["Most charges that shine do not get a single kick. They swing. Suppose the charge swings back and forth over a distance x₀ to each side, ω radians per second. (ω, omega, is 2π times the frequency.) How much power does it send out on average?"], [
    ["Its greatest acceleration is ω² x₀", "You know that from the block on a spring. One ω comes in because a faster swing needs more speed, and the other because it has less time to reach it."],
    ["The average of a² is ½ ω⁴ x₀²", "The power needs a², and a goes up and down as a cosine. The average of the square is half of the greatest square, because sin² and cos² always add up to 1 and take equal shares over time."],
    ["P = q² ω⁴ x₀²/(12π ε₀ c³)", "Put this into the formula for P. The ½ makes 12π out of 6π."],
    ["ω⁴ = ω² × ω²", "Look at ω⁴, omega to the fourth power. It comes from squaring an acceleration that already has ω²."],
    ["1.2 × 1.2 × 1.2 × 1.2 = 2.07", "The same swing done a little faster gives a lot more light. Only 20 percent faster, and the light has doubled.", "Swing 20 percent faster, just as far. How much more light is that?"],
  ], "The whole color of the sky is hidden in that small 4."),
  number("Two charges swing over the same distance. Charge A has twice the frequency of charge B. How many times more light does A send out?", 16, "times", "It goes as the fourth power: 2 × 2 × 2 × 2.", "2⁴ = 16."),
  read("Going deeper: the resistance of an aerial", "(Steps called “Going deeper” work out in full what the others only use. You can pass them by.) Now we can work out the resistance of the half-wave aerial.", "What does its resistance mean? A current I in a resistor R needs the voltage R I. The voltage is the energy that each unit of charge gives up, and I is the charge that comes through in each second. So the power is R I × I, or I² R. If the current swings with the greatest size I₀, the average power is ½ I₀² R. (The ½ is the average of a cosine squared.)", "So we need to know what power the aerial sends out when such a current swings in it. We will write that power as ½ I₀² times something, and that something is R."),
  work("Going deeper: a current instead of a charge", ["Our formula for the power asks for q a, a charge times its acceleration. What stands for q a in a wire? There we know only the current I, the charge that comes past in each second. Take a short piece of the wire, of length d. Let q be all the moving charge in it, and v its speed."], [
    ["I = q v/d", "The charge in the piece needs the time d/v to move out at the end. So q comes out in d/v seconds, and that is q v/d in each second."],
    ["I d = q v", "Multiply by d. So current times length is charge times speed for that piece."],
    ["How fast I d changes = q a", "The charge stays the same, and how fast the speed changes is the acceleration."],
    ["Greatest q a: ω I₀ d", "For a current that swings ω radians a second, the greatest rate of change is ω times its greatest size. That is so for everything that swings."],
  ], "So in a wire we can use the current. But in our rod it is not the same everywhere."),
  work("Going deeper: the whole rod", ["In a half-wave rod the current is I₀ only in the middle. It falls to zero at the ends, because there the electrons can go no farther. In between it looks like one hump of a cosine, from −90° to 90°. What is its average?", HUMP], [
    ["The area under the hump is 2", "The cosine is the slope of the sine. A thin strip of the area is this slope times a small step, and that is a small piece of climb. So the whole area is how far the sine climbs. From −90° to 90° it climbs from −1 to 1.", point("hump", "+area")],
    ["Its width is π", "That is 180° in radians.", point("axes", "+width")],
    ["Its average height is 2/π", "The area divided by the width. That is 0.64. The dotted box is as large as the hump, and it is so high.", point("+average")],
    ["λ/2 × 2/π = λ/π", "The rod is λ/2 long, so it counts like the full current along a length of λ/π."],
    ["Greatest q a of the whole rod: ω I₀ λ/π", "This is ω I₀ d from before, with λ/π for d."],
    ["= 2 c I₀", "ω is 2π c/λ. The λ above and the λ below cancel, and so does π. The wavelength has dropped out!", "Put in ω = 2π c/λ. What is left?"],
  ]),
  work("Going deeper: eighty ohms", ["Put 2 c I₀ for q a into P = q² a²/(6π ε₀ c³), with ½ for the average."], [
    ["(2 c I₀)² = 4 c² I₀²", "The square of the greatest q a."],
    ["P = ½ (2 c I₀)²/(6π ε₀ c³) = ½ I₀² × 2/(3π ε₀ c)", "The c² above cancels two of the three c below. And 4/6 is 2/3."],
    ["R = 2/(3π ε₀ c)", "Lay it beside ½ I₀² R. What stands behind ½ I₀² is the resistance.", "Compare that with ½ I₀² R. What is R?"],
    ["1/(ε₀ c) = 377 ohms", "Put 8.85 × 10⁻¹² for ε₀ and 3 × 10⁸ for c."],
    ["R = 2 × 377/(3π) = 80 ohms", "3π is 9.42, and 754 ÷ 9.42 is 80."],
  ], "We got this from nothing but shaking charges, and it holds for a rod of any size, as long as it is half a wave long."),
  read("Eighty ohms worked out, seventy-three measured", "So what do shaking charges say about the aerial from the start of this lesson? Put its current into the formula for the power, and the radiation resistance comes out as 80 ohms. (The steps before this one do it in full.) The measured 73 is close by, and nobody had to know anything about the metal.", "Why is 80 a little too much? We let the whole rod shake as one charge. But its ends are a quarter of a wave from the middle. In most directions their waves arrive a little early or late, and the sum comes out smaller. Whoever counts these delays gets 73. (The next steps do that.)"),
  read("Going deeper: the last seven ohms", "Now count those delays, and see whether they take away the seven ohms. Look at the rod from far away, at the angle θ from its line, and write s for cos θ.", "A piece at the height z above the middle is nearer to you by s z, the orange stretch in the sketch. Test it: from straight above, s is 1, and the piece is nearer by all of z. From the side, s is 0, and it is no nearer than the middle. So its wave is early by the angle k s z, where k = 2π/λ is how many radians a wave turns in each meter. A piece just as far below the middle is late by as much.", EARLY_AND_LATE, "Draw the waves as arrows, as on the right. These two lean equally far to either side of the arrow from the middle, so in their sum the leaning cancels. What is left of each is the part along the middle arrow, and for an arrow that leans by an angle that part is the cosine of the angle. So the piece at z counts with cos(k s z), besides its current cos(k z). (That is our hump: at the ends, z is λ/4, so k z is 90° and the current is zero.)"),
  work("Going deeper: adding up the rod", ["So each piece gives the product cos(k z) cos(k s z). We want the sum of all of them, from z = −λ/4 to λ/4. For a single cosine we know how to do that. So first turn the product into two single cosines."], [
    ["cos(A + B) + cos(A − B) = 2 cos A cos B", "The school rules for the cosine of a sum and of a difference: cos A cos B − sin A sin B for the one, and the same with a plus for the other. Add them, and the sines cancel."],
    ["cos(k z) cos(k s z) = ½ cos(k (1 + s) z) + ½ cos(k (1 − s) z)", "Take k z for A and k s z for B, and halve both sides."],
    ["Area under cos(K z) from −L to L: 2 sin(K L)/K", "It is again how far a sine climbs, from −sin(K L) to sin(K L). The K below is there because a wave that turns K times as fast has humps K times as narrow."],
    ["K L = 90° + s × 90°", "For the first cosine K is k (1 + s), and L is λ/4. And k λ/4 is a quarter of 2π, or 90°."],
    ["sin(90° + s × 90°) = cos(s × 90°)", "A sine that is 90° farther on is a cosine. With 1 − s you get the same sine, because 90° less an angle has the same sine as 90° more."],
    ["cos(s × 90°)/k × (1/(1 + s) + 1/(1 − s)) = 2 cos(s × 90°)/(k (1 − s²))", "The ½ in front and the 2 of the area cancel. To add the two fractions, give them the same bottom, (1 + s)(1 − s) = 1 − s². On top that leaves (1 − s) + (1 + s) = 2."],
  ], "So this is the length that the rod counts for, seen from the direction s."),
  work("Going deeper: weaker at a slant", ["Compare the directions with each other. How much weaker is the field when you do not look straight from the side?"], [
    ["s = 0: 2/k = λ/π", "Straight from the side s is 0, and cos 0° is 1. With k = 2π/λ that is our old λ/π. From there all pieces are equally far away, so nothing has changed."],
    ["Other directions: the share cos(s × 90°)/(1 − s²)", "In other directions the field is smaller, by this share. It is all that is left when you divide by 2/k."],
    ["s = ½: 0.707/0.75 = 0.94", "At 60° from the rod, where s is ½. The cosine of 45° is 0.707, and 1 − ¼ is 0.75."],
    ["0.94² = 0.89", "The power is smaller by its square.", "The field is down to 0.94. And the power?"],
  ]),
  work("Going deeper: the average over the sphere", ["Now average over all directions. The power goes as sin² θ, which is 1 − s², times the square of this last share. But how much of a sphere belongs to a small step of s? In the sketch the rod lies along the level line, and one thin ring around it is colored. We look at the ring from its edge, so it seems to be an upright stripe.",
    { kind: "shell", at: 0.5, labels: { radius: "1", x: "s", ring: "sin θ", slice: "step", peel: "Δθ" }, also: [{ angle: [[1, 0], "center", "ring"], label: "θ", name: "θ" }],
      alt: "A sphere of radius 1, seen from the side, with the line of the rod through its middle. A thin ring around this line sits at the angle θ. From the center it is s along the line, and the ring has the radius sin θ. Beside it a small piece of the ring is drawn larger. Along the sphere it is Δθ wide, along the line only one step of s." }], [
    ["A ring at the angle θ: 2π sin θ long, Δθ wide", "This is a thin ring around the line of the rod, on a sphere with the radius 1.", point("ring", "peel", "θ")],
    ["sin θ Δθ is the step of s", "s is cos θ, and when θ grows by Δθ the cosine falls by sin θ Δθ. (See the small triangle beside the sphere. Its long side is Δθ, and its level side is the step.) So equal steps of s cover equal areas, and we may average along s.", point("slice", "small", "x")],
    ["s = 0: 1, s = ½: 0.75 × 0.89 = 0.67, s = 1: 0", "Take three places. At s = 1 there is 0, for nothing goes off along the rod."],
    ["(1 + 4 × 0.67 + 0)/6 = 0.61", "A good quick rule gives the middle value four votes. Test it on 1 − s² alone: (1 + 4 × 0.75 + 0)/6 is 2/3, the average of sin² θ that we know."],
    ["0.61/0.667 = 0.92", "Without the delays the average was 2/3. So the power is down to 0.92 of what we said."],
    ["80 × 0.914 = 73 ohms", "Finer steps give 0.914, a little less than our quick rule."],
  ], "That is the number engineers use. The seven ohms were nothing but small delays."),
  number("For those who went deeper: a short rod on a car acts like a full current along only a tenth of the length λ/π that a half-wave rod has. With the 80 ohms in mind, how large is its radiation resistance, in ohms?", 0.8, "ohms", "The field goes as the length, and the power as the square of the field.", "A tenth of the length gives a tenth of the field and a hundredth of the power: 80 ÷ 100 = 0.8 ohms. The metal itself often has more resistance than that, and then most of the power only warms the rod. That is why it is hard to send well with an aerial much shorter than the wave."),
  read("How long does an atom shine?", "Back to single charges. Strike a bell and it rings until its energy is gone. An atom that has been disturbed is like that. Its energy leaks away as light. How long does it take?", "You know the number for this from the lesson “Starting and stopping”. It is Q, 2π times the energy stored, divided by the energy lost in one cycle. A cycle is 2π radians, so we can say it more simply: Q is the energy stored, divided by the energy lost while the swing advances by one radian (about a sixth of a cycle). A big Q means a long, pure ring."),
  work("The Q of an atom", ["Now work it out for an atom. Take an electron of mass m on a spring, swinging over a distance x₀ to each side. We need what it holds and what it loses."], [
    ["Energy stored: m ω² x₀²/2", "All of it is energy of motion when it passes the middle, at its top speed ω x₀. And energy of motion is ½ m v²."],
    ["Lost each second: P = q² ω⁴ x₀²/(12π ε₀ c³)", "The power that we just found."],
    ["Lost in one radian: P/ω", "The swing goes through ω radians in a second. So one radian takes a time 1/ω."],
    ["Q = 6π ε₀ m c³/(q² ω)", "Divide the first by the last. The swing x₀ cancels, so a big swing and a small one fade alike. Of ω⁴ below, only one ω is left. And 12 ÷ 2 is 6.", "Divide the energy stored by the energy lost in one radian. What cancels?"],
  ], "ω stands below the line. So the slower the vibration, the smaller the share that it loses in each radian, and the longer it lasts."),
  work("The same Q, easier to read", ["That is the answer, but it is hard to read. Write it so that we see what belongs to the color of the light and what belongs to every electron."], [
    ["Q = 3 ε₀ m c² λ/q²", "Put in the wavelength λ (lambda). From ω = 2π c/λ you get 1/ω = λ/(2π c). Then 6π ÷ 2π is 3, and one c cancels."],
    ["r₀ = q²/(4π ε₀ m c²)", "The constants of the electron come up together so often that they have a short name. It is a length, 2.8 × 10⁻¹⁵ m."],
    ["ε₀ m c²/q² = 1/(4π r₀)", "This piece stands in our Q. Turn the line above upside down, and divide both sides by 4π."],
    ["Q = 3 λ/(4π r₀)", "So Q is a wavelength divided by a tiny length, and that makes it enormous.", "Now put r₀ into Q. What is left?"],
  ], "Twice the wavelength, twice the Q. Everything else in it is the same for every electron."),
  read("A radius only by name", "Here r₀ is called the classical electron radius. The name is a relic. If the electron were a ball of charge, then at about this size the energy of its own field would be as much as its whole mass is worth, m c².", "It does not mean the electron has that size. For us r₀ is a short way to write q²/(4π ε₀ m c²), and it will come back when we ask how large a target an electron is."),
  work("Sixteen billionths of a second", ["What does that Q mean in seconds? Take orange light, λ = 600 nanometers."], [
    ["Q = 3 × 600 × 10⁻⁹ ÷ (4π × 2.8 × 10⁻¹⁵) = 5 × 10⁷", "1.8 × 10⁻⁶ on top and 3.5 × 10⁻¹⁴ below. So Q is about 50 million."],
    ["Lost in each radian: the share 1/Q", "That is what Q says. So in each radian the atom loses the same tiny share of whatever it has left."],
    ["What is left: e^(−ω t/Q)", "A thing that always loses the same share fades like that, as the swing did after you let go. In the time t the electron swings through ω t radians, and each costs the share 1/Q."],
    ["After a time Q/ω: 1/e, or 37 percent", "Then the power of e is just −1."],
    ["ω = 2π × 5 × 10¹⁴ = 3.1 × 10¹⁵", "The frequency is c/λ, 3 × 10⁸ ÷ (600 × 10⁻⁹), which is 5 × 10¹⁴ vibrations a second."],
    ["Q/ω = 5 × 10⁷ ÷ (3.1 × 10¹⁵) = 1.6 × 10⁻⁸ s", "For our atom that is about 16 billionths of a second."],
    ["5 × 10¹⁴ × 1.6 × 10⁻⁸ = 8 million", "Vibrations in a second, times the seconds.", "How many times has it vibrated by then?"],
  ], "That is short for us. But the atom has vibrated 8 million times by then. No bell comes close."),
  graph("Watch an atom fade", "Change the color of the light the atom gives off and see how fast it goes dark.", "atomglow", "Longer waves fade more slowly: twice the wavelength, four times as long. (The time is Q/ω. Q goes as λ, and so does 1/ω.) Real atoms fade by quantum rules, but for their strong colors the times come out about this size. Some changes inside atoms are millions of times slower. The green of the northern lights comes from oxygen atoms that take most of a second."),
  number("An atom shines for about 16 billionths of a second. How long is the train of waves it sends out, in meters? Light goes 0.3 m in a billionth of a second.", 4.8, "m", "Distance is speed times time: 0.3 × 16.", "0.3 × 16 = 4.8 m. One atom's flash is a wave train longer than a car, with about 8 million crests in it."),
  read("No color is perfectly pure", "A wave train that ends cannot have one exact frequency. You met the reason in “Diffraction”: to tell two frequencies apart, you must watch until one is a full cycle ahead of the other. If they are close together, a short train is over before that happens. So a short train fits a whole range of frequencies equally well. In the sketch the lower wave shakes a little faster. By the dotted line it is a full cycle ahead, 7 against 6. But within the gold stretch the two look almost the same.", TWO_RHYTHMS, "How wide is the range? From the lesson on resonance, the peak of an oscillator is wider the more it is damped. Its width compared with its frequency is 1/Q."),
  work("How wide is the line?", ["When the light of an atom is spread into its colors, each color is a thin line. We want its width, measured as a spread in wavelength."], [
    ["Spread in frequency = frequency ÷ Q", "The width of a resonance, from above."],
    ["Spread in wavelength = λ/Q", "The two go together. A frequency that is a millionth higher has a wavelength that is a millionth shorter. So the share is the same, 1/Q."],
    ["λ ÷ (3 λ/(4π r₀)) = 4π r₀/3", "Put in Q and λ cancels. So the spread is the same at every color.", "Put in Q = 3 λ/(4π r₀). What cancels?"],
    ["4.19 × 2.8 × 10⁻¹⁵ = 1.2 × 10⁻¹⁴ m", "4π/3 is 4.19. This is about 1.2 × 10⁻¹⁴ m, ten thousand times less than the size of an atom."],
    ["1.2 × 10⁻¹⁴ ÷ (6 × 10⁻⁷) = 2 × 10⁻⁸", "Compared with the wavelength of orange light that is one part in 50 million. It is 1/Q again, as it must be."],
  ]),
  read("The width in a real lamp", "The width gives you the drag, too. The number γ of the last lesson is ω/Q, if giving off light is the only thing that brakes the electron. So whoever measures the width of a line knows how strongly the electrons in the atom are braked.", "Lines from a real lamp are much wider. The atoms fly about, which shifts their light, and they bump into each other, which cuts the wave trains short. Cool a gas until the atoms almost stand still, and the natural width can be seen."),
  read("Many atoms at once", "A lamp has a vast number of atoms. When may we just add up their light, and when must we add waves first?", "Take two sources that would give brightness A₁² and A₂² alone. (A is the height of the wave, and brightness goes as its square.) In the lesson on interference we found that together they give", "A₁² + A₂² + 2 A₁ A₂ cos φ", "where φ is how far one wave runs behind the other. The last term is the interference. Two waves of height 1 give 1 + 1 + 2 = 4 when they are in step, and 1 + 1 − 2 = 0 when they are half a cycle apart. If φ stays put, you can see it.", "But two separate atoms start their flashes at random. Every hundred-millionth of a second or so φ jumps to a new value. Then cos φ is as often positive as negative, and its average is zero. Watch for a billionth of a second and you might still catch the pattern. Watch for a second and it has blurred into nothing."),
  read("N times or N² times", "What is left without the last term? A₁² + A₂², the sum of the two brightnesses. So for atoms that shine independently, brightnesses just add: N atoms give N times the light.", "If you could make them all shine in step, the waves would add first, and the square would give N² times the light in that direction. A laser does it.", "Try it with ten atoms, each with a wave of height 1. In step they make one wave of height 10, and 10² is 100. At random they give 10 × 1² = 10. So the wave is then only about √10 = 3.2 high, like the lower orange arrow. Keep these two rules in mind. The rest of this lesson turns on them.", TEN_WAVES),
  ask("Take 100 equal atoms. Someone makes them all shine in step toward you. How does the brightness you see compare with the same atoms shining at random?", 1, [["The same, since each atom gives the same light", "Each does, but brightness is the square of the total wave. When the waves line up, squaring the sum gives more than adding the squares."], ["100 times as bright", "Right. In step you get 100² = 10,000 times one atom. At random you get 100 times one atom. In other directions it is darker, so no energy is made from nothing."], ["10,000 times as bright", "That is the comparison with a single atom. The random crowd already gives 100 times one atom."]]),
  read("Light that turns aside", "Now shine light on an atom. The field shakes its electrons, and they shine in all directions. Some light that was going straight now goes sideways. This is scattering.", "Notice that no light has bounced. The atom has made new light, at the same frequency as the push, because a thing that is pushed swings in the rhythm of the push.", "It is also the only way to see a beam from the side. In a dusty room a sunbeam shows itself. In very clean air it hardly does."),
  read("Why a window does not glow", "But then why does a window not glow from the side? Light goes through it and shakes its electrons, as you saw all through the last lesson.", "In glass the atoms are packed close and evenly. For each one sending light sideways you can find another whose wave cancels it. Which one? Go along the beam from the first atom, half a wave farther on. The light gets there half a cycle later, so that atom shakes the other way. Both are equally far from you, who look in from the side. So where one wave pushes up, the other pushes down. And the atoms stand so close together, more than a thousand of them in the length of one wave, that there is always one at the right place. In the sketch you see the pane from above. The orange electron is just pushed up, out of the board, and its purple partner down, into it.", PARTNERS, "Only straight ahead do they all stay in step. An atom farther along is shaken later, but its wave has less far to go. That gives the index of the last lesson.", "The canceling is not perfect. Glass has a little unevenness frozen into it, and this is one reason why the light in an optical fiber slowly fades."),
  work("What chance leaves over", ["In air the molecules fly about at random. Some places have a few more at any moment, some a few less. The canceling is not complete. How much is left over?", "Cut the air into small boxes, much smaller than a wave. Every box has a partner box half a wave farther on, whose light cancels its own, if both hold equally many molecules. Say that a box holds 100 molecules on average."], [
    ["A box has about √100 = 10 too many or too few", "Molecules come and go by chance. And you know from the lesson on probability how far chance goes: by about the square root of the number."],
    ["Left over: a wave of height 10", "The usual 100 are canceled by the partner box. The 10 extra ones have no partner. They sit close together, so they are shaken in step and their waves add."],
    ["Its brightness: 10² = 100", "Brightness goes as the square.", "A wave 10 high. How bright is that, compared with one molecule?"],
    ["100 is the number of molecules in the box", "It is the same for any number N. Chance leaves √N, and the square of √N is N."],
  ], "So the canceling takes away much, and chance gives back something. What is left over is just what independent molecules would give: N molecules, N times the light. And the whole air? In one box there are a few too many, in the next too few, all by chance. Such leftovers do not keep step, so the light of all boxes adds as brightness."),
  ask("Imagine that you could stop every molecule of the air and set them all out in perfectly even rows, much closer together than a wave of light is long. What would happen to the blue of the sky?", 1, [["It would get brighter, because now the molecules work together", "They do work together, but only straight ahead. To the side, each one has a partner whose wave cancels its own."], ["It would nearly vanish", "Right. Evenly placed molecules cancel each other's sideways light, and the beam just goes straight on. We have a bright sky because the molecules are placed by chance."], ["Nothing, since there are as many molecules as before", "The number is the same. But how much light goes sideways also depends on where they are. Chance leaves something over, and even rows leave nothing."]]),
  read("How big a target?", "How much light does one atom scatter? Think of it as a target that catches all the light falling on it. The size of that target is called the cross section, σ, sigma. It is the scattered power divided by the power falling on each square meter.", "An example with easy numbers. Let 1,000 watts fall on each square meter, and let a thing scatter 10 watts. Then it does as much as a target of 10 ÷ 1,000 = 0.01 square meters that catches all it is hit by. In the sketch that is the small orange square.", TARGET, "The target need not be as large as the thing itself. It says how much light an atom deals with, and not how much room the atom takes up. You will see that it can be far smaller than the atom, or far larger.", "We have all the parts to work it out."),
  work("The size of the target", ["An electron with natural frequency ω₀ stands in light of frequency ω, far enough from resonance to forget the drag. E is the greatest strength of the field. We need the power it scatters and the power that falls on each square meter."], [
    ["x₀ = q E/(m (ω₀² − ω²))", "That is how far it swings, from the last lesson."],
    ["P = q⁴ ω⁴ E²/(12π ε₀ m² c³ (ω₀² − ω²)²)", "Put this into the power P = q² ω⁴ x₀²/(12π ε₀ c³). The square of x₀ brings q² E² on top, and m² and the square of the bracket below."],
    ["Incoming energy flow: ε₀ c E²/2", "The ½ is there because E is the greatest field, and the average of its square is half of the greatest square."],
    ["σ = q⁴/(6π ε₀² m² c⁴) × ω⁴/(ω₀² − ω²)²", "Divide. The field E cancels, so the target is the same in bright light and in dim light. The ½ makes 6 out of 12, and ε₀ c goes to the bottom.", "Divide the scattered power by the energy flow. What happens to the field?"],
    ["r₀² = q⁴/(16π² ε₀² m² c⁴)", "The constants that are left look like this. It is the square of r₀ = q²/(4π ε₀ m c²), the classical electron radius that we met with the fading atom."],
    ["16π²/(6π) = 8π/3", "So our constants are 8π/3 times r₀²."],
    ["σ = (8π r₀²/3) × ω⁴/(ω₀² − ω²)²", "The whole thing, written with r₀."],
  ], "In words: the target is about eight times r₀ squared, times a factor that depends only on how the rhythm of the light compares with the electron's own."),
  read("Three kinds of light on one electron", "Look at that factor, ω⁴/(ω₀² − ω²)², in three cases: light that is much faster than the electron's own rhythm, much slower, or just the same.", "First, much faster. If ω is much larger than ω₀, as for X-rays on light atoms, ω₀² is nothing next to ω². Then ω⁴ stands above and below, and the factor is 1. The electron no longer notices its spring. Every electron is then a target of 6.7 × 10⁻²⁹ m², for all colors alike. (8π/3 is 8.4, and r₀² is 7.9 × 10⁻³⁰.)", "Free electrons have no spring at all, so for them this holds even in visible light. That is why the pale glow around the Sun in a total eclipse is white. It is mostly sunlight scattered by free electrons.", "Around 1910 the amount of X-rays that atoms scatter was used to count the electrons in them. If each electron is the same target, the total tells you how many there are. (For X-rays of very high energy the target gets smaller, and that needs quantum theory.)"),
  read("Slower than the electron", "Second, much slower. If ω is much smaller than ω₀, then ω² is nothing next to ω₀². So the bottom hardly changes with color, and σ goes as ω⁴.", "Try it. At a tenth of the natural rhythm the factor is 0.1⁴ = 0.0001, divided by 0.99², which is almost 1. At a fifth it is 0.2⁴ = 0.0016, divided by 0.96², and that makes 0.0017. The bottom has changed by a few percent, and the top has become 16 times as large.", "In such slow light the target is hundreds or thousands of times smaller than for a free electron. The spring holds the electron back. Keep this case in mind: it is the one for air."),
  work("In the electron's own rhythm", ["Third, if ω is close to ω₀, we must put the drag back in, and σ becomes enormous but not endless. How large is it at its greatest, if nothing but its own light brakes the electron?"], [
    ["At ω = ω₀ the bottom is (γ ω)²", "The bottom of the swing was ω₀² − ω² + i γ ω. At ω = ω₀ the first two cancel, and an arrow of length γ ω is left. In σ the swing is squared, so this is squared too."],
    ["ω⁴/(γ ω)² = (ω/γ)² = Q²", "Two of the four ω cancel. And ω/γ is Q."],
    ["σ = (8π r₀²/3) × Q²", "So the factor that was 1 for a free electron is now Q², and Q is tens of millions."],
    ["Q² = 9 λ²/(16π² r₀²)", "For an electron that is braked only by its own light we found Q = 3 λ/(4π r₀)."],
    ["σ = 3 λ²/(2π)", "The electron radius r₀ cancels. The numbers are 8 × 9 = 72 above and 3 × 16 = 48 below, which is 3/2, and one π is left below. So it depends only on the wavelength!", "Multiply the two. What happens to r₀?"],
    ["λ = 589 nm: 1.7 × 10⁻¹³ m²", "For yellow light that is a square about 400 nm on a side, for an atom less than half a nanometer across."],
  ], "So a little sodium vapor glows brightly in light of its own yellow, and a single atom held in a trap can be photographed."),
  graph("Three kinds of scattering", "Compare the true curve with the simple fourth-power curve. Read off values far below, at, and far above the natural frequency.", "scattertarget", "Far below, the two curves lie on top of each other: that is air in visible light. Then comes the peak of resonance. Real peaks are far higher and narrower than this one. Far above, the electron no longer notices its spring, and the curve settles at 1, the value for a free electron."),
  ask("Before we put it together: a friend says that air is simply a blue gas, like very thin blue ink. Which fact speaks against it?", 2, [["The air in a room looks clear", "Very thin ink in a small glass looks clear too. You might just need many kilometers of it."], ["The sky is also blue far from any sea", "That is a good answer to someone who says the sky reflects the sea. It says nothing about ink."], ["The setting Sun, seen through the most air, looks red", "Right. Ink lets blue through, so more ink makes the light bluer. Air does the opposite: light that comes straight through a lot of it has lost its blue."]]),
  read("The blue sky", "Now we have all we need. Sunlight shakes the electrons in every molecule of air. Their natural rhythms lie in the ultraviolet, well above visible light. So we are in the case of small ω, and scattering goes as the fourth power of the frequency.", "Now look at the sky away from the Sun. No lamp stands there. The only light that comes to you from that direction is light that was on its way to somewhere else and was turned aside by the air. That is the blue arrow in the sketch.", BLUE_SKY, "Blue has a higher frequency than red. So when you look at the sky away from the Sun, you see mostly scattered light, and it is mostly blue. Without the air the sky would be black in the daytime, as it is on the Moon."),
  number("A red wave is 1.6 times as long as a blue one, so blue has 1.6 times the frequency. How many times more strongly does air scatter the blue?", 6.55, "times", "Fourth power: multiply 1.6 by itself, and then multiply the answer by itself.", "1.6² = 2.56, and 2.56² is about 6.55. That is for equal amounts of red and blue light falling on the air."),
  work("How far does light get?", ["Each molecule does very little. How far can a beam go before it is scattered? Imagine a tube of air with an opening of one square meter, and look into it from the end. Every molecule in the tube is a small target of area σ. In a short tube there are few of them. The longer the tube, the more of the opening they cover.", TUBE], [
    ["Molecules in the tube: N L", "N is the number in each cubic meter. A tube with an opening of one square meter and the length L holds L cubic meters.", point("molecules", "L")],
    ["All their targets together: N L σ", "Each is a target of area σ.", point("molecules")],
    ["N L σ = 1", "When all these targets together would cover the opening, one square meter, most of the beam has been hit.", "How long must the tube be until the targets would cover the whole opening?", point("opening", "molecules")],
    ["L = 1/(N σ)", "Divide by N σ. So this is the typical distance.", point("L")],
  ], "In words: one divided by the number of targets in each cubic meter times the size of each."),
  read("Why some light is still left", "Is the beam all gone after that distance? No. The molecules lie at random, so some hide behind others, and there are still gaps. The sketch looks into the opening, and each circle is a target. All of them together are as large as the square.", INTO_THE_TUBE, "Cut the length L into 100 thin layers. Each layer covers a hundredth of the opening and lets 0.99 of the light pass. The next layer passes 0.99 of what reaches it, and so on, a hundred times. A calculator gives 0.99¹⁰⁰ = 0.37.", "So after that distance 37 percent of the beam is left. It is 1/e again, because each layer of air takes the same share of what reaches it."),
  number("Air at the ground has 2.5 × 10²⁵ molecules in each cubic meter. For blue light, each is a target of 1.0 × 10⁻³⁰ m². What is the typical distance L, in kilometers?", 40, "km", "Multiply the two numbers. Then divide 1 by the result. That is in meters.", "2.5 × 10²⁵ × 1.0 × 10⁻³⁰ = 2.5 × 10⁻⁵ for each meter, so L is 40,000 m, or 40 km. For red light it is around 200 km. Distant hills look blue because of the lit air in front of them."),
  read("Counting molecules with the sky", "Now run it backward. Suppose nobody has told you how many molecules there are. The air itself can tell you.", "Two things about air can be measured: how much it bends light, and how far you can see through it. Both come from the same shaken electrons. So write both with the same letters.", "A molecule is far smaller than a wave of light, so all its electrons swing together. Let one number stand for their whole reply: α (alpha). It says how strongly one molecule answers to a field. For a single electron it is q²/(ε₀ m (ω₀² − ω²)), all that belongs to the electron in the formula for the index. From here on N counts molecules, and not electrons."),
  work("The same reply in two formulas", ["We take the formula for the index and the one for the target, and write α in both."], [
    ["n − 1 = N α/2", "The last lesson had n − 1 = N q²/(2 ε₀ m (ω₀² − ω²)). All of it but N and the 2 is α. So with it, the formula is short."],
    ["r₀/(ω₀² − ω²) = α/(4π c²)", "Now the cross section. r₀ is q²/(4π ε₀ m c²). Divide by the bracket, and you see α, with 4π c² below it."],
    ["σ = (8π/3) × α² ω⁴/(16π² c⁴)", "In σ both r₀ and the bracket stand as squares. So put in the square of the line above."],
    ["ω⁴/c⁴ = 16π⁴/λ⁴", "ω = 2π c/λ, so ω/c is 2π/λ. And 2⁴ is 16.", "Write ω with the wavelength. What is ω⁴/c⁴?"],
    ["σ = 8π³ α²/(3 λ⁴)", "The 16 cancels, and so do two of the four π. With the π in front that makes π³."],
  ], "The cross section has the same α in it, but squared. And the fourth power is still there: λ⁴ below the line is ω⁴ above it."),
  read("Few and strong, or many and weak?", "Here is the trick. The index tells you N times the reply. The haze is N σ, all the targets in a cubic meter together, and that tells you N times the square of the reply.", "Why does that help? Ten strong things with a reply of 2 and twenty weak ones with a reply of 1 have the same N α, which is 20. But their N α² is 40 for the strong ones and 20 for the weak ones. In the sketch each of them is a square, as wide as its reply. The two rows are equally long, and yet the upper one has twice the area. So the two numbers together tell you which it is.", FEW_OR_MANY),
  work("Two measurements, two unknowns", ["We know n − 1 and we know L. We do not know N and α. So take α out of the two formulas, and N is left."], [
    ["α = 2 (n − 1)/N", "From the first formula."],
    ["σ = 32π³ (n − 1)²/(3 λ⁴ N²)", "Put it into the second. The square of 2 (n − 1)/N is 4 (n − 1)²/N², and 8 × 4 is 32."],
    ["N σ = 32π³ (n − 1)²/(3 λ⁴ N)", "Multiply by N, and one N cancels."],
    ["1/L = 32π³ (n − 1)²/(3 λ⁴ N), so N = 32π³ (n − 1)² L/(3 λ⁴)", "N σ is just 1/L. Then multiply both sides by N and by L.", "What is N σ, for someone who looks through the air?"],
  ], "Everything on the right can be measured, and not one of the numbers is about molecules."),
  work("Put in the numbers", ["For air n − 1 is 0.00028. In clean air blue light of 450 nm gets L = 40,000 m."], [
    ["32π³ is 992", "π³ is 31.0."],
    ["(n − 1)² = 7.8 × 10⁻⁸", "0.00028 is 2.8 × 10⁻⁴, and 2.8² is 7.8."],
    ["λ⁴ is 4.1 × 10⁻²⁶", "λ is 4.5 × 10⁻⁷ m. 4.5⁴ is 410, and 10⁻⁷ to the fourth power is 10⁻²⁸."],
    ["Above the line: 992 × 7.8 × 10⁻⁸ × 40,000 = 3.1", "Everything on top, with L as the last factor."],
    ["Below the line: 3 × 4.1 × 10⁻²⁶ = 1.23 × 10⁻²⁵", "Three times λ⁴."],
    ["N = 3.1 ÷ (1.23 × 10⁻²⁵) = 2.5 × 10²⁵", "So many molecules are in each cubic meter."],
  ], "You have counted molecules by looking through the air."),
  read("The first try", "In 1899 Lord Rayleigh tried this with rough data on how clear the air is. He found that there must be at least about a third as many molecules as others had worked out in quite different ways. At least, because dust and mist make the air less clear than the molecules alone would.", "For a first try that was close, and better measurements later agreed well. It was a strong sign that molecules are real."),
  read("The long way at sunset", "What is left of the sunlight that comes straight through? That depends on how much air it has to cross.", "The air gets thinner with height. Press all of it together until it is as dense as at the ground, and it would be a layer 8 to 9 km thick. With the Sun overhead, the light crosses this layer once, from top to bottom. With the Sun at the horizon, it comes in along the ground and has to go nearly 40 times as far. Compare the two orange ways.", NOON_AND_SUNSET, "And each color has a distance L of its own. For blue-violet light at 400 nm it is about 24 km. For red light at 700 nm the wave is 1.75 times as long, so L is 1.75⁴ = 9.4 times as long, more than 200 km. Before you look at the graph, guess: what is left of the two at noon, and at sunset?"),
  graph("Noon and sunset", "A thickness of 1 is the distance L you just met, worked out for blue-violet light at 400 nm, where it is about 24 km. With the Sun overhead the air counts as about 0.4. Raise the thickness as if the Sun were sinking to the horizon.", "scatter", "Short wavelengths are scattered much more. At sunset the light crosses nearly 40 times as much air as when the Sun is overhead, near the end of the slider. After such a long path blue is nearly gone from the direct beam and mostly red is left. The missing blue is making somebody else's daytime sky. Straight overhead at dusk there is a second cause, and it does most of the work: ozone, high up, absorbs orange light on its long slanting way through, and that keeps the sky up there blue."),
  ask("Violet is scattered even more than blue. Why doesn't the sky look violet?", 2, [["There is no violet in sunlight", "There is some, though less than blue."], ["Violet is absorbed by clouds", "A clear sky has no clouds and is still not violet."], ["There is less of it, and our eyes are less sensitive to it", "Right. The whole mix, with some of every color but most from the blue end, looks pale blue to us. The color you see depends on the light and on your eyes."]]),
  read("Clumps", "A cloud is made of the same water that was in the clear air before, and now it is bright. Why? Because the molecules have come together in drops.", "Take a clump of N molecules, much smaller than a wavelength. The light shakes them all in step. So their waves add first and are squared after: the clump scatters N² times as much as one molecule. Spread out, they would give only N times. So each molecule in the clump scatters N times better, just because its neighbors are close.", "It is the rule for atoms that shine in step. Ten molecules spread out give 10 units of light. Ten in one clump make a wave 10 high, and so 100 units."),
  read("Did close neighbors not cancel?", "In a window the close neighbors made the light to the side vanish. In a clump they make it stronger. How can both be true?", "It depends on how large the crowd is, compared with a wave. In a large piece of glass every atom has a partner half a wave farther on, and the two cancel. In a clump that is much smaller than a wave there is no such partner. No two of its molecules are far enough apart to get out of step. In the sketch both stand under the same wave of light. The orange atom in the glass has its purple partner, and the clump has none.", CLUMP_AND_GLASS, "This works even without drops. Air and liquids have chance crowdings that come and go. Near the special temperature and pressure where a liquid and its gas become the same, these crowdings grow as large as a wavelength, and a clear fluid suddenly turns milky."),
  number("Water vapor gathers into tiny clumps of 1,000 molecules, still much smaller than a wavelength. How many times more light does the same water scatter now than when its molecules were spread out?", 1000, "times", "One clump gives N² units of light. The same molecules spread out give N units.", "1,000² divided by 1,000 is 1,000. Nothing was added, and yet there is a thousand times more scattered light."),
  read("Why clouds are white", "This growth cannot go on forever. Once a drop is about as big as a wavelength, its front and back are no longer in step, and more water does not help so much. The sketch shows the same drop under two waves. For blue its front and back, the two dots, are half a wave apart already, for red not yet.",
    { kind: "pair", names: ["Blue", "Red"], left: across(4, "blue", "blue"), right: across(6.4, "red", "orange") }, "Blue light reaches that limit first, because its waves are shorter. While the drop goes on growing, red still gains and blue hardly does. Red catches up. In drops many wavelengths across, all colors come out about equally, and the cloud is white. Such a drop turns aside whatever light falls on it, red as well as blue.", "Is a cloud drop that large? It is about a hundredth of a millimeter across, or 10,000 nm. That is some 20 waves of green light."),
  read("Watch it happen in a glass", "Try it in the evening. Stir a few drops of milk into a glass of water and shine a white lamp through it. From the side the water looks bluish. The lamp seen through it looks orange, because the blue has been taken out of the straight beam. It is a sky and a sunset in one glass. The sketch shows it from above.", MILK, "Add much more milk and everything turns white. Now the light is scattered again and again before it gets out, and in the end every color comes out somewhere.", "In a chemistry class you can watch it happen by itself, in a beaker where fine grains of sulfur slowly grow. From the side the light is first blue, then white. The beam that comes straight through turns yellow, orange and then red, like a sunset."),
  ask("Clouds are made of water, and water is clear. Why are clouds white?", 0, [["The drops are so large that they scatter all colors about equally", "Right. Tiny clumps still favor blue. But cloud drops are many wavelengths across, and at that size every color is scattered about equally, so the mix stays white."], ["Water is white when cold", "Ice cubes are clear too."], ["They reflect the white snow below", "Clouds over the sea are just as white."]]),
], ["Shaking charges lose energy as light: P = q² a²/(6π ε₀ c³).", "A lone atom fades in about a hundred-millionth of a second, after millions of vibrations.", "Light from independent atoms adds as brightness. Light in step adds as waves.", "Far below resonance, scattering goes as frequency to the fourth power.", "Blue scatters more than red, so the sky is blue and sunsets are red.", "Small clumps scatter much more per molecule than single ones.", "Large drops scatter all colors, so clouds are white.", "A charge sends nothing along its line of shaking, so scattered light is also polarized. That comes next."]);

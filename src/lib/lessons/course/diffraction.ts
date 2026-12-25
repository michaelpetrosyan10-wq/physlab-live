import type { Part, Sketch } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

type Place = [right: number, up: number];
const RAD = Math.PI / 180, SQUARE = { dash: true, tone: "purple" } as const, HELP = { dash: true, tone: "quiet" } as const;
const upTo = (n: number) => Array.from({ length: n }, (_, i) => i);
/** Where one gets from a place with a step of this length, in degrees against the clock from the right. */
const go = (length: number, degrees: number, [x, y]: Place = [0, 0]): Place => [x + length * Math.cos(degrees * RAD), y + length * Math.sin(degrees * RAD)];

/** Four arrows of length 1, each turned by 30°, on their circle. The total lies level. */
const CIRCLE = 0.5 / Math.sin(15 * RAD);
const TWO_TRIANGLES: Sketch = {
  kind: "free", shows: "A chain of four equal arrows on a circle. Two right-angled triangles start at the center of the circle: a thin one to the last arrow, and a wide one to the arrow of the total",
  alt: "Four equal arrows, laid tip to tail along a circle, look like a bowl. The arrow of the total goes level from its left end to its right end. The center of the circle is above it. A line s goes from the center to the right end, and a dotted one to the middle of the last arrow, which it meets at a right angle. The angle between them is φ/2. In the same way a line s goes from the center to the left end, and a dotted one to the middle of the total. There the angle is nφ/2.",
  points: { C: [0, 0], ...Object.fromEntries(upTo(5).map((i) => [`P${i}`, go(CIRCLE, 210 + 30 * i)])), M: "P3~P4", N: "P0~P4" },
  parts: [
    { arc: "C", r: CIRCLE, from: 192, to: 348, ...HELP, name: "circle" },
    ...upTo(4).map((i): Part => ({ arrow: [`P${i}`, `P${i + 1}`], tone: "blue", name: `arrow${i}` })),
    { arrow: "P0 P4", tone: "orange", weight: "thick", label: "total", name: "total" },
    { line: "C P4", label: "s", name: "s" }, { line: "C M", ...HELP, name: "middle" }, { angle: "C M P4", name: "middle" }, { angle: "M C P4", label: "φ/2", name: "angle" },
    { line: "M P4", tone: "gold", weight: "thick", name: "half" },
    { line: "C P0", label: "s", name: "wide" }, { line: "C N", ...HELP, name: "wide" }, { angle: "C N P0", name: "wide" }, { angle: "P0 C N", label: "nφ/2", name: "wide" },
  ],
};

/** The chain one and a half times around a circle that is 1 wide, and the same chain stretched out. */
const ONE_AND_A_HALF: Sketch = {
  kind: "free", shows: "A chain that runs once around a circle and then half around again, so that its end lies opposite its start. Above it the same chain, stretched out",
  alt: "A chain that runs once around a circle, and then half around again. An arrow across the circle, from its start to its end, is 1 long. Above it is the same chain, stretched out: 1.5π = 4.7 long.",
  parts: [
    { arc: [0, 0], r: 0.53, from: 180, to: 220, tone: "gold", weight: "thick", name: "past" }, { arc: [0, 0], r: 0.53, from: 220, to: 360, tone: "gold", weight: "thick", name: "again" }, { arc: [0, 0], r: 0.5, from: 180, to: 540, tone: "blue", name: "ring" },
    { arrow: [[-0.5, 0], [0.5, 0]], tone: "orange", weight: "thick", label: "1", name: "across" }, { dot: [-0.5, 0], name: "ring" },
    { arrow: [[-0.75 * Math.PI, 0.85], [0.75 * Math.PI, 0.85]], tone: "blue", label: "1.5π = 4.7", side: "above", name: "long" },
  ],
};

/** Six sources: the light on the way from one big beam to the next. One full turn of φ is 1. */
const FROM_BEAM_TO_BEAM: Sketch = {
  kind: "curves", x: [-0.14, 1.3], y: [0, 1.08], names: ["", "light"], curves: [{ of: "(sin(6 pi (x + 0.0001)) / sin(pi (x + 0.0001)))^2 / 36", to: 1.15, tone: "blue", name: "light" }],
  ticks: { x: [[1 / 6, "360°/n"], [1, "360°"]] },
  also: [{ text: "φ", at: [1.28, -0.075] }, { text: "big beam", at: [0.2, 0.9], small: true, name: "big" }, { text: "next one", at: [0.8, 0.9], small: true, name: "next" }, { text: "little beams", at: [0.5, 0.2], small: true, tone: "orange", name: "little" }],
  alt: "A graph of light against the angle φ, for six sources. At φ = 0 stands a high, thin peak. It falls to zero at 360° divided by n. Then come four tiny humps with dark places between them. At 360° the next peak is as high as the first.",
};

/** A row 8 long, looked at in the direction in which one end is a third of that farther away than the other. */
const LEAN = Math.asin(1 / 3) / RAD;
const WHOLE_ROW: Sketch = {
  kind: "free", shows: "A long row of sources, and the ways of their waves to someone far away at the upper right",
  alt: "A level row of 17 sources with the length n d. From both ends a line leads to the upper right, at the angle θ away from straight up. A dotted line from the right end meets the left line at a right angle. It cuts off the extra path, which is one wavelength λ.",
  points: { A: [0, 0], B: [8, 0], F: go(8 / 3, 90 - LEAN), up: [8, 4.6] },
  parts: [
    { arrow: ["A", go(5.6, 90 - LEAN)], tone: "blue", weight: "thin", name: "ways" }, { arrow: ["B", go(5.6, 90 - LEAN, [8, 0])], tone: "blue", weight: "thin", name: "ways" },
    { line: "B up", ...HELP, name: "θ" }, { angle: ["up", "B", go(4, 90 - LEAN, [8, 0])], label: "θ", out: 1.5, name: "θ" },
    { line: "B F", ...SQUARE, name: "λ" }, { angle: "A F B", tone: "purple", name: "λ" }, { line: "A F", tone: "orange", weight: "thick", label: "λ", side: "left", name: "λ" },
    ...upTo(17).map((i): Part => ({ dot: [i / 2, 0], size: 0.8, name: "row" })), { span: "A B", away: -22, label: "n d", side: "below", name: "row" },
  ],
  rough: "This row is only 3 wavelengths long, so that you can see the angle.",
};

/** Lines 1,500 nm apart: the true directions of 450 and 700 nm. */
const beam = (nm: number, order: number, more: Partial<Part> = {}): Part[] => {
  const angle = Math.asin((order * nm) / 1500) / RAD, long = order === 3 ? 5.9 : 5, tone = nm === 450 ? "blue" : "orange", name = `${nm === 450 ? "blue" : "red"}${order}`;
  return [{ line: [[0, 0], go(long, 90 - angle)], tone, name, ...more } as Part, { text: `${Math.round(angle)}°`, at: go(long + 0.42 + (order === 2 && nm === 700 ? 0.2 : 0), 90 - angle), tone, name }];
};
const spectrum = (order: number): Part[] => {
  const [from, to] = [450, 700].map((nm) => Math.asin((order * nm) / 1500) / RAD);
  return [{ line: [[0, 0], ...upTo(9).map((i) => go(5, 90 - from - ((to - from) * i) / 8))], closed: true, fill: true, weight: "none", tone: "gold", name: `spectrum${order}` }, { text: String(order), at: go(3.5, 90 - (from + to) / 2), name: `spectrum${order}` }];
};
const FAN: Sketch = {
  kind: "free", shows: "Light comes up through a grating and leaves in several directions, of which the right half is drawn. The angles are counted from straight up",
  alt: "White light comes up through a grating and leaves in several directions. Here are the angles from straight up. Order 0, all colors: 0 degrees. Order 1: blue at 17 and red at 28 degrees. Order 2: blue at 37 and red at 69 degrees. Blue of order 3, a dotted line, at 64 degrees, inside the second spectrum.",
  parts: [
    ...spectrum(1), ...spectrum(2),
    { arrow: [[0, -1.5], [0, -0.15]], tone: "gold", name: "white" }, { text: "white light", at: [1.35, -0.95], name: "white" }, { line: [[-1.1, 0], [5, 0]], weight: "thick", dash: true, name: "grating" }, { text: "grating", at: [4.2, -0.5], name: "grating" },
    { line: [[0, 0], [0, 5]], tone: "gold", name: "straight" }, { text: "0°", at: [0, 5.35], name: "straight" },
    ...beam(450, 1), ...beam(700, 1), ...beam(450, 2), ...beam(700, 2), ...beam(450, 3, { dash: true, weight: "normal" }),
  ],
};

/** Two neighboring lines of a grating on a table: light that comes in at 25° and leaves at 45°. */
const onTable = (more: Part[]): Sketch & { kind: "free" } => ({
  kind: "free", shows: "Two neighboring lines on a level table, a distance d apart", points: { A: [0, 0], B: [2, 0], sin: go(2 * Math.sin(25 * RAD), 115, [2, 0]), out: go(2 * Math.sin(45 * RAD), 45) },
  parts: [{ ground: [[-0.8, 0], [2.8, 0]] }, ...more, { dot: "A" }, { dot: "B" }, { span: "A B", away: -24, label: "d", side: "below", name: "gap" }],
});
const IN_AND_OUT: Sketch = {
  kind: "pair", names: ["On the way in", "On the way out"],
  alt: "Two pictures of the same two lines, a distance d apart on a level table. On the way in the light comes down from the upper left, at the angle θ in from the upright. A dotted line from the left one, square to the rays, cuts off the extra path to the right one: d sin θ in. On the way out the light leaves to the upper right, at the larger angle θ out. Now the left one has the extra path, d sin θ out.",
  left: onTable([
    { arrow: [go(2.3, 115), "A"], tone: "blue", weight: "thin", name: "ways" }, { arrow: [go(2.3, 115, [2, 0]), "B"], tone: "blue", weight: "thin", name: "ways" },
    { line: "A sin", ...SQUARE, name: "extra" }, { angle: "A sin B", tone: "purple", name: "extra" }, { line: "sin B", tone: "orange", weight: "thick", name: "extra" }, { text: "d sin θ_in", at: [2.85, 1.12], tone: "orange", name: "extra" },
    { line: [[0, 0], [0, 2.1]], ...HELP, name: "angle" }, { angle: [[0, 1], "A", go(1, 115)], label: "θ_in", name: "angle" },
  ]),
  right: onTable([
    { arrow: ["A", go(2.3, 45)], tone: "blue", weight: "thin", name: "ways" }, { arrow: ["B", go(2.3, 45, [2, 0])], tone: "blue", weight: "thin", name: "ways" },
    { line: "B out", ...SQUARE, name: "extra" }, { angle: "A out B", tone: "purple", name: "extra" }, { line: "A out", tone: "orange", weight: "thick", name: "extra" }, { text: "d sin θ_out", at: [-0.3, 1.5], tone: "orange", name: "extra" },
    { line: [[2, 0], [2, 2.1]], ...HELP, name: "angle" }, { angle: [[2, 1], "B", go(1, 45, [2, 0])], name: "angle" }, { text: "θ_out", at: [2.58, 1.62], name: "angle" },
  ]),
};

/** The largest difference between two neighbors: light that skims in along the surface and goes straight back. */
const SKIM: Sketch = {
  kind: "free", shows: "A level row of atoms. Light skims in from the left along the row and is thrown straight back to the left",
  alt: "A level row of atoms, a distance d apart. Light skims in from the left along the row and is thrown straight back. The way to the second atom is longer by d on the way in, and by d again on the way back.",
  parts: [
    { ground: [[-3.4, 0], [5, 0]] }, ...upTo(4).map((i): Part => ({ dot: [2 * i - 2, 0], size: 1.5, tone: i === 1 || i === 2 ? "blue" : "quiet", name: "atoms" })),
    { line: [[0, 0], [0, 1.75]], ...HELP, name: "atoms" }, { line: [[2, 0], [2, 1.75]], ...HELP, name: "atoms" },
    { arrow: [[-3.4, 0.6], [-0.05, 0.6]], tone: "gold", name: "light" }, { arrow: [[-0.05, 1.4], [-3.4, 1.4]], tone: "gold", name: "light" }, { text: "in", at: [-2.4, 0.92], small: true, tone: "gold", name: "light" }, { text: "back", at: [-2.4, 1.74], small: true, tone: "gold", name: "light" },
    { arrow: [[0.05, 0.6], [1.95, 0.6]], tone: "orange", weight: "thick", label: "d", side: "above", name: "extra" }, { arrow: [[1.95, 1.4], [0.05, 1.4]], tone: "orange", weight: "thick", label: "d", side: "above", name: "extra" },
  ],
};

/** Light from many lines near a peak. The first darkness is 1 away from it. */
const peak = (at: number) => `(sin(pi (x - ${at} + 0.0001)) / (pi (x - ${at} + 0.0001)))^2`;
const JUST_APART: Sketch = {
  kind: "curves", x: [-1.7, 2.7], y: [0, 1.12], names: ["direction", "light"],
  curves: [{ of: peak(0), tone: "blue", name: "first" }, { of: peak(1), tone: "gold", name: "second" }, { of: `${peak(0)} + ${peak(1)}`, tone: "orange", name: "both", dash: true }],
  also: [{ line: [[1, 0], [1, 1]], ...HELP, name: "limit" }, { text: "λ", at: [-0.78, 0.6], tone: "blue", name: "first" }, { text: "λ′", at: [1.82, 0.6], tone: "gold", name: "second" }],
  alt: "A graph of light against direction. Two equal peaks stand side by side. The top of the second stands exactly where the first has fallen to zero. The dotted sum of both has two tops with a dip between them, in which about four fifths of the light is left.",
};

/** Eight arrows of length 1, each turned by 20°, and a smooth curve that is as long and turns as much. */
const chainOf = (count: number, long: number, turn: number) => upTo(count).reduce<Place[]>((at, i) => [...at, go(long, (i + 0.5) * turn, at[i])], [[0, 0]]);
const CHAIN = chainOf(8, 1, 20), BOW = chainOf(80, 0.1, 2);

/** An opening 10 wide, in ten strips, looked at in the direction in which its far edge is 4 farther away. */
const AWAY = 90 + Math.asin(0.4) / RAD;
const TEN_STRIPS: Sketch = {
  kind: "free", shows: "An opening in a screen, cut into ten strips, and the ways from its two edges and from its middle to someone far away at the upper left",
  alt: "An opening of the width L, cut into ten strips with the numbers 1 to 10 from the left. From its two edges and from its middle lines lead to the upper left, at the angle θ away from straight up. A dotted line from the left edge, square to all of them, cuts off the extra paths: half a wavelength for the middle, and one wavelength for the right edge.",
  points: { A: [0, 0], M: [5, 0], B: [10, 0], m: go(2, AWAY, [5, 0]), b: go(4, AWAY, [10, 0]), up: [0, 5.4] },
  parts: [
    { line: [[-3, 0], [-0.15, 0]], weight: "thick", name: "screen" }, { line: [[10.15, 0], [12, 0]], weight: "thick", name: "screen" },
    ...upTo(10).flatMap((i): Part[] => {
      const look = { tone: i < 5 ? "blue" : "gold", name: `strip${i + 1}` } as const;
      return [{ line: [[i + 0.12, 0], [i + 0.88, 0]], weight: "thick", ...look }, { text: String(i + 1), at: [i + 0.5, -0.72], small: true, ...look }];
    }),
    ...["A", "M", "B"].map((from, i): Part => ({ arrow: [from, go(6.6, AWAY, [5 * i, 0])], tone: "quiet", weight: "thin", name: "ways" })),
    { line: "A up", ...HELP, name: "angle" }, { angle: ["up", "A", go(3, AWAY)], label: "θ", name: "angle" },
    { line: "A b", ...SQUARE, name: "square" }, { angle: "B b A", tone: "purple", name: "square" },
    { line: "B b", tone: "orange", weight: "thick", name: "far" }, { text: "λ", at: [9.75, 2.35], tone: "orange", name: "whole" }, { line: "M m", tone: "orange", weight: "thick", label: "½ λ", side: "right", name: "half" },
    { span: "A B", away: -42, label: "L", side: "below", name: "L" },
  ],
};

/** Crests one wavelength apart that pass an opening so many wavelengths wide. At the slanted lines it is dark for the first time. */
const behind = (wide: number, turn: number): Sketch & { kind: "free" } => {
  const back = wide / 2 / Math.tan(turn * RAD);
  return {
    kind: "free", shows: `Level crests that move up to an opening ${wide} wavelengths wide. Behind it they fill a beam that spreads by ${turn} degrees to each side`,
    parts: [
      ...[-1, -2, -3].map((y): Part => ({ line: [[-6.5, y], [6.5, y]], tone: "blue", weight: "thin", name: "arrive" })),
      ...upTo(7).map((i): Part => ({ arc: [0, -back], r: back + i + 1, from: 90 - turn, to: 90 + turn, tone: "blue", weight: "thin", name: "spread" })),
      { line: [[-7, 0], [-wide / 2, 0]], weight: "thick", name: "screen" }, { line: [[wide / 2, 0], [7, 0]], weight: "thick", name: "screen" },
      { line: [[wide / 2, 0], [wide / 2, 7.8]], ...HELP, name: "angle" }, { angle: [[wide / 2, 5], [wide / 2, 0], go(5, 90 - turn, [wide / 2, 0])], label: `${turn}°`, out: 2.6, name: "angle" },
      ...[-1, 1].map((side): Part => ({ line: [[(side * wide) / 2, 0], go(8 / Math.cos(turn * RAD), 90 - side * turn, [(side * wide) / 2, 0])], tone: "orange", name: "dark" })),
    ],
  };
};
const WIDE_AND_NARROW: Sketch = {
  kind: "pair", names: ["10 waves wide", "2 waves wide"], left: behind(10, 6), right: behind(2, 30),
  alt: "Two openings in a screen, seen from above, with crests that come from below. The left opening is 10 wavelengths wide. Behind it the crests stay nearly straight, and the beam spreads by only 6° to each side. The right opening is 2 wavelengths wide. Behind it the crests are round, and the beam spreads by 30° to each side.",
};

/** The arrows of two strips, equally far to the left and to the right of the middle. */
const LEANING: Sketch = {
  kind: "free", shows: "Three equal arrows from one point. One points to the right, and the two others lean up and down from it by the same angle",
  alt: "Three equal arrows from one point. The arrow of the middle strip points to the right. The arrow of a strip that is late leans up from it, and the arrow of a strip that is early leans down by the same angle. A dotted line joins the tips of these two. It meets the middle arrow at the place that both reach: the cosine of the angle.",
  points: { O: [0, 0], up: go(1, 48), down: go(1, -48), foot: [Math.cos(48 * RAD), 0] },
  parts: [
    { arrow: [[0, 0], [1, 0]], tone: "quiet", weight: "thin", label: "middle", side: "right", name: "middle" }, { line: "up foot down", ...HELP, name: "reach" }, { angle: "up foot O", name: "reach" },
    { line: "O foot", tone: "orange", weight: "thick", name: "cosine" }, { text: "cosine", at: [0.42, -0.12], tone: "orange", small: true, name: "cosine" },
    { arrow: "O up", tone: "gold", label: "late", side: "left", name: "late" }, { arrow: "O down", tone: "blue", label: "early", side: "left", name: "early" }, { angle: "foot O up", name: "angles" }, { angle: "foot O down", name: "angles" },
  ],
};

/** The arrows of five strips, and how far each reaches along the arrow of the middle. */
const FIVE_ARROWS: Sketch = {
  kind: "free", shows: "Five equal arrows that start at one point, turned against the arrow of the middle, which points to the right. Dotted lines drop from their tips to the level line",
  alt: "Five equal arrows from one point. They are turned by 18, 54, 90, 126 and 162 degrees from a level line to the right. Dotted lines drop from their tips to this line. The first two reach 0.95 and 0.59 to the right, the third reaches 0, and the last two reach 0.59 and 0.95 to the left.",
  parts: [
    { arrow: [[-1.25, 0], [1.35, 0]], tone: "quiet", weight: "thin", name: "middle" },
    ...[18, 54, 90, 126, 162].flatMap((angle, i): Part[] => {
      const tip = go(1, angle), tone = angle < 90 ? "blue" : angle > 90 ? "gold" : "ink";
      return [
        { arrow: [[0, 0], tip], tone, name: "strips" }, { text: `${angle}°`, at: go(1.15, angle), tone, name: "strips" },
        ...(angle === 90 ? [] : [{ line: [tip, [tip[0], 0]], ...HELP, name: "reach" } as Part]), { dot: [tip[0], 0], tone, name: "reach" }, { text: ["0.95", "0.59", "0", "−0.59", "−0.95"][i], at: [tip[0] + [0.05, -0.04, 0, 0.05, -0.08][i], -0.15], small: true, tone, name: "reach" },
      ];
    }),
  ],
};

/** A disc in strips. One strip stands at 0.7 of the way out. */
const DISC: Sketch = {
  kind: "free", shows: "A round opening cut into ten upright strips, inside a dotted square of the same width. The strips get shorter toward the edges",
  alt: "A round opening cut into ten upright strips, inside a dotted square of the same width. The strips get shorter toward the left and right edges. In one of them a right-angled triangle is drawn: from the center the part u to the side, then half the strip up to the rim, and back to the center with the length 1.",
  points: { O: [0, 0], U: [0.7, 0], T: [0.7, Math.sqrt(1 - 0.49)] },
  parts: [
    { line: [[-1, -1], [1, -1], [1, 1], [-1, 1]], closed: true, ...HELP, name: "square" },
    ...[-0.9, -0.7, -0.5, -0.3, -0.1, 0.1, 0.3, 0.5, 0.7, 0.9].map((u): Part => {
      const half = Math.sqrt(1 - u * u);
      return { line: [[u - 0.09, -half], [u + 0.09, -half], [u + 0.09, half], [u - 0.09, half]], closed: true, fill: true, weight: "none", tone: u > 0 ? "gold" : "blue", name: u > 0 ? "strips" : "left" };
    }),
    { circle: "O", r: 1, name: "disc" }, { line: "O U", tone: "purple", name: "u" }, { text: "u", at: [0.3, -0.12], tone: "purple", name: "u" }, { line: "U T", tone: "orange", weight: "thick", name: "half" }, { line: "O T", label: "1", name: "long" }, { angle: "O U T", name: "u" },
  ],
};

/** A dish that is 0.2 x² high, with its focus 1.25 above its lowest point. */
const dish = (x: number): Place => [x, 0.2 * x * x];
const DISH: Sketch = {
  kind: "free", shows: "A dish seen from the side. Four rays come straight down from a level dotted crest, bounce off the dish and meet in one point above its middle, the focus",
  alt: "A dish of the width L, seen from the side. Four rays come straight down from one level crest, bounce off the dish and meet in the focus, a point above its middle. The two outer rays reach the dish sooner, and then have a longer way to the focus.",
  parts: [
    { line: [[-2.3, 2.8], [2.3, 2.8]], ...SQUARE, label: "one crest", side: "above", name: "crest" },
    ...[-1.9, -1.1, 1.1, 1.9].flatMap((x): Part[] => [{ line: [[x, 1.8], dish(x), [0, 1.25]], tone: "orange", name: "ways" }, { arrow: [[x, 2.8], [x, 1.7]], tone: "orange", weight: "thin", name: "ways" }]),
    { line: upTo(21).map((i) => dish(-2.2 + 0.22 * i)), weight: "thick", tone: "blue", name: "dish" }, { dot: [0, 1.25], size: 1.3, label: "focus", side: "above" }, { span: [dish(-2.2), dish(2.2)], away: -104, label: "L", side: "below", name: "L" },
  ],
};

/** Two chains of 24 arrows that are equally long when stretched out, each at its first faint beam. After one full turn the arrows are gold. `out` moves them a little off the first round. */
const curl = (lengths: number[], turn: number, out = 0): Part[] => {
  const corners = lengths.reduce<Place[]>((at, long, i) => [...at, go(long, i * turn, at[i])], [[0, 0]]);
  return [...lengths.map((_, i): Part => (i * turn < 360 ? { arrow: [corners[i], corners[i + 1]], tone: "blue", weight: "thin", name: "chain" } : { arrow: [go(out, i * turn - 90 - turn / 2, corners[i]), go(out, i * turn - 90 + turn / 2, corners[i + 1])], tone: "gold", weight: "thin", name: "again" })), { arrow: [corners[0], corners[24]], tone: "orange", weight: "thick", name: "left over" }];
};
const TWO_CHAINS: Sketch = {
  kind: "pair", names: ["All equal", "Weak edges"],
  alt: "Two chains of 24 arrows with the same length in all. On the left all arrows are equal. They run one and a half times around a circle, and what is left is an arrow right across it. On the right the arrows are short at both ends of the chain and long in its middle. Both ends run into small curls close together, and the arrow that is left is only a third as long.",
  left: { kind: "free", shows: "24 equal arrows laid tip to tail. They run one and a half times around a circle, and the sum reaches right across it", parts: curl(upTo(24).map(() => 1), 22.5, 0.3) },
  right: { kind: "free", shows: "24 arrows that are short at both ends of the chain and long in its middle. Both ends run into small curls close together, and the sum is only a third as long", parts: curl(upTo(24).map((i) => (Math.PI / 2) * Math.sin((Math.PI * (i + 0.5)) / 24)), 28.5) },
};

/** A film 1.5 thick with light at 40°, and at 28.9° inside of it. */
const INSIDE = Math.asin(Math.sin(40 * RAD) / 1.33), LATER = 3 * Math.tan(INSIDE);
const FILM: Sketch = {
  kind: "free", shows: "Light falls on a film of soapy water from the upper left. One part bounces off the front. Another goes into the film, bounces off the back and comes out a little farther to the right",
  points: { A: [0, 0], B: [LATER / 2, -1.5], C: [LATER, 0] },
  parts: [
    { line: [[-2.4, 0], [4, 0], [4, -1.5], [-2.4, -1.5]], closed: true, fill: true, tone: "blue", weight: "none", name: "film" }, { line: [[-2.4, 0], [4, 0]], tone: "blue", name: "front" }, { line: [[-2.4, -1.5], [4, -1.5]], tone: "blue", name: "back" },
    { text: "front", at: [-1.85, -0.3], small: true, name: "front" }, { text: "back", at: [-1.85, -1.2], small: true, name: "back" },
    { arrow: [go(2.9, 130), "A"], tone: "gold", name: "in" }, { arrow: ["A", go(2.9, 50)], tone: "orange", label: "first", name: "first" },
    { line: "A B C", tone: "purple", name: "second" }, { arrow: ["C", go(2.9, 50, [LATER, 0])], tone: "purple", label: "second", side: "right", name: "second" },
  ],
};

/** Green light in the film and in air, for t = 100 nm and n = 1.33. One unit is 100 nm. */
const ripple = (y: number, long: number, to: number, look: Partial<Part>): Part => ({ curve: `${y} + 0.6 sin(2 pi x / ${long})`, from: 0, to, ...look }) as Part;
const PACKED: Sketch = {
  kind: "free", shows: "Two waves that start together, one in the film and one in air",
  alt: "Two waves that start together. In the film the wavelength is λ/n, in air it is λ and 1.33 times as long. The extra path 2 t in the film holds half a wave. In air half a wave is the longer piece 2 n t.",
  parts: [
    ripple(0, 4, 8, { tone: "blue", name: "film" }), { text: "film", at: [-0.95, 0], tone: "blue", name: "film" }, { span: [[1, 0.6], [5, 0.6]], away: 14, label: "λ/n", side: "above", tone: "blue", name: "short wave" },
    ripple(0, 4, 2, { tone: "orange", weight: "thick", name: "path" }), { span: [[0, -0.6], [2, -0.6]], away: -14, tone: "orange", label: "2 t", side: "below", name: "path" },
    ripple(-3.5, 5.32, 8, { tone: "gold", name: "air" }), { text: "air", at: [-0.95, -3.5], tone: "gold", name: "air" }, { span: [[1.33, -2.9], [6.65, -2.9]], away: 14, label: "λ", side: "above", tone: "gold", name: "air" },
    ripple(-3.5, 5.32, 2.66, { tone: "orange", weight: "thick", name: "same" }), { span: [[0, -4.1], [2.66, -4.1]], away: -14, tone: "orange", label: "2 n t", side: "below", name: "same" },
  ],
};

/** One crest that arrives at a surface, and what goes back. */
const bounce = (sign: 1 | -1, solid: Part[]): Sketch & { kind: "free" } => ({
  kind: "free", shows: `A crest arrives at a surface from the left. Below it one sees what goes back to the left: a smaller ${sign < 0 ? "trough" : "crest"}`,
  parts: [
    ...solid, { line: [[0, -1.6], [0, 2.3]], tone: "blue", name: "surface" },
    { curve: "0.95 + 0.95 exp(-((x + 1.5) / 0.32)^2)", from: -2.9, to: 0, tone: "gold", name: "arrives" }, { arrow: [[-1, 1.75], [-0.25, 1.75]], tone: "gold", weight: "thin", name: "arrives" },
    { curve: `-0.75 ${sign < 0 ? "-" : "+"} 0.6 exp(-((x + 1.5) / 0.32)^2)`, from: -2.9, to: 0, tone: "orange", name: "back" }, { arrow: [[-2, -0.75 + 0.45 * sign], [-2.75, -0.75 + 0.45 * sign]], tone: "orange", weight: "thin", name: "back" },
  ],
});
const water = (from: number, to: number): Part => ({ line: [[from, -1.6], [to, -1.6], [to, 2.3], [from, 2.3]], closed: true, fill: true, tone: "blue", weight: "none", name: "water" });
const FLIP: Sketch = {
  kind: "pair", names: ["Air to water", "Water to air"],
  alt: "On the left a crest runs through air toward water. What goes back is a trough. On the right a crest runs through water toward air. What goes back is a crest. Both are smaller than what arrived.",
  left: bounce(-1, [water(0, 1.6), { text: "water", at: [0.84, 0.1], small: true, name: "water" }]), right: bounce(1, [water(-2.9, 0), { text: "air", at: [0.6, 0.1], small: true, name: "air" }]),
};

/** The spot on the wall is 4 away, the strip 2 up. */
const FAR = Math.hypot(4, 2);
const ONE_STRIP: Sketch = {
  kind: "free", shows: "Strips of light on the left, one above the other, and a wall on the right. One strip stands straight across from a spot on the wall, another a height h above it",
  alt: "Strips on the left, one above the other, and a wall on the right, a distance b away. A level line of the length b goes from one strip to a spot on the wall. A slanted line goes to the same spot from a strip that is higher by h. It is longer than b, and the extra piece at its upper end is marked. The two lines and h make a right-angled triangle.",
  points: { O: [0, 0], H: [0, 2], P: [4, 0], E: [4 - 16 / FAR, 8 / FAR] },
  parts: [
    { ground: [[4, -0.5], [4, 2.7]] }, ...upTo(12).map((i): Part => ({ line: [[0, 0.25 * i - 0.32], [0, 0.25 * i - 0.18]], tone: "blue", weight: "thick", name: "strips" })),
    { line: "O P", label: "b", side: "below", name: "b" }, { line: "E P", label: "b", name: "long" }, { line: "H E", tone: "orange", weight: "thick", label: "extra", side: "above", name: "extra" },
    { arc: "P", r: 4, from: 153.4, to: 180, ...HELP, name: "bow" }, { span: "O H", away: 20, tone: "purple", label: "h", side: "left", name: "h" }, { angle: "H O P", name: "b" }, { dot: "P", tone: "gold", size: 1.4, name: "spot" }, { text: "your spot", at: [3.42, -0.3], small: true, tone: "gold", name: "spot" },
    { text: "strips", at: [0.52, 2.55], small: true, tone: "blue", name: "strips" }, { text: "wall", at: [3.62, 2.45], small: true, name: "wall" },
  ],
  rough: "The height h is drawn much too large.",
};

/** The chain of the strips above and below, for green light and a wall 1 m away. One unit is half a millimeter of the opening, and there the arrows have turned by h² quarter turns. */
const FINE = 50;
const COIL = upTo(6 * FINE).reduce<Place[]>((at, i) => [...at, go(1 / FINE, 90 * ((i + 0.5) / FINE) ** 2, at[i])], [[0, 0]]);
const coil = (from: number, to: number, sign: 1 | -1 = 1): Place[] => COIL.slice(Math.round(from * FINE), Math.round(to * FINE) + 1).map(([x, y]) => [sign * x, sign * y]);
const WINDING: Sketch = {
  kind: "free", shows: "A chain of very many tiny arrows. It starts level to the right, bends upward and winds into a coil. The other half is the same, turned upside down, so that both together look like a leaning S",
  alt: "A chain of very many tiny arrows. It starts level to the right at h = 0. At 0.5 mm it points straight up. At 1 mm it has turned right around, and then it winds around one point in smaller and smaller circles. The strips on the other side make the same coil, turned upside down. Both together look like a leaning S.",
  parts: [
    { line: coil(0, 5, -1), tone: "quiet", weight: "thin", name: "other" },
    { arrow: coil(0, 1), tone: "blue", name: "part1" }, { line: coil(1, 2), tone: "gold", name: "part2" }, { line: coil(2, 3), tone: "purple", weight: "thin", name: "part3" }, { line: coil(3, 4), tone: "green", weight: "thin", name: "part4" }, { line: coil(4, 5), tone: "quiet", weight: "thin", name: "rest" }, { dot: [0.5, 0.5], tone: "quiet", size: 0.6, name: "rest" }, { dot: [-0.5, -0.5], tone: "quiet", size: 0.6, name: "other" }, { dot: coil(2, 3)[0], tone: "gold", name: "part2" },
    { dot: [0, 0], label: "h = 0", side: "below", name: "start" }, { text: "0.5 mm", at: [1.02, 0.42], tone: "blue", name: "part1" }, { text: "1 mm", at: [0.3, 0.26], tone: "gold", name: "part2" },
  ],
};
const CUT: Sketch = {
  kind: "free", shows: "The chain as an S with two coils. The edge cuts it at one of three marked places, and an arrow goes to each of them",
  alt: "The chain looks like a leaning S with a coil at each end. A dotted line for full light joins the centers of the two coils. Three arrows start at the center of the lower coil. A short one stays in this coil and is marked: in the shadow. One goes to the middle of the S, half as far as the dotted line, and is marked: at the edge. The longest goes to a place on the upper coil, a little farther than the dotted line, and is marked: in the light.",
  parts: [
    { line: coil(0, 2.6, -1), tone: "blue" }, { line: coil(2.6, 4.6, -1), tone: "blue", weight: "thin" }, { line: coil(0, 2.6), tone: "blue" }, { line: coil(2.6, 4.6), tone: "blue", weight: "thin" },
    { arrow: [[-0.5, -0.5], [0, 0]], tone: "orange", weight: "thick", name: "at the edge" }, { dot: [0, 0], tone: "orange", label: "at the edge", side: "right", name: "at the edge" }, { line: [[-0.535, -0.465], [0.465, 0.535]], dash: true, tone: "ink", name: "full" }, { text: "full light", at: [0.43, 0.25], name: "full" },
    { arrow: [[-0.5, -0.5], coil(1.6, 2, -1)[0]], tone: "purple", name: "in the shadow" }, { arrow: [[-0.5, -0.5], coil(1.6, 2)[0]], tone: "gold", name: "in the light" },
    { dot: coil(1.6, 2, -1)[0], label: "in the shadow", side: "right", tone: "purple" }, { dot: coil(1.6, 2)[0], label: "in the light", side: "left", tone: "gold" },
  ],
};

/** How bright the wall is at a place, in units of half a millimeter from the edge. Full light is 1. It is the sum of the chain up to this place. */
const bright = (at: number) => {
  const [x, y] = coil(0, Math.abs(at), at < 0 ? -1 : 1).at(-1)!;
  return ((x + 0.5) ** 2 + (y + 0.5) ** 2) / 2;
};
const RAZOR: Sketch = {
  kind: "free", shows: "Light from the left passes a blade that covers the lower half, and falls on a wall. Beside the wall a curve tells how bright each place is",
  alt: "Light comes level from the left. A blade covers its lower half, and the upper half goes on to a wall, a distance b away. Beside the wall a curve tells how bright each place is: the farther to the right, the brighter. Straight across from the edge it is a quarter of full light. Below, in the shadow, it falls smoothly to nothing. Above, it first rises over the dotted line of full light, and then it swings around this line, by less each time.",
  points: { edge: [0, 0], wall: [4, 0] },
  parts: [
    ...[-1.4, -0.7, 0.7, 1.4, 2.1, 2.8].map((y): Part => ({ arrow: [[-2, y], [y < 0 ? -0.2 : 2.8, y]], tone: "gold", weight: "thin", name: "light" })),
    { line: [[0, 0], [0, -2.1]], weight: "thick", tone: "ink", name: "blade" }, { text: "blade", at: [0.65, -1.4], small: true, name: "blade" },
    { line: "edge wall", ...HELP, name: "edge" }, { line: [[4, -2.1], [4, 3.3]], tone: "blue", weight: "thick", name: "wall" }, { text: "wall", at: [3.45, 2.9], small: true, tone: "blue", name: "wall" }, { text: "shadow", at: [3.2, -1.1], small: true, name: "shadow" },
    { line: [[5.7, -2.1], [5.7, 3.3]], ...HELP, name: "full" }, { text: "full\nlight", at: [6.25, -1.5], small: true, tone: "quiet", name: "full" }, { line: upTo(136).map((i): Place => [4.2 + 1.5 * bright(i / 25 - 2.1), i / 25 - 2.1]), tone: "orange", name: "curve" }, { dot: [4.2 + 1.5 / 4, 0], tone: "orange", name: "quarter" }, { text: "¼", at: [5, -0.3], tone: "orange", name: "quarter" },
    { span: [[0, -2.1], [4, -2.1]], away: -14, label: "b", side: "below", name: "b" },
  ],
  rough: "The bands are drawn much too large.",
};

/** The sheet from the side, 2 below you. At these places it is 3, 4 and 5 away from you, so each ring is equally much farther than the one before. */
const EDGES = [0, 3, 4, 5].map((r) => Math.sqrt(Math.max(0, r * r - 4)));
const OLD_NEWS: Sketch = {
  kind: "free", shows: "A flat sheet seen from the side, cut into three rings, and you above its middle",
  alt: "A flat sheet seen from the side, cut into three rings, and you at the height z above its middle. An arrow leads to you from each ring. The farther out the ring, the longer its arrow. The nearest ring shows the last change of the velocity, −1. The next one shows the change before it, +2. The outermost one shows the first change, +3.",
  points: { you: [0, 2] },
  parts: [
    ...(["blue", "gold", "purple"] as const).flatMap((tone, i): Part[] => {
      const [from, to] = [EDGES[i] + (i ? 0.06 : 0), EDGES[i + 1] - 0.06], start: Place = [i ? (from + to) / 2 : 1.1, 0];
      return [
        ...(i ? [-1, 1].map((side): Part => ({ line: [[side * from, 0], [side * to, 0]], tone, weight: "thick", name: `ring${i + 1}` })) : [{ line: [[-to, 0], [to, 0]], tone, weight: "thick", name: "ring1" } as Part]),
        { line: [start, "you"], tone, weight: "thin", name: `ring${i + 1}` }, { arrow: [start, [start[0] * 0.45, 1.1]], tone, weight: "thin", name: `ring${i + 1}` }, { text: ["−1", "+2", "+3"][i], at: [i && start[0], -0.45], tone, name: "changes" },
      ];
    }),
    { line: [[0, 0], "you"], dash: true, label: "z", side: "left", name: "z" }, { dot: "you", tone: "orange", size: 1.3, label: "you", side: "above" },
    { text: "last\nchange", at: [0, -1.15], small: true, tone: "blue", name: "changes" }, { text: "first\nchange", at: [4, -1.15], small: true, tone: "purple", name: "changes" },
  ],
};

/** Crests of one charge and of a sheet. */
const FLAT: Sketch = {
  kind: "pair", names: ["One charge", "A large sheet"],
  alt: "Two pictures side by side. On the left the crests around one charge are bows that grow and get thinner on their way to the right. On the right the crests of a large upright sheet are straight upright lines. They are all equally long and equally thick.",
  left: { kind: "free", shows: "Bows of crests around one charge that get thinner on their way out", parts: [
    { dot: [0, 0], tone: "orange", size: 1.6, name: "charge" }, ...([["thick", 1], ["normal", 2], ["thin", 3], ["thin", 4]] as const).map(([weight, r]): Part => ({ arc: [0, 0], r, from: -38, to: 38, tone: "blue", weight, name: "crests" })), { arrow: [[1.3, -3.1], [3.6, -3.1]], weight: "thin", name: "way" },
  ] },
  right: { kind: "free", shows: "Straight crests beside an upright sheet, all equally thick", parts: [
    { line: [[0, -2.5], [0, 2.5]], tone: "orange", weight: "thick", name: "sheet" }, ...[1, 2, 3, 4].map((x): Part => ({ line: [[x, -2.5], [x, 2.5]], tone: "blue", name: "crests" })), { arrow: [[1.3, -3.1], [3.6, -3.1]], weight: "thin", name: "way" },
  ] },
};

/** You are 2 above the sheet. A charge moves by a small step along the X line. */
const CHARGE = [1.9, 1.3, 0] as const, AWAY_FROM_YOU = Math.hypot(1.9, 1.3, 2);
const STEP: Sketch = {
  kind: "free", shows: "You are above a level sheet. On it two lines cross at the point nearest to you, and one charge stands away from both lines",
  alt: "A level sheet, and you at the height z above it. Two lines cross on the sheet at the point nearest to you. A charge stands X along the one line and Y along the other, on a dotted ring. Your way to it is r long. The arrow e lies on this way and starts at you. A small step x leads from the charge farther out, along the X line.", view: { turn: 26, lift: 26 },
  points: { you: [0, 0, 2], O: [0, 0, 0], F: [1.9, 0, 0], Q: [...CHARGE] },
  parts: [
    { circle: "O", r: 2.9, around: [0, 0, 1], fill: true, tone: "blue", weight: "none", name: "sheet" }, { circle: "O", r: Math.hypot(1.9, 1.3), around: [0, 0, 1], ...HELP, name: "ring" },
    { line: [[-2.7, 0, 0], [2.8, 0, 0]], tone: "quiet", weight: "thin", name: "lines" }, { line: [[0, -2.7, 0], [0, 2.7, 0]], tone: "quiet", weight: "thin", name: "lines" },
    { line: "O F", tone: "purple", label: "X", side: "below", name: "X" }, { line: "F Q", tone: "green", label: "Y", side: "right", name: "Y" }, { line: "you O", dash: true, label: "z", side: "left", name: "z" },
    { line: "you Q", tone: "gold", label: "r", name: "r" }, { arrow: ["you", [1.9 / AWAY_FROM_YOU, 1.3 / AWAY_FROM_YOU, 2 - 2 / AWAY_FROM_YOU]], tone: "blue", label: "e", side: "left", name: "e" },
    { arrow: ["Q", [2.8, 1.3, 0]], tone: "orange", label: "x", name: "x" }, { dot: "Q", name: "charge" }, { dot: "you", tone: "orange", size: 1.3, label: "you", side: "above" },
  ],
};

export const LESSON = lesson("diffraction", "Diffraction", "What happens when many waves add up?", "Learn diffraction step by step: gratings and spectra, the limits of telescopes, colors in soap films, X-rays in crystals and the edge of a shadow.", 130, [
  read("Many arrows in a row", "The last lesson ended with a long row of aerials. Now let the row be hundreds of fine slits with light coming through, or one wide window full of light. The usual word for what happens then is diffraction. Do not look for a new law behind the word. We still do only one thing: add up all the waves that arrive.", "Think of each wave as an arrow. The length is its height and the direction is its timing. A wave that comes later has its arrow turned a bit farther. Lay the arrows tip to tail, and the straight line from the start of the first to the tip of the last is the total. In the sketch it is the orange arrow.",
    { kind: "arrows", row: { count: 5, turn: 20, label: "one wave" }, sum: "total" },
    "Take n equal sources in a row. Straight ahead, all waves arrive in step. So the arrows all point the same way and lie in one long line, and the total is n times one of them. The energy goes as the square, so it is n² times. With 10 sources the wave is 10 times as high, and the light is 100 times as bright as from one."),
  read("The chain curls up", "Now look a little to one side. There each source is a little farther from you than its neighbor. So each wave comes later than the one before it by the same small angle φ (phi). Lay the arrows tip to tail, each turned by φ from the last. The chain curls.",
    { kind: "pair", names: ["4 arrows", "6 arrows"], alt: "On the left four equal arrows, each turned by 90 degrees from the one before, make a square. On the right six arrows, each turned by 60 degrees, make a ring of six sides. In both the last tip is back at the start. At one corner a dotted line shows the old direction, and the angle to the next arrow is marked.",
      left: { kind: "arrows", row: { count: 4, turn: 90 }, also: [{ line: ["p1", [1.75, 0]], dash: true, tone: "quiet", name: "turn" }, { angle: [[1.75, 0], "p1", "p2"], label: "90°", name: "turn" }] },
      right: { kind: "arrows", row: { count: 6, turn: 60 }, also: [{ line: ["p1", [1.75, 0]], dash: true, tone: "quiet", name: "turn" }, { angle: [[1.75, 0], "p1", "p2"], label: "60°", name: "turn" }] } },
    "Take four arrows and turn each by 90° from the last. (The dotted line shows where the second one would go without its turn.) They make a square: after the fourth arrow you are back where you started. With six arrows and 60° you get a ring of six sides. In both cases the turns add up to 360°, one full turn.", "It is always so. When the chain has curled right around into a closed ring, the end meets the beginning, and the total is nothing. That happens when n turns of φ make 360°. With many sources, a very small φ is enough. For a thousand of them it is 0.36°. So you have to look only a tiny bit to the side, and it is dark."),
  graph("Add more slits", "Light goes through a row of fine slits. Start with 2 slits and go up to 20. The brightest point is always drawn as 1.", "grating", "The bright directions stay put but become very sharp. With many slits, the smallest step off the exact direction puts some of them out of step with others, and the sum collapses. Between two bright beams there are only faint little ones."),
  read("All corners on one circle", "We know the total when the chain is straight, and when it closes. Now we want it for any φ in between. How long is the straight line from the start of a curled chain to its end, the orange arrow in the sketch?",
    { kind: "arrows", row: { count: 4, turn: 30 }, circle: true, sum: "?", alt: "Four equal arrows laid tip to tail, each turned by the same angle φ from the one before. All corners lie on a dotted circle. A long arrow with a question mark goes from the start to the last tip. Two lines from the center of the circle to both ends of the third arrow make the same angle φ.", also: [
      { line: ["p1", [2.2, 0]], dash: true, tone: "quiet", name: "turn" }, { angle: [[2.2, 0], "p1", "p2"], label: "φ", name: "turn" },
      { line: "center p2", tone: "gold", weight: "thin", name: "spans" }, { line: "center p3", tone: "gold", weight: "thin", name: "spans" }, { angle: "p2 center p3", label: "φ", out: 1.35, name: "spans" },
    ] },
    "Here is what helps. Walk a few steps, all equally long, and turn by the same angle after each. No step differs from any other, so your path bends equally everywhere. A path that bends equally everywhere runs around a circle. So all corners of the chain lie on a circle, the dotted one.", "Now stand in the center of this circle and look at one arrow after the other. You see the middle of each arrow straight in front of you, and the arrow lies square across your line of sight. The next arrow is turned by φ from this one. So to have it square in front of you, you must turn by φ as well. That means: seen from the center, each arrow spans the angle φ. The sketch shows both, the turn φ at a corner and the φ at the center."),
  work("The formula for n sources", ["The curled chain gives the exact answer. All its corners lie on a circle. Call the radius of the circle s. We do not know it, but we shall get rid of it. The sketch shows a chain of four arrows.",
    TWO_TRIANGLES], [
    ["Center, corner, middle of the arrow: a right-angled triangle", "Draw a line from the center to one end of an arrow, and another to its middle. In the sketch it is the last arrow. Both ends of the arrow are equally far from the center, so the line to the middle meets the arrow squarely. The long side is the radius s. The angle at the center is φ/2, because we took only half of the arrow.", point("s", "middle", "angle", "+half")],
    ["Half the arrow = s sin(φ/2)", "It is the side opposite to the angle φ/2. The sine is that side as a share of the long side s.", point("half", "s", "angle")],
    ["The whole arrow = 2s sin(φ/2)", "Twice the half.", point("arrow3", "half")],
    ["The total = 2s sin(nφ/2)", "The orange arrow, from the start of the chain to its end, is the total. There are n arrows, and each spans φ, so this line spans the angle nφ. It is the same kind of triangle, with nφ in place of φ.", "One arrow spans φ. Which angle does the line from the start to the end of the chain span?", point("+total", "+wide")],
    ["Total ÷ one arrow = sin(nφ/2) / sin(φ/2)", "Divide the one by the other. The 2s stands above and below, and cancels. So the radius is gone, as promised.", point("total", "arrow0", "arrow1", "arrow2", "arrow3")],
    ["I = I₁ sin²(nφ/2) / sin²(φ/2)", "So far we have the height of the wave. The brightness goes as its square. I₁ is the brightness from one source alone."],
  ], "In words: take the brightness of one source, and multiply it by the square of one sine divided by another. The upper sine belongs to the whole chain, the lower one to a single arrow."),
  read("Test the formula twice", "A new formula should first show that it knows what we know already.", "First, straight ahead. There φ is close to zero, and a small angle and its sine are nearly the same thing (in radians). Say φ/2 is 0.001 and there are 10 sources. Then nφ/2 is 0.01, and the fraction of the sines is 0.01 ÷ 0.001 = 10. For any n it becomes nφ/2 over φ/2. That is n, and its square gives n² I₁, as we found with the straight chain.", "Second, two sources a quarter of a cycle apart: n = 2 and φ = 90°. Then nφ/2 is 90° and φ/2 is 45°. sin² 90° is 1 and sin² 45° is 0.5, so the brightness is 1 ÷ 0.5 = 2 times one source. That is what the two masts of the last lesson gave.", "It passes both tests, and now it works for 20 slits or 20,000."),
  work("The little beam beside the big one", ["The first darkness is at φ = 360°/n, when the ring closes. What comes after it, when φ grows a little more? The chain is as long as before, but it now goes around more than once.",
    ONE_AND_A_HALF], [
    ["The end runs past the start", "Turn a little more, and the end of the chain runs past the start and moves away from it again. So there is some light again.", point("ring", "+past")],
    ["After about one and a half turns it is right across the circle", "The chain has gone once around (blue) and half around again (gold). The start and the end now lie opposite each other. Two points of a circle cannot be farther apart than that.", "When is the end as far away from the start as it can get?", point("ring", "past", "+again", "+across")],
    ["Length of the chain = 1.5π × that distance", "The distance right across a circle is its diameter. Once around is π times the diameter, so one and a half times around is 1.5π, or about 4.7, times as long as that distance. The long arrow in the sketch is the same chain, stretched out.", point("+long", "across")],
    ["Height: 1/4.7 of the main beam", "Straight ahead, the same chain is stretched out and the total is its whole length. Now it is only the distance across the circle.", point("long", "across")],
    ["Brightness: 1 ÷ 4.7² = 1/22", "The brightness goes as the square, and 4.7 × 4.7 is about 22."],
  ], "So with many sources this small extra beam has about 1/4.7 of the height of the main one, and 1/22 of its brightness. (About, because the circle shrinks a little while the chain curls.) After it comes darkness again at two full turns, then a still fainter beam, and so on."),
  read("Dark places, little beams and big ones", "What happens when φ reaches 360°? Every arrow has turned a full circle, so they all point the same way again. The chain is straight once more, and the whole strong beam comes back.", "Which direction is that? You know φ from the last lesson. For sources a distance d apart, φ is 360° times d sin θ/λ, plus any delay you put in on purpose. Here θ is the direction and λ is the wavelength. So without a delay, φ is 360° where d sin θ is one whole wavelength.", FROM_BEAM_TO_BEAM,
    "Now the picture of the slits makes sense. As you walk to the side, φ grows from 0 to 360°, as in the sketch, drawn for six sources. First you leave the big beam. Then you pass the first darkness at 360°/n, and after it a whole row of faint little beams with dark places between them. At 360° the next big beam stands in front of you."),
  work("How thin is the big beam?", ["Now see what the first darkness means on the ground. We look for the direction θ in which the beam ends, for n sources in step. In the sketch they stand in a row, and you are far away at the upper right.",
    WHOLE_ROW], [
    ["360° × d sin θ/λ = 360°/n", "The left side is φ in the direction θ, with no added delay. The right side is the φ at which the ring closes."],
    ["n d sin θ = λ", "Divide both sides by 360°. Then multiply both by n and by λ. The left side is now the extra path from one end of the row to the other. It is the small triangle of the last lesson, this time for the whole row.", point("+λ", "row", "θ")],
    ["n d is the length of the whole row", "There are n sources, each a distance d from the next. (Counted strictly, there is one gap less than sources. With many sources that makes no difference.)", point("row")],
    ["10 wavelengths long: sin θ = 1/10, about 6 degrees", "Put 10 λ in place of n d. The λ cancels, and the beam goes dark about 6 degrees to the side.", "A row is 10 wavelengths long. At which sin θ does its beam end?", point("θ")],
    ["100 wavelengths long: sin θ = 1/100, about 0.6 degrees", "Ten times as long, and the beam is ten times as thin."],
  ], "So the longer the row, the thinner the beam. The extra path from one end of the row to the other, the orange piece, is then just one wavelength."),
  read("Does the energy come out right?", "A beam that is n² times as bright, from only n sources? You know this puzzle from the two masts. The answer is the same: look at all directions.", "The energy adds up, too. The beam is n² times as bright, but only about 1/n as wide. With 100 sources it is 10,000 times as bright as one source, in a hundredth of the width. 10,000 ÷ 100 is 100. So all in all it carries about n times the energy of one source, and that is just what n sources send out."),
  number("Four equal sources stand in a row. In your direction each wave arrives 60° behind the one before. How bright is it, compared with one source alone? (sin 120° squared is 0.75, and sin 30° squared is 0.25.)", 3, "times", "Put n = 4 and φ = 60° into the formula.", "nφ/2 = 120° and φ/2 = 30°, so the answer is 0.75 ÷ 0.25 = 3. Straight ahead it would be 4² = 16. Two sources more, and the chain of six arrows would close into a ring: darkness."),
  read("Reading colors", "A surface with thousands of fine lines, evenly spaced, is called a grating. Let light fall straight on it. The strong beams are where neighbors differ by a whole number of wavelengths. Then all the thousands of waves are in step:", "d sin θ = m λ", "In words: line spacing times the sine of the angle equals a whole number m times the wavelength. The number m is called the order.", "There is a λ in this rule, so each color goes its own way. Only for m = 0 is there no difference, because then sin θ is 0 whatever the wavelength. All colors go straight on together. For m = 1 each color has its own direction, red farther out than blue, because red waves are longer. You see a spectrum. For m = 2 there is a second spectrum, wider spread."),
  work("Where the colors go", ["Take a grating with lines 1,500 nm apart. White light holds every color. We follow a blue of 450 nm and a red of 700 nm. In the sketch the blue lines are for the blue and the orange ones for the red. The numbers at the ends are the angles, and a number inside a spectrum is its order m.",
    FAN], [
    ["First order, blue: sin θ = 450/1,500 = 0.3, about 17°", "For m = 1 the rule says d sin θ = λ. Divide by d. Then ask a calculator which angle has the sine 0.3.", point("+blue1")],
    ["First order, red: sin θ = 700/1,500 = 0.47, about 28°", "The longer wave needs a larger angle. The first spectrum fills the space from 17° to 28°.", "Will red come out closer to the middle than blue, or farther away?", point("+red1", "blue1", "+spectrum1")],
    ["Second order: 0.6 for blue and 0.93 for red, about 37° and 69°", "With m = 2 each sine is twice as large. The second spectrum is much wider.", point("+blue2", "+red2", "+spectrum2")],
    ["Third order, blue: sin θ = 0.9, about 64°", "That is the dotted line. It lies inside the second spectrum, which reaches from 37° to 69°. So the orders overlap.", point("+blue3", "spectrum2")],
    ["2 × 700 = 1,400 and 3 × 467 = 1,401", "Which color of the third order falls on the red of the second? The one with the same d sin θ, and that is m λ. So red of 700 nm in the second order goes the same way as blue of 467 nm in the third.", point("red2")],
  ], "Higher orders overlap. Only the first is safe. Farther up, a filter has to keep out the colors that do not belong there."),
  read("What the colors tell us", "Each kind of atom sends out its own set of colors, like a fingerprint. Send the light of a star through a grating, measure the angles, and you have the wavelengths. This is how we know what stars are made of.", "The spacing alone decides where the beams go. But how bright is each of them? That is up to a single groove. It does not send its light equally in all directions, and a beam can be bright only where every groove sends plenty. The shape of each groove decides how the light is shared among them, so the makers shape the grooves to throw most of it into the one order they want."),
  number("A grating has lines 2,000 nm apart. For light of 500 nm, what is sin θ for the first bright beam?", 0.25, "", "sin θ = wavelength ÷ spacing.", "500 ÷ 2,000 = 0.25, which is about 14.5 degrees."),
  ask("Why does the back of a CD show rainbow colors?", 1, [["It is coated with colored dye", "The colors move when you tilt it, so they are not painted on."], ["Its fine tracks act as a grating", "Right. The tracks are 1,600 nm apart, and each color adds up in a different direction."], ["It bends light like a prism", "A prism works by slowing colors differently. Here the light is bouncing off fine lines."]]),
  work("Light that comes in at a slant", ["Now let the light come in at a slant. Lay the grating flat on a table. Let the light come down from the left and leave upward to the right. We measure both angles from the upright line. Neighboring lines are then already out of step when the light reaches them.",
    IN_AND_OUT], [
    ["On the way in, the right line gets the wave later: d sin θ in", "The light comes from the left, so it has farther to go to the right line, by the orange piece. It is the small triangle of the last lesson, with d as its long side.", point("+left.extra", "left.angle", "left.gap")],
    ["On the way out, the right line is closer to you: d sin θ out", "You stand to the right. So the wave from the right line has the shorter way. It is the same triangle once more, now with the angle at which the light leaves.", point("+right.extra", "right.angle", "right.gap")],
    ["What counts is the difference: d (sin θ out − sin θ in)", "The right line loses on the way in and wins on the way out. On the way out they get out of step again, but the other way around.", "One line has farther to go first, and the other one after. What is left between them?", point("left.extra", "right.extra")],
    ["d (sin θ out − sin θ in) = m λ", "All lines agree when this is a whole number of wavelengths. If the light comes straight down, sin θ in is 0, and we have the old rule."],
    ["m = 0: sin θ out = sin θ in", "Then the difference must be zero, so the two sines are equal, and the angles too."],
  ], "For m = 0 this says that the angle out equals the angle in. That is the law of reflection! You always get this beam, whatever the spacing."),
  read("Why a mirror is a mirror", "A polished metal has no lines, but it has rows of atoms. The light shakes the electrons in them, and each sends out waves of its own. So why does a mirror show no side beams?", "The other beams need the spacing to be large enough. A sine is never more than 1 and never less than −1, so two sines can differ by 2 at most. (An angle to the other side of the upright line counts as minus.) That is light that skims in along the surface and is thrown straight back. Even then neighbors differ by only 2 d, the two orange pieces in the sketch. For a side beam this must reach a whole wavelength. So if d is less than half a wavelength, no other m is possible, at any angle.",
    SKIM, "The atoms in polished metal are about 0.3 nm apart, and light waves are about 500 nm long. So 2 d is 0.6 nm, about a thousandth of a wave. That is far too little. So the electrons in it, all shaken by the light and all sending waves of their own, agree in only one direction on the way back.", "A mirror is a grating so fine that nothing but the plain reflection is left."),
  ask("Light of wavelength 600 nm falls straight on a grating with lines only 300 nm apart. How many side beams come out?", 0, [["None", "Right. The first one would need sin θ = 600/300 = 2, and no angle has a sine larger than 1. The light cannot show that the lines are there."], ["One on each side, at 30 degrees", "That would be with the numbers the other way around, 300 nm light on lines 600 nm apart."], ["More than usual, because the lines are finer", "Finer lines spread the beams farther apart. Past a certain point they have all left."]]),
  read("Telling two colors apart", "Two colors that are almost equal make two beams that almost overlap. When can you still tell them apart?", "Each beam has a peak and a certain width. If the two peaks are closer together than this width, you see one lump. So the thinner the beams, the closer two colors may be. And beams get thinner with more lines.", "Where do we draw the limit? The usual rule is due to Lord Rayleigh: the peak of one should fall no closer than the first darkness of the other. Then you see two tops with a dip between them. It is a rule of thumb and no law of nature, but a handy one.",
    JUST_APART,
    "In the sketch the two colors, λ and λ′, are just so far apart. The peak of the gold curve stands where the blue one is first dark. The dotted curve is what you see, both together."),
  work("How close may two colors be?", ["Take a grating with n lines, and look at order m. One color has the wavelength λ, the other a slightly longer one, λ′ (lambda prime). We look at the extra path from the first line to the last."], [
    ["At the peak: m n wavelengths", "Each line is m wavelengths behind the one before. So over the whole grating the first and the last line differ by about m n wavelengths."],
    ["At the first darkness: m n λ + λ", "Go from the peak to the darkness, and the chain of arrows curls into one ring. So from the first line to the last, one full turn is added. A full turn is one wavelength more.", "From the peak to the first darkness, by how much does the extra path over the whole grating grow?"],
    ["The second color has its peak there: m n λ′ = m n λ + λ", "This is Rayleigh's rule, put into a formula. At the peak of the second color, its own extra path is m n λ′."],
    ["m n (λ′ − λ) = λ", "Take m n λ away on both sides."],
    ["Δλ / λ = 1 / (m n)", "Call the difference λ′ − λ by the name Δλ (delta lambda). Divide both sides by λ and by m n."],
    ["200 lines, first order: 1/200", "Try it near 500 nm. Two colors must differ by 500 ÷ 200 = 2.5 nm, or they melt into one."],
  ], "In words: the smallest share by which two wavelengths may differ is one divided by the order times the number of lines. It does not depend on the spacing."),
  graph("Split the yellow of a street lamp", "Sodium lamps give two yellows, 589.0 and 589.6 nm. Find how many lines must be lit to see two peaks. Then try a higher order.", "sodium", "With 300 lines in the first order there is one lump. Near 1,000 lines the two just come apart, since 589 ÷ 0.6 is about 980. In the second order about 500 lines do the same job."),
  number("A grating has 5,000 lines lit. In the second order, what is the smallest difference between two wavelengths near 500 nm that it can show?", 0.05, "nm", "Δλ = λ / (m n).", "m n = 2 × 5,000 = 10,000, and 500 ÷ 10,000 = 0.05 nm."),
  read("The same rule, told with time", "Why should the product m n matter, and nothing else? Because m n wavelengths is how much longer the longest path through the grating is than the shortest.", "Light needs a time T for that extra path. Two waves reach your eye together, one over the first line and one over the last. The one with the longer path set out earlier, by the time T. So the grating compares the wave with itself as it was a time T earlier.", "So telling two colors apart is a question about time. For how long must you follow two waves before you notice that one is a bit quicker?"),
  work("How long must you compare?", ["Take two waves whose frequencies differ by a small amount Δf. Start them in step.",
    { kind: "waves", rows: [{ label: "slow", waves: 8 }, { label: "quick", waves: 9 }], also: [
      { line: [[5, 0.95], [5, -3]], dash: true, tone: "quiet", name: "middle" }, { text: "out of step", at: [5, -3.35], name: "middle" }, { line: [[10, 0.95], [10, -3]], dash: true, tone: "quiet", name: "end" }, { span: [[0, -4.1], [10, -4.1]], label: "T = 1/Δf", side: "below", name: "T" },
    ], rough: "Only 8 and 9 cycles are drawn, so that you can count them.", alt: "Two waves, one below the other, that start in step. In the same time T the slow one makes 8 cycles and the quick one 9. In the middle they are out of step: one goes up while the other goes down. At the end they are in step again." }], [
    ["100 and 102 cycles in a second: after ½ s it is 50 and 51", "Here Δf is 2. After half a second the quicker one has gained exactly one full cycle on the other. In between it was out of step, as in the middle of the sketch, so now you know that they differ.", point("row0", "row1", "middle", "end")],
    ["After a time 1/Δf one has gained a full cycle", "It gains Δf cycles in each second. To gain one, it needs 1/Δf seconds. If you compare over a much shorter time, you cannot notice the difference.", point("+T", "end")],
    ["Δf = 1/T", "So with the time T for comparing, this is the smallest difference you can see.", "You can compare for a time T. How small a difference in frequency can you still notice?"],
    ["The grating: T = m n λ/c", "Is it the rule we had before? The extra path is m n λ, and light covers it at the speed c."],
    ["This is m n cycles, so 1/T = f/(m n)", "One wavelength of path takes one cycle, and a cycle lasts 1/f. So 1/T is the frequency divided by m n."],
    ["Δf/f = 1/(m n)", "Divide by f, and there is the rule for the grating. (λ f = c, so one percent more in frequency is one percent less in wavelength. The two shares are the same.)"],
  ], "In words: the smallest difference in frequency you can see is one divided by the time over which you compare. This form holds for every such instrument, whether it is made of glass, wires or aerials. To know a frequency finely, you must listen for a long time."),
  number("Two flutes play nearly the same note, one at 440 Hz and one at 440.5 Hz. About how many seconds must you listen to be sure that they differ?", 2, "s", "The difference in frequency is 0.5 Hz, and Δf = 1/T.", "T = 1 ÷ 0.5 = 2 seconds. By then one flute is a full cycle ahead of the other. Hear only a tenth of a second, and the two waves have hardly begun to part. It is the same rule for flutes and for light."),
  read("One wide opening", "Push the slits closer and closer until they join into one wide opening of width L. Now light comes from every point of it. There are endlessly many tiny arrows, each turned by next to nothing from the last. The arrows become a smooth curve.",
    { kind: "pair", names: ["8 slits", "One opening"],
      alt: "Two pictures side by side. On the left eight arrows, laid tip to tail, make a chain with corners that curls to the left. On the right is a smooth curve of the same length and the same bend. In both an orange arrow goes from the start to the end.",
      left: { kind: "free", shows: "Eight arrows tip to tail that curl to the left, and their total", parts: [...upTo(8).map((i): Part => ({ arrow: [CHAIN[i], CHAIN[i + 1]], tone: "blue", name: "chain" })), { arrow: [CHAIN[0], CHAIN[8]], tone: "orange", weight: "thick", name: "total" }] },
      right: { kind: "free", shows: "A smooth curve that curls to the left, and an arrow from its start to its end", parts: [{ line: BOW, tone: "blue", name: "chain" }, { arrow: [BOW[0], BOW[BOW.length - 1]], tone: "orange", weight: "thick", name: "total" }] } }, "There is now only one strong beam, straight ahead. The other strong beams needed neighbors that differ by a whole wavelength. Here neighbors lie side by side, and their paths are practically equal in every direction.", "So we have one beam, and we ask: where is its edge?"),
  work("Cancel in pairs", ["The arrows close into a ring once more, and we could use that. But let us look at it in another way, without any arrows. Look off to one side, at an angle θ. The sketch shows the opening from above, and the ways to you from its two edges and from its middle.",
    TEN_STRIPS], [
    ["Extra path from edge to edge: L sin θ", "It is the small triangle again, with the width L as its long side.", point("+far", "+square", "L", "angle")],
    ["Choose θ so that this is one full wavelength", "Then the path from one edge is a full wavelength longer than from the other. And the path from the middle is half a wavelength longer.", point("far", "+whole", "+half")],
    ["Split the opening in two halves", "Think of ten narrow strips, 1 to 5 in the first half (blue) and 6 to 10 in the second (gold).", point(...upTo(10).map((i) => `strip${i + 1}`))],
    ["Strips 1 and 6 are half a wavelength apart, and so are 2 and 7", "From one to the other it is just half the width of the opening. So each point in the first half has a partner in the second half that is half a wavelength different. They cancel in pairs.", "Strip 1 is at the near edge. Which strip cancels it?", point("strip1", "strip6", "half")],
    ["sin θ = λ / L", "All of them have a partner, so nothing is left. This is the first darkness. We had L sin θ = λ, and now divide by L.", point("far", "whole", "L", "angle")],
  ], "In words: the beam spreads by the wavelength divided by the width. It is the rule for the long row again, with L for its length."),
  read("The narrower, the wider", "The narrower the opening, the wider the spread. An opening of 10 wavelengths has its dark edge at sin θ = 1/10, about 6° to the side. With 2 wavelengths it is sin θ = ½, and that is 30°. In the sketch the blue lines are crests, and at the orange lines it is dark.",
    WIDE_AND_NARROW,
    "If the opening is narrower than one wavelength, sin θ would have to be more than 1. There is no such angle, so there is no dark edge, and the wave goes everywhere.", "That is why you can hear someone around a corner but not see them. Voices have waves about a meter long, so behind an open door they spread everywhere. Light waves are two million times shorter and go practically straight.", "For a round opening the edge is at 1.22 λ/L, a bit farther out, because a disc is narrow at its sides and those parts count for less. (After the next graph there is a part that does the sum.)"),
  work("The brightness behind one opening", ["The formula for n sources also survives. We only have to let n grow without end. It was I = I₁ sin²(nφ/2) / sin²(φ/2)."], [
    ["nφ = Φ", "Call the whole turn from the first arrow to the last Φ (capital phi), in radians. However many arrows we cut the opening into, this whole turn stays the same."],
    ["Φ = 2π L sin θ/λ", "From edge to edge the extra path is L sin θ. Divide by λ to count it in wavelengths. Each wavelength is one full turn, 2π."],
    ["sin(φ/2) = φ/2 = Φ/(2n)", "With endless tiny arrows each φ is so small that its half and the sine of its half are the same number. And φ is the whole turn divided by n."],
    ["I = I₁ sin²(Φ/2) / (Φ/2n)²", "Put both into the formula. Above the line nφ has become Φ."],
    ["= n² I₁ × sin²(Φ/2) / (Φ/2)²", "Below the line there is a 1/n². Dividing by 1/n² is the same as multiplying by n². So the n goes up to join I₁."],
    ["I = I₀ sin²(Φ/2) / (Φ/2)²", "n² I₁ is the brightness straight ahead, where all n arrows agree. Call it I₀."],
    ["Dark at Φ = 2π, 4π, 6π and so on", "Then Φ/2 is π, 2π or 3π, half a turn or a multiple of it, and the sine is zero. The first is one full turn from edge to edge, just as with the pairs.", "At which Φ is it dark?"],
  ], "In between are the same faint side beams as before. The first has 1/22 of the brightness: at Φ = 3π the sine is −1 and its square is 1, and we divide by (3π/2)² = 4.7², about 22."),
  graph("Squeeze the light", "This is light spreading out behind one opening. Make the opening narrow and watch the beam.", "opening", "An opening 20 wavelengths wide gives a beam that reaches only about 3 degrees to each side. At 2 wavelengths it spreads to 30 degrees. At 1 wavelength it fills the whole space behind. Squeezing the light makes it spread."),
  read("Going deeper: where the 1.22 comes from",
    "(Steps called “Going deeper” work out in full what the others only use. You can pass them by.) A round opening should not differ much from a square one of the same width. But its first darkness lies farther out, at 1.22 λ/L in place of λ/L. Why? We cut both into strips and add up.",
    "Cut the opening into thin upright strips, side by side, and look off to one side. A strip to the right of the middle sends its wave a bit early, the strip just as far to the left a bit late. Their two arrows lean equally far to either side of the arrow from the middle. So the leaning cancels, and each strip counts with the cosine of its angle, the orange piece.",
    LEANING,
    "How large are these angles? From edge to edge the arrows turn by Φ = 2π L sin θ/λ. The middle lies halfway. So the edge is turned by Φ/2 from the middle, and a strip part of the way out by that part of Φ/2.",
    "Take five strips on each side, at 0.1, 0.3, 0.5, 0.7 and 0.9 of the way to the edge. The left side does the same as the right, so it is enough to add up one side."),
  work("Going deeper: five strips of a square opening", ["First a square opening, in the direction sin θ = λ/L. We know that it is dark there. Do our five strips know it too?",
    FIVE_ARROWS], [
    ["The edge is turned by 180°", "In this direction Φ is one full turn, 360°, and Φ/2 is half of it."],
    ["The five strips: 18°, 54°, 90°, 126° and 162°", "Take 0.1, 0.3, 0.5, 0.7 and 0.9 of 180°. In the sketch the arrow of the middle would point to the right.", point("strips")],
    ["Their cosines: 0.95, 0.59, 0, −0.59 and −0.95", "This is what each strip gives along the arrow of the middle, how far it reaches to the right. The outer ones (gold) are turned by more than 90°, so they point backward and count as minus.", point("+reach")],
    ["0.95 + 0.59 + 0 − 0.59 − 0.95 = 0", "In a square opening all strips are equally long, so all count the same. The outer strips cancel the inner ones.", "Add them up. What is left?", point("reach")],
  ], "They add up to nothing. This is the dark place we know."),
  work("Going deeper: five strips of a round opening", ["Now a round opening of the same width, in the same direction. (The dotted square in the sketch is the opening from before.) The angles are the same as before. But the strips are no longer equally long. Take half the width of the disc as 1.",
    DISC], [
    ["At the part u of the way out, a strip is √(1 − u²) of the middle one", "Pythagoras: the long side goes from the center to the rim and is 1. One short side is u, and the other (orange) is half the strip.", point("long", "u", "half")],
    ["Lengths: 0.99, 0.95, 0.87, 0.71 and 0.44", "For the first one, 1 − 0.1² is 0.99, and its root is 0.995. For the last one, 1 − 0.9² is 0.19, and its root is 0.44.", point("strips")],
    ["0.95 + 0.56 + 0 − 0.42 − 0.41 = 0.68", "Multiply each cosine by its length, and add. It is not dark there! The outer strips should cancel the inner ones, but they are too short for the job."],
    ["At 1.22 λ/L the angles are 22°, 66°, 110°, 154° and 198°", "So look farther to the side, where more of the strips point backward. The edge is now turned by 1.22 × 180°, about 220°, and the strips by their parts of it.", "The outer strips are too weak. Where must you look so that more of the strips help them?"],
    ["0.92 + 0.39 − 0.29 − 0.64 − 0.42 = −0.04", "The cosines of these angles, each times the length of its strip. Now three strips point backward, and not two."],
    ["Straight ahead: 0.99 + 0.95 + 0.87 + 0.71 + 0.44 = 3.96", "There every cosine is 1, so the lengths alone count. Compared with this, −0.04 is as good as dark."],
  ], "With more and thinner strips the dark place settles at 1.2197 λ/L."),
  read("Going deeper: what the 1.22 means", "No simple fraction hides behind this number. It is what a circle gives, as π is.", "And it says what a round lens costs you: the dark edge of its blur lies 22 percent farther out than with a square one of the same width."),
  read("Dishes that listen to the sky", "A dish aerial works like one wide opening, only backward. If it were sending, the wave would start at a point in front of the dish, the focus, go to the dish, and leave as a beam. When it listens, the wave takes the same paths the other way around. The paths are as long as before, and only their lengths count. So a dish hears best from the directions into which it would send best.",
    DISH,
    "Its curved shape makes all paths to the focus equal, for waves that come from straight ahead. In the sketch, follow the four ways from the dotted crest down to the dish and up to the focus. The outer ones go down less far, and then have farther to go to the focus. So they all arrive in step. For waves from a little to the side, the paths to the two edges differ, and when they differ by a whole wavelength the sum is nothing. That is the ring of arrows again.", "So a dish of width L cannot aim more sharply than about λ/L, counted in radians. For so small an angle the sine and the angle are the same number."),
  read("Quieter sides", "The faint side beams are a nuisance, because they pick up noise from the ground. Engineers often make the edges of a dish count less than the middle.",
    TWO_CHAINS, "Think of the chain. It now begins and ends with very short arrows. So when it curls up, its loose ends lie in tiny curls close together, and not much is left between them. In the sketch both chains have the same length, and each is shown in its first faint side beam. After one full turn the arrows are gold. The orange arrow is what is left. The main beam gets a little wider, because the outer parts hardly help any more. But the faint side beams become much fainter."),
  read("Many small dishes in a row", "And if no one can build a dish as wide as you need? Set many small ones in a long row, with gaps between them. The row works like a grating. Its beams are as thin as the whole row allows, but there are several of them.", "Say the dishes stand 20 m apart in a row of 1,000 m, and the waves are 0.2 m long. Each beam ends at 0.2 ÷ 1,000 = 0.0002 radians, about a hundredth of a degree. But the next strong beam is where neighbors differ by one wavelength, at 0.2 ÷ 20 = 0.01 radians, about half a degree. So the astronomers have to find out through which beam a signal came."),
  number("A radio telescope is 100 m wide and listens to waves 0.21 m long, sent out by hydrogen. About how many degrees is it from the middle of its beam to the edge? Use λ/L, and 57.3 degrees for one radian.", 0.12, "°", "For small angles, sin θ is the angle in radians. Work out 0.21 ÷ 100, then multiply by 57.3.", "0.0021 × 57.3 = 0.12 degrees, about a quarter of the Moon's width. To do better, astronomers link dishes on different continents. Then L is almost the size of the Earth, though the picture must be pieced together from only a few points of that giant dish."),
  ask("Can a perfect ordinary microscope, using visible light, show you the separate atoms in a piece of metal?", 2, [["Yes, with enough magnification", "Magnifying a blur only gives you a bigger blur."], ["Yes, if the light is bright enough", "Brightness does not make the wave any finer."], ["No, light waves are thousands of times too long", "Right. An ordinary microscope cannot show details much smaller than about half the wave it uses. Newer ones do better with glowing molecules. They let a few shine at a time and find the middle of each blur. Rows of atoms are pictured with electrons, which make far shorter waves, or felt with a very fine needle."]]),
  read("Colors without paint", "A soap bubble is made of clear water, yet it shines in pink and green. Where do the colors come from?",
    FILM,
    "Light bounces off its front, and a little also bounces off its back. So two waves come back to your eye. The second wave travels through the film twice, there and back, so it is late. How late depends on the thickness of the film. (The light in the sketch comes at a slant only so that you can tell the two waves apart.)", "The rest you know. Some colors come back in step and others cancel. White light from which one color is missing no longer looks white. And where the film is thicker, it is a different color that wins."),
  work("How late is the second wave?", ["Call the thickness of the film t. Light goes n times slower in it, where n is now the refractive index, 1.33 for soapy water, and no longer the number of sources. How many wavelengths is the second wave behind?",
    PACKED], [
    ["Extra path: 2 t", "Once through the film and once back.", point("+path")],
    ["A wavelength in the film is λ/n", "The light makes as many cycles in a second as outside. But in each cycle it gets only 1/n as far. So its waves are packed closer together.", point("film", "+short wave")],
    ["2 t ÷ (λ/n) = 2 n t/λ", "So many of these short waves fit into the extra path.", "How many wavelengths lie in the extra path?", point("path", "short wave")],
    ["So the extra path counts as 2 n t", "It is as if the light had gone 2 n t in air, where each wave is λ long. Both orange pieces are the same part of a wave.", point("path", "+air", "+same")],
    ["t = 100 nm: 2 × 1.33 × 100 = 266 nm", "Try it. A film of 100 nm is about five hundred times thinner than a hair. Still, for green light of 532 nm it makes half a wavelength of extra path, as in the sketch.", point("path", "same")],
  ], "So far, so good. But which colors cancel now? That needs one more fact, and a film that is almost gone will tell it to us."),
  read("The film that turns black", "Now let the film get very thin. The extra path goes to nothing, so you might expect all colors in step and a bright film. Try it with a ring dipped in soapy water, held upright. The top drains, gets thinner and turns black!",
    FLIP,
    "Why? The reflection where light goes from air into water comes back upside down: where a crest arrives, a trough goes back. The one where it goes from water into air, on the right of the sketch, does not turn over. So with no extra path the two waves are opposite and cancel. The black film is proof of that flip.", "The rule is that light comes back upside down when it bounces off a material in which it would go slower. The lesson on polarization shows where it comes from.", "So here everything is the other way around. A color cancels when its extra path is 0, 1 or 2 whole wavelengths. It comes back strongest when the path is ½ or 1½, for then the path makes up for the flip. Oil on a wet road gets its colors in the same way."),
  graph("Paint with thickness", "The curves show how much of three colors comes back from a soap film, compared with the most possible. Read off 10, 100 and 200 nm.", "film", "At 10 nm nearly nothing comes back, and the film looks black. Near 100 nm all three are strong, and it looks white. At 200 nm green is missing while red and blue remain, so you see purple."),
  work("Why the film is purple at 200 nm", ["Let us check one of these with our rule. The film is 200 nm thick. With the flip, a whole wavelength of extra path means dark, and half a one means bright."], [
    ["2 n t = 2 × 1.33 × 200 = 532 nm", "This is the extra path, the same for every color."],
    ["Green: 532/550 = 0.97 wavelengths", "Nearly one whole wavelength. With the flip that means canceled, so green is missing.", "What does this do to green light of 550 nm?"],
    ["Red: 532/650 = 0.82 wavelengths", "That is already a good way from a whole one. So some of the red comes back."],
    ["Blue: 532/450 = 1.18 wavelengths", "Just as far away on the other side. So some of the blue comes back too."],
  ], "Red and blue without green is what we see as purple."),
  number("A camera lens has a thin coat with index 1.38, on glass with index 1.5. Now both reflections flip, so the flips do not matter. For green light of 552 nm to cancel, 2 n t must be half a wavelength. How thick is the coat, in nm?", 100, "nm", "2 × 1.38 × t = 552 ÷ 2.", "552 ÷ 2 = 276, and 276 ÷ 2.76 = 100 nm. The two reflections are not equally strong, so they do not cancel completely. But only about a third of what bare glass throws back is left, and the rest goes through the lens. Red and blue are canceled less well than green, so a coated lens has a faint purple shine."),
  read("X-rays and crystals", "A crystal is a grating in three dimensions. Its atoms sit in regular layers, a few tenths of a nanometer apart. Visible light is far too long to notice. You saw it with the mirror: when the spacing is much less than half a wave, no side beams are possible. But X-rays are about as short as the spacing itself.", "Let X-rays graze a stack of layers a distance d apart. Most of the rays pass through each layer, and a little is thrown back. Each layer alone acts as a weak mirror, so the rays leave at the same angle. But there are very many layers, one below the other, and each sends back its own wave. When are they all in step?"),
  work("When do all the layers agree?", ["The sketch shows two layers, one a distance d below the other. A ray comes in from the left at an angle θ, measured from the layers this time and not from the upright line, and leaves to the right at the same angle. A second ray beside it goes down to the lower layer, straight below, and comes back from there.",
    { kind: "layers", angle: 30, rows: 2 }], [
    ["From the upper atom, draw a line square to the second ray", "Up to this line both rays have gone equally far. What the second ray still has to go down to the lower atom is extra.", point("+square0")],
    ["The extra piece on the way in: d sin θ", "It is the small triangle again, with d as its long side. The line d is square to the layers, and the line you drew is square to the ray. So the angle between the two is the angle between layer and ray, θ. The extra piece lies opposite to it.", point("+extra0", "gap", "angle", "square0", "+lean")],
    ["The same again on the way out: d sin θ", "The ray leaves at the same angle, so the picture is its own mirror image.", "And on the way up again?", point("+extra1", "+square1")],
    ["2 d sin θ = m λ", "Together that is 2 d sin θ. All layers agree when this is a whole number of wavelengths.", point("extra")],
    ["d = 0.2 nm and λ = 0.2 nm: sin θ = ½, so θ = 30°", "Try it with m = 1. Then sin θ is 0.2 ÷ 0.4. X-rays as long as the spacing come out at 30° to the layers. The sketch is drawn with this angle.", point("angle", "gap", "extra")],
  ], "In words: twice the layer spacing times the sine of the angle is a whole number of wavelengths."),
  read("Spots in the dark", "At any other angle each layer is a little out of step with the one above. With millions of layers even a tiny lag closes the ring of arrows, again and again. Then the millions of layers cancel each other. So you get sharp spots and darkness between them.", "Max von Laue's team saw such spots in 1912. It showed at one stroke that X-rays are waves and that crystals are rows of atoms.", "The angles of the spots give the spacing of the layers. Their brightness tells how the atoms are arranged inside each repeating block, as the shape of the grooves does in a grating. X-ray pictures of this kind, made by Rosalind Franklin and Raymond Gosling, gave the key to the shape of DNA in 1953."),
  number("X-rays 0.154 nm long fall on a crystal of table salt. The first strong spot from its layers comes at sin θ = 0.273, about 16 degrees. How far apart are the layers, in nm?", 0.282, "nm", "2 d sin θ = m λ, with m = 1. Solve for d.", "d = 0.154 ÷ (2 × 0.273) = 0.282 nm. You have measured the distance between layers of atoms with nothing but an angle."),
  work("What a hole does", ["We have treated slits and openings as if they were full of little sources. But there is nothing in a hole! Why does it work?", "Start with a solid screen. Light falls on it and shakes its charges, and they send out waves of their own. Behind the screen both are there, the arriving light and the waves of the screen. Fields add. The sketch lays the waves at one spot behind the screen tip to tail, as arrows.",
    { kind: "pair", names: ["Solid screen", "With the hole"],
      left: { kind: "arrows", chain: true, arrows: [{ label: "light", to: [3, 0] }, { label: "rest", to: [-2.2, 1.7] }, { label: "piece", tone: "purple", to: [-0.8, -1.7] }] },
      right: { kind: "arrows", chain: true, arrows: [{ label: "light", to: [3, 0] }, { label: "rest", to: [-2.2, 1.7] }], sum: "hole" } }], [
    ["Light + solid screen = 0", "The light behind a solid screen is zero. The arriving light has not been swallowed by some wall that waves cannot pass. It is there, but the shaken charges in the screen send waves that exactly cancel it. So the arrows close into a ring.", point("left.light", "left.rest", "left.piece")],
    ["Light + rest of the screen + piece = 0", "Mark the piece that you are going to cut out. The waves of the screen are those of the piece and those of the rest.", point("left.rest", "left.piece")],
    ["Cut the piece out: light + rest of the screen", "Its charges no longer do their share of the canceling. This is what now arrives behind the hole.", "Which of the three are left when the piece is gone?", point("+right.light", "+right.rest")],
    ["Light + rest of the screen = −piece", "The three made zero. So the first two together are the opposite of the third. What comes through is just what that missing piece used to cancel. Compare the purple and the orange arrow.", point("left.piece", "+right.sum")],
    ["The minus sign changes no brightness", "It turns the wave over, crest for trough. The square is the same."],
  ], "The hole acts as if it were itself full of little sources. Charges near the rim behave a bit differently once their neighbors are gone, so this is not exact. It is a very good approximation when the hole is much larger than a wavelength."),
  ask("Light from far away falls on a wall. Bring in a large board with a straight edge, so that it covers exactly half of the beam. Now look at the spot on the wall right behind the edge. How bright is it there, compared with before?", 1, [["Half as bright, since half of the light is blocked", "It is natural to cut the light in half. But the waves add first and are squared after. It is the field that is cut in half."], ["A quarter as bright", "Right. The covered half and the open half are mirror images, so each gave half of the field at that spot. Half the field means a quarter of the light."], ["Dark, because the shadow begins there", "It would be, if light went only in straight lines. But every point of the open half sends its wave to that spot too."]]),
  read("The edge of a shadow", "So a razor blade does not cast a perfectly sharp shadow. Right behind its edge there is still a quarter of the light. What happens on the two sides of that line?",
    RAZOR,
    "Go into the shadow and the light fades smoothly. Go the other way and it does something odd. It rises above full brightness, then swings up and down in finer and finer bands. In the sketch the orange curve shows it: the farther to the right, the brighter. The dotted line beside it is full light.", "If the wall is a distance b away, the bands have a width of about √(λ b). (Why a root? We shall see in a moment.) For green light and a wall 1 m away that is the root of 0.0000005 m × 1 m, which is 0.0007 m, about 0.7 mm.", "In sunshine you will not find them. The Sun is so wide in the sky that each part of it makes its own bands in a slightly different place, and they blur into a soft edge. The Sun is half a degree wide. On a wall 1 m away this smears every line over 9 mm, and the bands are less than 1 mm wide. You need a small, faraway lamp or a laser."),
  graph("Look closely at a shadow", "Light from far away passes a straight edge at 0 and falls on a wall. Full light is 1. Move the wall away, and change the color.", "shadow", "At the edge you always get exactly a quarter. The first bright band is about 37% brighter than full light. Move the wall four times as far away, and the bands become twice as wide. Longer waves also make wider bands."),
  work("Which way is longer, and by how much?", ["The arrows explain it. Cut the open part of the beam into thin strips and give each strip an arrow. The strip straight across from your spot on the wall has the shortest path, b. We want the extra path for a strip a height h away from that one. In the sketch it is the orange piece.",
    ONE_STRIP], [
    ["(b + extra)² = b² + h²", "Pythagoras. The way from the strip to your spot is the long side. The short sides are the distance b to the wall and the height h.", point("long", "extra", "b", "h")],
    ["b² + 2b × extra + extra² = b² + h²", "Multiply out the square on the left."],
    ["2b × extra = h²", "Take away b² on both sides. The extra path is tiny compared with b, so its own square can be left out. For b = 1 m it is about a millionth of a meter, and its square is a millionth of that again."],
    ["The extra path is about h²/(2b)", "Divide by 2b. (You met this in the lesson on lenses.)", point("extra", "h")],
    ["Half a wavelength: h²/(2b) = λ/2, so h = √(λ b)", "Multiply by 2b and take the root. That is where the width of the bands comes from.", "At which height h is the extra path half a wavelength?"],
  ], "Within this height all strips work more or less together. Beyond it they begin to work against each other."),
  work("A chain that winds up", ["In the row of slits each arrow was turned by the same angle from the last. Behind an edge it is different, for a strip at the height h has the extra path h²/(2b). Take green light of 500 nm and a wall b = 1 m away. All strips are equally high, so all arrows are equally long. How far is each one turned? Let us look every half millimeter. The sketch lays the arrows tip to tail as we go, so many tiny ones that they look like a curve.",
    WINDING], [
    ["h = 0.5 mm: extra path 125 nm, a quarter of a wave", "0.0005² ÷ 2 is 0.000000125 m, and 125 is a quarter of 500. So this arrow is a quarter turn away from the first one. The first lies flat, and this one points straight up.", point("+part1")],
    ["h = 1 mm: 500 nm, one whole wave", "Twice the height, four times the extra path, for it grows as the square of h. So this half millimeter adds ¾ of a turn.", point("+part2")],
    ["h = 1.5 mm: 1,125 nm, 2¼ waves", "And this half millimeter adds 1¼ turns.", point("+part3")],
    ["h = 2 mm: 2,000 nm, 4 waves", "And this one adds 1¾ turns. So the arrows turn slowly at first and then faster and faster.", "Three times as high makes nine times as long. And four times as high?", point("+part4")],
    ["Lay them tip to tail: a coil", "Where the arrows turn slowly, the chain is nearly straight. Where they turn faster, it runs in smaller and smaller circles, and it winds up toward one point.", point("part1", "part2", "part3", "part4", "+rest")],
    ["The other side does the same: an S with curled tips", "There are strips above and below the one straight across. Lay the chain from the lowest strip to the highest. It comes out of one coil, runs nearly straight through the middle, and winds up into the other.", point("+other", "part1", "part2", "part3", "part4", "rest")],
  ], "With nothing covered, full light is the line from the center of one coil to the center of the other. The curve is called Cornu's spiral."),
  read("Bring in the edge", "Now bring in the edge. It covers some of the strips, and their part of the chain is gone. The middle of the chain always belongs to the strip straight across from you. So when you move along the wall, the edge cuts the chain at another place. In the sketch the dots are three such places. The sum is an arrow that always goes from the center of the lower coil to the cut.",
    CUT,
    "At the edge of the shadow the edge is straight across from you. One side is covered and the other is open. So you have exactly half the chain, from the middle to the center of one coil: the orange arrow. That is half the length of the dotted line for full light, and so a quarter of the light.", "Deeper in the shadow even more is gone, as at the purple dot. The strip straight across from you is covered, and only the inside of one coil remains. The line gets smoothly shorter.", "On the lit side, as at the gold dot, you keep the middle and part of the second coil. Uncover more, and the loose end runs around and around that coil. The line gets longer, shorter, longer again, by less each time. Those are the bright and dark bands."),
  { kind: "try", title: "Where the bands come from", body: ["Walk along the spiral in the picture, with green light and a wall 1 m away. The white part of the spiral is what the open strips add up to. The orange arrow is their sum.", "Start in the shadow and go slowly into the light. Where is the orange arrow longest? The button “Equal turns” brings back the chain from the start of this lesson, in which every arrow is turned by the same angle."],
    demo: { widget: "arrowspiral" },
    saw: "In the shadow the arrow turns around but only gets smoothly longer. At the edge it is exactly half as long as for full light, so the light is a quarter. It is longest about 0.61 mm into the light, where the brightness is 1.37. After that the loose end runs around the second coil, and the light falls and rises, by less each time. The strip at the bottom shows the same bands on the wall. With equal turns the chain does not wind into a coil. It goes around one circle, again and again." },
  ask("In 1818 Augustin Fresnel explained diffraction by adding waves from every point. The mathematician Siméon Poisson objected: then a round disc should have a bright spot in the middle of its shadow, which is absurd. What happened?", 1, [["Fresnel had to correct his theory", "Many expected so. But nobody had looked carefully enough yet."], ["Arago tried it, and the spot was there", "Right. All points on the rim are equally far from the center of the shadow, so their waves arrive in step. An objection turned into one of the best proofs that light is a wave."], ["The spot was only light shining through the disc", "The disc was solid. The light came around the rim."]]),
  read("A whole sheet of shaking charges", "One more sum, which we need to understand glass. When light goes through a pane, it shakes the charges in it, slice by slice, and every slice sends out waves of its own. So we must know what one such slice does.", "Fill a very large flat sheet with charges, η (eta) of them on each square meter, each with charge q. Shake them all together, back and forth along the sheet. What is the field at a distance z in front?", "For one charge we have the law from the lesson “Shaking charges make light”. Its field is −q a/(4πε₀ c² r), where a is its acceleration when the news set out. So we have to add up the fields of all the charges. The trouble is that they are at different distances r. The way out: take together all those that are equally far from you. They stand on a ring."),
  work("Cut the sheet into rings", ["Cut the sheet into thin rings around the point nearest to you. How many charges are on one ring? Its radius is ρ (rho), and its distance from you is r. In the sketch the sheet lies flat, you are the dot above it, and one ring is orange.",
    { kind: "rings", high: 3, out: 4, labels: { height: "z", radius: "ρ", slanted: "", ring: "Δρ" }, also: [{ text: "r", at: [0.95, 0, 1.85], tone: "gold", name: "slanted" }],
      alt: "A flat sheet cut into rings, and you at the height z above its middle. One ring is colored. Its radius is ρ and its width is Δρ. The height z, the radius ρ and the slanted way r from you to the ring make a right-angled triangle." }], [
    ["r² = z² + ρ²", "Pythagoras: you go z straight to the sheet, then ρ along it.", point("height", "radius", "slanted")],
    ["Step outward: 4 × 0.01 = 5 × 0.008", "First with numbers: z = 3, ρ = 4 and r = 5. Let ρ grow by 0.01. Then 4.01² is 16.08, so the square has grown by 0.08, and that is 2 × 4 × 0.01. The square of r must grow by just as much, because z does not change. For that r grows by 0.008, since 2 × 5 × 0.008 is 0.08 too.", point("height", "radius", "slanted")],
    ["2ρ Δρ = 2r Δr", "The same for any ring. ρ grows by Δρ and r by Δr. For a small step, the square of a number grows by twice the number times the step.", "ρ² and r² grow by the same amount. How do you write that with Δρ and Δr?", point("radius", "slanted", "ring")],
    ["Area of the ring = 2πρ Δρ", "Cut the thin ring open and lay it out straight. It is a strip with the length 2πρ and the width Δρ.", point("ring", "radius")],
    ["= 2πr Δr", "Because ρ Δρ and r Δr are the same."],
    ["Charges on the ring: η × 2πr Δr", "There are η of them on each square meter.", point("ring")],
  ], "So the ring is told by r alone, and we no longer need ρ."),
  read("What one ring sends you", "The sheet is cut into rings. A ring at the distance r from you, as wide as Δr, holds η × 2πr Δr charges. Let them all send. They are equally far from you, so their news is equally old, and they all count with the same acceleration a. (We act here as if you saw each of them shake fully sideways. Far rings are seen at a slant, and we come back to that.)", "One charge sends you −q a/(4πε₀ c² r). Multiply by the number of charges on the ring:", "η × 2πr Δr × (−q a)/(4πε₀ c² r)", "Look for the r. There is one above the line and one below, so r cancels exactly! Farther rings have more charges, but each one is weaker by the same factor. And 2π over 4π is ½. So every ring gives you", "−(η q/2ε₀c²) × a Δr", "A far ring is worth as much as a near one. All that differs is the time from which its news comes."),
  work("Adding up the past", ["Now add up all the rings. Each gives −(η q/2ε₀c²) × a Δr, but the acceleration a is a different one for each ring, because the news from far out is older. In the sketch you see the sheet from the side, cut into three rings.",
    OLD_NEWS], [
    ["A ring farther out by Δr: earlier by Δt = Δr/c", "Its news has the longer way, so it had to set out earlier.", point("ring1", "ring2", "ring3")],
    ["The share of a ring: −(η q/2ε₀c) × a Δt", "So we can write c Δt in place of Δr. One c cancels."],
    ["a Δt = change of the velocity", "An acceleration says how much velocity is gained each second. So an acceleration times a short time is just the change of velocity in that time.", "What is an acceleration times a short time?"],
    ["All the changes: 3 + 2 − 1 = 4", "Say the charges start from rest. They gain 3, then 2 more, and then lose 1. Now they go at 4. All the changes together are the velocity itself. The farthest ring still shows the first change, and the nearest one the last.", point("ring1", "ring2", "ring3", "+changes")],
    ["From long ago until t − z/c", "The nearest point of the sheet shows you the time t − z/c, and the rings beyond it show you all the moments before. So you are adding up every change of velocity, from long ago, when the charges were at rest, until t − z/c."],
    ["E = −(η q / 2ε₀c) × (velocity of the charges at the time t − z/c)", "So the sum over all rings is the velocity at that moment, with the fixed numbers in front."],
  ], "We have added up endlessly many rings, and the answer is a single velocity."),
  read("A flat wave", "In words: the field follows the velocity of the charges, not their acceleration, and it comes late by the travel time z/c. For one charge it was the acceleration. The adding has made the difference.", "Look for the distance in this law. There is no r under the line any more, and no z. The distance z changes only the delay. Such a wave does not spread out, so it does not get weaker. It is called a flat wave, because all points at the same distance from the sheet get the same field at the same moment. In the sketch a thinner crest is a weaker one.",
    FLAT, "We have ignored that the far rings are seen at a slant. The next steps do that part with care, and for a sheet without end the answer stays the same."),
  read("Going deeper: the rings seen at a slant",
    "The far rings should make you uneasy. A charge far out in the sheet shakes partly toward you, and that part sends no light. Also, we used only the radiation. The law in the lesson “Shaking charges make light” has two more parts. They fade faster, but far rings have very many charges. So let us do it all, with every ring and all three parts. Here is the whole law again. The arrow e has length 1 and points from you to the charge:",
    "E = −q/(4πε₀) × [ e/r² + (r/c) × (rate of change of e/r²) + (1/c²) × (second rate of change of e) ]",
    "(While the charges rest, they stand evenly around each ring and their parts along the sheet cancel. So we need to count only what changes.)",
    "The plan: first we see how e changes when a charge moves, on average around a ring. Then the same for e/r². Then we put both into the law. And last we add up the rings."),
  work("Going deeper: how the arrow e changes", ["Draw two lines on the sheet, X and Y, square to each other. They cross at the point nearest to you. The charges shake along the X line. Let a charge at (X, Y) move by a small distance x along it. By how much does the part of e along that line change? (In the other directions the changes on opposite sides of the ring cancel.)",
    STEP], [
    ["The arrow e has the part X/r along that line", "The way from you to the charge is r long, and X of it goes along the X line. The arrow e is this way, made 1 long. So divide by r.", point("e", "r", "X")],
    ["The charge moves: the top grows by x", "So X/r grows by x/r.", point("x", "X")],
    ["But r grows as well, by x X/r", "Of the small step x, only the share X/r leads away from you.", point("x", "r")],
    ["That takes away x X²/r³", "The slope of 1/r is −1/r². So X/r falls by X/r² for each unit that r grows."],
    ["Together the part changes by (x/r)(1 − X²/r²)", "Take x/r out in front of both pieces."],
    ["Around a ring X² is on average half of ρ²", "X² and Y² add up to ρ², and a ring does not favor one of them over the other.", "X² + Y² = ρ². What is X² on average, all around the ring?", point("ring", "X", "Y")],
    ["1 − ½ρ²/r² = 1 − ½(1 − z²/r²) = ½(1 + z²/r²)", "Put in ρ² = r² − z². So the average is ½(1 + z²/r²) x/r."],
  ], "In words: a full share right in front of you, where r = z, but only half of it far out."),
  work("Going deeper: the same for e/r²", ["In the same way e/r² has the part X/r³. The charge moves by x along the X line again."], [
    ["The top grows by x: x/r³", "As before, with r³ in place of r."],
    ["r grows by x X/r, and that takes away 3x X²/r⁵", "A small share more in r counts three times in r³. So the slope of 1/r³ is −3/r⁴. Multiply it by X and by the growth x X/r."],
    ["It changes by (x/r³)(1 − 3X²/r²)", "Take x/r³ out in front."],
    ["1 − (3/2)(1 − z²/r²) = ½(3z²/r² − 1)", "On average X²/r² is ½(1 − z²/r²), as we just found. One minus 3/2 is −½, and 3z²/(2r²) comes on top. So the average is ½(3z²/r² − 1) x/r³."],
  ], "In front of you, where r = z, this is a full share again. Far out it is −½: there the growing distance takes away more than the step brings."),
  read("Going deeper: two averages in hand", "So when the charges take a small step x along the X line, the parts along this line change by these amounts, on average around a ring. First e, then e/r²:", "½(1 + z²/r²) x/r", "½(3z²/r² − 1) x/r³", "The law also asks for the rate at which e/r² changes, and for e it asks for the second rate, the rate of the rate. But what can change here in the course of time? Here z and r tell where the ring of charges is at rest, and that stays the same. Only x goes back and forth. Its rate of change is the velocity v of the charges, and its second rate is their acceleration a. So for a rate we write v in place of x, and for a second rate a, all taken when the news set out."),
  work("Going deeper: one ring with all three parts", ["Put both into the law and multiply by the charges on the ring, η × 2πr Δr."], [
    ["First part: ½(3z²/r² − 1) x/r³", "This is e/r² itself, as far as it has changed."],
    ["Second part: (r/c) × ½(3z²/r² − 1) v/r³", "It asks for the rate of change of e/r². So x turns into v."],
    ["Third part: (1/c²) × ½(1 + z²/r²) a/r", "It asks for the second rate of change of e. So x turns into a."],
    ["In front: −(η q/2ε₀) × r Δr", "The number −q/(4πε₀) times the charges, η × 2πr Δr. As before, 2π over 4π is ½. This time an r is left over."],
    ["½(1 + z²/r²) a/c² + ½(3z²/r² − 1)(v/(c r) + x/r²)", "Multiply this r into the three parts. It turns a/r into a, v/r² into v/r, and x/r³ into x/r². The last two have the same factor, so they share a bracket.", "Now multiply each part by the r that is left over. What does the sum look like?"],
  ], "Then a ring gives you −(η q/2ε₀) × Δr, times this long line. In the main lesson we had only a/c² here. For a single ring the two do not agree."),
  read("Going deeper: a sum that comes to nothing", "The final answer can still be the same, if the differences cancel when all the rings are added up. When does that happen? Suppose the difference on each ring is the change of some quantity W from this ring to the next. Then all of them together are the last value of W minus the first, and both of these may well be zero.", "What could W be? Take a/c² away from the long line. Then ½(1 + z²/r²) − 1 is left in front of a/c², and that is −½(1 − z²/r²). Now, from ring to ring the news gets older by Δr/c, so v falls by a Δr/c. A piece ½(1 − z²/r²) v/c in W would bring just this. In the same way x falls by v Δr/c, so a piece with x brings one with v. That makes us guess:", "W = ½(1 − z²/r²)(v/c + x/r)", "We read it off from one piece of the long line. Whether the others fit too, we have to test."),
  work("Going deeper: how W changes", ["Go from one ring to the next and watch what each part of W = ½(1 − z²/r²)(v/c + x/r) does. We hope to find the long line, minus a/c²."], [
    ["The first bracket grows by 2z²/r³ × Δr", "We go out by Δr. The slope of 1/r² is −2/r³, and there is a minus sign in front of z²/r²."],
    ["v/c falls by a Δr/c²", "The news gets older by Δr/c, so v falls by a Δr/c. Divide by c."],
    ["x/r falls by v Δr/(c r) and by x Δr/r²", "For the same reason x falls by v Δr/c. And 1/r falls by Δr/r²."],
    ["(z²/r³)(v/c + x/r) − ½(1 − z²/r²)(a/c² + v/(c r) + x/r²)", "Put these four changes together. First the change of the first bracket times the second one, then the first bracket times the change of the second. (The ½ of W makes z²/r³ out of 2z²/r³.) All of it is multiplied by Δr."],
    ["In front of v/(c r) + x/r²: z²/r² − ½(1 − z²/r²) = ½(3z²/r² − 1)", "Now collect. In the first piece, move one 1/r from the front into the bracket. Then it is z²/r² times (v/(c r) + x/r²). So this bracket stands in both pieces, and we add what is in front of it."],
    ["In front of a/c²: −½(1 − z²/r²) = ½(1 + z²/r²) − 1", "This is the piece from which we guessed."],
    ["W changes by Δr × (our long line − a/c²)", "Compare with the long line. Both factors are the same as there, except for the −1 in front of a/c².", "Lay this beside the long line of the ring. What is different?"],
  ], "The guess was right, to the last piece. So each ring gives what we had before, and on top of it the change of W."),
  read("Going deeper: the books balance", "Now add up the rings. The first piece, a/c² for each ring, is the sum from the main lesson, and it gives the velocity. What do the changes of W give?", "All the changes together are the last value minus the first. On the first ring r = z, so the bracket 1 − z²/r² in W is zero. From the last ring you get news from before the shaking began, and there v and x are zero. So W adds nothing.", "What the far rings lose by their slant, the other two parts of the law give back exactly. The result E = −(η q/2ε₀c) × velocity is right at every distance, near or far."),
  ask("You move twice as far from a very large sheet of shaking charges. The sheet still looks huge from there. What happens to the size of the field?", 2, [["It is a quarter as strong", "That is the ordinary field of a single charge at rest."], ["It is half as strong", "That is the radiation from a single charge. A sheet has more and more charges to offer as you step back."], ["It stays the same, only later", "Right. This is a flat wave, moving on without spreading out. Once you are so far away that the sheet looks small, it does start to fade."]]),
], [
  "Diffraction is interference of many waves: arrows laid tip to tail.",
  "n equal sources give I = I₁ sin²(nφ/2) / sin²(φ/2). More sources make sharper beams.",
  "A grating sends each color where d sin θ = m λ, and tells colors apart down to Δλ/λ = 1/(m n). In general, to see a difference Δf in frequency you must compare for a time 1/Δf.",
  "An opening of width L spreads light by about λ/L. This limits every telescope and microscope.",
  "Two reflections color a soap film, and layers of atoms reflect X-rays where 2 d sin θ = m λ.",
  "At the edge of a shadow the light is a quarter, with fine bands beside it.",
  "A large sheet of shaking charges makes a flat wave that follows their velocity and does not fade. In the next lesson that sheet is a slice of glass.",
]);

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
  alt: "Two pictures of the same two lines, a distance d apart on a level table. On the way in the light comes down from the upper left, at the angle θ in from the upright. A dotted line from the left one, at right angles to the rays, cuts off the extra path to the right one: d sin θ in. On the way out the light leaves to the upper right, at the larger angle θ out. Now the left one has the extra path, d sin θ out.",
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
  kind: "free", shows: "Five equal arrows that start at one point, turned against the arrow of the middle, which points to the right. Dotted lines drop from their tips to the horizontal line",
  alt: "Five equal arrows from one point. They are turned by 18, 54, 90, 126 and 162 degrees from a horizontal line to the right. Dotted lines drop from their tips to this line. The first two reach 0.95 and 0.59 to the right, the third reaches 0, and the last two reach 0.59 and 0.95 to the left.",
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
  alt: "Strips on the left, one above the other, and a wall on the right, a distance b away. A horizontal line of the length b goes from one strip to a spot on the wall. A slanted line goes to the same spot from a strip that is higher by h. It is longer than b, and the extra piece at its upper end is marked. The two lines and h make a right-angled triangle.",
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
  alt: "Two pictures side by side. On the left the crests around one charge are bows that grow and get thinner on their way to the right. On the right the crests of a large upright sheet are straight vertical lines. They are all equally long and equally thick.",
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

export const LESSON = lesson("diffraction", "Diffraction", "What happens when many waves add up?", "Learn diffraction step by step: gratings and spectra, the limits of telescopes, colors in soap films, X-rays in crystals and the edge of a shadow.", 134, [
  read("Many arrows in a row", "In the last lesson we added up the waves from a row of antennas, and found that a long row makes a thin beam. Now we'll let the row get really long: hundreds of fine slits with light coming through them, or a single wide window where every point sends light. When that many waves add up, people call it diffraction. It's a new word, but there's no new physics in it. We add up everything that arrives, exactly as before.", "The tool is the same too. Each wave is an arrow whose length is the height of the wave and whose direction is its timing, so a wave that arrives later has its arrow turned a little further. Put the arrows tip to tail, and the straight line from the beginning to the end is the total. That's the orange arrow in the drawing.",
    { kind: "arrows", row: { count: 5, turn: 20, label: "one wave" }, sum: "total" },
    "The easiest place to stand is straight in front of n equal sources. All the waves arrive in step there, so all the arrows point the same way and the total is n times as long as one of them. Since energy goes as the square of the height, the light is n² times as bright. Ten sources give you a wave 10 times as high and light 100 times as bright as one source would."),
  read("The chain curls up", "Now take a small step to the side. Each source is then slightly farther from you than its neighbor, so each wave arrives a little later than the one before it. If the sources are evenly spaced, the delay is the same every time, and every arrow is turned from the last one by the same small angle, φ (phi). The straight chain starts to curl.",
    { kind: "pair", names: ["4 arrows", "6 arrows"], alt: "On the left four equal arrows, each turned by 90 degrees from the one before, make a square. On the right six arrows, each turned by 60 degrees, make a ring of six sides. In both the last tip is back at the start. At one corner a dotted line shows the old direction, and the angle to the next arrow is marked.",
      left: { kind: "arrows", row: { count: 4, turn: 90 }, also: [{ line: ["p1", [1.75, 0]], dash: true, tone: "quiet", name: "turn" }, { angle: [[1.75, 0], "p1", "p2"], label: "90°", name: "turn" }] },
      right: { kind: "arrows", row: { count: 6, turn: 60 }, also: [{ line: ["p1", [1.75, 0]], dash: true, tone: "quiet", name: "turn" }, { angle: [[1.75, 0], "p1", "p2"], label: "60°", name: "turn" }] } },
    "If you keep moving to the side, the curling eventually brings the chain all the way around. Four arrows do that when each one is turned by 90°, because they make a square. Six arrows do it at 60°. Either way the last tip lands exactly where the first arrow began, so the total is zero, and you're standing in the dark.", "This happens when the n turns add up to one full turn, 360°. With a lot of sources each turn can be tiny. A thousand sources need only 0.36° each, so you barely have to leave the center of the beam before the light is gone."),
  graph("Add more slits", "Here is light going through a row of fine slits. Start with 2 slits and work your way up to 20, and watch where the bright directions are and how wide they are. The brightest point is always drawn as 1.", "grating", "The bright directions stay where they were, but they get very sharp. With many slits, even a small step away from the exact direction lets the chain close on itself, and the light collapses. All that's left between two bright beams is a few faint ones."),
  read("All corners on one circle", "So we know the total when the chain is straight and when it closes. To understand everything in between, like those faint beams, we need the total for any angle φ. In other words, how long is the orange arrow from one end of a curled chain to the other?",
    { kind: "arrows", row: { count: 4, turn: 30 }, circle: true, sum: "?", alt: "Four equal arrows laid tip to tail, each turned by the same angle φ from the one before. All corners lie on a dotted circle. A long arrow with a question mark goes from the start to the last tip. Two lines from the center of the circle to both ends of the third arrow make the same angle φ.", also: [
      { line: ["p1", [2.2, 0]], dash: true, tone: "quiet", name: "turn" }, { angle: [[2.2, 0], "p1", "p2"], label: "φ", name: "turn" },
      { line: "center p2", tone: "gold", weight: "thin", name: "spans" }, { line: "center p3", tone: "gold", weight: "thin", name: "spans" }, { angle: "p2 center p3", label: "φ", out: 1.35, name: "spans" },
    ] },
    "Think about walking this chain. You take a step, turn by φ, take another step of the same length, turn by φ again, and so on. Nothing ever changes from one step to the next, so your path bends by the same amount everywhere, and a path like that goes around a circle. All the corners of the chain lie on one circle, the dotted one in the drawing.", "We'll need one more thing. Suppose you stand at the center of that circle and look at the middle of one arrow, which lies straight across your line of sight. The next arrow is turned by φ, so to face that one squarely you also have to turn by φ. Seen from the center, then, every arrow takes up an angle φ, the same φ as the bend at each corner."),
  work("The formula for n sources", ["With the circle we can get an exact answer. Let s be its radius. Nobody told us what s is, but we'll use it anyway, because it drops out at the end.",
    TWO_TRIANGLES], [
    ["Center, corner, middle of the arrow: a right triangle", "Draw one line from the center to the end of an arrow and another to its middle. The second line meets the arrow at a right angle. The long side of this triangle is s, and the angle at the center is φ/2, because we're using only half of the arrow.", point("s", "middle", "angle", "+half")],
    ["Half the arrow = s sin(φ/2)", "Half the arrow is the side opposite the angle φ/2, and the sine tells us what fraction of the long side that is.", point("half", "s", "angle")],
    ["The whole arrow = 2s sin(φ/2)", "The other half is just as long.", point("arrow3", "half")],
    ["The total = 2s sin(nφ/2)", "The orange arrow also stretches from one point of the circle to another, so the same triangle works for it. It just takes up a bigger angle: n arrows at φ each make nφ.", "One arrow takes up the angle φ. What angle does the line from the start to the end of the chain take up?", point("+total", "+wide")],
    ["Total ÷ one arrow = sin(nφ/2) / sin(φ/2)", "What we want to know is how the total compares with a single wave, so divide. The 2s cancels, and we're rid of the radius we never knew.", point("total", "arrow0", "arrow1", "arrow2", "arrow3")],
    ["I = I₁ sin²(nφ/2) / sin²(φ/2)", "That was the height of the wave. Brightness goes as the square of the height, so square it. I₁ is the brightness you'd get from one source alone."],
  ], "The sine on top belongs to the whole chain and the one below belongs to a single arrow. Their squares tell you how many times brighter n sources are than one."),
  read("Test the formula twice", "Before we trust a new formula, let's see whether it knows what we already know.", "Straight ahead, φ goes to zero. For a very small angle in radians, the sine is practically equal to the angle itself, so the fraction becomes nφ/2 divided by φ/2, which is n. Square that and we have n² I₁, just as we found from the straight chain.", "Now try two sources that are a quarter of a cycle apart, so n = 2 and φ = 90°. Then sin² 90° = 1 on top and sin² 45° = 0.5 below, which makes the light 1 ÷ 0.5 = 2 times as bright as one source. That's what we got for two antennas in the last lesson.", "It passes both tests, and it works just as well for 20 slits or 20,000. So let's use it to see what happens beyond the first dark place."),
  work("The little beam beside the big one", ["The chain first closes at φ = 360°/n. If you go a bit farther to the side, φ keeps growing, so the chain has to curl more than once around. It can't stay closed, and some light comes back. How much?",
    ONE_AND_A_HALF], [
    ["The end runs past the start", "The end of the chain goes on around the circle, so there's a gap between start and end again, and that gap is the total.", point("ring", "+past")],
    ["After about one and a half turns it is right across the circle", "The chain has gone once around and then half around again, so its two ends are on opposite sides. No two points of a circle can be farther apart than that.", "When is the end as far away from the start as it can get?", point("ring", "past", "+again", "+across")],
    ["Length of the chain = 1.5π × that distance", "Now compare this gap with the chain itself. The gap is the diameter of the circle, and once around is π diameters, so one and a half times around is 1.5π, or about 4.7 of them.", point("+long", "across")],
    ["Height: 1/4.7 of the main beam", "In the main beam the same chain is stretched out straight and its full length counts. Here all we get is the distance across the circle.", point("long", "across")],
    ["Brightness: 1 ÷ 4.7² = 1/22", "Brightness goes as the square of the height, and 4.7² is about 22."],
  ], "So next to the strong beam there's a weak one with about 1/22 of its brightness. It's not exactly 1/22, because the circle shrinks a little as the chain curls tighter. Curl it to two full turns and it's dark again, and then comes an even fainter beam, and so on."),
  read("Dark places, little beams and big ones", "The little beams don't fade away forever, though. When φ reaches 360°, every arrow has been turned by a complete circle, which is the same as not being turned at all. The chain is straight again, and the strong beam is back at full strength.", "To find that direction, use what we learned about φ in the last lesson. For sources a distance d apart, φ is 360° × d sin θ/λ, plus any delay you add on purpose. Here θ is the angle from straight ahead and λ is the wavelength. With no added delay, φ reaches 360° when d sin θ is one whole wavelength.", FROM_BEAM_TO_BEAM,
    "Now the pattern from the slits makes sense. The graph shows the walk from one strong beam to the next, for six sources. You leave the big beam, hit the first dark place at 360°/n, pass a series of faint little beams with darkness between them, and arrive at the next big beam at 360°."),
  work("How thin is the big beam?", ["We've been describing the edge of the beam by the angle φ between two arrows. If you're out there with a detector, though, you want to know the direction θ. So let's find where the beam ends for n sources that all run in step.",
    WHOLE_ROW], [
    ["360° × d sin θ/λ = 360°/n", "The left side is φ for the direction θ. The right side is the φ that closes the chain for the first time."],
    ["n d sin θ = λ", "Cancel the 360° and multiply by n and λ. What we get on the left is the extra path from one end of the row to the other.", point("+λ", "row", "θ")],
    ["n d is the length of the whole row", "There are n sources spaced d apart. Strictly speaking there's one gap fewer than there are sources, but in a long row you'd never notice.", point("row")],
    ["10 wavelengths long: sin θ = 1/10, about 6 degrees", "With n d = 10 λ, the wavelength cancels, and the beam ends about 6 degrees to the side.", "A row is 10 wavelengths long. At which sin θ does its beam end?", point("θ")],
    ["100 wavelengths long: sin θ = 1/100, about 0.6 degrees", "Make the row ten times as long and the beam gets ten times as thin."],
  ], "This is worth remembering: a beam ends where the two ends of the row differ by one wavelength. The longer the row, the smaller the angle at which that happens."),
  read("Does the energy come out right?", "Something may be bothering you. How can n sources make light n² times as bright, when they only send out n times the energy?", "They can because the beam is so thin. One source sends its light in every direction. With n sources the strong beams are n² times as bright as that, but they fill only about 1/n of the directions. Take 100 sources. Their beams are 10,000 times as bright, squeezed into about a hundredth of the space, and 10,000 ÷ 100 = 100. So the energy comes out right. The sources don't make any extra light. They just send nearly all of it in a few directions."),
  number("Four equal sources stand in a row. In your direction each wave arrives 60° behind the one before. How bright is it, compared with one source alone? (sin 120° squared is 0.75, and sin 30° squared is 0.25.)", 3, "times", "Put n = 4 and φ = 60° into the formula.", "nφ/2 = 120° and φ/2 = 30°, so the answer is 0.75 ÷ 0.25 = 3. Straight ahead you'd get 4² = 16. And if you added two more sources, the six arrows would close into a ring and you'd get nothing."),
  read("Reading colors", "Now let's put this to work. A surface with thousands of fine, evenly spaced lines is called a grating. Shine light straight at it, and you get a strong beam wherever neighboring lines differ by a whole number of wavelengths, because then all of those thousands of waves are in step:", "d sin θ = m λ", "Here d is the spacing of the lines, and m is a whole number called the order.", "The interesting thing about this rule is the λ in it, because it means that the direction depends on the color. Only m = 0 is an exception: there sin θ is 0 for every wavelength, and all the colors go straight ahead together. For m = 1 every color gets its own direction, with red farther out than blue because its waves are longer. White light is spread out into a spectrum. For m = 2 you get a second spectrum, spread out even more."),
  work("Where the colors go", ["Let's see what this looks like for a real grating, with lines 1,500 nm apart. White light contains every color, but we'll follow just two of them, a blue of 450 nm and a red of 700 nm. They're the blue and orange lines in the drawing, and the numbers inside the spectra are the orders.",
    FAN], [
    ["First order, blue: sin θ = 450/1,500 = 0.3, about 17°", "For m = 1 the rule is d sin θ = λ, so divide the wavelength by the spacing and look up the angle with that sine.", point("+blue1")],
    ["First order, red: sin θ = 700/1,500 = 0.47, about 28°", "A longer wave has to go farther to the side before neighboring lines differ by a whole wavelength. All the other colors end up between 17° and 28°.", "Will red come out closer to the middle than blue, or farther away?", point("+red1", "blue1", "+spectrum1")],
    ["Second order: 0.6 for blue and 0.93 for red, about 37° and 69°", "With m = 2 both sines double, and the spectrum gets much wider.", point("+blue2", "+red2", "+spectrum2")],
    ["Third order, blue: sin θ = 0.9, about 64°", "This is the dotted line, and it's trouble, because it comes out in the middle of the second spectrum.", point("+blue3", "spectrum2")],
    ["2 × 700 = 1,400 and 3 × 467 = 1,401", "The direction depends only on m λ. So red light of 700 nm in the second order goes the same way as blue light of 467 nm in the third, and the grating alone can't tell you which one you're looking at.", point("red2")],
  ], "Only the first order has a place to itself. If you want to use a higher one, you need a filter to keep the other colors out."),
  read("What the colors tell us", "Why would anyone want to measure wavelengths this carefully? Because each kind of atom gives off its own set of colors, as individual as a fingerprint. Send the light of a star through a grating, measure the angles, and you can tell which atoms are shining up there. That's how we know what stars are made of, without ever having been to one.", "Stars are faint, so it matters how much light goes into each beam. The spacing of the lines decides where the beams go, but not how bright they are. That depends on a single groove. If one groove sends hardly any light in some direction, thousands of them in step won't make a bright beam there. So the makers of gratings shape each groove to throw most of its light toward the order they want to use."),
  number("A grating has lines 2,000 nm apart. For light of 500 nm, what is sin θ for the first bright beam?", 0.25, "", "sin θ = wavelength ÷ spacing.", "500 ÷ 2,000 = 0.25, which is about 14.5 degrees."),
  ask("Why does the back of a CD show rainbow colors?", 1, [["The plastic is coated with a colored dye", "Tilt the disc and the colors move. A dye would stay where it is."], ["Its fine tracks act as a grating", "Right. The tracks are 1,600 nm apart, and each color adds up in its own direction."], ["The plastic bends light the way a prism does", "A prism separates colors because they travel through glass at different speeds. Here the light bounces off a set of fine lines."]]),
  work("Light that comes in at a slant", ["So far the light has always hit the grating head-on. What if it comes in at a slant? Lay the grating flat on a table and let the light come down from the left and leave toward the right. We measure both angles from the vertical. Now neighboring lines are already out of step when the light reaches them.",
    IN_AND_OUT], [
    ["On the way in, the right line gets the wave later: d sin θ in", "The light comes from the left, so it has to go a little farther to reach the right line. The extra piece is one side of a right triangle whose long side is d.", point("+left.extra", "left.angle", "left.gap")],
    ["On the way out, the right line is closer to you: d sin θ out", "You're off to the right, so now it's the left line whose wave has farther to go. It's the same kind of triangle, with the angle at which the light leaves.", point("+right.extra", "right.angle", "right.gap")],
    ["What counts is the difference: d (sin θ out − sin θ in)", "The right line is behind on the way in and makes up for it on the way out, so the two extra paths work against each other.", "One line has farther to go on the way in, and the other one on the way out. What is left between them?", point("left.extra", "right.extra")],
    ["d (sin θ out − sin θ in) = m λ", "As always, the lines agree when the difference is a whole number of wavelengths. If the light comes straight down, sin θ in is 0 and we're back to our old rule."],
    ["m = 0: sin θ out = sin θ in", "For m = 0 the difference has to vanish, and that means the two angles are equal."],
  ], "The light leaves at the same angle at which it came in. That's the law of reflection, and it came out of a grating! The spacing d doesn't matter for this beam, so you always get it."),
  read("Why a mirror is a mirror", "That raises a question about ordinary mirrors. Polished metal has no lines scratched into it, but it does have rows of atoms, and the light shakes the electrons in them so that they all send out waves. That sounds a lot like a grating. So why does a mirror give only the plain reflection, with no beams off to the side?", "A side beam needs neighbors that differ by at least one whole wavelength. The biggest difference you can possibly get is when the light skims in along the surface and is thrown straight back. The path to the second atom is then longer by d going in and by d again coming back, 2 d in all. So if d is less than half a wavelength, there's no angle at which a side beam could form.",
    SKIM, "In a metal the atoms are about 0.3 nm apart, while light waves are about 500 nm long. So 2 d is only 0.6 nm, about a thousandth of a wavelength, which isn't even close. The electrons all send out waves of their own, and still they agree in just one direction on the way back.", "So a mirror really is a grating, one so fine that only the zero-order beam survives."),
  ask("Light of wavelength 600 nm falls straight on a grating with lines only 300 nm apart. How many side beams come out?", 0, [["None", "Right. The first one would need sin θ = 600/300 = 2, and no angle has a sine larger than 1. As far as this light is concerned, the grating is a plain surface."], ["One on each side, at 30 degrees", "You'd get that with the numbers swapped, 300 nm light on lines 600 nm apart."], ["More than usual, because the lines are finer", "Finer lines push the side beams farther out. Make them fine enough and there's no angle left for the beams to go to."]]),
  read("Telling two colors apart", "To identify an atom, you often need to separate two colors that are almost the same. Their beams come out in almost the same direction, so when can you still see that there are two?", "It depends on how thin the beams are. If each one is wider than the space between them, they run together into a single lump. And we know how to make beams thinner: use more lines.", "To put a number on it, we need to agree on what counts as separate. The usual choice comes from Lord Rayleigh: the peak of one color should lie no closer than the first dark place of the other. Nature doesn't draw a line there, but it's a convenient place for us to draw one.",
    JUST_APART,
    "The graph shows two colors, λ and λ′, that are exactly that far apart. What you'd see is the dotted curve, both of them together, and its dip in the middle is just deep enough to give them away."),
  work("How close may two colors be?", ["Take a grating with n lines and look at order m. One color has the wavelength λ, and the other is slightly longer, λ′ (lambda prime). We'll follow the extra path across the whole grating, from the first line to the last."], [
    ["At the peak: m n wavelengths", "Each line is m wavelengths behind the one before it, and there are n lines."],
    ["At the first darkness: m n λ + λ", "Going from the peak to the dark place closes the chain once. That adds one full turn from the first arrow to the last, and a full turn is one wavelength of path.", "From the peak to the first darkness, by how much does the extra path over the whole grating grow?"],
    ["The second color has its peak there: m n λ′ = m n λ + λ", "This is Rayleigh's rule. The second color peaks in the direction where the first one goes dark, so both sides are the same extra path."],
    ["m n (λ′ − λ) = λ", "We want the difference between the two wavelengths, so bring them together on one side."],
    ["Δλ / λ = 1 / (m n)", "Write Δλ (delta lambda) for the difference λ′ − λ, and divide by λ and m n."],
    ["200 lines, first order: 1/200", "Near 500 nm, two colors have to differ by 500 ÷ 200 = 2.5 nm. If they're any closer, they blend into one."],
  ], "What surprises me about this result is what's missing from it. The spacing of the lines is gone. All that matters is how many lines there are and which order you use."),
  graph("Split the yellow of a street lamp", "The yellow of a sodium street lamp is really two yellows, 589.0 and 589.6 nm. How many lines have to be lit before you can see both? Find out, and then try a higher order.", "sodium", "With 300 lines in the first order you see one lump. Around 1,000 lines the two just come apart, which fits, because 589 ÷ 0.6 is about 980. In the second order about 500 lines are enough."),
  number("A grating has 5,000 lines lit. In the second order, what is the smallest difference between two wavelengths near 500 nm that it can show?", 0.05, "nm", "Δλ = λ / (m n).", "m n = 2 × 5,000 = 10,000, and 500 ÷ 10,000 = 0.05 nm."),
  read("The same rule, told with time", "Why should m n be the only thing that matters? Look at what it stands for. The longest path through the grating is m n wavelengths longer than the shortest one.", "Light needs some time T to cover that extra distance. So if two waves reach your eye at the same moment, one by way of the first line and one by way of the last, the one with the longer path must have left earlier, by the time T. What the grating really does is compare the light with itself, as it was a moment ago.", "That turns telling two colors apart into a question about time. If two waves have almost the same frequency, how long do you have to follow them before you can tell that one is faster?"),
  work("How long must you compare?", ["Take two waves whose frequencies differ by a small amount Δf, and start them in step.",
    { kind: "waves", rows: [{ label: "slow", waves: 8 }, { label: "quick", waves: 9 }], also: [
      { line: [[5, 0.95], [5, -3]], dash: true, tone: "quiet", name: "middle" }, { text: "out of step", at: [5, -3.35], name: "middle" }, { line: [[10, 0.95], [10, -3]], dash: true, tone: "quiet", name: "end" }, { span: [[0, -4.1], [10, -4.1]], label: "T = 1/Δf", side: "below", name: "T" },
    ], rough: "Only 8 and 9 cycles are drawn, so that you can count them.", alt: "Two waves, one below the other, that start in step. In the same time T the slow one makes 8 cycles and the quick one 9. In the middle they are out of step: one goes up while the other goes down. At the end they are in step again." }], [
    ["100 and 102 cycles in a second: after ½ s it is 50 and 51", "Here Δf is 2 cycles per second. In half a second the quick wave gains exactly one cycle on the slow one. Halfway there they were completely out of step, so by now nobody could mistake them for the same wave.", point("row0", "row1", "middle", "end")],
    ["After a time 1/Δf one has gained a full cycle", "It gains Δf cycles every second, so gaining one cycle takes 1/Δf seconds. If you stop much sooner than that, the two waves still look alike.", point("+T", "end")],
    ["Δf = 1/T", "Now turn it around. If T is all the time you have, this is the smallest difference you can detect.", "You can compare for a time T. How small a difference in frequency can you still notice?"],
    ["The grating: T = m n λ/c", "Let's check that against the grating. Its extra path is m n λ, and light covers that at the speed c."],
    ["This is m n cycles, so 1/T = f/(m n)", "Light goes one wavelength in one cycle, and a cycle lasts 1/f. So T is m n times 1/f."],
    ["Δf/f = 1/(m n)", "Divide by f, and there's our rule for the grating. It's written with frequency this time, but since λ f = c, a small percentage more in one is the same percentage less in the other."],
  ], "The version with time is the more general one. It holds for any instrument that measures frequency, whether it's made of glass, wire or antennas: to know a frequency precisely, you have to watch the wave for a long time."),
  number("Two flutes play nearly the same note, one at 440 Hz and one at 440.5 Hz. About how many seconds must you listen to be sure that they differ?", 2, "s", "The difference in frequency is 0.5 Hz, and Δf = 1/T.", "T = 1 ÷ 0.5 = 2 seconds. By then one flute is a full cycle ahead of the other. If you heard only a tenth of a second, the waves would hardly have begun to separate, and no ear or instrument could be sure."),
  read("One wide opening", "Let's go back to our row of slits and push them closer and closer together, until they merge into one wide opening of width L. Now light comes from every point of it. That gives us an endless number of tiny arrows, each turned by almost nothing from the last, and the chain becomes a smooth curve.",
    { kind: "pair", names: ["8 slits", "One opening"],
      alt: "Two pictures side by side. On the left eight arrows, laid tip to tail, make a chain with corners that curls to the left. On the right is a smooth curve of the same length and the same bend. In both an orange arrow goes from the start to the end.",
      left: { kind: "free", shows: "Eight arrows tip to tail that curl to the left, and their total", parts: [...upTo(8).map((i): Part => ({ arrow: [CHAIN[i], CHAIN[i + 1]], tone: "blue", name: "chain" })), { arrow: [CHAIN[0], CHAIN[8]], tone: "orange", weight: "thick", name: "total" }] },
      right: { kind: "free", shows: "A smooth curve that curls to the left, and an arrow from its start to its end", parts: [{ line: BOW, tone: "blue", name: "chain" }, { arrow: [BOW[0], BOW[BOW.length - 1]], tone: "orange", weight: "thick", name: "total" }] } }, "This time there's only one strong beam, the one straight ahead. The others came from neighbors that differed by a whole wavelength, and here the neighbors are right next to each other, so their paths are practically the same in every direction.", "That leaves us with one beam, and with one question about it: how wide is it?"),
  work("Cancel in pairs", ["We could wait for the chain to close, as we did before. But there's a nice way to see the answer without any arrows. Look at the opening from off to one side, at an angle θ.",
    TEN_STRIPS], [
    ["Extra path from edge to edge: L sin θ", "It's the same triangle we've used for a pair of lines, except that its long side is now the whole width L.", point("+far", "+square", "L", "angle")],
    ["Choose θ so that this is one full wavelength", "Light from the far edge then travels a whole wavelength more than light from the near edge, and light from the middle travels half a wavelength more.", point("far", "+whole", "+half")],
    ["Split the opening in two halves", "Cut it into ten narrow strips, 1 to 5 in the blue half and 6 to 10 in the gold half.", point(...upTo(10).map((i) => `strip${i + 1}`))],
    ["Strips 1 and 6 are half a wavelength apart, and so are 2 and 7", "They're separated by half the width of the opening, and that's worth half a wavelength of path. So a crest from one arrives with a trough from the other, and they cancel.", "Strip 1 is at the near edge. Which strip cancels it?", point("strip1", "strip6", "half")],
    ["sin θ = λ / L", "Every strip in the blue half has a partner in the gold half, so nothing at all is left. This is the first dark place, and L sin θ = λ tells us where it is.", point("far", "whole", "L", "angle")],
  ], "So the light spreads by about the wavelength divided by the width. We had the same rule for the long row, with its length in place of L."),
  read("The narrower, the wider", "Look at what that rule says: the narrower you make the opening, the more the light spreads out behind it. An opening 10 wavelengths wide goes dark at sin θ = 1/10, about 6° to the side. For one that's only 2 wavelengths wide, it's sin θ = ½, which is 30°. In the drawing, the blue lines are crests and the orange ones mark where it first goes dark.",
    WIDE_AND_NARROW,
    "If the opening is narrower than one wavelength, sin θ would have to be more than 1, and there is no such angle. The first dark place never comes, and the wave goes everywhere.", "That's why you can hear someone around a corner when you can't see them. The waves of a voice are about a meter long, roughly as wide as a door, so they spread out in all directions behind it. Light waves are about two million times shorter, so they go through practically straight.", "For a round opening the rule is slightly different, 1.22 λ/L, because a disc is narrow at its sides and those parts count for less. We'll work that number out a little later, for anyone who wants to see where it comes from."),
  work("The brightness behind one opening", ["We know where it's dark, but how bright is it everywhere else? We don't have to start over. The formula for n sources, I = I₁ sin²(nφ/2) / sin²(φ/2), still holds. We just let n grow without limit."], [
    ["nφ = Φ", "Let Φ (capital phi) be the whole turn from the first arrow to the last, in radians. It stays the same no matter how many arrows we cut the opening into, so it's the right thing to hold on to."],
    ["Φ = 2π L sin θ/λ", "The extra path from edge to edge is L sin θ. Dividing by λ counts it in wavelengths, and each wavelength is one full turn, 2π."],
    ["sin(φ/2) = φ/2 = Φ/(2n)", "With so many arrows, each φ is tiny, and for a tiny angle the sine is the same as the angle."],
    ["I = I₁ sin²(Φ/2) / (Φ/2n)²", "Put both of these into the formula."],
    ["= n² I₁ × sin²(Φ/2) / (Φ/2)²", "Pull the n out of the bottom. It was in there as 1/n², so it comes out on top as n²."],
    ["I = I₀ sin²(Φ/2) / (Φ/2)²", "We've met n² I₁ before. It's the brightness straight ahead, where all the arrows line up. Cutting the opening finer makes each I₁ smaller, but the light straight ahead stays the same, so give it its own name, I₀."],
    ["Dark at Φ = 2π, 4π, 6π and so on", "The sine is zero whenever Φ/2 is a whole number of half turns. The first time, Φ is one full turn from edge to edge, which is just what we found with the pairs.", "At which Φ is it dark?"],
  ], "Between the dark places there are faint side beams, as before. Near Φ = 3π the square of the sine is 1, and we divide by (3π/2)² = 4.7², so the first one has about 1/22 of the full brightness. It's the same 22 we got from the chain that went around one and a half times."),
  graph("Squeeze the light", "Here is the light spreading out behind one opening. Make the opening narrower and watch the beam.", "opening", "At 20 wavelengths wide, the beam reaches only about 3 degrees to each side. At 2 wavelengths it reaches 30 degrees, and at 1 wavelength it fills the whole space behind the opening. The harder you squeeze the light, the more it spreads."),
  read("Going deeper: where the 1.22 comes from",
    "(The steps called “Going deeper” work out things the rest of the lesson only uses, so you can skip them.) Why should a round opening have its first dark place at 1.22 λ/L, when a square one of the same width has it at λ/L? To find out, we'll cut both of them into strips and add up what the strips send.",
    "Cut the opening into thin vertical strips and look at it from off to one side. A strip to the right of the middle sends you its wave a little early, and the strip just as far to the left sends its wave a little late. Their arrows lean away from the middle arrow by the same angle, one to each side, so when you add them the leaning cancels. What each one contributes is the part along the middle arrow, and that's the cosine of its angle.",
    LEANING,
    "Now we need those angles. From edge to edge the arrows turn by Φ = 2π L sin θ/λ, so from the middle to one edge they turn by Φ/2. A strip that's part of the way out is turned by that same part of Φ/2.",
    "We'll use five strips on each side, at 0.1, 0.3, 0.5, 0.7 and 0.9 of the way to the edge. The left side gives the same as the right, so we only have to add up one of them."),
  work("Going deeper: five strips of a square opening", ["Let's start with the square opening, in the direction sin θ = λ/L. We already know it's dark there, so this is a good test of whether five strips are enough.",
    FIVE_ARROWS], [
    ["The edge is turned by 180°", "In this direction the two edges are one full turn apart, so Φ is 360° and Φ/2 is half of that."],
    ["The five strips: 18°, 54°, 90°, 126° and 162°", "These are 0.1, 0.3, 0.5, 0.7 and 0.9 of 180°. The middle arrow points to the right.", point("strips")],
    ["Their cosines: 0.95, 0.59, 0, −0.59 and −0.95", "The cosine tells us how far each arrow reaches to the right. The gold ones are turned by more than 90°, so they point backward and count as negative.", point("+reach")],
    ["0.95 + 0.59 + 0 − 0.59 − 0.95 = 0", "In a square opening every strip is equally tall, so every arrow counts the same. The outer strips cancel the inner ones completely.", "Add them up. What is left?", point("reach")],
  ], "It comes out dark, as it should. So five strips will do."),
  work("Going deeper: five strips of a round opening", ["Now take a round opening of the same width and look in the same direction. The angles are the same as before, but the strips are no longer equally long. Let half the width of the disc be 1.",
    DISC], [
    ["At the part u of the way out, a strip is √(1 − u²) of the middle one", "This is Pythagoras. The line from the center to the rim is 1, one short side is u, and the other is half the strip.", point("long", "u", "half")],
    ["Lengths: 0.99, 0.95, 0.87, 0.71 and 0.44", "Put in u = 0.1, 0.3, 0.5, 0.7 and 0.9. The strips near the edge are much shorter.", point("strips")],
    ["0.95 + 0.56 + 0 − 0.42 − 0.41 = 0.68", "Multiply each cosine by the length of its strip and add. It isn't dark here at all! The outer strips are supposed to cancel the inner ones, and they're too short to do it."],
    ["At 1.22 λ/L the angles are 22°, 66°, 110°, 154° and 198°", "The backward side needs help, so we look farther to the side, where more strips point backward. At 1.22 times the old sin θ the edge is turned by 1.22 × 180°, about 220°, and each strip by its part of that.", "The outer strips are too weak. Where must you look so that more of the strips help them?"],
    ["0.92 + 0.39 − 0.29 − 0.64 − 0.42 = −0.04", "Again these are the cosines times the lengths. Three of the five strips point backward now, and that's enough to balance the other two."],
    ["Straight ahead: 0.99 + 0.95 + 0.87 + 0.71 + 0.44 = 3.96", "Is −0.04 small enough to call dark? Straight ahead all the cosines are 1, and the sum is about a hundred times as large, so yes."],
  ], "If you use more and thinner strips, the dark place settles down at 1.2197 λ/L. There's no simple fraction behind that number. It belongs to the circle, the way π does, and it tells you that a round lens has a blur 22 percent wider than a square one of the same width."),
  read("Dishes that listen to the sky", "A radio telescope is one wide opening used in reverse. Imagine for a moment that the dish is sending. The wave would start at the focus, a point in front of the dish, bounce off the dish, and leave as a beam. When the dish listens, the wave follows the same paths backward, and since only the lengths of the paths matter, everything adds up the same way. So a dish hears best in exactly the directions where it would send best.",
    DISH,
    "The curve of the dish is chosen so that for a wave coming from straight ahead, every path to the focus has the same length. You can follow four of them in the drawing. The outer rays reach the dish sooner but then have farther to go to the focus, and it comes out even, so they all arrive in step.", "If the wave comes from slightly to one side, the paths are no longer equal. Once the two edges differ by a whole wavelength, the chain closes and the dish hears nothing. So a dish of width L can't pinpoint a direction any better than about λ/L, in radians. (For such small angles, the sine and the angle are the same.)"),
  read("Quieter sides", "The faint side beams are a real nuisance for a radio telescope, because they pick up noise from the ground. Engineers get rid of most of that by making the edges of the dish count for less than the middle.",
    TWO_CHAINS, "The arrows show why it works. Both drawings show the chain in the direction of its first faint side beam, with the arrows in gold once they've gone past one full turn. When all the arrows are equal, the two ends lie on opposite sides of a big circle, and that leaves a fairly long orange arrow. When the arrows at both ends are short, those ends curl up into small circles close to each other, and there isn't much of a gap left.", "You do pay something for it. The outer parts of the dish hardly contribute anymore, so the main beam gets a little wider."),
  read("Many small dishes in a row", "To see finer detail you need a wider dish, and at some point nobody can build one. But we know from the beginning of this lesson that a long row of sources makes a thin beam. So you can set up many small dishes in a long line, with gaps between them.", "Say the dishes are 20 m apart in a row 1,000 m long, and the waves are 0.2 m long. Then each beam is only 0.2 ÷ 1,000 = 0.0002 radians from its middle to its edge, about a hundredth of a degree. That's as thin as the beam of a single dish a kilometer wide.", "The catch is that a row with gaps is a grating, and a grating has more than one strong beam. The next one is where neighbors differ by a whole wavelength, at 0.2 ÷ 20 = 0.01 radians, only about half a degree away. So astronomers get a very sharp view, but then they have to work out which of the beams a signal came in through."),
  number("A radio telescope is 100 m wide and listens to waves 0.21 m long, sent out by hydrogen. About how many degrees is it from the middle of its beam to the edge? Use λ/L, and 57.3 degrees for one radian.", 0.12, "°", "For small angles, sin θ is the angle in radians. Work out 0.21 ÷ 100, then multiply by 57.3.", "0.0021 × 57.3 = 0.12 degrees, about a quarter of the Moon's width. To do better, astronomers combine dishes on different continents, which makes L almost as big as the Earth. They have only a few small pieces of that giant dish, though, so it takes a lot of careful work to turn the signals into a picture."),
  ask("Can a perfect ordinary microscope, using visible light, show you the separate atoms in a piece of metal?", 2, [["Yes, if you magnify the picture enough", "Magnifying a blur only gives you a bigger blur."], ["Yes, as long as the light is bright enough", "Brighter light has waves just as long, so the blur stays the same size."], ["No, the light waves are far too long", "Right. Light waves are thousands of times longer than the space between atoms, and an ordinary microscope can't show details much smaller than about half a wavelength. To get pictures of rows of atoms, people use electrons, which have much shorter waves, or feel the surface with a very fine needle."]]),
  read("Colors without paint", "A grating needs thousands of waves to make colors, but sometimes two are enough. A soap bubble is made of clear water, and yet it shimmers in pink and green. Where do those colors come from?",
    FILM,
    "Some of the light bounces off the front of the film, and some goes in and bounces off the back. So two waves come back to your eye, and the second one is late, because it had to go through the film and back. (In the drawing the light comes in at a slant just to keep the two waves apart.)", "How late it is depends on the thickness of the film, and whether that makes the two waves agree or cancel depends on the wavelength. So for a given thickness some colors come back strongly and others are missing, and white light with a color missing isn't white anymore. Where the film is thicker, a different color goes missing."),
  work("How late is the second wave?", ["Let t be the thickness of the film. Light travels n times slower in the film than in air. (Here n is the refractive index, about 1.33 for soapy water, and no longer the number of sources.) How many wavelengths is the second wave behind?",
    PACKED], [
    ["Extra path: 2 t", "The second wave goes through the film once and then back again.", point("+path")],
    ["A wavelength in the film is λ/n", "The light still goes through just as many cycles per second, but it gets only 1/n as far in each one, so its waves are packed closer together.", point("film", "+short wave")],
    ["2 t ÷ (λ/n) = 2 n t/λ", "We want to know how many of these shorter waves fit into the extra path, so we divide.", "How many wavelengths lie in the extra path?", point("path", "short wave")],
    ["So the extra path counts as 2 n t", "It's the same delay the light would get from going a distance 2 n t in air, where the wavelength is λ.", point("path", "+air", "+same")],
    ["t = 100 nm: 2 × 1.33 × 100 = 266 nm", "A film like this is about five hundred times thinner than a hair, and yet for green light of 532 nm it's enough for half a wavelength.", point("path", "same")],
  ], "You'd think we could now say which colors cancel. But there's something about reflection we haven't noticed yet, and we'll find it by making the film almost disappear."),
  read("The film that turns black", "Suppose the film gets thinner and thinner. The extra path shrinks to nothing, so the two waves should be in step for every color, and the film should look bright. You can try it: dip a ring in soapy water and hold it upright so the water drains down. As the top of the film gets very thin, it turns black!",
    FLIP,
    "So the two waves must be canceling even though neither one has farther to go. One of them has been turned upside down. When light goes from air toward water, the reflected wave is flipped: a crest arrives and a trough goes back. When it goes from water toward air, that doesn't happen. The front of the film flips its wave and the back doesn't, so in a very thin film the two are exactly opposite.", "In general, light is flipped when it bounces off a material in which it would travel more slowly. The lesson on polarization shows why.", "For the soap film this turns everything around. A color cancels when its extra path is 0, 1 or 2 whole wavelengths, and it comes back strongest at ½ or 1½, where the extra path makes up for the flip. An oily puddle on the road gets its colors from two reflections in the same way."),
  graph("Paint with thickness", "These curves show how much of three colors comes back from a soap film, compared with the most that could. Read them at 10, 100 and 200 nm, and try to guess what the film looks like.", "film", "At 10 nm almost nothing comes back, and the film looks black. Around 100 nm all three colors are strong, so it looks white. At 200 nm green is missing while red and blue are still there, and you see purple."),
  work("Why the film is purple at 200 nm", ["Let's see whether our rule explains that purple. The film is 200 nm thick. Remember that because of the flip, a whole wavelength of extra path means dark and half a wavelength means bright."], [
    ["2 n t = 2 × 1.33 × 200 = 532 nm", "The extra path is the same for every color. What differs is how many wavelengths it holds."],
    ["Green: 532/550 = 0.97 wavelengths", "That's almost exactly one, so green cancels.", "What does this do to green light of 550 nm?"],
    ["Red: 532/650 = 0.82 wavelengths", "Red waves are longer, so the path falls short of a whole one, and some red comes back."],
    ["Blue: 532/450 = 1.18 wavelengths", "Blue misses a whole wavelength by just as much on the other side, so some blue comes back too."],
  ], "Red and blue without any green is what our eyes call purple."),
  number("A camera lens has a thin coat with index 1.38, on glass with index 1.5. Now both reflections flip, so the flips do not matter. For green light of 552 nm to cancel, 2 n t must be half a wavelength. How thick is the coat, in nm?", 100, "nm", "2 × 1.38 × t = 552 ÷ 2.", "552 ÷ 2 = 276, and 276 ÷ 2.76 = 100 nm. The two reflections aren't equally strong, so they don't cancel completely, but the lens reflects only about a third as much green light as bare glass, and the rest goes through to the picture. Red and blue don't cancel as well as green, and that's why a coated lens has a faint purple shine."),
  read("X-rays and crystals", "Remember the mirror, whose atoms were so close together that light couldn't tell they were there? A much shorter wave would notice them. X-rays have wavelengths of a few tenths of a nanometer, about the same as the distance between atoms. And in a crystal the atoms sit in regular layers, so to an X-ray a crystal is a grating in three dimensions.", "Let X-rays graze a stack of layers that are a distance d apart. Each layer acts as a very weak mirror. It sends a little of the wave back at the same angle and lets the rest go on to the next layer. So we get a great many weak reflections, one from every layer, and the question is when they're all in step."),
  work("When do all the layers agree?", ["Two layers are enough to find the rule. A ray comes in from the left and leaves to the right at the same angle θ. This time we measure θ from the layers and not from the vertical. A second ray beside it goes on to the lower layer and bounces off the atom directly below.",
    { kind: "layers", angle: 30, rows: 2 }], [
    ["From the upper atom, draw a line at right angles to the second ray", "Up to this line, both rays have traveled equally far. Whatever distance the second ray still has to go to its atom is extra.", point("+square0")],
    ["The extra piece on the way in: d sin θ", "It's one side of a right triangle whose long side is d, and the angle opposite it is θ. To see why, turn the layers and the ray by 90° together. The layers then point along d and the ray along the line we drew, and the angle between them is still θ.", point("+extra0", "gap", "angle", "square0", "+lean")],
    ["The same again on the way out: d sin θ", "The ray leaves at the angle at which it came in, so the right half of the picture is a mirror image of the left.", "And on the way up again?", point("+extra1", "+square1")],
    ["2 d sin θ = m λ", "The two pieces together are 2 d sin θ, and the layers agree when that's a whole number of wavelengths.", point("extra")],
    ["d = 0.2 nm and λ = 0.2 nm: sin θ = ½, so θ = 30°", "Suppose the X-rays are exactly as long as the spacing, and take m = 1. Then sin θ is 0.2 ÷ 0.4, and that's the angle in the drawing.", point("angle", "gap", "extra")],
  ], "This is Bragg's law, and if you know the wavelength, you can use it to measure how far apart layers of atoms are."),
  read("Spots in the dark", "What happens at other angles? Then each layer is a little out of step with the one above it. That might not sound like much, but with millions of layers even a tiny lag is enough to curl the chain around again and again, and everything cancels. So a crystal gives you sharp bright spots with darkness between them.", "In 1912 Max von Laue and his coworkers saw spots like these, and they settled two questions at once. X-rays are waves, and crystals are made of regular rows of atoms.", "You can learn a lot from such a picture. The angles of the spots give you the spacing of the layers. Their brightness tells you how the atoms are arranged inside each repeating unit, just as the shape of a groove decides how bright the beams of a grating are. The X-ray pictures that Rosalind Franklin and Raymond Gosling took of DNA were a key to finding its structure in 1953."),
  number("X-rays 0.154 nm long fall on a crystal of table salt. The first strong spot from its layers comes at sin θ = 0.273, about 16 degrees. How far apart are the layers, in nm?", 0.282, "nm", "2 d sin θ = m λ, with m = 1. Solve for d.", "d = 0.154 ÷ (2 × 0.273) = 0.282 nm. You've just measured the distance between layers of atoms, and all you needed was an angle and the wavelength."),
  work("What a hole does", ["There's something we've been getting away with this whole time. We treated every slit and opening as if it were full of little light sources. But a hole is empty! There's nothing in it that could send out light. So why did it work?", "The way to see it is to start with no hole at all. Light hits a solid screen and shakes the charges in it, and those charges send out waves of their own. Behind the screen we have to add the light that arrived and the waves from the screen. In the drawing we add them as arrows, for one spot behind the screen.",
    { kind: "pair", names: ["Solid screen", "With the hole"],
      left: { kind: "arrows", chain: true, arrows: [{ label: "light", to: [3, 0] }, { label: "rest", to: [-2.2, 1.7] }, { label: "piece", tone: "purple", to: [-0.8, -1.7] }] },
      right: { kind: "arrows", chain: true, arrows: [{ label: "light", to: [3, 0] }, { label: "rest", to: [-2.2, 1.7] }], sum: "hole" } }], [
    ["Light + solid screen = 0", "It's dark behind a solid screen. The arriving light is still there in the sum, but the charges in the screen send out waves that cancel it exactly, so the arrows close.", point("left.light", "left.rest", "left.piece")],
    ["Light + rest of the screen + piece = 0", "Now mark the piece of the screen you're about to cut out, and count its waves separately from the rest.", point("left.rest", "left.piece")],
    ["Cut the piece out: light + rest of the screen", "Take the piece away and its waves are gone. This is what arrives behind the hole.", "Which of the three are left when the piece is gone?", point("+right.light", "+right.rest")],
    ["Light + rest of the screen = −piece", "All three added up to zero, so the first two must be the exact opposite of the third. What comes through the hole is what the missing piece used to cancel.", point("left.piece", "+right.sum")],
    ["The minus sign changes no brightness", "It turns the wave upside down, and when you square it, the sign disappears."],
  ], "So the light behind the hole is the same as if the hole were filled with little sources, the ones that used to sit there. It isn't quite exact, because the charges near the rim move a bit differently once their neighbors are gone. But if the hole is much larger than a wavelength, you'd hardly notice."),
  ask("Light from far away falls on a wall. Bring in a large board with a straight edge, so that it covers exactly half of the beam. Now look at the spot on the wall right behind the edge. How bright is it there, compared with before?", 1, [["Half as bright, since half of the light is blocked", "It's natural to cut the brightness in half. But we add the waves first and square afterward, so it's the field that gets cut in half."], ["A quarter as bright", "Right. The covered half and the open half are mirror images, so each one gave half of the field at that spot. Half the field means a quarter of the light."], ["Dark, because the shadow begins there", "It would be if light only traveled in straight lines. But every point of the open half sends its wave to that spot too."]]),
  read("The edge of a shadow", "So even a razor blade doesn't cast a perfectly sharp shadow, because right behind its edge there's still a quarter of the light. What do you see on either side of that line?",
    RAZOR,
    "The orange curve shows how bright the wall is at each height. Going into the shadow, the light fades away smoothly, as you might expect. Going the other way, it does something you wouldn't expect at all. The wall gets brighter than it would be with no blade there! Then the brightness swings down and up again, in bands that get finer and finer, until it settles at full light.", "If the wall is a distance b away, the bands are roughly √(λ b) wide, and we'll soon see where that square root comes from. For green light and a wall 1 m away, that's the root of 0.0000005 m × 1 m, which is 0.0007 m, or about 0.7 mm.", "You won't find these bands in sunlight, because the Sun is half a degree wide in the sky. Every part of it makes its own bands in a slightly different place, and on a wall 1 m away that smears everything out over 9 mm, while the bands are less than 1 mm wide. You need a small, faraway lamp or a laser."),
  graph("Look closely at a shadow", "Light from far away passes a straight edge at 0 and falls on a wall. Full light is 1. Try moving the wall farther away, and then change the color.", "shadow", "Right at the edge you always get exactly a quarter. The first bright band is about 37% brighter than full light. If you move the wall four times as far away, the bands become twice as wide, and longer waves make them wider too."),
  work("Which way is longer, and by how much?", ["To explain the bands we go back to our arrows. Cut the open part of the beam into thin strips and give each one an arrow. The strip directly across from your spot on the wall has the shortest path, b. A strip that's a height h above it has a slightly longer one, and we want to know how much longer.",
    ONE_STRIP], [
    ["(b + extra)² = b² + h²", "The path from the strip to your spot is the long side of a right triangle, so Pythagoras gives us its length.", point("long", "extra", "b", "h")],
    ["b² + 2b × extra + extra² = b² + h²", "Multiply out the square on the left."],
    ["2b × extra = h²", "The b² cancels. And the extra path is so tiny compared with b, about a millionth of a meter for a wall 1 m away, that its square is far too small to matter."],
    ["The extra path is about h²/(2b)", "Divide by 2b. It's the same approximation we used for lenses.", point("extra", "h")],
    ["Half a wavelength: h²/(2b) = λ/2, so h = √(λ b)", "Strips start working against each other once their paths differ by half a wavelength, so let's see how high that is. This is the square root that gave us the width of the bands.", "At which height h is the extra path half a wavelength?"],
  ], "Strips lower than this more or less help each other. Above it they begin to cancel."),
  work("A chain that winds up", ["In a row of slits, every arrow was turned by the same angle from the last one. Here it's different, because the extra path is h²/(2b), and it grows faster and faster as you go up. Take green light of 500 nm and a wall b = 1 m away, and add up tiny strips that are all equally high. Let's see how far the arrows have turned at every half millimeter.",
    WINDING], [
    ["h = 0.5 mm: extra path 125 nm, a quarter of a wave", "0.0005² ÷ 2 is 0.000000125 m, and that's a quarter of 500 nm. So by now the arrows have made a quarter turn, from pointing right to pointing straight up.", point("+part1")],
    ["h = 1 mm: 500 nm, one whole wave", "At twice the height the extra path is four times as long, because it goes as h². This half millimeter added ¾ of a turn.", point("+part2")],
    ["h = 1.5 mm: 1,125 nm, 2¼ waves", "The next half millimeter adds 1¼ turns.", point("+part3")],
    ["h = 2 mm: 2,000 nm, 4 waves", "And this one adds 1¾. Each half millimeter turns the arrows more than the one before.", "Three times as high makes nine times as long. And four times as high?", point("+part4")],
    ["Lay them tip to tail: a coil", "At first the arrows hardly turn, so the chain runs nearly straight. Then they turn faster and faster, so the chain goes around in smaller and smaller circles and winds up toward one point.", point("part1", "part2", "part3", "part4", "+rest")],
    ["The other side does the same: an S with curled tips", "There are strips below the one across from you as well as above it, and they make a second coil just like the first. So the whole chain comes out of one coil, runs through the middle and winds up into the other.", point("+other", "part1", "part2", "part3", "part4", "rest")],
  ], "This curve is called Cornu's spiral. When nothing is covered, all of it counts, and the total is the line from the center of one coil to the center of the other. That's full light."),
  read("Bring in the edge", "Now put the blade back. This time let it come down from above, so that it covers the upper strips. (From below you'd get the same picture upside down.) The covered part of the chain is missing, and the total is an arrow from the center of the lower coil to the place where the chain is cut. The middle of the spiral always belongs to the strip directly across from you. So as you move along the wall, the cut moves along the spiral. Three such cuts are marked in the drawing.",
    CUT,
    "Suppose you're right at the edge of the shadow. Then the edge is directly across from you, and the chain is cut in the middle. The total is the orange arrow, half as long as the dotted line for full light, so you get a quarter of the light.", "If you go into the shadow, the cut moves down into the lower coil, as at the purple dot. The arrow then stays inside that coil and just gets shorter, so the light fades smoothly.", "If you go into the light, the cut moves up and starts to go around the upper coil, past the gold dot. As it goes around, the arrow gets longer, then shorter, then longer again, by less each time. Those are the bright and dark bands."),
  { kind: "try", title: "Where the bands come from", body: ["Here you can walk along the spiral yourself, with green light and a wall 1 m away. The white part is what the open strips add up to, and the orange arrow is their total.", "Start in the shadow and move slowly into the light. Where is the orange arrow longest? Then try the button “Equal turns”, which brings back the chain from the start of this lesson, where every arrow is turned by the same angle."],
    demo: { widget: "arrowspiral" },
    saw: "In the shadow the arrow swings around, but its length only grows smoothly. At the edge it's exactly half as long as for full light, so you get a quarter of the light. It's longest about 0.61 mm into the light, where the brightness is 1.37. After that the end of the chain runs around the second coil, and the light falls and rises by less each time, which you can also see in the strip at the bottom. With equal turns there's no coil. The chain just goes around the same circle again and again." },
  ask("In 1818 Augustin Fresnel explained diffraction by adding waves from every point. The mathematician Siméon Poisson objected: then a round disc should have a bright spot in the middle of its shadow, which is absurd. What happened?", 1, [["Fresnel had to correct his theory", "Poisson expected that. But the theory really does predict the spot, and nobody had checked whether it was there."], ["Arago tried it, and the spot was there", "Right. Every point on the rim is equally far from the center of the shadow, so all their waves arrive in step. The objection turned into one of the best pieces of evidence that light is a wave."], ["The spot was only light shining through the disc", "The disc was solid. The light came around the rim."]]),
  read("A whole sheet of shaking charges", "We have one more sum to do, and it's the one we'll need to understand glass. When light goes through a window, it shakes the charges in the glass, and every thin slice of the glass sends out waves. So what does one slice do?", "Imagine a very large flat sheet with η (eta) charges on every square meter, each with charge q. They all shake back and forth together, along the sheet. What field do you get at a distance z in front of it?", "We know what one charge does from the lesson “Shaking charges make light”. Its field is −q a/(4πε₀ c² r), where a is the acceleration it had when the signal left. So we just have to add up all the charges. The trouble is that they're all at different distances r. But the charges that are equally far from you form a ring, so we can take them one ring at a time."),
  work("Cut the sheet into rings", ["Cut the sheet into thin rings around the point nearest to you. How many charges are on one of them? In the drawing you're above the sheet, and one ring is orange. Its radius is ρ (rho), and its distance from you is r.",
    { kind: "rings", high: 3, out: 4, labels: { height: "z", radius: "ρ", slanted: "", ring: "Δρ" }, also: [{ text: "r", at: [0.95, 0, 1.85], tone: "gold", name: "slanted" }],
      alt: "A flat sheet cut into rings, and you at the height z above its middle. One ring is colored. Its radius is ρ and its width is Δρ. The height z, the radius ρ and the slanted way r from you to the ring make a right-angled triangle." }], [
    ["r² = z² + ρ²", "The height z, the radius ρ and the distance r make a right triangle.", point("height", "radius", "slanted")],
    ["Step outward: 4 × 0.01 = 5 × 0.008", "The signal depends on r, so we'd like to describe the ring by r and not by ρ. Try it with numbers first: z = 3, ρ = 4 and r = 5. If ρ grows by 0.01, its square grows by about 2 × 4 × 0.01 = 0.08. Since z stays the same, r² has to grow by 0.08 too, and for that r has to grow by 0.008.", point("height", "radius", "slanted")],
    ["2ρ Δρ = 2r Δr", "It works the same way for any ring. For a small step, the square of a number grows by twice the number times the step.", "ρ² and r² grow by the same amount. How do you write that with Δρ and Δr?", point("radius", "slanted", "ring")],
    ["Area of the ring = 2πρ Δρ", "If you cut a thin ring open and straighten it out, you get a strip that's 2πρ long and Δρ wide.", point("ring", "radius")],
    ["= 2πr Δr", "We just found that ρ Δρ and r Δr are the same."],
    ["Charges on the ring: η × 2πr Δr", "There are η charges on each square meter, so multiply by the area.", point("ring")],
  ], "Now the ring is described by r alone, which is exactly what we need for the field."),
  read("What one ring sends you", "All the charges on a ring are equally far from you. So their signals left at the same time, and they all count with the same acceleration a. (I'm treating every charge as if you saw it shake completely sideways. For the far rings that isn't true, and we'll come back to it.)", "One charge gives −q a/(4πε₀ c² r), and there are η × 2πr Δr of them:", "η × 2πr Δr × (−q a)/(4πε₀ c² r)", "Now watch what happens to r. A ring farther out has more charges, in proportion to r, but each of them is weaker by the same factor. So r cancels! And since 2π over 4π is ½, every ring gives you", "−(η q/2ε₀c²) × a Δr", "A faraway ring counts just as much as a near one. The only difference is that its signal is older."),
  work("Adding up the past", ["Now we add up all the rings. Each one gives −(η q/2ε₀c²) × a Δr, but the a is different for each, because the farther out a ring is, the longer ago its signal left. In the drawing you see the sheet from the side, cut into three rings.",
    OLD_NEWS], [
    ["A ring farther out by Δr: earlier by Δt = Δr/c", "Its signal has that much farther to travel, so to reach you now, it had to leave that much earlier.", point("ring1", "ring2", "ring3")],
    ["The share of a ring: −(η q/2ε₀c) × a Δt", "Replace Δr with c Δt, and one c cancels. We've turned a sum over the sheet into a sum over time."],
    ["a Δt = change of the velocity", "Acceleration is how much velocity you gain per second. So multiplied by a short time, it's the velocity gained in that time.", "What is an acceleration times a short time?"],
    ["All the changes: 3 + 2 − 1 = 4", "Say the charges start at rest, gain 3, then gain 2 more, then lose 1. The farthest ring is still showing you the first change and the nearest one the last. Add them all up and you get 4, which is the velocity the charges ended up with.", point("ring1", "ring2", "ring3", "+changes")],
    ["From long ago until t − z/c", "The latest signal comes from the nearest point of the sheet, and it left at t − z/c. The rings farther out show you every earlier moment, back to when the charges were at rest."],
    ["E = −(η q / 2ε₀c) × (velocity of the charges at the time t − z/c)", "So adding up all the rings gives us the velocity at that latest moment, times the constants in front."],
  ], "We've added up endlessly many rings, each from a different time in the past, and what came out is a single velocity."),
  read("A flat wave", "This isn't what a single charge does. There the field followed the acceleration. For a whole sheet it follows the velocity, delayed by the time z/c that light needs to reach you.", "There's another difference, and it's even more surprising. The distance z appears only in the delay. There's no r on the bottom anymore, so if you move away from the sheet, the field gets later but not weaker. The wave from one charge spreads over a larger and larger sphere and thins out, while this one has nowhere to spread. We call it a flat wave, or a plane wave, because its crests are flat, like the sheet.",
    FLAT, "We still owe an explanation for the far rings, which you see at a slant. The next few steps take care of that, and for an endless sheet the answer turns out to be exactly the same."),
  read("Going deeper: the rings seen at a slant",
    "There are two reasons to worry about the far rings. A charge far out in the sheet shakes partly toward you, and that part of its motion sends you no light. Also, we used only the radiation. The full law from the lesson “Shaking charges make light” has two more parts that fade faster with distance, but the far rings have so many charges that we can't just ignore them. So let's do it properly, with every ring and all three parts. Here's the whole law again, where e is an arrow of length 1 that points from you to the charge:",
    "E = −q/(4πε₀) × [ e/r² + (r/c) × (rate of change of e/r²) + (1/c²) × (second rate of change of e) ]",
    "(We only have to count what changes. When the charges are at rest, they're spread evenly around each ring, and their fields along the sheet cancel.)",
    "First we'll find out how e changes when a charge moves, averaged around a ring. Then we do the same for e/r², put both into the law, and add up the rings."),
  work("Going deeper: how the arrow e changes", ["Draw two lines on the sheet, X and Y, that cross at right angles at the point nearest to you. The charges shake along the X line. If a charge at (X, Y) moves a small distance x along that line, how much does the part of e along the line change? (In the other directions, the changes on opposite sides of the ring cancel.)",
    STEP], [
    ["The arrow e has the part X/r along that line", "The line from you to the charge is r long, and it covers a distance X in that direction. The arrow e is the same line shrunk to length 1, so divide by r.", point("e", "r", "X")],
    ["The charge moves: the top grows by x", "By itself, that makes X/r grow by x/r.", point("x", "X")],
    ["But r grows as well, by x X/r", "The charge also gets farther from you. Only the fraction X/r of its step points directly away from you.", point("x", "r")],
    ["That takes away x X²/r³", "The slope of 1/r is −1/r², so for each unit that r grows, X/r falls by X/r². Multiply that by the growth x X/r."],
    ["Together the part changes by (x/r)(1 − X²/r²)", "Combine the two and take out the x/r they share."],
    ["Around a ring X² is on average half of ρ²", "X² and Y² always add up to ρ², and a ring has no reason to prefer one over the other.", "X² + Y² = ρ². What is X² on average, all around the ring?", point("ring", "X", "Y")],
    ["1 − ½ρ²/r² = 1 − ½(1 − z²/r²) = ½(1 + z²/r²)", "Use ρ² = r² − z² to get rid of ρ. So on average the change is ½(1 + z²/r²) x/r."],
  ], "Directly in front of you r = z, and the motion counts in full. Very far out, only half of it does. This is the loss we were worried about."),
  work("Going deeper: the same for e/r²", ["The part of e/r² along the X line is X/r³. The charge makes the same small step x."], [
    ["The top grows by x: x/r³", "This is the same as before, with r³ in place of r."],
    ["r grows by x X/r, and that takes away 3x X²/r⁵", "The slope of 1/r³ is −3/r⁴. Multiply it by X and by the growth x X/r."],
    ["It changes by (x/r³)(1 − 3X²/r²)", "Again, take out what the two have in common."],
    ["1 − (3/2)(1 − z²/r²) = ½(3z²/r² − 1)", "We found that X²/r² averages ½(1 − z²/r²), so put that in. The average change is ½(3z²/r² − 1) x/r³."],
  ], "In front of you it counts in full again. Far out the factor is −½, because there the growing distance takes away more than the step adds."),
  read("Going deeper: two averages in hand", "So when the charges take a small step x along the X line, these are the average changes around a ring, first for e and then for e/r²:", "½(1 + z²/r²) x/r", "½(3z²/r² − 1) x/r³", "The law also asks how fast e/r² changes, and for the second rate of change of e. That turns out to be easy, because z and r only describe where the ring is, and the ring stays put. The only thing that changes with time is x, the position of the charges. Its rate of change is their velocity v, and its second rate of change is their acceleration a. So for a rate we write v instead of x, and for a second rate a, always meaning the values when the signal left."),
  work("Going deeper: one ring with all three parts", ["Now put the two averages into the law, and multiply by the number of charges on the ring, η × 2πr Δr."], [
    ["First part: ½(3z²/r² − 1) x/r³", "This is e/r² itself, or rather how much it has changed."],
    ["Second part: (r/c) × ½(3z²/r² − 1) v/r³", "The law wants the rate of change of e/r² here, so x becomes v."],
    ["Third part: (1/c²) × ½(1 + z²/r²) a/r", "And here it wants the second rate of change of e, so x becomes a."],
    ["In front: −(η q/2ε₀) × r Δr", "This is −q/(4πε₀) times the number of charges. As before, 2π over 4π is ½, but this time an r is left over."],
    ["½(1 + z²/r²) a/c² + ½(3z²/r² − 1)(v/(c r) + x/r²)", "Multiply that r into all three parts. The parts with v and x have the same factor, so we can put them together.", "Now multiply each part by the r that is left over. What does the sum look like?"],
  ], "So one ring gives you −(η q/2ε₀) × Δr times this long expression. Before, we had just a/c² in its place, so for a single ring our simple answer wasn't quite right."),
  read("Going deeper: a sum that comes to nothing", "But we don't need each ring to be right. We need the total to be right, and it will be if the errors of all the rings cancel. Here's how that could happen. Suppose the error on each ring is the change in some quantity W from that ring to the next. Then all the errors together are just the last value of W minus the first, and those might both be zero.", "Can we find such a W? The error is the long expression minus a/c². Its a/c² part has the factor ½(1 + z²/r²) − 1, which is −½(1 − z²/r²). Now, going out by Δr makes the signal older by Δr/c, so v drops by a Δr/c. If W contained ½(1 − z²/r²) v/c, its change would give us exactly that part. In the same way, x drops by v Δr/c, so a term with x will give us one with v. That suggests trying", "W = ½(1 − z²/r²)(v/c + x/r)", "We got this from only one part of the expression, so it's a guess, and we have to check whether the rest fits."),
  work("Going deeper: how W changes", ["Let's go from one ring to the next and see how W = ½(1 − z²/r²)(v/c + x/r) changes. If the guess is right, we'll get the long expression minus a/c²."], [
    ["The first bracket grows by 2z²/r³ × Δr", "The slope of 1/r² is −2/r³, and the minus sign in front of z²/r² turns that into growth."],
    ["v/c falls by a Δr/c²", "The signal is older by Δr/c, so v is smaller by a Δr/c. Then divide by c."],
    ["x/r falls by v Δr/(c r) and by x Δr/r²", "Two things happen here: x is older too, so it falls by v Δr/c, and dividing by a larger r makes the fraction smaller."],
    ["(z²/r³)(v/c + x/r) − ½(1 − z²/r²)(a/c² + v/(c r) + x/r²)", "W is a product, so it changes by the change of the first bracket times the second, plus the first times the change of the second. The ½ in W turns 2z²/r³ into z²/r³, and all of this is multiplied by Δr."],
    ["In front of v/(c r) + x/r²: z²/r² − ½(1 − z²/r²) = ½(3z²/r² − 1)", "Now sort the terms. If we move one 1/r into the first bracket, it becomes z²/r² times (v/(c r) + x/r²). That same bracket appears in the second piece, so we can add the factors in front."],
    ["In front of a/c²: −½(1 − z²/r²) = ½(1 + z²/r²) − 1", "This is the part we built W from, so of course it fits."],
    ["W changes by Δr × (our long expression − a/c²)", "Both factors match the ones for the ring, except for the extra −1 with a/c².", "Lay this beside the long expression for the ring. What is different?"],
  ], "The guess was right, and every term fits. So each ring gives what we had before, plus the change in W."),
  read("Going deeper: the books balance", "Now add up all the rings. The a/c² from each ring is the sum we already did, and it gives the velocity. The changes in W add up to its last value minus its first.", "On the first ring r = z, so the bracket 1 − z²/r² is zero, and W is zero. The signal from the last ring left before the charges started to shake, when v and x were both zero, so W is zero there too. All those errors add up to nothing.", "What the far rings lose because you see them at a slant, the other two parts of the law give back exactly. So E = −(η q/2ε₀c) × velocity is right at every distance from an endless sheet, near or far."),
  ask("You move twice as far from a very large sheet of shaking charges. The sheet still looks huge from there. What happens to the size of the field?", 2, [["It drops to a quarter of what it was", "That's how the field of a single charge at rest behaves."], ["It drops to half of what it was", "That's the radiation from a single charge. With a sheet, the farther back you go, the more charges there are at nearly the same distance to help."], ["It stays the same, only later", "Right. It's a flat wave, so it moves on without spreading out. If you went so far away that the sheet looked small, it would start to fade."]]),
], [
  "Diffraction is what you get when many waves add up. Lay their arrows tip to tail, and the line from start to end is the total.",
  "n equal sources give I = I₁ sin²(nφ/2) / sin²(φ/2). The longer the row, the thinner the beam.",
  "A grating sends each color where d sin θ = m λ, and it can tell colors apart down to Δλ/λ = 1/(m n). In general, to detect a difference Δf in frequency you have to compare for a time 1/Δf.",
  "An opening of width L spreads light by an angle of about λ/L, and that limits what every telescope and microscope can see.",
  "A soap film gets its colors from two reflections, one of them flipped. Layers of atoms reflect X-rays where 2 d sin θ = m λ.",
  "At the edge of a shadow you get a quarter of the light, with fine bright and dark bands next to it.",
  "A large sheet of shaking charges makes a flat wave that follows their velocity and doesn't fade with distance. In the next lesson, that sheet will be a thin slice of glass.",
]);

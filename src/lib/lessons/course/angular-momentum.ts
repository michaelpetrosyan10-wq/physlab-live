import type { Of, Part, Tone } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

type Free = Of<"free">;
type Place = [number, number];
type Space = [number, number, number];
/** A place, so far from another and turned by so many degrees against the clock. */
const reach = (r: number, degrees: number, [x, y]: Place = [0, 0]): Place => [x + r * Math.cos((degrees * Math.PI) / 180), y + r * Math.sin((degrees * Math.PI) / 180)];
const UP: Space = [0, 0, 1];
/** Halves in a row, each an arrow up (u) or down (d), around a place. Capitals have just been turned over: they are orange. */
const halves = ([x, y]: Place, spins: string, name: string, step = 0.5): Part[] => [...spins].map((s, i): Part => {
  const way = /u/i.test(s) ? 0.4 : -0.4, px = x + (i - (spins.length - 1) / 2) * step;
  return { arrow: [[px, y - way], [px, y + way]], tone: /[ud]/.test(s) ? "blue" : "orange", name };
});
/** A bow that shows how something turns around a vertical line, seen a little from above. m = +1 turns against the clock. */
const turning = (m: number, x: number, up: number, r: number, tone: Tone, name: string): Part => ({ arc: [x, 0, up], r, from: m > 0 ? 200 : 340, to: m > 0 ? 335 : 205, around: UP, tip: true, tone, weight: "normal", name });

/** Three stairs of m, for spins of one half, one, and three halves. */
const stairs: Free = { kind: "free", shows: "Three stairs", alt: "Three stairs beside each other, for the spins one half, one and three halves. The first has two levels, ½ and −½. The second has three, 1, 0 and −1. The third has four, 3/2, ½, −½ and −3/2. Small arrows lead down from level to level: one, two and three steps.", parts: [
  { line: [[-0.7, 0], [7.9, 0]], dash: true, tone: "quiet" },
  ...([[1, "½", "blue"], [2, "1", "orange"], [3, "3/2", "gold"]] as [number, string, Tone][]).flatMap(([steps, j, tone], i): Part[] => [
    ...Array.from({ length: steps + 1 }, (_, k): Part[] => {
      const twice = steps - 2 * k, y = twice * 0.7;
      const m = twice % 2 ? `${twice < 0 ? "−" : ""}${Math.abs(twice) === 1 ? "½" : "3/2"}` : `${twice < 0 ? "−" : ""}${Math.abs(twice) / 2}`;
      return [{ line: [[3 * i - 0.6, y], [3 * i + 0.6, y]], tone, weight: "thick", name: j }, { text: m, at: [3 * i + (i === 2 ? 1.25 : 1.1) + (twice < 0 ? 0.08 : 0), y], tone, name: j }, ...(k ? [{ arrow: [[3 * i, y + 1.32], [3 * i, y + 0.12]], tone: "quiet", weight: "thin", name: j } as Part] : [])];
    }).flat(),
    { text: `j = ${j}`, at: [3 * i, -2.85], name: j },
  ]),
] };

/** An atom that turns, or what is left of it after it has sent a photon up. */
const letsGo = (after: boolean): Free => ({ kind: "free", shows: after ? "An atom at rest and a photon above it" : "An atom that turns", view: { turn: 0, lift: 22 }, parts: [
  { line: [[0, 0, -1.5], [0, 0, 3.9]], dash: true, tone: "quiet", name: "axis" },
  { circle: [0, 0, 0], r: 0.6, fill: true, tone: "gold", label: after ? "0" : "", name: "atom" },
  ...(after ? [{ wave: [[0, 0, 0.8], [0, 0, 3.5]], tip: true, tone: "blue", name: "photon" } as Part, turning(1, 0, 1.9, 0.75, "blue", "photon"), { text: "+1", at: [1.25, 0, 1.75], tone: "blue", name: "photon" } as Part] : [turning(1, 0, 0, 1.05, "orange", "atom"), { text: "+1", at: [1.45, 0, -0.35], tone: "orange", name: "atom" } as Part]),
] });

/** The right fist and its image. The bow in front of each runs the way the fingers curl, and above it the photon flies up. */
const fists: Free = { kind: "free", shows: "A right fist beside a mirror, and its image", alt: "A mirror stands upright in the middle. On the left is a right fist with its thumb up. A bow around the thumb runs the way the fingers curl, from the left to the right in front. It is marked m = +1, and a photon flies up from the thumb. On the right is the image, a left fist. Its thumb is up too, and a photon flies up from it, but the bow runs the other way. It is marked m = −1.", parts: [
  { line: [[0, -1.3], [0, 4.6]], weight: "thick", tone: "purple", name: "mirror" }, { text: "mirror", at: [0, 5], tone: "purple", name: "mirror" },
  ...[-1, 1].flatMap((side): Part[] => {
    const x = 2.15 * side, tone: Tone = side < 0 ? "blue" : "orange", name = side < 0 ? "atom" : "image";
    const bow = (from: number, to: number): Place[] => Array.from({ length: 25 }, (_, i): Place => { const a = ((from + ((to - from) * i) / 24) * Math.PI) / 180; return [x - side * 0.85 * Math.cos(a), 1.85 + 0.27 * Math.sin(a)]; });
    return [
      { line: bow(0, 180), tone, weight: "thick", name }, { wave: [[x, 1.45], [x, 4.2]], tip: true, tone, name }, { thing: "hand", at: [x, 0], size: 1.3, flip: side > 0, name },
      { arrow: bow(180, 330), tone, weight: "thick", name }, { text: side < 0 ? "m = +1" : "m = −1", at: [x + 0.15 * side, -1.05], tone, name }, { text: side < 0 ? "right" : "left", at: [x + 1.1 * side, 3.4], tone, name },
    ];
  }),
] };

/** The vertical axis of the atom, and the new one along the flight of the photon. */
const slanted: Free = { kind: "free", shows: "An atom and a photon that flies off at a slant", alt: "An atom with its spin along the dotted vertical axis, marked m = +1. A photon flies off up to the right. The new axis, a dotted line, runs along its flight and makes the angle θ with the vertical.", points: { O: [0, 0], far: reach(4.4, 40) }, parts: [
  { line: [[0, -1.3], [0, 3.2]], dash: true, tone: "quiet", name: "vertical" }, { line: [reach(0.85, 220), "far"], dash: true, tone: "purple", name: "new axis" },
  { arrow: [[-0.95, -0.7], [-0.95, 0.9]], tone: "orange", weight: "thick", name: "spin" }, { text: "m = +1", at: [-2.1, 0.1], tone: "orange", name: "spin" },
  { circle: "O", r: 0.5, fill: true, tone: "gold", name: "atom" }, { wave: [reach(0.7, 40), reach(3.3, 40)], tip: true, tone: "blue", name: "photon" },
  { angle: [[0, 3], "O", "far"], label: "θ", out: 1.7, tone: "purple", name: "θ" }, { text: "new axis", at: [4.1, 2.1], tone: "purple", name: "new axis" }, { text: "photon", at: [1.55, 2.25], tone: "blue", name: "photon" },
] };
/** From the atom to the photon: first what the new axis finds, then what flies along it. */
const twice: Free = { kind: "free", shows: "Ways from the atom to the photon", alt: "On the left the atom with m = +1 along the vertical. Three arrows lead to the three answers along the flight: to +1 with (1 + cosine θ)/2, to 0 with minus sine θ over root 2, and to −1 with (1 − cosine θ)/2. From +1 an arrow with a leads on to a right-handed photon, and from −1 one with a to a left-handed photon. From 0 nothing leads on.", parts: [
  ...([["+1", 2.1, "blue", "(1 + cos θ)/2", "right-\nhanded"], ["0", 0, "quiet", "−sin θ/√2", "no\nphoton"], ["−1", -2.1, "gold", "(1 − cos θ)/2", "left-\nhanded"]] as [string, number, Tone, string, string][]).flatMap(([m, y, tone, first, end]): Part[] => [
    { arrow: [[0.75, y * 0.18], [3.9, y * 0.86]], tone, name: m }, { circle: [4.5, y], r: 0.52, fill: true, tone, label: m, name: m },
    { text: first, small: true, at: y ? [1.55, y * 0.78] : [2.65, 0.4], tone, name: m }, ...(y ? [{ arrow: [[5.15, y], [6.6, y]], tone, label: "a", side: "above", name: m } as Part] : []), { text: end, at: [7.7, y], tone, name: m },
  ]),
  { circle: [0, 0], r: 0.6, fill: true, tone: "orange", label: "+1", name: "atom" },
] };

/** How many photons go each way, as the distance of a line from the atom. */
const pattern = (count: (cos: number) => number, up: string, side: string): Free => ({ kind: "free", shows: "A line around an atom, as far from it as many photons go that way", parts: [
  { line: Array.from({ length: 72 }, (_, i): Place => reach(2 * count(Math.sin((i * 5 * Math.PI) / 180)), i * 5)), closed: true, fill: true, tone: "orange", name: "pattern" },
  { line: [[0, -2.5], [0, 2.5]], dash: true, tone: "quiet", name: "axis" },
  ...[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].flatMap((a): Part[] => { const r = 2 * count(Math.sin((a * Math.PI) / 180)); return r > 0.6 ? [{ arrow: [[0, 0], reach(r, a)], tone: "blue", weight: "thin", name: "pattern" }] : []; }),
  { dot: [0, 0], size: 1.3 }, { text: up, at: [0.4, 2.3], name: "up" }, { text: side, at: [2 * count(0) + 0.4, 0], name: "side" },
] });

/** The photon at the start, after inversion, and after half a turn about y. Each has its flight along z and its two directions x and y. */
const moved: Free = { kind: "free", shows: "One photon in three positions", view: { turn: 28, lift: 26 }, alt: "Three pictures in a row, each with three arrows from one point. At first the photon flies up. Its arrow x points to the right and its arrow iy to the back. Turned around, it flies down, and −x points to the left and −iy to the front. After half a turn about the y line it flies up again. x points to the right once more, and −iy still to the front.", parts: ([["at\nfirst", 1, 1, 1, ["start", "start"]], ["after\ninversion", -1, -1, -1, ["flight 2", "shaking 2"]], ["after the\nhalf turn", 1, 1, -1, ["flight 3", "shaking 3"]]] as [string, number, number, number, [string, string]][]).flatMap(([title, z, x, y, [flight, shaking]], i): Part[] => {
  const base: Space = [4 * i * Math.cos((28 * Math.PI) / 180), 4 * i * Math.sin((28 * Math.PI) / 180), 0];
  const from = (right: number, away: number, up: number): Space => [base[0] + right, base[1] + away, base[2] + up];
  const s = (sign: number, letter: string) => `${sign < 0 ? "−" : ""}${letter}`;
  return [
    { line: [from(0, -1.7, 0), from(0, 1.7, 0)], dash: true, tone: "quiet", name: flight },
    { arrow: [base, from(1.5 * x, 0, 0)], tone: "blue", name: shaking }, { text: s(x, "x"), at: from(x > 0 ? 1.85 : -2.1, 0, 0), tone: "blue", name: shaking },
    { arrow: [base, from(0, 1.75 * y, 0)], tone: "orange", name: shaking }, { text: s(y, "i y"), at: y > 0 ? from(0.05, 2.3, 0.15) : from(-0.1, -2.35, -0.15), tone: "orange", name: shaking },
    { arrow: [base, from(0, 0, 2 * z)], tone: "gold", weight: "thick", name: flight }, { dot: base, name: i ? flight : "start" },
    { text: title, at: from(0, 0, -3.1), name: i ? flight : "start" },
  ];
}) };

/** A wheel seen from above. One piece at 35 degrees, and its image on the opposite side. */
const wheelTurned: Free = { kind: "free", shows: "A wheel from above, with one piece and its image", alt: "A wheel, seen from above. A piece at its rim, in blue, moves on against the clock. Its image, in orange, lies just opposite, and its velocity points just the opposite way. So the image also moves on against the clock.", parts: [
  { circle: [0, 0], r: 2, fill: true, tone: "quiet", name: "wheel" }, { line: [reach(2, 35), reach(2, 215)], dash: true, tone: "purple", name: "opposite" }, { dot: [0, 0], name: "wheel" },
  { arrow: [reach(2, 35), reach(1.5, 125, reach(2, 35))], tone: "blue", weight: "thick", name: "piece" }, { dot: reach(2, 35), tone: "blue", size: 2, name: "piece" }, { text: "a piece", at: [2.85, 1.25], tone: "blue", name: "piece" },
  { arrow: [reach(2, 215), reach(1.5, 305, reach(2, 215))], tone: "orange", weight: "thick", name: "image" }, { dot: reach(2, 215), tone: "orange", size: 2, name: "image" }, { text: "its image", at: [-3, -1.2], tone: "orange", name: "image" },
  { arc: [0, 0], r: 1.2, from: 100, to: 175, tip: true, tone: "purple", weight: "normal", name: "turning" },
] };

const fromTheSide: Free = { kind: "free", shows: "An atom and light that leaves to the side", view: { turn: 22, lift: 20 }, alt: "An atom turns around its vertical axis. Light leaves it exactly to the side, to the right. Across this flight there are two directions. The line x runs up and down, along the axis of the atom. The line y runs level, from the front to the back, across that axis.", parts: [
  { line: [[0, 0, -1.7], [0, 0, 2]], dash: true, tone: "quiet", name: "axis" }, { text: "axis", at: [0, 0, 2.35], tone: "quiet", name: "axis" },
  { circle: [0, 0, 0], r: 0.5, fill: true, tone: "gold", name: "atom" }, { arc: [0, 0, 0], r: 0.95, from: 195, to: 330, around: UP, tip: true, tone: "purple", weight: "normal", name: "atom" }, { text: "m = +1", at: [-0.35, 0, -1.25], tone: "purple", name: "atom" },
  { arrow: [[0.8, 0, 0], [4.2, 0, 0]], tone: "ink", name: "light" }, { line: [[4.4, 0, 0], [6.1, 0, 0]], dash: true, tone: "quiet" }, { text: "light", at: [2.4, 0, 0.55], name: "light" },
  { arrow: [[5.2, 0, -1.4], [5.2, 0, 1.4]], both: true, tone: "blue", weight: "thick", name: "x" }, { text: "x", at: [5.2, 0, 1.8], tone: "blue", name: "x" },
  { arrow: [[5.2, -1.9, 0], [5.2, 1.9, 0]], both: true, tone: "orange", weight: "thick", name: "y" }, { text: "y", at: [5.2, 2.5, 0], tone: "orange", name: "y" },
] };

/** Two ways in and two ways out: the amplitude for each pair. The two in which the hand stays the same are blue. */
const inAndOut: Free = { kind: "free", shows: "The amplitudes for two ways in and two ways out", alt: "A table with two rows and two columns. A row stands for the light that comes in: right-handed, which makes m = +1, or left-handed, which makes m = −1. A column stands for the light that comes out. Right in and right out has (1 + cosine θ)/2, and so has left in and left out. Where the hand changes, the table has minus (1 − cosine θ)/2 both times.", parts: [
  ...[0, 1].map((i): Part => ({ line: [[3.7 * i, 1.4 - 1.4 * i], [3.7 * i + 3.7, 1.4 - 1.4 * i], [3.7 * i + 3.7, 2.8 - 1.4 * i], [3.7 * i, 2.8 - 1.4 * i]], closed: true, fill: true, tone: "blue", weight: "none", name: "same hand" })),
  ...[0, 1.4, 2.8].map((y): Part => ({ line: [[0, y], [7.4, y]], tone: "quiet", weight: "thin" })), ...[0, 3.7, 7.4].map((x): Part => ({ line: [[x, 0], [x, 2.8]], tone: "quiet", weight: "thin" })),
  { text: "right out", at: [1.85, 3.25], tone: "blue", name: "out" }, { text: "left out", at: [5.55, 3.25], tone: "blue", name: "out" }, { text: "right in\nm = +1", at: [-1.3, 2.1], tone: "gold", name: "in" }, { text: "left in\nm = −1", at: [-1.3, 0.7], tone: "gold", name: "in" },
  ...[0, 1].flatMap((row) => [0, 1].map((column): Part => ({ text: row === column ? "(1 + cos θ)/2" : "−(1 − cos θ)/2", at: [1.85 + 3.7 * column, 2.1 - 1.4 * row], name: row === column ? "same hand" : "other hand" }))),
] };

/** Light comes in from below and is scattered at θ, in the plane of the picture. The short lines show how it shakes: in this plane and across it. The view is one in which no line of shaking seems to lie along a flight. */
const THETA = 55, LONG = 1.8, SIN = Math.sin((THETA * Math.PI) / 180), COS = Math.cos((THETA * Math.PI) / 180);
const scattered: Free = { kind: "free", shows: "Light that comes in from below and goes off at a slant", view: { turn: -46, lift: 24 }, alt: "Light flies up to an atom and goes off at the angle θ from its old way, up to the right. Before the atom it shakes along x, in the plane of the two flights, or along y, across this plane, both with the size 1. Behind the atom the shaking in the plane has the size cosine θ, and the shaking across the plane still has the size 1.", points: { O: [0, 0, 0] }, parts: [
  { line: [[0, 0, 0.4], [0, 0, 3]], dash: true, tone: "quiet" }, { line: [[0, 0, -4.9], [0, 0, -2.2]], dash: true, tone: "quiet" }, { line: [[2.8 * SIN, 0, 2.8 * COS], [5.9 * SIN, 0, 5.9 * COS]], dash: true, tone: "quiet" },
  { arrow: [[0, 0, -2.4], [0, 0, -0.5]], tone: "ink", name: "light" }, { arrow: [[0.5 * SIN, 0, 0.5 * COS], [2.8 * SIN, 0, 2.8 * COS]], tone: "ink", name: "light" }, { text: "light", at: [-1.75, 0, -1.4], name: "light" },
  { angle: [[0, 0, 3], "O", [SIN, 0, COS]], out: 1.5, label: "θ", tone: "purple", name: "θ" }, { circle: "O", r: 0.42, fill: true, tone: "gold", name: "atom" },
  { arrow: [[-LONG, 0, -3.8], [LONG, 0, -3.8]], both: true, tone: "blue", weight: "thick", name: "x" }, { text: "x", at: [LONG + 0.5, 0, -3.8], tone: "blue", name: "x" },
  { arrow: [[0, -LONG, -3.8], [0, LONG, -3.8]], both: true, tone: "orange", weight: "thick", name: "y" }, { text: "y", at: [0, LONG + 0.5, -3.8], tone: "orange", name: "y" },
  { arrow: [[4.6 * SIN, -LONG, 4.6 * COS], [4.6 * SIN, LONG, 4.6 * COS]], both: true, tone: "orange", weight: "thick", name: "across" }, { text: "1", at: [4.6 * SIN, LONG + 0.45, 4.6 * COS], tone: "orange", name: "across" },
  { arrow: [[4.6 * SIN - LONG * COS * COS, 0, 4.6 * COS + LONG * COS * SIN], [4.6 * SIN + LONG * COS * COS, 0, 4.6 * COS - LONG * COS * SIN]], both: true, tone: "blue", weight: "thick", name: "in the plane" }, { text: "cos θ", at: [4.6 * SIN + 1.15, 0, 4.6 * COS - 1.6], tone: "blue", name: "in the plane" },
] };

/** What three eyes see of a line that shakes level: its width square to their line of sight. */
const seen: Free = { kind: "free", shows: "A shaking line and three eyes", alt: "An atom shakes along a horizontal line. Three eyes look at it. The one straight above sees the whole line, 1. The one at the angle θ from the vertical sees it shortened, cosine θ. The one at the side looks along the line and sees nothing of it, 0.", parts: [
  { arrow: [[-1, 0], [1, 0]], both: true, tone: "orange", weight: "thick", name: "shaking" }, { circle: [0, 0], r: 0.24, fill: true, tone: "gold", name: "shaking" },
  ...([[90, "1"], [50, "cos θ"], [0, "0"]] as [number, string][]).flatMap(([a, label]): Part[] => {
    const half = Math.sin((a * Math.PI) / 180), far = a === 50 ? 3 : 2.3, mid = reach(far, a), ends = [1, -1].map((s) => reach(half * s, a - 90, mid));
    return [
      ...(half > 0.01 ? [{ line: [[1, 0], ends[0]], dash: true, tone: "quiet", weight: "thin" } as Part, { line: [[-1, 0], ends[1]], dash: true, tone: "quiet", weight: "thin" } as Part, { line: ends, tone: "blue", weight: "thick", name: label } as Part] : [{ line: [[1.2, 0], [3, 0]], dash: true, tone: "quiet", weight: "thin" } as Part]),
      { thing: "eye", at: reach(far + 1.1, a), size: 0.75, turn: a - 90, name: label }, { text: label, at: reach(far + (a === 50 ? 2 : 1.85), a), tone: "blue", name: label },
    ];
  }),
  { angle: [[0, 2], [0, 0], reach(2, 50)], label: "θ", tone: "purple", name: "θ" }, { line: [[0, 0.3], [0, 2.2]], dash: true, tone: "purple", weight: "thin", name: "θ" }, { line: [reach(0.3, 50), reach(2.9, 50)], dash: true, tone: "purple", weight: "thin", name: "θ" },
] };

/** An electron and a positron on their circle, with their spins, and the photons in which they end. */
const positronium = (parallel: boolean): Free => ({ kind: "free", shows: parallel ? "Two equal spins, and three photons" : "Two opposite spins, and two photons", parts: [
  { circle: [0, 0], r: 0.62, dash: true, tone: "quiet", name: "pair" }, { dot: [-0.62, 0], sign: "−", size: 0.9, name: "pair" }, { dot: [0.62, 0], sign: "+", size: 0.9, name: "pair" },
  { arrow: [[-1.4, -0.35], [-1.4, 0.65]], tone: "purple", name: "spins" }, { arrow: parallel ? [[1.4, -0.35], [1.4, 0.65]] : [[1.4, 0.65], [1.4, -0.35]], tone: "purple", name: "spins" },
  ...(parallel ? [90, 210, 330] : [90, 270]).map((a): Part => ({ wave: [reach(a % 180 === 90 ? 1 : 1.45, a), reach(3.2, a)], tip: true, tone: "blue", name: "photons" })),
] });

/** Two photons that fly apart along a vertical line. A thick arrow is the ħ of each, along its flight if it is right-handed. */
const pairs: Free = { kind: "free", shows: "Four pairs of photons", alt: "Four pairs of photons, each with one that flies up and one that flies down. A thick arrow beside each shows its ħ, counted along the vertical line. Both right: up above, down below, together 0. Both left: down above, up below, together 0. Upper right and lower left: both up, together +2. Upper left and lower right: both down, together −2.", parts: ([["both\nright", 1, 1, "0", "both right"], ["both\nleft", -1, -1, "0", "both left"], ["right,\nleft", 1, -1, "+2", "one of each"], ["left,\nright", -1, 1, "−2", "one of each"]] as [string, number, number, string, string][]).flatMap(([title, upper, lower, sum, name], i): Part[] => {
  const x = 2.4 * i, tone = (hand: number): Tone => (hand > 0 ? "blue" : "orange");
  return [
    { wave: [[x, 0.2], [x, 2.4]], tip: true, tone: "quiet", name: "flight" }, { wave: [[x, -0.2], [x, -2.4]], tip: true, tone: "quiet", name: "flight" }, { dot: [x, 0], tone: "gold", size: 1.6, name: "flight" },
    { arrow: [[x + 0.65, 1.3 - 0.55 * upper], [x + 0.65, 1.3 + 0.55 * upper]], tone: tone(upper), weight: "thick", name }, { arrow: [[x + 0.65, -1.3 + 0.55 * lower], [x + 0.65, -1.3 - 0.55 * lower]], tone: tone(lower), weight: "thick", name },
    { text: title, at: [x + 0.25, 3.3], name: `title of ${name}` }, { text: sum, at: [x + 0.25, -3], name },
  ];
}) };
/** The same two photons at first, after all directions are turned around, and after half a turn about the dotted horizontal line. Each keeps its color. */
const linked = (move?: "inversion" | "half turn"): Free => ({ kind: "free", shows: "Two photons that fly apart", view: { turn: 0, lift: 22 }, parts: [
  ...(["blue", "orange"] as Tone[]).flatMap((tone, i): Part[] => {
    // Inversion turns the flight around and not the turning. Half a turn turns both.
    const first = i ? -1 : 1, up = move ? -first : first, m = move === "half turn" ? -first : first, name = up === m ? "right" : "left";
    return [{ wave: [[0, 0, 0.25 * up], [0, 0, 2.7 * up]], tip: true, tone, name }, turning(m, 0, 1.4 * up, 0.8, tone, name), { text: name, at: [1.45, 0, 1.55 * up], tone, name }];
  }),
  { dot: [0, 0, 0], tone: "gold", size: 1.6 },
] });
/** With the horizontal line about which the half turn is made. */
const withAxle = (sketch: Free): Free => ({ ...sketch, parts: [{ line: [[-1.6, 0, 0], [1.9, 0, 0]], dash: true, tone: "purple", name: "axle" }, ...sketch.parts] });

/** What sends the light, and how the light shakes for someone who looks from the side: across the axis or along it. */
const sender = (magnet: boolean): Free => ({ kind: "free", shows: magnet ? "A magnet that turns" : "A charge on a circle", view: { turn: 0, lift: 24 }, parts: [
  { line: [[0, 0, -1.1], [0, 0, 1.6]], dash: true, tone: "quiet", name: "axis" },
  { circle: [0, 0, 0], r: 1.3, around: UP, dash: true, tone: "quiet", name: "sender" }, { arc: [0, 0, 0], r: 1.3, from: 215, to: 300, around: UP, tip: true, tone: "purple", weight: "normal", name: "sender" },
  magnet ? { thing: "magnet", at: [0, 0, 0], size: 0.8, name: "sender" } : { dot: [1.3 * Math.cos(-0.9), 1.3 * Math.sin(-0.9), 0], sign: "−", name: "sender" },
  { arrow: magnet ? [[0, 0, -3.9], [0, 0, -1.9]] : [[-1.1, 0, -2.9], [1.1, 0, -2.9]], both: true, tone: magnet ? "blue" : "orange", weight: "thick", name: "light" },
  { text: magnet ? "along" : "across", at: magnet ? [0.95, 0, -2.9] : [0, 0, -3.55], tone: magnet ? "blue" : "orange", name: "light" },
] });

/** Marks beside the two bands of energy: their edges and the zero between them. */
const SEA: Part[] = [
  { text: "+m c²", at: [-1, 3.49], name: "edges" }, { text: "−m c²", at: [-1, 1.91], name: "edges" }, { line: [[-0.4, 2.7], [4.8, 2.7]], dash: true, tone: "quiet", name: "zero" }, { text: "0", at: [-0.8, 2.7], tone: "quiet", name: "zero" },
  { text: "gap", at: [2.1, 1.38], tone: "orange", name: "jump" },
];

/** Two filters on the two sides of a source, with the line that each lets through. */
const tested = (second: "level" | "upright"): Free => ({ kind: "free", shows: "Two photons fly apart to two filters", parts: [
  { dot: [0, 0], tone: "gold", size: 1.8, name: "source" },
  ...[-1, 1].flatMap((side): Part[] => {
    const x = 2.7 * side, stops = side > 0 && second === "upright", upright = side < 0 || second === "upright", name = side < 0 ? "first" : "second";
    return [
      { arrow: [[0.25 * side, 0], [2.15 * side, 0]], tone: "blue", name }, { circle: [x, 0], r: [0.45, 1], fill: true, tone: "gold", name },
      { line: upright ? [[x, -0.85], [x, 0.85]] : [[x - 0.38, 0], [x + 0.38, 0]], tone: "ink", weight: "thick", name },
      ...(stops ? [] : [{ arrow: [[3.25 * side, 0], [4.7 * side, 0]], tone: "blue", name } as Part]), { text: stops ? "stops" : "passes", at: [4.2 * side, 0.65], tone: stops ? "orange" : "blue", name },
    ];
  }),
] });

/** Lists for the second photon, in the three kinds that switch only once. */
const lists: Free = { kind: "free", shows: "Three lists with four answers each", alt: "A table with three rows, one for each kind of list, and four columns, for the second filter at 0, 30, 60 and 90 degrees. At 0 degrees all lists say the opposite of the first photon. At 90 degrees all say the same. The first list switches between 0 and 30 degrees, the second between 30 and 60, the third between 60 and 90. Behind each row stand 100 pairs.", parts: [
  ...["0°", "30°", "60°", "90°"].map((text, i): Part => ({ text, at: [2 * i, 1.15], name: ["at 0°", "at 30°", "at 60°", "at 90°"][i] })),
  ...[0, 1, 2].flatMap((row): Part[] => [
    ...[0, 1, 2, 3].map((i): Part => ({ circle: [2 * i, -1.2 * row], r: 0.42, fill: true, tone: i > row ? "orange" : "blue", ...(i > row && { label: "=" }), name: ["at 0°", "between, at 30°", "between, at 60°", "at 90°"][i] })),
    { line: [[2 * row + 1, -1.2 * row - 0.5], [2 * row + 1, -1.2 * row + 0.5]], tone: "purple", weight: "thick", name: "between" }, { text: "100 pairs", at: [7.9, -1.2 * row], tone: "purple", name: "100 pairs" },
  ]),
  { circle: [0.1, -3.65], r: 0.3, fill: true, tone: "blue", name: "opposite" }, { text: "opposite", at: [1.6, -3.65], tone: "blue", name: "opposite" }, { circle: [4.1, -3.65], r: 0.32, fill: true, tone: "orange", label: "=", name: "same" }, { text: "the same", at: [5.65, -3.65], tone: "orange", name: "same" },
] };

/** The second photon shakes along 90 degrees and meets a filter at 30. */
const bell: Free = { kind: "free", shows: "The line of the light and the line of a filter", alt: "The first filter stood at 0 degrees, a dotted horizontal line. The second photon shakes straight up, along 90 degrees, with an arrow of length 1. The line of its own filter lies at 30 degrees. Between the two are 60 degrees. The part of the arrow along the filter is 0.5 long.", points: { O: [0, 0], light: [0, 3], foot: reach(1.5, 30), far: reach(3.6, 30) }, parts: [
  { line: ["O", [3.6, 0]], dash: true, tone: "quiet", name: "first filter" }, { text: "first filter, 0°", at: [2.1, -0.42], tone: "quiet", name: "first filter" },
  { line: "O far", tone: "gold", name: "filter" }, { text: "filter, 30°", at: [4.3, 2.1], tone: "gold", name: "filter" }, { line: "light foot", dash: true, tone: "quiet" }, { angle: "O foot light", tone: "quiet" },
  { arrow: "O light", tone: "blue", weight: "thick", name: "light" }, { text: "light, 90°", at: [-1.15, 2.6], tone: "blue", name: "light" }, { text: "1", at: [-0.35, 1.5], tone: "blue", name: "light" },
  { arrow: "O foot", tone: "orange", weight: "thick", name: "part" }, { text: "0.5", at: [1.42, 0.36], tone: "orange", name: "part" }, { angle: "light O far", label: "60°", tone: "purple", name: "60°" },
] };

/** One half up and one down before, and one up and one down after. */
const middleAgain = (flip: boolean): Free => ({ kind: "free", shows: flip ? "Both halves flip" : "Both halves stay", parts: [
  ...[1.1, -1.1].flatMap((y, i): Part[] => [
    ...halves([0, y], i ? "d" : "u", "before"), ...halves([2.9, y], (i ? "d" : "u").replace(/./, (s) => (flip ? (s === "u" ? "D" : "U") : s)), "after"),
    { arrow: [[0.35, y], [2.5, y]], tone: flip ? "orange" : "blue", weight: "thin", name: "ways" }, { text: flip ? `${i ? "" : "−"}sin(θ/2)` : "cos(θ/2)", at: [1.45, y + 0.45], tone: flip ? "orange" : "blue", name: "ways" },
  ]),
] });

/** From two up and two down to three up and one down. */
const toThree: Free = { kind: "free", shows: "Four halves before and after", alt: "At the start two halves are up and two down, so a and b are 2. Below stand two ends with three up and one down, so c is 3 and d is 1. For k = 0 both ups have stayed, and one down has flipped up. For k = 1 one up has flipped down, and both downs have flipped up. The flipped ones are orange.", parts: [
  { text: "start", at: [-0.2, 1.5] }, ...halves([2.6, 1.5], "uudd", "start", 0.6), { text: "a = 2, b = 2", at: [5.9, 1.5], name: "start" },
  { line: [[-0.9, 0.75], [7.6, 0.75]], tone: "quiet", weight: "thin" },
  { text: "k = 0", at: [-0.2, 0], name: "k = 0" }, ...halves([2.6, 0], "uuUd", "k = 0", 0.6), { text: "c = 3, d = 1", at: [5.9, 0], name: "k = 0" },
  { text: "k = 1", at: [-0.2, -1.3], name: "k = 1" }, ...halves([2.6, -1.3], "DuUU", "k = 1", 0.6), { text: "c = 3, d = 1", at: [5.9, -1.3], name: "k = 1" },
] };

const detective: Free = { kind: "free", shows: "Two nuclei meet, and two pieces fly off", alt: "A helium nucleus comes from the left and a carbon nucleus from the right, on one level dotted line. In the middle they merge into oxygen with an unknown spin j. About this line m is 0. Then helium flies off up to the right at the angle θ from the line, and carbon the opposite way. About their new line, dotted too, m′ is 0.", points: { O: [0, 0], far: reach(3.9, 38) }, parts: [
  { line: [[-4.4, 0], [4.4, 0]], dash: true, tone: "blue", name: "beam" }, { line: [reach(3.9, 218), "far"], dash: true, tone: "orange", name: "pieces" },
  { arrow: [[-3.5, 0], [-0.9, 0]], tone: "blue", name: "beam" }, { arrow: [[3.5, 0], [0.9, 0]], tone: "blue", name: "beam" }, { arrow: [reach(0.75, 38), reach(2.4, 38)], tone: "orange", name: "pieces" }, { arrow: [reach(0.75, 218), reach(2.4, 218)], tone: "orange", name: "pieces" },
  { circle: [-3.6, 0], r: 0.42, fill: true, tone: "blue", label: "He", plain: true, name: "beam" }, { circle: [3.6, 0], r: 0.42, fill: true, tone: "blue", label: "C", plain: true, name: "beam" },
  { circle: "O", r: 0.62, fill: true, tone: "gold", label: "j ?", name: "oxygen" }, { circle: reach(2.75, 38), r: 0.42, fill: true, tone: "orange", label: "He", plain: true, name: "pieces" }, { circle: reach(2.75, 218), r: 0.42, fill: true, tone: "orange", label: "C", plain: true, name: "pieces" },
  { angle: [[3, 0], "O", "far"], out: 1.5, label: "θ", tone: "purple", name: "θ" }, { text: "m = 0", at: [-3.6, 0.75], tone: "blue", name: "beam" }, { text: "m′ = 0", at: [3.55, 1.55], tone: "orange", name: "pieces" },
] };

/** Everything that two up and two down can turn into, if two up and two down come out again. */
const fourHalves: Free = { kind: "free", shows: "Six ways for four halves", alt: "At the top stands the start, four halves, two up and two down. Below it are the ways they can go. In the first way all four stay. In four ways one up and one down flip: the first or the second up, with the first or the second down. In the last way all four flip. In all six there are two up and two down again.", parts: [
  { text: "start", at: [2.75, 2.15], name: "start" }, ...halves([4.65, 2.15], "uudd", "start"),
  { text: "all stay", at: [0, -1.5], name: "all stay" }, ...halves([0, 0], "uudd", "all stay"),
  { text: "one up, one down flip", at: [4.25, -1.5], name: "one of four" }, ...halves([3.1, 0.65], "DuUd", "one of four"), ...halves([5.4, 0.65], "DudU", "other three"), ...halves([3.1, -0.65], "uDUd", "other three"), ...halves([5.4, -0.65], "uDdU", "other three"),
  { text: "all flip", at: [8.4, -1.5], name: "all flip" }, ...halves([8.4, 0], "DDUU", "all flip"),
  { line: [[1.5, -1.1], [1.5, 1.2]], tone: "quiet", weight: "thin" }, { line: [[7, -1.1], [7, 1.2]], tone: "quiet", weight: "thin" },
] };

const laboratory: Free = { kind: "free", shows: "Three moments, one below the other", alt: "Three moments, one below the other. First carbon flies to carbon along a dotted line. Then helium flies off forward exactly on that line, and neon stays behind, with m = 0 about the line. Then the neon breaks up: a second helium nucleus flies off at the angle θ from the line, and oxygen the opposite way.", points: { N: [0, -0.35], far: reach(2, 40, [0, -0.35]) }, parts: [
  ...[4.2, 2.4, -0.35].map((y): Part => ({ line: [[-3.2, y], [4.4, y]], dash: true, tone: "quiet", name: "line" })),
  { arrow: [[-2.4, 4.2], [-0.6, 4.2]], tone: "blue", name: "carbon" }, { circle: [-2.5, 4.2], r: 0.4, fill: true, tone: "blue", label: "C", plain: true, name: "carbon" }, { circle: [0, 4.2], r: 0.4, fill: true, tone: "blue", label: "C", plain: true, name: "carbon" },
  { arrow: [[2.5, 2.4], [4, 2.4]], tone: "orange", name: "first" }, { circle: [2.4, 2.4], r: 0.4, fill: true, tone: "orange", label: "He", plain: true, name: "first" }, { circle: [0, 2.4], r: 0.45, fill: true, tone: "gold", label: "Ne", plain: true, name: "neon" }, { text: "m = 0", at: [-1.5, 2.85], tone: "gold", name: "neon" },
  { arrow: [reach(0.2, 40, [0, -0.35]), reach(1.5, 40, [0, -0.35])], tone: "orange", name: "second" }, { circle: reach(1.92, 40, [0, -0.35]), r: 0.4, fill: true, tone: "orange", label: "He", plain: true, name: "second" },
  { arrow: [reach(0.2, 220, [0, -0.35]), reach(1.5, 220, [0, -0.35])], tone: "gold", name: "oxygen" }, { circle: reach(1.94, 220, [0, -0.35]), r: 0.42, fill: true, tone: "gold", label: "O", plain: true, name: "oxygen" }, { dot: "N", name: "neon" },
  { angle: [[3, -0.35], "N", "far"], label: "θ", tone: "purple", name: "θ" },
] };

/** The first photon goes up. The case drawn is the one in which it takes +1 along. */
const flashes: Free = { kind: "free", shows: "A nucleus and two photons", alt: "A nucleus on an upright dotted line. The first photon flies straight up the line with +1 or −1. What is left in the nucleus is −1 or +1. The second photon flies off at the angle θ from the first.", points: { O: [0, 0] }, parts: [
  { line: [[0, -1.3], [0, 3.6]], dash: true, tone: "quiet", name: "line" }, { circle: "O", r: 0.55, fill: true, tone: "gold", name: "nucleus" }, { text: "before: 0", at: [-1.95, 0.3], name: "before" },
  { wave: [[0, 0.75], [0, 3.1]], tip: true, tone: "blue", name: "first" }, { text: "+1 or −1", at: [-1.4, 2.4], tone: "blue", name: "first" }, { text: "after: −1 or +1", at: [-2.4, -0.45], tone: "gold", name: "after" },
  { wave: [reach(0.75, 35), reach(3.1, 35)], tip: true, tone: "orange", name: "second" }, { text: "second", at: [3.1, 1.15], tone: "orange", name: "second" }, { angle: [[0, 2], "O", reach(2, 35)], label: "θ", out: 1.35, tone: "purple", name: "second" },
] };

const threeUp: Free = { kind: "free", shows: "Eight ways for three halves up and one down", alt: "At the top stands the start, three halves up and one down, and below it what the flips make of them. In the upper row three are up and one down again: all four have stayed, or one of the three ups and the down have flipped, in three ways. In the lower row one is up and three are down: two of the three ups have flipped, in three ways, or all four have flipped.", parts: [
  { text: "start", at: [2, 3.75], name: "start" }, ...halves([3.9, 3.75], "uuud", "start"),
  { text: "three up, one down again", at: [3.5, 2.3], name: "three up" }, ...["uuud", "DuuU", "uDuU", "uuDU"].flatMap((spins, i) => halves([2.35 * i, 1.3], spins, "three up")),
  { text: "one up, three down", at: [3.5, -0.35], name: "one up" }, ...["DDud", "DuDd", "uDDd", "DDDU"].flatMap((spins, i) => halves([2.35 * i, -1.35], spins, "one up")),
] };

/** The states of two halves at the height of their m, and the families they make. */
const families: Free = { kind: "free", shows: "Four states at the height of their m, and two families", alt: "On the left the four states of two halves, each at the height of its m: up up at 1, up down and down up beside each other at 0, and down down at −1. On the right two families. Spin 1 takes one state from each height. One state at the height 0 is left, and it is spin 0.", parts: [
  ...[1, 0, -1].flatMap((m): Part[] => [{ line: [[-0.4, 1.5 * m], [8.2, 1.5 * m]], dash: true, tone: "quiet", weight: "thin" }, { text: `${m < 0 ? "−" : ""}${Math.abs(m)}`, at: [-0.9, 1.5 * m], name: "m" }]), { text: "m", at: [-0.9, 2.4], name: "m" },
  ...halves([1.6, 1.5], "uu", "states"), ...halves([0.7, 0], "ud", "states"), ...halves([2.5, 0], "du", "states"), ...halves([1.6, -1.5], "dd", "states"),
  ...[1, 0, -1].map((m): Part => ({ line: [[4.4, 1.5 * m], [5.6, 1.5 * m]], tone: "orange", weight: "thick", name: "spin 1" })), { line: [[6.8, 0], [8, 0]], tone: "gold", weight: "thick", name: "spin 0" },
  { text: "spin 1", at: [5, -2.4], tone: "orange", name: "spin 1" }, { text: "spin 0", at: [7.4, -2.4], tone: "gold", name: "spin 0" }, { text: "four states", at: [1.6, -2.4], tone: "blue", name: "states" },
] };
/** The families of two spins, in halves: each has as many levels as its total asks for. */
const half = (twiceM: number) => `${twiceM < 0 ? "−" : ""}${Math.abs(twiceM) === 1 ? "½" : twiceM % 2 ? `${Math.abs(twiceM)}/2` : Math.abs(twiceM) / 2}`;
const combined = (one: number, two: number): Free => ({ kind: "free", shows: "Families of states", alt: `The states of a spin ${half(one)} and a spin ${half(two)}, sorted by their m. At the top, at m = ${half(one + two)}, there is one state, one step down there are two, and two steps down three. They make three families, drawn as three stairs beside each other. The first starts at the top and has the total ${half(one + two)}, the next starts one step lower and has the total ${half(one + two - 2)}, and the last starts two steps down and has the total ${half(one + two - 4)}.`, parts: [
  ...Array.from({ length: one + two + 1 }, (_, i): Part => ({ text: half(one + two - 2 * i), at: [-1.3, -0.85 * i], name: "m" })), { text: "m", at: [-1.3, 0.9], name: "m" }, { text: "ways", at: [7.4, 0.9], tone: "purple", name: "ways" },
  ...Array.from({ length: two + 1 }, (_, k): Part[] => [
    ...Array.from({ length: one + two - 2 * k + 1 }, (_, i): Part => ({ line: [[2.2 * k, -0.85 * (i + k)], [2.2 * k + 1.3, -0.85 * (i + k)]], weight: "thick", tone: (["blue", "orange", "gold"] as const)[k], name: `family ${k}` })),
    { text: `j = ${half(one + two - 2 * k)}`, at: [2.2 * k + 0.65, 0.9], tone: (["blue", "orange", "gold"] as const)[k], name: `family ${k}` }, { text: String(k + 1), at: [7.4, -0.85 * k], tone: "purple", name: "ways" },
  ]).flat(),
] });

/** The three orders of two up and one down. The box holds the first two halves, the deuteron. */
const threeOrders: Free = { kind: "free", shows: "Three orders of two up and one down", alt: "Three rows of three halves. The first two stand in a box, the deuteron, and the third beside it is the neutron. In the first row the deuteron is up up, so it is at +1, and the neutron is down. In the second and third row the deuteron is up down and down up, so it is at 0, and the neutron is up.", parts: [
  { text: "deuteron", at: [0.3, 2.35], tone: "gold", name: "orders" }, { text: "neutron", at: [2.75, 2.35], name: "orders" },
  ...([["uu", "d", "first", "|+1,down⟩"], ["ud", "u", "others", "|0,up⟩"], ["du", "u", "others", "|0,up⟩"]] as [string, string, string, string][]).flatMap(([pair, single, name, state], i): Part[] => {
    const y = 1.3 - 1.3 * i, row = i ? "orders, two rows" : "orders, one row";
    return [
      { line: [[-0.55, y - 0.55], [1.15, y - 0.55], [1.15, y + 0.55], [-0.55, y + 0.55]], closed: true, fill: true, tone: "gold", weight: "thin", name: row },
      ...halves([0.3, y], pair, row, 0.7), ...halves([2.6, y], single, row), { text: state, at: [4.9, y], tone: i ? "blue" : "orange", name },
    ];
  }),
] };

/** Step down from two up and one down: which order leads to which. */
const stepDown: Free = { kind: "free", shows: "Three orders above, three below, and the steps between them", alt: "Above stand the three orders of two up and one down, below the three of one up and two down. From each order above two arrows lead down, one for each of its ups. At each order below two arrows end.", parts: (() => {
  const upper = ["uud", "udu", "duu"], lower = ["udd", "dud", "ddu"], x = [0, 3.2, 6.4];
  return [
    ...upper.flatMap((from, i) => lower.flatMap((to, k): Part[] => ([...from].filter((s, n) => s !== to[n]).length === 1 ? [{ arrow: [[x[i], 0.95], [x[k], -0.95]], weight: "thin", tone: i === 0 ? "orange" : "quiet", name: [...(i === 0 ? ["from one"] : []), ...(k === 2 ? ["to one"] : []), "steps"].join(", ") }] : []))),
    ...upper.flatMap((spins, i) => halves([x[i], 1.5], spins, i === 0 ? "from one, old" : "old")), ...lower.flatMap((spins, i) => halves([x[i], -1.5], spins, i === 2 ? "to one, new" : "new")),
    { text: "a = 2, b = 1", at: [3.2, 2.45], name: "old" },
  ];
})() };

/** The states of two spins one by their two m, with the steps down from the top. */
const ladderOfTwo: Free = { kind: "free", shows: "Pairs of values with steps down between them", alt: "At the top stands +1, +1. Two arrows lead down from it, to +1, 0 and to 0, +1. From +1, 0 arrows lead on to +1, −1 and to 0, 0, and from 0, +1 to 0, 0 and to −1, +1. So two arrows end at 0, 0, and only one at each of its neighbors.", parts: [
  ...([[[0, 4], [-1.6, 2], "first step"], [[0, 4], [1.6, 2], "first step"], [[-1.6, 2], [-3.2, 0], "second step"], [[-1.6, 2], [0, 0], "second step"], [[1.6, 2], [0, 0], "second step"], [[1.6, 2], [3.2, 0], "second step"]] as [Place, Place, string][]).map(([from, to, name]): Part => ({ arrow: [[from[0] + (to[0] - from[0]) * 0.26, from[1] + (to[1] - from[1]) * 0.26], [from[0] + (to[0] - from[0]) * 0.74, from[1] + (to[1] - from[1]) * 0.74]], tone: to[0] === 0 ? "orange" : "blue", name })),
  { text: "+1, +1", at: [0, 4], name: "top" }, { text: "+1, 0", at: [-1.6, 2], name: "first step" }, { text: "0, +1", at: [1.6, 2], name: "first step" },
  { text: "+1, −1", at: [-3.2, 0], name: "second step" }, { text: "0, 0", at: [0, 0], tone: "orange", name: "second step" }, { text: "−1, +1", at: [3.2, 0], name: "second step" },
  ...[2, 1, 0].map((m): Part => ({ text: `m = ${m}`, at: [5.6, 2 * m], tone: "quiet", name: "m" })),
] };

export const LESSON = lesson("angular-momentum", "Angular momentum", "How do you find the spin of something you can't see?", "Learn how spin decides where an atom's light goes, what pairs of photons say about the world, how any spin can be built from halves, how spins add, and how flying particles give away a hidden spin.", 129, [
  read("In steps",
    "Some nuclei exist for less than a trillionth of a second. Nobody has ever seen one, and nobody ever will, yet you can look up their spin in a table. How could anyone know that? By the end of this lesson you'll be able to work it out yourself.",
    "We'll start with what we know about spin. A rotating object can't have just any amount of angular momentum. It only comes in fixed steps. Measure it about any axis you choose, and you get mħ, where ħ is Planck's constant divided by 2π. For an object with spin j, the number m can be j, j − 1, and so on down to −j. That's 2j + 1 different values: two for spin one half, three for spin one, four for spin three halves.",
    stairs,
    "A spinning bicycle wheel has steps too, but its j is about 10³⁴, so one step more or less makes no difference to it. For atoms and nuclei j is a small number, and the steps are everything.",
    "In the last lesson we found two rules. Turning something never changes its j. And as long as no direction in space is special, nothing that happens inside it can change its m. Those rules may sound dry, but they're nearly all we'll need."),
  number("How many different values of m can an object with spin 2 have?", 5, "", "Use 2j + 1.", "2 × 2 + 1 = 5. They are m = 2, 1, 0, −1 and −2."),
  read("An atom lets go of light",
    "Let's practice on an atom. It's in an excited state with spin one, and it drops to a state with spin zero by sending out a photon. Which way does the photon go? Normally you'd expect to need the forces inside the atom to answer that. We won't look at them at all. We'll only insist that the angular momentum about any line is the same before and after.",
    "Suppose the atom has m = +1 along the vertical axis, and let's begin with the easiest case, a photon that goes straight up. It's moving along the axis, so its motion contributes no angular momentum about that axis, and only the spins count. The atom ends up with no spin, so the photon has to carry off the whole +1.",
    "A photon has just two choices along its flight: +1, which we called right-handed, and −1, which is left-handed. So this photon must be right-handed. We can't say how likely it is without knowing the forces, so let's call its amplitude a and move on.",
    { kind: "pair", names: ["Before", "After"], left: letsGo(false), right: letsGo(true), alt: "Two pictures to compare, both with a dotted vertical axis. Before, the atom turns around the axis with +1, against the clock as seen from above. After, the atom has 0. A photon flies straight up along the axis, and it is the photon that turns, the same way around, with +1." }),
  read("The same atom in a mirror",
    "If the atom starts with m = −1, a photon going straight up has to be left-handed. Does that happen with the same amplitude? To find out, stand a mirror upright next to the atom. You can try it with your right fist, thumb up. In the mirror your thumb still points up, but your fingers curl the other way. So the mirror turns m = +1 into m = −1 and right-handed light into left-handed light, while up stays up.",
    fists,
    "Electric forces work the same way in a mirror, so what you see there happens just as often as the real thing. That means the amplitude has the same size, a. It could still have the opposite sign, and we'll come back to that. For now we're only counting photons, and since counts come from squares, the sign doesn't matter.",
    "What if the atom starts with m = 0? Then the photon going up would have to carry 0, and there's no such photon. So nothing goes straight up at all."),
  ask("An atom in a state with spin zero could drop to a lower state that also has spin zero. Can it do so by sending out a single photon?", 2, [["Yes, straight up or straight down", "Look along the photon's flight. The angular momentum about that line was 0 before, and afterward the photon alone would have +1 or −1."], ["Yes, but only with left-handed light", "Left-handed means −1 along the flight, and there's nothing to balance it."], ["No, in no direction at all", "Right. The photon has to carry +1 or −1 along its flight, and the atom has nothing to give, before or after. It has to find some other way, such as sending out two photons. Hydrogen has an excited state with exactly this problem, and it takes about a tenth of a second to get rid of its energy. A neighboring state, whose electron has one ħ of orbital motion, does it nearly a hundred million times faster."]]),
  read("Now to the side",
    "What about a photon that flies off at some angle θ from the vertical? We had the same problem in the last lesson, when the Λ particle broke up, and the same trick works here. Tilt your axis until it points along the photon's flight, and ask what the atom looks like from there.",
    slanted,
    "Along the vertical, the atom is definitely m = +1. Along the tilted axis it could be found with any of its three values, and the table for spin one gives us the amplitudes: (1 + cos θ)/2 for +1, −sin θ/√2 for 0, and (1 − cos θ)/2 for −1."),
  read("From the atom to the photon",
    "Now the photon is flying along our axis again, and we've already solved that case. If the atom is +1 along the flight, it sends out a right-handed photon with amplitude a. If it's −1, it sends out a left-handed one, with an amplitude of the same size. If it's 0, nothing goes that way.",
    twice,
    "So there are two steps to each result. The atom first has to be found with +1 or −1 along the new axis, and then it has to send out the photon. When one step follows another, we multiply their amplitudes:",
    "right-handed: a (1 + cos θ)/2",
    "left-handed: a (1 − cos θ)/2"),
  work("From amplitudes to a count",
    ["How many photons go off at the angle θ, counting both kinds? Right-handed and left-handed light are different, and you could tell them apart if you wanted to. So we square each amplitude first and then add."], [
      ["Right-handed: |a|² (1 + 2 cos θ + cos² θ)/4", "This is the first amplitude squared, with 1 + cos θ multiplied out."],
      ["Left-handed: |a|² (1 − 2 cos θ + cos² θ)/4", "The second amplitude differs only by a minus sign, so only the middle term changes."],
      ["Together: |a|² (2 + 2 cos² θ)/4", "The two middle terms cancel, and everything else appears twice.", "Add the two. Which terms cancel?"],
      ["|a|² (1 + cos² θ)/2", "Divide top and bottom by 2, and you have the count for any angle."],
      ["Straight up |a|², to the side half as much", "It's worth trying the two extremes. Straight up cos² θ is 1, and at a right angle to the axis it's 0."],
    ], "So the light favors the axis, up and down, and a counter at the side catches half as many photons. We got that without knowing anything about the atom except its spin."),
  read("The other two starts",
    "If the atom starts with m = 0, we go through the same steps with the middle row of the table, which has sin θ/√2 for +1 and −sin θ/√2 for −1. Each of those squares to ½ sin² θ, so the total is |a|² sin² θ. Most of this light goes out to the sides, and none goes along the axis.",
    "If the atom starts with m = −1, right-handed and left-handed simply trade places, and the total is the same as for m = +1.",
    { kind: "pair", names: ["Start: m = +1", "Start: m = 0"], left: pattern((c) => (1 + c * c) / 2, "1", "½"), right: pattern((c) => 1 - c * c, "0", "1"), alt: "Two pictures to compare. In each a line runs around the atom, and it is as far from it as many photons go that way. The dotted line is the vertical axis. For m = +1 the line is 1 away above and below and half as far at the sides, like a peanut that stands upright. For m = 0 it is 1 away at the sides and touches the atom above and below, like a figure eight that lies on its side." },
    "The drawing shows both patterns, with the atom in the middle and its axis dotted. The farther out the orange curve is, the more photons go in that direction."),
  graph("Where the photons go", "Begin with m = +1 and follow the right-handed and left-handed light from 0 to 180 degrees. Then set m to 0 and to −1.", "photonangle", "For m = +1, the photons going up are right-handed and the ones going down are left-handed. That makes sense, because if you look at a rotation from below, it goes the other way. You may recognize the curves for all the photons together. An antenna, where charge runs up and down, sends out sin² θ, and a charge going in a circle sends out 1 + cos² θ. Quantum mechanics gives us the same patterns, one photon at a time."),
  number("Atoms start with m = +1, and a counter straight above them catches 1,000 photons an hour. How many would the same counter catch at 60°, where cos θ = 0.5?", 625, "photons", "Compare (1 + cos² θ)/2 at 60° with its value at 0°, which is 1.", "(1 + 0.25)/2 = 0.625, so the counter catches 625 photons."),
  ask("In a hot gas the excited atoms are not lined up. One third of them have m = +1, one third 0 and one third −1. Where does the light of the gas go?", 1, [["Mostly up and down, because two of the three kinds prefer that", "Those two kinds do, but the atoms with m = 0 send their light to the sides, and you have to count them too."], ["Evenly in all directions", "Right. The two kinds with m = +1 and −1 each give (1 + cos² θ)/2, and m = 0 gives sin² θ. The sum is 1 + cos² θ + sin² θ = 2, whatever the angle. You could have guessed it, because a gas has no favorite direction, so its light can't have one either. You only get a pattern if the atoms are lined up."], ["Mostly to the sides, the way an antenna sends it", "That's the pattern for m = 0 alone. The other two kinds fill in exactly what it leaves out."]]),
  read("A sign that tells about parity",
    "We still have a sign to settle. Right-handed light goes up from an atom with m = +1, and its amplitude is a. Left-handed light goes up from an atom with m = −1, and its amplitude is either +a or −a. It didn't matter while we were squaring everything, but soon we'll want to add the two kinds of light, and then it will.",
    "To compare the two cases, we need a way to turn one into the other that the electric forces don't notice. The last lesson gave us two moves like that. One is inversion, which reverses all three directions at once. The other is an ordinary half turn, and we'll make it about a level axis, y. If we do both moves to everything, the atom and the photon, the amplitude has to come out the same as before."),
  work("First the photon",
    ["At the start the photon is flying up along z, the gold arrow. It's right-handed, so its amplitude is 1/√2 to be polarized along x and i/√2 along y. We'll write that as x + iy and leave out the 1/√2. The blue and orange arrows show those two parts.", moved], [
      ["Inversion sends it flying down", "Inversion turns z into −z, so up becomes down.", point("+flight 2")],
      ["x + iy becomes −x − iy", "The other two directions are reversed as well, so x turns into −x and y into −y.", point("+shaking 2")],
      ["The half turn makes it fly up again", "A half turn about y reverses z and x. It leaves y alone, because y is the axis we're turning around, dotted in the drawing.", point("+flight 3")],
      ["−x − iy becomes x − iy", "So only the sign of x changes back.", "What does the half turn make of −x − iy?", point("+shaking 3")],
    ], "And x − iy is a left-handed photon flying up. The two moves have turned right-handed into left-handed, with no extra sign in front."),
  read("Then the atom",
    "What does inversion do to the atom's m? Nothing, it turns out. Look down on a wheel and pick a piece of the rim. Inversion moves that piece to the opposite side and also reverses its velocity. Follow the orange piece in the drawing, and you'll see that the wheel is still going around the same way.",
    wheelTurned,
    "But inversion does bring in the parity of the states. The upper state gets multiplied by its own +1 or −1, and so does the lower one. Together they give a factor P, which is +1 if the two states have the same parity and −1 if they have opposite parity.",
    "The half turn changes m = +1 into m = −1. The amplitude for that is (1 − cos 180°)/2 = 1, so there's no sign from this move.",
    "Now we can compare. We started with right-handed light from m = +1, which has the amplitude a. The two moves turned it into left-handed light from m = −1, times the factor P. Since the moves can't change the amplitude, P times the new amplitude must equal a. And because P is either +1 or −1, that's the same as saying that the new amplitude is P a."),
  work("Look from the side",
    ["So the missing sign is P, and it tells us whether the atom's parity changes in the jump. Can you see that in the light? Take an atom with m = +1 again and look at the light that leaves exactly to the side. We want to know which way that light is polarized.", fromTheSide], [
      ["Right-handed: a/2. Left-handed: P a/2", "At a right angle cos θ is 0, so both of our fractions are ½. The left-handed light now has its factor P."],
      ["The light is (a/2) × ((x + iy) + P (x − iy))", "This time we aren't checking whether the light is right-handed or left-handed. We only ask about its polarization, so we add the amplitudes. Here x and y are the two directions across this light's own flight.", point("x", "y")],
      ["If P is −1: x + iy − (x − iy) = 2iy", "The x cancels and only y is left. We tilted our axis about y, so y itself hasn't moved, and it's still at right angles to the atom's axis. That's how the light is polarized.", "Put in −1 for P. What is left?", point("y")],
      ["If P is +1: x + iy + x − iy = 2x", "Now y cancels and x is left. After a tilt of 90°, x lies along the atom's axis.", point("x", "axis")],
    ], "So a polarizing filter at the side can tell you whether the atom's parity changed when it let go of the light."),
  read("What the filter tells",
    "Each result has a simple picture behind it. With P = −1 we get the light of a charge going around in a circle. If you look at the circle edge-on, you see the charge moving back and forth across the axis, and its light is polarized the same way.",
    { kind: "pair", names: ["P = −1: a charge", "P = +1: a magnet"], left: sender(false), right: sender(true), alt: "Two pictures to compare, both with a dotted vertical axis. On the left an electron runs around the axis on a level circle. Below it a level arrow with two heads shows how the light shakes that goes to the side: across the axis. On the right a small level magnet turns around the axis. The arrow below it is upright: this light shakes along the axis." },
    "With P = +1 we get the light of a tiny rotating magnet. Now it's the magnetic field that goes back and forth across the axis. The electric field is at right angles to it, so it points along the axis, and the direction of the electric field is what we call the polarization.",
    "The first kind is much stronger. A tiny magnet in an atom is really a circulating charge, and its amplitude to send out light is smaller by about the charge's speed divided by the speed of light. In an atom that's about one hundredth, and squaring it leaves less than one part in ten thousand. So nearly all the light you see from atoms comes from jumps that change their parity."),
  read("Light that bounces off an atom",
    "Now let's send light in. The atom starts with spin zero, and a right-handed photon comes flying up along the axis and gets absorbed. Its +1 has to go somewhere, so the atom is now in the spin-one state with m = +1. A moment later it sends out a photon, and we already know where that one goes. The count follows 1 + cos² θ.",
    "That means the scattered light goes mostly forward and backward, and half as much goes to the side. At 90 degrees the right-handed and left-handed amplitudes have the same size, and as we've just seen, a mixture like that is light polarized along a straight line."),
  read("Light that shakes along a line",
    "What if the incoming light is already polarized along a line? Then it's an equal mixture of right-handed and left-handed. It can go through the atom by way of m = +1 or by way of m = −1, and nothing records which one it took. So we have to add amplitudes, and this is where our sign matters.",
    "Take the usual kind of jump, with P = −1, and leave out a, since it multiplies everything. If right-handed light comes in, the atom goes to m = +1. We've already found what comes out: right-handed with (1 + cos θ)/2 and left-handed with −(1 − cos θ)/2.",
    "If left-handed light comes in, the atom goes to m = −1. Absorbing light is just emitting it in reverse, so that step brings a factor P. From m = −1, right-handed light comes out with (1 − cos θ)/2 and left-handed with P (1 + cos θ)/2. Multiply both by the first P, and since P × P = 1, we get (1 + cos θ)/2 for left-handed and −(1 − cos θ)/2 for right-handed. It's the first case with the two names swapped.",
    inAndOut,
    "The table collects all four amplitudes. In the blue boxes the light comes out with the same handedness it had going in."),
  work("Add the two ways",
    ["Let's send in light polarized along x. The photon's path in and its path out lie in one plane, and x lies in that plane too. Light like that is right plus left, each with 1/√2, because in (x + iy) + (x − iy) only x is left. What comes out?", scattered], [
      ["((1 + cos θ)/2 − (1 − cos θ)/2)/√2 = cos θ/√2", "This is the amplitude for right-handed light to come out. The first part comes from the right-handed half of the incoming light and the second from the left-handed half. The ½s cancel and the cosines add.", point("x")],
      ["Left-handed light: cos θ/√2 as well", "The table is the same with the names swapped, so the result is the same too."],
      ["Together: polarized in the same plane, with the amplitude cos θ", "Equal amounts of right and left make light polarized along a line again, and it's still in the plane. What has changed is the factor cos θ in front.", "Equal parts of right and left: what kind of light is that?", point("x", "+in the plane")],
      ["Light polarized along y: right minus left", "Now try the direction across the plane. Here (x + iy) − (x − iy) is 2iy, which is only y. The i in front multiplies the whole state, so it has no effect on anything we can measure.", point("y")],
      ["((1 + cos θ)/2 + (1 − cos θ)/2)/√2 = 1/√2", "The left-handed half now comes with its own minus sign, which turns the minus in the table into a plus. This time the cosines cancel."],
      ["Polarized across the plane: amplitude 1 at every angle", "The left-handed light has the same size and a minus sign. So what comes out is right minus left again, exactly what went in.", point("y", "+across")],
    ]),
  read("As much as you can see",
    "There's an easy way to remember this. Imagine the light shaking the atom back and forth along its line of polarization. You get as much light as you can see of that motion from where you're standing. If the atom is shaken across the plane, you see the whole motion from any angle θ. If it's shaken in the plane, you see the motion shortened by cos θ, and at 90° you're looking right along the line and see nothing.",
    seen,
    "That's exactly how an electron behaves when a wave shakes it. In the lesson on scattering we worked it out from the forces, and here the same thing came out of keeping track of ħ."),
  number("Light that shakes in the plane of the two flights, the one in and the one out, scatters off atoms like these. How many photons do you count at 60°, as a percentage of the count straight ahead? (cos 60° = 0.5.)", 25, "%", "The amplitude is cos θ, and the count is its square.", "0.5² = 0.25, so it's 25 percent. For light polarized across the plane it would be 100 percent. An even mix of the two, like sunlight, gives (1 + 0.25)/2 = 62.5 percent, which is our old (1 + cos² θ)/2."),
  read("The blue sky again",
    "You can check this on any clear day. Look at a patch of blue sky at a right angle to the Sun, through a polarizing filter or polarized sunglasses, and turn the filter. The sky gets darker and brighter, because the light the air sends you from there is strongly polarized. Now you can work out which way.",
    { kind: "free", shows: "The Sun, a patch of air, and you", alt: "Sunlight flies level from the Sun on the left to a patch of air on the right. From there some of it goes straight down to you. Between the two flights is a right angle.", points: { sun: [-3.4, 0], air: [1.6, 0], eye: [1.6, -2.6] }, parts: [
      { ground: [[-4, -4.45], [3.4, -4.45]] }, { arrow: [[-2.6, 0], [0.85, 0]], tone: "gold", weight: "thick", label: "sunlight", side: "above", name: "sunlight" }, { arrow: [[1.6, -0.75], [1.6, -2.3]], tone: "blue", weight: "thick", label: "to you", side: "left", name: "scattered" },
      { angle: ["sun", "air", "eye"], tone: "purple", name: "right angle" }, { thing: "sun", at: "sun", size: 1.2 }, { circle: "air", r: 0.62, fill: true, tone: "blue", label: "air", name: "air" }, { thing: "person", at: [1.6, -4.45], size: 1.1 },
    ] }),
  ask("Light from the Sun is an even mix of right-handed and left-handed photons. The light that gets scattered by exactly 90° is polarized along a straight line. Which line?", 0, [["At right angles to the incoming sunlight", "Right. Sunlight can only shake the atoms at right angles to its own flight, and when you look from the side, you see all of that motion as a single line. That's why the filter can darken the sky there."], ["Along the direction of the incoming sunlight", "Light never shakes anything along its own flight, so nothing pushes the electrons that way."], ["Every direction, all mixed together", "That's true of light scattered straight ahead. At 90 degrees you're seeing the motion edge-on."]]),
  read("An atom of matter and antimatter",
    "So far we've been predicting where light goes. The same counting can also tell us that something is impossible, and a strange little atom called positronium is a good example. It's an electron and its antiparticle, the positron, circling each other the way the electron and proton do in hydrogen. It doesn't last long, because the two soon meet and vanish, and all their energy goes off as light.",
    "Each of them has spin one half. In the lowest state their spins can be opposite, which gives a total spin of zero, or parallel, which gives spin one. You'd think that would hardly matter. But the spin-zero kind lives about 1.25 × 10⁻¹⁰ seconds and ends in two photons, while the spin-one kind lives over a thousand times longer, about 1.4 × 10⁻⁷ seconds, and ends in three. What keeps it from ending in two?",
    { kind: "pair", names: ["Spin zero", "Spin one"], left: positronium(false), right: positronium(true), alt: "Two pictures to compare. In both an electron and a positron circle each other, and an arrow beside each shows its spin. On the left the two arrows are opposite, and two photons fly off back to back. On the right both arrows point up, and three photons fly off in three directions." }),
  work("Can spin one end in two photons?",
    ["Suppose two photons do come out. The atom was at rest, so they must fly off back to back, and we'll call their line vertical. About that line the spin-one atom has m = 1, 0 or −1. What can the two photons have? We have to count both of them about the same upward line, so in the drawing the thick arrow beside each photon shows which way its ħ points. Blue means right-handed, along the flight, and orange means left-handed, against it.", pairs], [
      ["Both right-handed: +1 − 1 = 0", "The upper photon has +1. The lower one has +1 along its own flight, but it's flying down, so along the upward line it counts as −1.", point("+both right", "title of both right")],
      ["Both left-handed: −1 + 1 = 0", "Here both signs are reversed, and they still cancel.", point("+both left", "title of both left")],
      ["One of each: +2 or −2", "If the upper one is right-handed and the lower one left-handed, both arrows point up and we get +1 + 1. The other way around, we get −1 − 1.", "What if the upper one is right-handed and the lower one left-handed?", point("+one of each", "title of one of each")],
      ["m = 1 and m = −1 are out", "The total must be the same before and after, and no pair of photons can add up to 1 or −1."],
    ]),
  read("Is the middle state left?",
    "So the only chance is an atom with m = 0 along the photons' line. To see whether that works, give everything half a turn about a horizontal axis. The two photons trade places, and a right-handed photon is still right-handed after you turn it. In the drawing, the only thing that has changed is which color is on top. But photons are identical, so this is the same state as before.",
    { kind: "pair", names: ["Both right", "After half a turn"], left: withAxle(linked()), right: withAxle(linked("half turn")), alt: "Two pictures to compare, each with a dotted horizontal line through the middle. On the left the blue photon flies up and turns against the clock, seen from above, and the orange one flies down and turns with the clock. Both are right-handed. On the right everything has made half a turn about the dotted line. Now the orange one flies up and turns against the clock, and the blue one flies down and turns with the clock. Both are still right-handed. Without the colors the two pictures would be the same." },
    "Now do the same to the atom. A spin-one state with m = 0 has the amplitude cos θ to still be in the middle state after a tilt by θ, and at 180 degrees that's −1. So the half turn changes the atom's sign.",
    "The last lesson told us that a sign like that is conserved: whatever comes out of the atom has to change its sign in a half turn, too. But the pair of photons doesn't change at all. The only way for something to stay the same and also change its sign is to be zero. So the amplitude is zero, and spin one can never go to two photons."),
  read("What one more photon costs",
    "That leaves the spin-one atom with three photons, and three are harder to make. Every extra photon costs you a factor of about 137, a number that says how weakly charge is connected to light. The rest of the thousand, a factor of about 8, comes from all the ways three photons can share the energy. Working that out takes the full theory of light and electrons, which is beyond this course."),
  number("An electron at rest has an energy of 511 keV, and so has a positron. (1 keV is a thousand electronvolts.) Positronium with spin one turns into three photons. If they share the energy equally, how many keV does each get?", 340.7, "keV", "The two together have 2 × 511 keV.", "1,022 ÷ 3 = 340.7 keV. The three would then fly apart at 120 degrees from each other, though usually the shares aren't equal. With two photons, each one gets 511 keV. That's how most positrons end up in ordinary matter, including your body, and hospitals use those pairs of photons to make PET scans."),
  read("Two entangled photons",
    "The two photons from the spin-zero atom deserve a closer look. They might both be right-handed or both be left-handed, and nothing about the atom tells us which. So their state is an equal mixture of the two possibilities. Physicists say that the photons are entangled. But is it one possibility plus the other, or one minus the other?",
    "Parity decides. An electron and a positron have opposite parity (a deeper part coming up shows why), so this atom is odd. If you invert it, its state changes sign, and the pair of photons it leaves behind has to do the same.",
    { kind: "pair", names: ["Both right", "After inversion"], left: linked(), right: linked("inversion"), alt: "Two pictures to compare. On the left the blue photon flies up and turns against the clock, seen from above, and the orange one flies down and turns with the clock. Both are right-handed. On the right everything is turned around. Now the blue one flies down and the orange one up, but each still turns the way it did. So both have become left-handed." },
    "What does inversion do to the photons? It reverses their flight but not their rotation, just as with the wheel, so every right-handed photon becomes left-handed. (A half turn is different, because it reverses both.) That means inversion swaps “both right” with “both left”. For the state to change its sign when those two are swapped, it has to be",
    "state of the pair = |both right⟩ − |both left⟩"),
  work("The same pair in x and y",
    ["What will these photons do if each one meets a polarizing filter? To find out, we rewrite the state in terms of x and y. For the photon flying up, right-handed is x + iy and left-handed is x − iy. For the one flying down it's the reverse, because we see it from behind instead of from the front. We'll always write the upper photon first, so xy means that the upper one is polarized along x and the lower one along y."], [
      ["“Both right” is (x + iy)(x − iy)", "The first factor is the upper photon and the second is the lower one."],
      ["(x + iy)(x − iy) = xx + yy − i (xy − yx)", "When we multiply out, i times −i is 1, so yy gets a plus sign. The mixed terms don't cancel, because xy and yx are different pairs: in one the upper photon is along x, and in the other the lower one is."],
      ["“Both left” is xx + yy + i (xy − yx)", "Here every i has the opposite sign."],
      ["Both right minus both left: −2i (xy − yx)", "When we subtract, xx and yy cancel. The number in front multiplies the whole state, so we can ignore it.", "Subtract the two. What is gone?"],
    ], "There's no xx and no yy left. If one photon turns out to be polarized along x, the other is certain to be polarized along y."),
  read("At right angles, always",
    "We could have pointed x in any direction across the flight, so this works for every angle. Set up two filters at right angles to each other, and either both photons pass or both are stopped. Set the filters along the same line, and one photon passes while the other is stopped.",
    { kind: "pair", stacked: true, names: ["Filters at right angles", "Along the same line"], left: tested("level"), right: tested("upright"), alt: "Two pictures to compare. In both, two photons fly apart from a source to two filters, and the first filter stands upright. Above, the second filter lies at a right angle to it, and both photons pass. Below, the second filter stands upright too. The first photon passes, and the second one stops." },
    "Chien-Shiung Wu and Irving Shaknov tested this in 1950 with photons from positrons and electrons, and the polarizations were indeed at right angles."),
  read("Going deeper: Why antimatter has the opposite parity",
    "In 1928 Paul Dirac was looking for a Hamiltonian that fits relativity. It had to satisfy H² = (p c)² + (m c²)², the rule connecting energy, momentum and mass. With ordinary numbers, the only way to get H out of that is to take a square root of the whole thing. Dirac noticed that tables of numbers can do better. Take σx and σz from the lesson “Light and strange particles”. Each of them squared is 1, and σxσz = −σzσx. For motion along a line, try",
    "H = p c σx + m c² σz",
    "(For all three directions Dirac needed tables with four rows, because spin comes in as well, but the argument is the same.)"),
  work("Going deeper: Square it",
    ["Does this H do what Dirac wanted? Let's multiply it by itself. We can move the numbers p c and m c² around as we like, but we have to keep the tables in order."], [
      ["(p c)² σx² + (m c²)² σz² + p c × m c² × (σxσz + σzσx)", "There are four products: each term times itself, and the two mixed ones, one in each order."],
      ["σx² = 1 and σz² = 1", "σx swaps up and down, and swapping twice changes nothing. σz puts a minus sign on down, and two minus signs cancel."],
      ["σxσz + σzσx = 0", "Each order is minus the other, so the mixed part disappears.", "Use σxσz = −σzσx. What is the last bracket?"],
      ["H² = (p c)² + (m c²)²", "That's exactly what Dirac was after, without any square root."],
    ]),
  read("Going deeper: An energy below zero",
    "For an electron at rest, p is 0 and we're left with H = m c² σz. Its levels are +m c² and −m c². But that's a disaster, because an energy below zero means that every electron should fall down there and give off light on the way.",
    "Dirac's way out was to say that all those low states are already full, so the exclusion rule keeps anyone else from falling in. But what if you take one electron out? The gap it leaves behind acts like a particle with positive charge and positive energy, just like a hole in a semiconductor. That gap is the positron.",
    { kind: "bands", bands: [{ from: 0, to: 2.4, full: 1, label: "full" }, { from: 4.4, to: 6.8, label: "empty" }], jump: true, show: [], also: SEA, alt: "Two bands of energy with a wide gap between them. The upper one begins at plus m c² and is empty. The lower one ends at minus m c², below zero, and is full of electrons. An arrow lifts one electron from the lower band to the upper one. The gap that it leaves in the full band is the positron." }),
  work("Going deeper: The table that turns around",
    ["Now for the parity. Inversion turns p into −p and leaves the mass alone. We need the table that does this to the states. If we invert, let H act, and invert back, we should end up with the H that has −p in it. Inverting back uses the same table, because doing it twice changes nothing. So our table, placed on both sides of H, has to change the sign of σx and leave σz alone. Let's try σz itself."], [
      ["σzσxσz = −σxσzσz", "Swap the first two, which brings in a minus sign."],
      ["−σxσzσz = −σx", "Two σz in a row make 1. So σx changes its sign, as we wanted."],
      ["σzσzσz = σz", "Two of the three make 1 again, so σz stays the way it was."],
      ["σz is the parity of an electron at rest", "It gives +1 for the state with +m c² and −1 for the state with −m c². (The table −σz would work just as well, because nobody can notice a sign that all the states share.)", "What does σz do to the state with +m c², and what to the one with −m c²?"],
    ]),
  read("Going deeper: Count for the pair",
    "Parities multiply, so now we only have to put the pair together. The electron is an extra state with parity +1. The positron is a missing state with parity −1. If you put that state back, you'd change the sign of the whole sea, so taking it out changes the sign too.",
    "So the pair has parity (+1) × (−1) = −1. The motion of the two around each other adds no sign, because in the lowest state it looks the same in every direction. If we'd picked −σz instead, both signs would flip and the answer would be the same.",
    "And we can check it. If the electron and positron had equal parity, the two photons would come out as xx + yy, both polarized the same way. The experiment of Wu and Shaknov says they don't."),
  read("What troubled Einstein",
    "There's something disturbing about that pair of photons. Let them fly far apart, and then measure whether yours is right-handed or left-handed. If it's right-handed, you know at once that the other one is too, because the pair is either both right or both left. But you could have put up a filter along x instead. If your photon passes, you know that the other one is polarized along y.",
    "No photon can be both. A right-handed photon passes a y filter only half the time, so it isn't certain to be polarized along y. It looks as if your choice of what to measure here decided what kind of photon there is over there."),
  read("Fixed from the start?",
    "In 1935 Einstein, together with Boris Podolsky and Nathan Rosen, argued about entangled pairs like this one. (Theirs were entangled in position and momentum, and David Bohm later retold the story with spins.) They said that what you do here can't change what's there. So the other photon must have carried both answers from the start, and quantum mechanics must be leaving something out.",
    "It's a very reasonable thing to say. If you find a left glove in your drawer, you know that the missing one is a right glove, and nobody thinks that opening the drawer made it one. For almost thirty years it looked like a matter of taste, because both sides seemed to predict the same results. Then in 1964 John Bell found a way to ask nature."),
  read("Try it with lists",
    "Suppose Einstein is right. Then each photon carries something like a list of answers: pass at 0°, pass at 30°, stop at 60°, and so on for every angle a filter might have.",
    "The lists can't be just anything, because we already know two facts about them. When both filters are at the same angle, the two photons always do opposite things, so at every angle the second list has to say the opposite of the first. And when the filters are 90° apart, the photons always do the same thing.",
    "Bell's question was what happens in between. What do lists like these say about filters 30° apart?"),
  work("Somewhere it must switch",
    ["Keep the first filter at 0°, and read down the second photon's list from 0° to 90°. The rows of the drawing show different kinds of list.", lists], [
      ["At 0° it says the opposite of the first photon", "The two filters are at the same angle, so the photons do opposite things.", point("at 0°")],
      ["At 90° it says the same", "Now the filters are 90° apart, so the photons do the same thing.", point("at 90°")],
      ["So somewhere in between, it must switch", "The list starts out opposite and ends up the same. If we go in three steps, 0° to 30° to 60° to 90°, every pair has to switch in at least one of them.", point("at 0°", "at 90°", "+between")],
      ["Each step has a switch in at least one third of the pairs", "No direction is special, so switches happen equally often in all three steps. With 300 pairs there are at least 300 switches, and that makes at least 100 in each step.", "Take 300 pairs. How many switches at least fall on the first step?", point("between", "+100 pairs")],
      ["30° apart: the same in at least 33 percent", "If a list switches in the first step, then the second photon at 30° does the same as the first photon at 0°.", point("at 30°")],
    ], "Notice that we never said what's on the lists or how they got there. Whatever they say, the photons have to do the same thing at least 33 percent of the time."),
  read("What the amplitudes say",
    "And what does quantum mechanics give? If the first photon passes its filter at 0°, the second is polarized along 90°. A filter at 30° is 60° away from that, so the amplitude to get through is cos 60° = 0.5, the orange part of the arrow. The chance that the second photon passes too is 0.5², or 25 percent.",
    bell,
    "If the first photon is stopped, the second is polarized along 0°, and it's stopped at 30° with the chance sin² 30°, which is 25 percent again. So the photons do the same thing in 25 percent of the pairs, and no set of lists can go below 33. The two sides don't predict the same results after all."),
  graph("Lists against quantum mechanics", "The graph shows how often the two photons do the same thing, both passing or both stopping, for each angle between the filters. The straight line is what simple lists give.", "photonpair", "Both curves start at 0 and end at 100 percent, and they cross at 45 degrees. In between they disagree. At 30 degrees quantum mechanics says 25 percent, and lists need at least 33."),
  read("The ways out",
    "People have been doing the experiment since the 1970s, mostly with pairs of visible or infrared photons, and quantum mechanics wins.",
    "For years there was still room for doubt. Too many photons were missed, or the filters stood so close together that some signal could have passed between them. In 2015 several experiments closed both of those loopholes at once, and in 2022 John Clauser, Alain Aspect and Anton Zeilinger shared the Nobel Prize for work on this question.",
    "So the photons aren't carrying lists. You can still rescue the lists if you really want to, but the price is high. You'd need secret signals that travel faster than light, or a world in which your choice of filter was arranged long ago to match the lists."),
  ask("Can entangled photons send a message faster than light?", 0, [["No, each side alone sees only random results", "Right. Whatever anyone does to the other photon, yours passes half the time. The connection only shows up when you lay the two lists of results side by side, and to do that you need an ordinary message."], ["Yes, because the other photon changes at once", "The person over there has no way to notice. Their results look random whether you measured yours or not."], ["Yes, but only over short distances", "It fails at any distance. Entanglement itself has been tested over more than a thousand kilometers, and nobody can use it to send a message."]]),
  read("Any spin from halves",
    "Let's get back to our question. To track down the hidden spin of a nucleus, we'll have to know what a tilt does to any spin, and so far we only have the tables for one half and one. How do you find the table for spin 2, or 17/2?",
    "We've already seen that two parallel spins of one half make a spin one. So keep going. Three of them, all up, make a spin 3/2 with m = 3/2, because each one contributes ½. In general, 2j spins of one half, all up, make the top state of spin j. I'll call them halves for short.",
    "Now tilt your axis by θ, which in the lab means tilting the machine that sorts the atoms into beams. Each half stays up with the amplitude cos(θ/2) and flips with −sin(θ/2). For the whole thing to still be in its top state, every single half has to stay up, so we multiply cos(θ/2) by itself 2j times. Square that, and the chance that the top state is still the top state is",
    "cos²(θ/2) multiplied by itself 2j times",
    "We can test this on spin one, which has two halves. Since cos²(θ/2) is (1 + cos θ)/2, two factors of it give ((1 + cos θ)/2)², and that's what we found when we first sorted atoms."),
  work("The middle state again",
    ["For the other states we have to count the possible ways. Take the middle state of spin one, with one half up and one down. It's an even mixture of “up down” and “down up”, and both give the same count, so we can start from “up down”. There are two ways to end up with one up and one down again.", { kind: "pair", names: ["Both stay", "Both flip"], left: middleAgain(false), right: middleAgain(true), alt: "Two pictures to compare. In both one half is up and one is down before, and again one is up and one down after. On the left the up stays up and the down stays down, each with the cosine of half θ. On the right the up flips down with minus the sine of half θ, and the down flips up with plus the sine of half θ." }], [
      ["Both stay: cos(θ/2) × cos(θ/2)", "Each half has to stay as it is, so we multiply the two amplitudes.", point("left")],
      ["Or both flip: −sin(θ/2) × sin(θ/2)", "The up flips down with −sin(θ/2), and the down flips up with +sin(θ/2).", point("right")],
      ["cos²(θ/2) − sin²(θ/2)", "Both ways end in the same state and you can't tell which one happened, so we add the amplitudes.", "Same end, two ways. Add or square first?"],
      ["cos²(θ/2) − sin²(θ/2) = cos θ", "This is the half-angle rule from the lesson on spin one half."],
    ], "That's the number in the middle of our table for spin one. We took it on faith back then, and now we know where it comes from."),
  number("An atom has spin 3/2 and is in its top state. You tilt the machine by 90°, where cos² 45° = 0.5. What is the chance, in percent, of finding it in the top state again?", 12.5, "%", "Think of three halves that must all stay up.", "0.5 × 0.5 × 0.5 = 0.125, or 12.5 percent. For spin one it was 25 percent."),
  read("One formula for all of them",
    "The same counting works for any number of halves, so let's set it up in general. We start with a halves up and b down, and we want to end with c up and d down along the tilted axis. Each up adds ½ to m and each down subtracts ½, and there are 2j halves altogether. So a = j + m and b = j − m for the old value m, and c = j + m′ and d = j − m′ for the new value m′.",
    "Suppose k of the ups flip. Then a − k of them stay up, so to reach c we need c − a + k of the downs to flip up, and the other d − k downs stay down.",
    "For example, start with two up and two down and ask for three up at the end. If none of the ups flips, one of the downs has to flip. If one of the ups does flip, then both downs have to flip as well. The drawing shows the flipped ones in orange.",
    toThree,
    "So here's the recipe. For each number of flips k, multiply the amplitude of one way by the number of ways. Then add up the results for all the k, and scale the whole thing so that the chances add up to 1. Together with e^(imφ) for turning about the axis, that tells you what any rotation does to any object, and it all grew out of the two beams of an electron.",
    "The deeper part coming next turns the recipe into one formula. You can skip it without missing anything later."),
  work("Going deeper: One way, and how many ways",
    ["Let's write u for cos(θ/2) and v for sin(θ/2). We'll take one particular way with k flipped ups, collect all its factors, and then ask how many ways there are like it."], [
      ["The ups: (−v)^k u^(a − k)", "Each of the k ups that flip gives −v, and each of the a − k that stay gives u."],
      ["The downs: v^(c − a + k) u^(d − k)", "Among the downs, c − a + k flip and give +v each, and the other d − k stay."],
      ["One way: (−1)^k u^(a + d − 2k) v^(c − a + 2k)", "Multiply the two together. To multiply powers of the same number, we add the exponents."],
      ["Ways to pick the ups: a!/(k!(a − k)!)", "This is the number of ways to choose k things out of a, from the lesson on probability. Here a! means a × (a − 1) × … × 1, and 0! is 1. If you pick 2 out of 4, for example, there are 24/(2 × 2) = 6 ways."],
      ["Ways to pick the downs: b!/((c − a + k)!(d − k)!)", "The same rule, now for choosing which c − a + k of the b downs flip."],
    ], "Multiply the amplitude of one way by both numbers of ways. Then add over all k, because nothing tells you how many of them flipped."),
  read("Going deeper: The whole formula",
    "All that's missing is a number in front to make the chances add up to 1. With it, the rule reads:",
    "amplitude = √(a! b! c! d!) × (the sum over k of F)",
    "F = (−1)^k u^(a + d − 2k) v^(c − a + 2k)/(k!(a − k)!(c − a + k)!(d − k)!)",
    "Leave out any k that would make one of the counts negative. You can try the formula on the middle state of spin one, where a, b, c and d are all 1. Then k = 0 gives u² and k = 1 gives −v², so the sum is cos²(θ/2) − sin²(θ/2), as it should be."),
  work("Going deeper: Where the root comes from",
    ["The two numbers of ways put a! b! on top, but the formula has √(a! b! c! d!) there. Where does the root come from?"], [
      ["At the start: N = (2j)!/(a! b!) orders", "A state with a ups and b downs treats all its halves alike, so it's an even mixture of every order they can stand in. The number of orders is the number of ways to choose a out of 2j."],
      ["Each order has the amplitude 1/√N", "That makes the N squares add up to 1."],
      ["At the end: N′ = (2j)!/(c! d!) orders, each with 1/√N′", "The same goes for the final state, with c ups and d downs."],
      ["N × 1/√N × 1/√N′ = √(N/N′)", "Every starting order has the same number of ways to the end, so we can count for one of them and multiply by N. Each way also carries 1/√N from the start and 1/√N′ from the end.", "How much do all N starting orders bring together?"],
      ["√(N/N′) = √(c! d!)/√(a! b!)", "The (2j)! appears in both N and N′, so it cancels."],
      ["a! b! × √(c! d!)/√(a! b!) = √(a! b! c! d!)", "Finally we bring in the a! b! from the number of ways. Any number divided by its own root is its root."],
    ]),
  graph("From atoms to arrows", "Put 2j halves together, all up, and tilt the machine. Each spike is a beam. Start with two halves, which is spin one, and then add more and more.", "spinbeams", "With two halves you see the three beams of spin one. With 40 halves there are 41 beams, but only a dozen or so get a fair share of the atoms, the ones near m = j cos θ. That's just where an ordinary arrow of length j would point. The more halves you add, the narrower the bunch gets compared with the whole range. By the time you get to a bicycle wheel, you'd see an arrow and no beams at all."),
  read("Detective work",
    "Now we have everything we need to find a hidden spin. Shoot helium nuclei at carbon nuclei. Both have spin zero. At certain energies they merge for a moment into an oxygen nucleus with too much energy, and then it breaks up into the same two pieces again. What was the spin of the oxygen?",
    "The two nuclei flew toward each other along a line, and neither had any spin. Something moving along a line isn't going around it, so there was no angular momentum about that line. Whatever j the oxygen has, its m along the beam must be 0.",
    detective,
    "Now a piece flies out at an angle θ. Tilt your axis so that it points along that flight, and the same argument works again. The pieces have no angular momentum about this new line either, so m′ has to be 0 as well. So the amplitude for a piece to come out at θ is the amplitude to go from m = 0 to m′ = 0 when you tilt by θ. That amplitude is different for every j, and that's what gives the oxygen away."),
  read("What each spin would do",
    "Let's work out those amplitudes. Spin zero has no halves to flip, so nothing happens when you tilt it, and its amplitude is always 1. For spin one we just found cos θ.",
    "Spin two is new. With m = 0 it's made of four halves, two up and two down, in an even mixture of all the orders they can stand in. Every order gives the same count, so we can start from any one of them and add up all the ways to end with two up and two down again."),
  work("Four halves, two up and two down",
    ["The start is at the top of the drawing, and below it are all the ways to have two up and two down again, with the flipped ones in orange.", fourHalves], [
      ["All four can stay: cos⁴(θ/2)", "There's one way to do that, and each half gives a factor of cos(θ/2).", point("start", "+all stay")],
      ["One up and one down can flip: −cos²(θ/2) sin²(θ/2)", "Two stay and two flip, and the minus sign comes from the up that flips.", point("start", "+one of four")],
      ["There are 2 × 2 = 4 ways to choose them", "Either of the two ups can go with either of the two downs.", "In how many ways can one up and one down flip?", point("start", "one of four", "+other three")],
      ["Or all four flip: sin⁴(θ/2)", "There's one way again. Two ups flip, and their minus signs cancel.", point("start", "+all flip")],
      ["cos⁴(θ/2) − 4 cos²(θ/2) sin²(θ/2) + sin⁴(θ/2)", "All of these end in the same state, so we add them."],
    ], "Try it where you know the answer. With no tilt, the cosine is 1 and the sine is 0, so the amplitude is 1. At 180° they trade places and you get 1 again, which makes sense, because two up and two down turned upside down is still two up and two down."),
  work("Make it short",
    ["That expression looks worse than it is, and we can write the whole thing in terms of cos θ. All we need is that cosine squared plus sine squared is 1, and the half-angle rules."], [
      ["cos⁴(θ/2) + 2 cos²(θ/2) sin²(θ/2) + sin⁴(θ/2) = 1", "Cosine squared plus sine squared is 1, and if you square both sides, you get this."],
      ["The first and the last term together: 1 − 2 cos²(θ/2) sin²(θ/2)", "Move the middle term to the other side, and we have the two fourth powers we need."],
      ["The whole: 1 − 6 cos²(θ/2) sin²(θ/2)", "Our amplitude already had −4 of these, and now we have −2 more.", "How many cos²(θ/2) sin²(θ/2) are taken away in all?"],
      ["cos²(θ/2) sin²(θ/2) = (1 − cos² θ)/4", "Here the half-angle rules come in, because this is (1 + cos θ)/2 times (1 − cos θ)/2."],
      ["1 − 6 (1 − cos² θ)/4 = (3 cos² θ − 1)/2", "Put that in and collect the terms."],
    ]),
  read("Three spins, three patterns",
    "Now we have a short list of suspects:",
    "spin zero: amplitude = 1",
    "spin one: amplitude = cos θ",
    "spin two: amplitude = (3 cos² θ − 1)/2",
    "Square each one, and you have the pattern of pieces you'd count. So you set up counters at many angles and see which curve fits. In a real experiment some helium nuclei bounce off without ever merging, and that blurs the pattern. Even so, the method has given us the spins of a great many nuclei and particles."),
  graph("Read the hidden spin", "Go through the spins from 0 to 4 and see what makes each pattern different.", "hiddenspin", "Spin 0 sends its pieces out evenly, because it has no direction to remember. Spin j has j angles where nothing comes out. So if you find one gap, at 90 degrees, it was spin 1, and if you find two, it was spin 2. You get the parity for free as well. Inversion turns cos θ into −cos θ, which changes the sign of the amplitude for odd j and leaves it alone for even j. Helium and carbon nuclei are themselves even, so the hidden state is odd when j is odd and even when j is even."),
  number("For spin 2 the amplitude is (3 cos² θ − 1)/2. At what angle, below 90°, do no pieces come out?", 54.7, "°", "Set 3 cos² θ equal to 1, so cos θ is 1 ÷ √3 = 0.577.", "The angle with cosine 0.577 is 54.7°. The second gap is on the other side, at 125.3°."),
  read("A case from the laboratory",
    "Those helium nuclei that bounce off without merging are a nuisance, and an experiment published in 1962 found a clever way around them. Shoot carbon nuclei at carbon nuclei. Sometimes a helium nucleus flies off and leaves a neon nucleus with too much energy. Then the neon breaks up too, into a second helium nucleus and oxygen. All the nuclei you start with or catch, carbon, helium and oxygen, have spin zero.",
    "Now count only the cases in which the first helium nucleus flew off exactly along the beam. Then all the motion so far has been along one line and nothing had any spin, so the neon must have m = 0 about that line, whatever its j is. You've lined up the neon nuclei just by choosing which ones to count.",
    laboratory),
  read("Two states of neon",
    "From here on, it's the case we've already solved. The directions of the second helium nucleus follow the square of the amplitude to go from m = 0 to m′ = 0.",
    "The experiment looked at two states of neon that lie close together, 5.63 and 5.80 MeV above the lowest one, and got two very different patterns. The first state has spin 3 and the second has spin 1, both with odd parity. Go back to the graph and compare those two curves. You couldn't mix them up."),
  read("Two flashes in a row",
    "The same trick works with light. A nucleus with spin zero sends out a photon and drops to a state in between. A moment later it sends out a second photon and ends up with spin zero again. We'd like to know the spin of the state in between.",
    "You might expect the two photons to have nothing to do with each other. But the first one carries off some angular momentum, and that leaves its mark on the nucleus. So let's see how the directions of the two photons are related."),
  work("What the first flash leaves behind",
    ["Suppose the state in between has spin one. We'll use the first photon's flight as our axis and call its direction up.", flashes], [
      ["Before: 0", "The nucleus had spin zero, so it had no angular momentum about any line.", point("+before", "nucleus")],
      ["The first photon goes up, with +1 or −1", "There's no photon with 0 along its flight.", point("+first")],
      ["The nucleus is left with −1 or +1 along this line, but never with 0", "The photon and the nucleus together still have to add up to 0.", "What must the nucleus have, if the sum is still 0?", point("nucleus", "+after")],
      ["The second photon follows 1 + cos² θ", "Now the nucleus is just like our atom with m = +1 or m = −1, and both of those give this count.", point("+second")],
    ], "So the second photon is twice as likely to go along the first one's line, forward or backward, as in any one direction to the side."),
  read("And with spin two in between?",
    "If the state in between has spin two, the nucleus still ends up with −1 or +1 along the first photon's line, for the same reason. What's different is the tilt, because now we need the table for spin two. We don't have that part of it yet, but we know how to count it out.",
    "Take m = +1. (Starting from −1 just swaps the two kinds of light, so the total is the same.) Spin two is four halves, and m = +1 means three up and one down. Now look along the second photon's flight. That photon carries +1 or −1, and the nucleus ends with 0. So along this line the nucleus must have had m′ = +1, which is three up and one down again, or m′ = −1, which is one up and three down."),
  work("Three up and one down",
    ["Let's write u for cos(θ/2) and v for sin(θ/2). An up that flips gives −v, and a down that flips gives +v. All the orders give the same count again, so we'll start from “up up up down”. The flipped ones are orange.", threeUp], [
      ["To three up and one down: u⁴ − 3 u² v²", "Either all four stay, or the down flips together with one of the three ups. That can happen in three ways, each with −u² v².", point("start", "+three up")],
      ["u² (u² − 3 v²) = (1 + cos θ)(2 cos θ − 1)/2", "Take out the common factor, and then use u² = (1 + cos θ)/2 and v² = (1 − cos θ)/2."],
      ["To one up and three down: 3 u² v² − v⁴", "Either two of the three ups flip, in three ways with u² v² each, or all four flip. In that case there are three minus signs, which leave one minus.", "Which flips lead from three up to only one up?", point("start", "+one up")],
      ["v² (3 u² − v²) = (1 − cos θ)(2 cos θ + 1)/2", "Take out the common factor here too, and use the same two rules."],
    ], "You can check the results straight ahead, where cos θ = 1. The first amplitude is 1 and the second is 0, as they should be, because the axis is still the same line and m is still +1."),
  work("Square both and add",
    ["The two amplitudes belong to right-handed and left-handed light, which you can tell apart. So to count all the photons, we square each one and add, as we did for spin one. It helps to multiply out the brackets first and to write w for 2 cos² θ − 1."], [
      ["(1 + cos θ)(2 cos θ − 1) = cos θ + w", "Multiplying out gives 2 cos θ − 1 + 2 cos² θ − cos θ, and the two cosine terms combine into one."],
      ["(1 − cos θ)(2 cos θ + 1) = cos θ − w", "The other bracket gives the same two pieces, with a minus sign between them.", "Multiply out the other one. Where is w in it?"],
      ["((cos θ + w)² + (cos θ − w)²)/4 = (cos² θ + w²)/2", "Each amplitude is half of its bracket, so each square is divided by 4. The mixed terms cancel, and the squares appear twice."],
      ["w² = 4 cos⁴ θ − 4 cos² θ + 1", "This is the square of 2 cos² θ − 1."],
      ["Together: (1 − 3 cos² θ + 4 cos⁴ θ)/2", "Adding cos² θ to −4 cos² θ leaves −3 cos² θ."],
    ], "So for spin two the count goes as 1 − 3 cos² θ + 4 cos⁴ θ, and for spin one it goes as 1 + cos² θ. The first photon gives you the line to measure from, and the second one tells you the spin."),
  graph("The second photon", "Put a counter for the second photon at an angle θ from the first. Compare the two spins that the state in between might have.", "twoflashes", "Both spins send twice as many photons straight ahead as at 90 degrees, so measuring at just those two places can't tell them apart. The difference is in between. For spin one the count falls all the way from 0 to 90 degrees. For spin two it dips to 0.44 near 52 degrees and climbs again. The state between the two flashes may have lasted only a trillionth of a second, and yet there's its spin, written in the angles."),
  ask("How can you find the spin of a state that lives for only a trillionth of a second?", 1, [["With a very fast camera", "There's nothing on a nucleus for a camera to see. And even a perfect picture wouldn't show you a number like j."], ["From the directions in which its products fly off", "Right. No direction in space is special and every ħ has to be accounted for, so each spin leaves its own pattern of angles."], ["You can't, because it's gone too soon", "The state is gone, but the pieces it broke into aren't, and they carry the evidence. People read spins from them every day."]]),
  read("Putting two spins together",
    "So far we've treated a nucleus or an atom as one thing with one spin. But they're made of parts, and each part has a spin of its own. What spin can the whole thing have? Start with two halves. There are four states: up up, up down, down up and down down. If you add up the m of the parts, you get 1, 0, 0 and −1.",
    families,
    "A spin one needs one state each with m = 1, 0 and −1. Take those three away, and there's a single state left, with m = 0. That has to be a spin zero, which has only one state. So two halves can make spin 1 or spin 0."),
  read("The pair without a direction",
    "There are two states with m = 0, and both are mixtures of “up down” and “down up”. A spin one treats its two halves alike, so its m = 0 state has the plus sign: (up down + down up)/√2. The spin-zero state has the minus sign: (up down − down up)/√2.",
    "That minus sign has a remarkable effect. Tilt your axis any way you like, and the spin-zero state stays exactly the same. We saw this with the two spins in hydrogen. The two ways add up to cos²(θ/2) + sin²(θ/2), which is 1 at every angle. However you look at it, the pair has no direction at all.",
    "You find both combinations in nature. The nucleus of heavy hydrogen, the deuteron, is a proton and a neutron with total spin one, and the spin-zero combination doesn't hold together. The famous radio wave of hydrogen, 21 cm long, comes from atoms that jump from one combination of electron and proton to the other."),
  ask("Now combine three halves. Each can be up or down, so there are 2 × 2 × 2 = 8 states. Write down the m of each. Which total spins are possible?", 2, [["Only 3/2", "That's what you get when all three are parallel. But a spin 3/2 has only four states, and there are eight here. The other four have to belong to something."], ["3/2, 1, ½ and 0", "Each half gives +½ or −½, so three of them never add up to a whole number. A total of 1 would need m = 1, 0 and −1, and none of the eight states has that."], ["3/2 and ½", "Right. You find m = 3/2 once, ½ three times, −½ three times and −3/2 once. One of each makes the spin 3/2. That leaves two states with ½ and two with −½, which make a spin ½ twice."]]),
  read("One and a half",
    "The same sorting works for any two spins, j₁ and j₂. The highest possible m is j₁ + j₂, and there's only one way to get it, with both parts at their top. So the largest total spin is j₁ + j₂.",
    "One step down there are two ways to get the same m, because either part can give up one unit. One of those states belongs to the largest total. The other one starts a new family, whose total is one less. In the drawing, for spins 3/2 and 1, each family is its own staircase, with its total j on top.",
    combined(3, 2),
    "Two steps down there are three ways, so a third family begins, and this goes on until the smaller spin runs out of steps to give. A spin 1 can give up two steps at most, and a spin ½ only one. After that there are no new ways and no new families. So the totals run from the sum j₁ + j₂ down to the difference of the two, in whole steps, and each one appears once."),
  read("A deuteron with a neutron",
    "Let's try it on a spin 1 with a spin ½, say a deuteron with a neutron. There are 3 × 2 = 6 states. The highest m is 3/2, so there's a total spin of 3/2, which takes four of them. The two that are left have m = ½ and −½, and they make a total spin of ½.",
    "The same count holds for an electron in an atom that has one ħ of orbital motion. Together with its own spin ½ it can have a total of 3/2 or ½, and those two states have slightly different energies. When such electrons drop down in a sodium lamp, you get the familiar yellow light. It's really two yellows, very close together."),
  work("Build the state with m = ½",
    ["Now let's see what one of these states looks like inside. Take total spin 3/2 with m = ½. We can build it from three halves, where the first two are the deuteron and the last one is the neutron. We'll write |+1,down⟩ when the deuteron has m = +1 and the neutron is down.", threeOrders], [
      ["(up up down + up down up + down up up)/√3", "The state with total spin 3/2 treats all three halves alike, and m = ½ means two up and one down. There are three orders, each with the chance 1/3.", point("orders")],
      ["up up down = |+1,down⟩", "In the first order both halves of the deuteron are up, so the deuteron has +1, and the neutron is down.", point("one row", "+first")],
      ["up down up + down up up = √2 × |0,up⟩", "In the other two orders the neutron is up and the deuteron has one up and one down. The deuteron's own state with m = 0 is (up down + down up)/√2, so these two terms are √2 times that.", "What do the other two terms say about the deuteron?", point("two rows", "+others")],
      ["|3/2,½⟩ = √(1/3) |+1,down⟩ + √(2/3) |0,up⟩", "Put the pieces back together and divide by the √3 from the first line."],
    ]),
  read("The other combination",
    "The same two pieces also make a state with total spin ½. How do we find it? If the total is certain to be 3/2, you'll never find ½ when you measure it. So the amplitude to find one state in the other must be zero, which means that their arrows are at right angles, like the two in the drawing:",
    "|½,½⟩ = √(2/3) |+1,down⟩ − √(1/3) |0,up⟩",
    "To check it, multiply the matching numbers and add. You get √(1/3) × √(2/3) − √(2/3) × √(1/3) = 0, as you should. Compared with the first state, the two chances have traded places.",
    { kind: "arrows", arrows: [{ label: "total 3/2", name: "three halves", to: [Math.sqrt(1 / 3), Math.sqrt(2 / 3)], tone: "blue" }, { label: "", name: "one half", to: [Math.sqrt(2 / 3), -Math.sqrt(1 / 3)], tone: "orange" }], axes: [{ names: ["|+1,down⟩", "|0,up⟩"] }], also: [
      { text: "total ½", at: [0.3, -0.5], tone: "orange", name: "one half" }, { angle: ["three halves", "start", "one half"], tone: "purple", name: "right angle" }, { line: [[Math.sqrt(1 / 3), 0], [Math.sqrt(1 / 3), Math.sqrt(2 / 3)]], dash: true, tone: "blue", name: "three halves" }, { line: [[Math.sqrt(2 / 3), 0], [Math.sqrt(2 / 3), -Math.sqrt(1 / 3)]], dash: true, tone: "orange", name: "one half" },
    ], alt: "Two arrows of length 1 from one point, at right angles to each other. To the right is counted the amplitude for the deuteron at +1 with the neutron down, and upward the one for the deuteron at 0 with the neutron up. The arrow for the total 3/2 reaches 0.577 to the right and 0.816 up. The arrow for the total ½ reaches 0.816 to the right and 0.577 down." },
    "These square roots are called Clebsch-Gordan coefficients. There are long tables of them, and nobody knows them by heart. But every one of them follows from the fact that no direction in space is special, and the deeper part coming up shows how to work them out."),
  number("A deuteron and a neutron have a total spin of 3/2 and m = ½. You measure the spin of the neutron along the axis. What is the chance, in percent, of finding it down?", 33.33, "%", "Square the amplitude in front of |+1,down⟩.", "√(1/3) squared is 1/3, or 33 percent. If you do find it down, the deuteron is certain to be at +1, because the two m have to add up to ½."),
  number("Test the general rule. For spins 2 and 1 it gives the totals 3, 2 and 1. How many states are there in all?", 15, "", "Either (2j₁ + 1) × (2j₂ + 1), or add 2j + 1 for each total.", "5 × 3 = 15, and 7 + 5 + 3 = 15 as well. No state gets lost, and that's a good test for any table of this kind."),
  read("Going deeper: The numbers for any two spins",
    "How do you find these coefficients for any two spins? There's one state you always know, the one at the very top, where both parts have their largest m. So if we had a way to go down from there one step at a time, we could reach all the others.",
    "Think of each spin as made of halves again. By “step down” we'll mean this: take each up half in turn, flip it down, and add up all the results. For example, up up becomes down up + up down.",
    "What does that do to a spin j? Its state with a halves up and b down is an even mixture of all their orders. When we step down, we get the next state, with one up fewer, multiplied by some number. That number is what we need."),
  work("Going deeper: The factor of one step",
    ["Say there are N orders with a ups and b downs. Each has the amplitude 1/√N, so that the chances add up to 1. The drawing shows the case of three halves, with two up and one down.", stepDown], [
      ["Each order leads to as many new ones as it has ups: a", "Any one of its ups can be the one that flips.", point("from one")],
      ["Each new order comes from b + 1 old ones", "It has b + 1 downs, and any one of them could be the one that just flipped.", point("to one")],
      ["There are N × a/(b + 1) new orders", "The N old orders send out N a arrows, and b + 1 of those arrive at each new order.", "How many different new orders are there?", point("new")],
      ["Each of them gets (b + 1)/√N", "Each arrow that arrives brings an amplitude of 1/√N."],
      ["That is √(a(b + 1)) times the next state", "In the next state itself, each order has the amplitude 1 over the root of the number of new orders, which is √((b + 1)/(N a)). Multiply that by √(a(b + 1)) and you do get (b + 1)/√N."],
      ["factor = √((j + m)(j − m + 1))", "Now put in a = j + m and b = j − m. This is the factor for the step from m to m − 1."],
    ], "Try it on spin one. The step from m = 1 gives √(2 × 1) = √2, and the step from m = 0 gives √(1 × 2) = √2 as well."),
  read("Going deeper: Does it stay in the family?",
    "We'd like to use this step on the total spin of two parts, but that only works if a step down never leads from one total to another.",
    "We do know one kind of move that never leaves a family, and that's a rotation of the axes. So if we can build our step out of rotations, we're safe. They'll have to be very small ones, because we want only one half to flip at a time."),
  work("Going deeper: A step made of two tiny turns",
    ["Take a tiny angle ε (epsilon). Then cos(ε/2) is practically 1 and sin(ε/2) is practically ε/2, so a tiny turn leaves the state almost as it was and adds a little something. We'll write down only what it adds. Both tables come from the lesson “Spin one half”."], [
      ["Tilt by ε toward x: each up gets −ε/2 of down, each down gets ε/2 of up", "This is the table for a tilt, with its −sin and +sin."],
      ["Turn about the line x instead: both get i ε/2", "The table for a turn about x has i sin in both places."],
      ["Take −1 times the first and −i times the second", "We pick these numbers so that turning a down into an up cancels out, while turning an up into a down survives."],
      ["From up to down: ε/2 + ε/2 = ε", "The two minus signs cancel in the first part, and −i × i is 1 in the second."],
      ["From down to up: −ε/2 + ε/2 = 0", "Here the two parts have opposite signs, so nothing is left.", "And what is left for going from down to up?"],
    ], "So by mixing two tiny turns, we get a move that only flips ups into downs, which is our step. A turned state stays in its family, and so does the state it came from, so whatever the turn added is in the family too. That means a step down can never lead out of it."),
  read("Going deeper: Test it on the deuteron",
    "Let's try it on the deuteron and the neutron. The top state is |+1,up⟩. The factor for a step is √2 for the deuteron and 1 for the neutron, so stepping down gives √2 |0,up⟩ + |+1,down⟩. Divide by √3 to make the chances add up to 1, and you have the state we built before.",
    "Now take two parts with spin one, such as two deuterons. In |+1, 0⟩ the first number is the m of one deuteron and the second is the m of the other. For spin one every step has the factor √2, and the totals can be 2, 1 and 0."),
  work("Going deeper: Two spins one",
    ["We start at the top, where both have m = +1, and go down. At each new level, we also look for the state that's left over.", ladderOfTwo], [
      ["Total 2, m = 1: (|+1, 0⟩ + |0, +1⟩)/√2", "Step down from |+1, +1⟩. Either deuteron can go down, both with √2, and then we divide to make the chances add up to 1.", point("top", "+first step")],
      ["Total 2, m = 0: (|+1, −1⟩ + 2 |0, 0⟩ + |−1, +1⟩)/√6", "Step down again. Both parts lead to |0, 0⟩, so it gets a 2. The squares are 1, 4 and 1, so we divide by √6.", "Step down once more. Which pair of values can be reached in two ways?", point("first step", "+second step")],
      ["Total 1, m = 1: (|+1, 0⟩ − |0, +1⟩)/√2", "This is the other state with m = 1, the one at right angles to the first. It's the top of the family with total spin 1."],
      ["Total 1, m = 0: (|+1, −1⟩ − |−1, +1⟩)/√2", "Step down from there, and this time |0, 0⟩ cancels."],
      ["Total 0: (|+1, −1⟩ − |0, 0⟩ + |−1, +1⟩)/√3", "One state with m = 0 is left, the one at right angles to both of the others. You can check that: with total 2 the products are 1 − 2 + 1 = 0, and with total 1 they are 1 − 1 = 0."],
    ], "There's one more test. A spin 0 has nothing below it, so stepping down from that last state should give nothing. It does: |0, −1⟩ and |−1, 0⟩ each show up once with a plus and once with a minus. And you can fill any table this way, by starting at the top, stepping down, and picking up what's left over."),
  number("Two deuterons together have the total spin 2 and m = 0. You measure both along the axis. What is the chance, in percent, that both show 0?", 66.67, "%", "Square the amplitude in front of |0, 0⟩, which is 2/√6.", "4/6 is 0.667, or 67 percent. With total spin 1 it never happens, and with total spin 0 the chance is 1/3, or 33 percent. The three chances add up to 1, as they must, because |0, 0⟩ has to be found with one of the three totals."),
  read("What came from so little",
    "Look back at how little we put in. We never asked what forces act in an atom or a nucleus. We used the rules for amplitudes, the fact that no direction in space is special, and now and then a mirror. Out of that came the pattern of an atom's light, the polarized sky, the long life of one kind of positronium, the spins of nuclei nobody has seen, and the way spins add. In the next lesson we'll use it on hydrogen, and it will give us the shapes of the atom's clouds.",
    "It doesn't give us everything. If you want to know how fast something happens, you need the size of an amplitude, and for that you do have to know the forces.",
    "And the entangled photons are still hard to swallow. The rules tell us exactly what we'll find, and every experiment has agreed with them. But how the world manages it, without lists and without messages, nobody can explain with a picture."),
], ["Spin j has 2j + 1 possible values of m, from j down to −j, and m about any axis is conserved.", "An atom with m = 1 sends out its light as 1 + cos² θ, and one with m = 0 as sin² θ.", "No photon has 0 along its flight, so spin zero can never go to spin zero with a single photon.", "Entangled photons agree with each other in ways that no lists of answers could explain, but they can't carry a message.", "Any spin can be built from halves, and that tells you what a tilt does to it. Very large spins act like ordinary arrows.", "The angles at which the pieces fly off reveal the spin of a state that nobody saw.", "Spins j₁ and j₂ can combine to any total from their sum down to their difference, in whole steps."]);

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
/** A bow that shows how something turns around an upright line, seen a little from above. m = +1 turns against the clock. */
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
const moved: Free = { kind: "free", shows: "One photon in three positions", view: { turn: 28, lift: 26 }, alt: "Three pictures in a row, each with three arrows from one point. At first the photon flies up. Its arrow x points to the right and its arrow iy to the back. Turned around, it flies down, and −x points to the left and −iy to the front. After half a turn about the y line it flies up again. x points to the right once more, and −iy still to the front.", parts: ([["at\nfirst", 1, 1, 1, ["start", "start"]], ["turned\naround", -1, -1, -1, ["flight 2", "shaking 2"]], ["half\na turn", 1, 1, -1, ["flight 3", "shaking 3"]]] as [string, number, number, number, [string, string]][]).flatMap(([title, z, x, y, [flight, shaking]], i): Part[] => {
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

const fromTheSide: Free = { kind: "free", shows: "An atom and light that leaves to the side", view: { turn: 22, lift: 20 }, alt: "An atom turns around its upright axis. Light leaves it exactly to the side, to the right. Across this flight there are two directions. The line x runs up and down, along the axis of the atom. The line y runs level, from the front to the back, across that axis.", parts: [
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
const seen: Free = { kind: "free", shows: "A shaking line and three eyes", alt: "An atom shakes along a level line. Three eyes look at it. The one straight above sees the whole line, 1. The one at the angle θ from the vertical sees it shortened, cosine θ. The one at the side looks along the line and sees nothing of it, 0.", parts: [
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

/** Two photons that fly apart along an upright line. A thick arrow is the ħ of each, along its flight if it is right-handed. */
const pairs: Free = { kind: "free", shows: "Four pairs of photons", alt: "Four pairs of photons, each with one that flies up and one that flies down. A thick arrow beside each shows its ħ, counted along the upright line. Both right: up above, down below, together 0. Both left: down above, up below, together 0. Upper right and lower left: both up, together +2. Upper left and lower right: both down, together −2.", parts: ([["both\nright", 1, 1, "0", "both right"], ["both\nleft", -1, -1, "0", "both left"], ["right,\nleft", 1, -1, "+2", "one of each"], ["left,\nright", -1, 1, "−2", "one of each"]] as [string, number, number, string, string][]).flatMap(([title, upper, lower, sum, name], i): Part[] => {
  const x = 2.4 * i, tone = (hand: number): Tone => (hand > 0 ? "blue" : "orange");
  return [
    { wave: [[x, 0.2], [x, 2.4]], tip: true, tone: "quiet", name: "flight" }, { wave: [[x, -0.2], [x, -2.4]], tip: true, tone: "quiet", name: "flight" }, { dot: [x, 0], tone: "gold", size: 1.6, name: "flight" },
    { arrow: [[x + 0.65, 1.3 - 0.55 * upper], [x + 0.65, 1.3 + 0.55 * upper]], tone: tone(upper), weight: "thick", name }, { arrow: [[x + 0.65, -1.3 + 0.55 * lower], [x + 0.65, -1.3 - 0.55 * lower]], tone: tone(lower), weight: "thick", name },
    { text: title, at: [x + 0.25, 3.3], name: `title of ${name}` }, { text: sum, at: [x + 0.25, -3], name },
  ];
}) };
/** The same two photons at first, after all directions are turned around, and after half a turn about the dotted level line. Each keeps its color. */
const linked = (move?: "inversion" | "half turn"): Free => ({ kind: "free", shows: "Two photons that fly apart", view: { turn: 0, lift: 22 }, parts: [
  ...(["blue", "orange"] as Tone[]).flatMap((tone, i): Part[] => {
    // Inversion turns the flight around and not the turning. Half a turn turns both.
    const first = i ? -1 : 1, up = move ? -first : first, m = move === "half turn" ? -first : first, name = up === m ? "right" : "left";
    return [{ wave: [[0, 0, 0.25 * up], [0, 0, 2.7 * up]], tip: true, tone, name }, turning(m, 0, 1.4 * up, 0.8, tone, name), { text: name, at: [1.45, 0, 1.55 * up], tone, name }];
  }),
  { dot: [0, 0, 0], tone: "gold", size: 1.6 },
] });
/** With the level line about which the half turn is made. */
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
const bell: Free = { kind: "free", shows: "The line of the light and the line of a filter", alt: "The first filter stood at 0 degrees, a dotted level line. The second photon shakes straight up, along 90 degrees, with an arrow of length 1. The line of its own filter lies at 30 degrees. Between the two are 60 degrees. The part of the arrow along the filter is 0.5 long.", points: { O: [0, 0], light: [0, 3], foot: reach(1.5, 30), far: reach(3.6, 30) }, parts: [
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

export const LESSON = lesson("angular-momentum", "Angular momentum", "How do you find the spin of something you can't see?", "Learn how spin shapes the light of atoms, what linked photons say about the world, how any spin is built from halves, how spins add, and how patterns of flying particles reveal a hidden spin.", 123, [
  read("In steps",
    "Anything that turns can do so only in fixed steps. The angular momentum about any axis you choose is mħ, where ħ is Planck's constant divided by 2π. A thing of spin j has as its possible values m = j, j − 1, and so on down to −j. That makes 2j + 1 positions: two for one half, three for one, four for three halves. (From j down to −j there are 2j steps, and a stair with 2j steps has one level more than steps. Count them in the sketch. The number beside each level is its m.)",
    stairs,
    "A spinning bicycle wheel has a j of about 10³⁴. One step more or less is nothing to it. For atoms and nuclei j is a small number, and the steps are everything.",
    "In the last lesson we found that turning a thing never changes its j, and that nothing inside it can change its m as long as no direction is special. That sounds dry. In this lesson we shall see how much you can do with it. You can predict where light goes, and you can find the spin of something that is gone before anybody could look at it."),
  number("How many positions does a thing of spin 2 have?", 5, "", "2j + 1.", "2 × 2 + 1 = 5. They are m = 2, 1, 0, −1 and −2."),
  read("An atom lets go of light",
    "Take an atom in an excited state of spin one. It sends out a photon and drops to a state of spin zero. Where does the photon go? We shall not ask about the forces in the atom. We only keep count: about any line, the angular momentum must be the same before and after.",
    "Say the atom has m = +1 along the vertical axis. First ask only about photons that go straight up. Such a photon moves along the axis and not around it, so only the spins count. Afterward the atom has no spin left. So the photon must carry the whole +1, as in the second picture.",
    "A photon has only two choices along its flight: +1, which we called right-handed, or −1, left-handed. So this one must be right-handed. Call the amplitude a.",
    { kind: "pair", names: ["Before", "After"], left: letsGo(false), right: letsGo(true), alt: "Two pictures to compare, both with a dotted vertical axis. Before, the atom turns around the axis with +1, against the clock as seen from above. After, the atom has 0. A photon flies straight up along the axis, and it is the photon that turns, the same way around, with +1." }),
  read("The same atom in a mirror",
    "And with m = −1, a photon that goes up must be left-handed. Is its amplitude the same? Think of a mirror standing upright beside the atom. Try it with your right fist, thumb up, as on the left. In the mirror the thumb is still up, but the fingers curl the other way. So in the mirror the atom turns the other way around, m = +1 becomes −1, and right-handed light becomes left-handed. But up is still up.",
    fists,
    "The electric forces respect the mirror. What you see in it happens just as often in the world, so the amplitude has the same size, a. It may still have the opposite sign, and we shall come back to that. For now we only count photons, and the counts are squares. They do not notice a sign.",
    "And with m = 0? Then nothing goes straight up. The photon would have to carry 0, and there is no photon with 0 along its flight."),
  ask("An atom in a state with spin zero could drop to a lower state that also has spin zero. Can it do so by sending out a single photon?", 2, [["Yes, straight up or straight down", "Look along the flight of the photon. Before, there was 0 about this axis. Afterward the photon alone would have +1 or −1."], ["Yes, but only with left-handed light", "Left-handed means −1 along the flight, and there is nothing to balance it."], ["No, in no direction at all", "Right. The photon carries +1 or −1 along its flight, and the atoms have nothing before and nothing after. It must find another way, such as sending out two photons. Hydrogen has an excited state in which the electron does not go around the nucleus at all, and it does just that. It takes about a tenth of a second, nearly a hundred million times longer than its neighbor, in which the electron goes around with one ħ."]]),
  read("Now to the side",
    "What about a photon that flies off at an angle θ from the vertical? Do the same as with the Λ particle. Tilt your axis so that it points along the flight, the dotted purple line, and ask what the atom looks like from there.",
    slanted,
    "It is up, m = +1, along the vertical. Along the tilted axis it has three amplitudes. We know them for spin one, from the toolbox of the last lesson: (1 + cos θ)/2 for +1, and (1 − cos θ)/2 for −1, and −sin θ/√2 for 0."),
  read("From the atom to the photon",
    "Now the photon flies along our axis again, and that case we have just settled. From +1 along the flight comes a right-handed photon, with the amplitude a. From −1 comes a left-handed one, with an amplitude of the same size. From 0 no photon comes this way.",
    twice,
    "Follow the arrows from the left to the right. There are two things in a row, so multiply:",
    "right-handed: a (1 + cos θ)/2",
    "left-handed: a (1 − cos θ)/2"),
  work("From amplitudes to a count",
    ["How many photons fly off at the angle θ? You can tell the two kinds of light apart, so square both and add."], [
      ["Right-handed: |a|² (1 + 2 cos θ + cos² θ)/4", "Multiply out the square of 1 + cos θ. The square of 2 is 4."],
      ["Left-handed: |a|² (1 − 2 cos θ + cos² θ)/4", "The same, with a minus sign in the middle."],
      ["Together: |a|² (2 + 2 cos² θ)/4", "The two middle pieces cancel, and the others come twice.", "Add the two. Which piece goes away?"],
      ["|a|² (1 + cos² θ)/2", "Divide above and below by 2. This is the count."],
      ["Straight up |a|², to the side half of that", "cos² θ is 1 straight up and 0 at a right angle to it."],
    ], "In words: most light goes along the axis, up and down, and half as much goes out to the sides. (Compare the same counter at both places.)"),
  read("The other two starts",
    "If the atom starts with m = 0, the same steps give |a|² sin² θ, most to the sides and none along the axis. For the middle state the toolbox has sin θ/√2 for +1 and −sin θ/√2 for −1. Each squared is ½ sin² θ, and there are two of them.",
    "If the atom starts with m = −1, right-handed and left-handed change places. All photons together are as many as for m = +1.",
    { kind: "pair", names: ["Start: m = +1", "Start: m = 0"], left: pattern((c) => (1 + c * c) / 2, "1", "½"), right: pattern((c) => 1 - c * c, "0", "1"), alt: "Two pictures to compare. In each a line runs around the atom, and it is as far from it as many photons go that way. The dotted line is the vertical axis. For m = +1 the line is 1 away above and below and half as far at the sides, like a peanut that stands upright. For m = 0 it is 1 away at the sides and touches the atom above and below, like a figure eight that lies on its side." },
    "The sketch shows both patterns around the atom. The dotted line is the vertical axis. The farther the orange line is from the middle, the more photons go that way, as the numbers tell. Next you can follow the same numbers from angle to angle."),
  graph("Where the photons go", "Begin with m = +1. Follow right-handed and left-handed light from 0 to 180 degrees. Then set m to 0 and to −1.", "photonangle", "For m = +1 the photons that go up are right-handed, and those that go down are left-handed. That fits: seen from below, the turning goes the other way. The curves for all photons are old friends. A charge that shakes up and down in an antenna sends out sin² θ, and a charge that runs in a circle sends out 1 + cos² θ. Quantum mechanics gives the same pattern, one photon at a time."),
  number("An atom starts with m = +1. Straight up, 1,000 photons arrive in a counter in an hour. How many arrive in the same kind of counter at 60°, where cos θ = 0.5?", 625, "photons", "Compare (1 + cos² θ)/2 at 60° with its value at 0°, which is 1.", "(1 + 0.25)/2 = 0.625, so 625 photons."),
  ask("In a hot gas the excited atoms are not lined up. One third of them have m = +1, one third 0 and one third −1. Where does the light of the gas go?", 1, [["Mostly up and down, since two of the three kinds prefer that", "They do. But the kind with m = 0 sends its light to the sides, and you must add it."], ["Evenly in all directions", "Right. Add the three counts: (1 + cos² θ)/2 twice, and sin² θ once. That is 1 + cos² θ + sin² θ = 2, the same at every angle. It had to be so. The gas has no favorite direction, so its light cannot have one either. A pattern comes only from atoms that are lined up."], ["Mostly to the sides, since that is what an antenna does", "That is the pattern for m = 0 alone. The other two kinds fill in just what it leaves out."]]),
  read("A sign that tells about parity",
    "Now the sign that we left open. Right-handed light goes up from m = +1 with the amplitude a. Is it +a or −a for left-handed light from m = −1? As long as we squared, it made no difference. But soon we shall add the two kinds of light, and then it does.",
    "Here is the plan. We look for something that turns the first case into the second and that the forces do not notice. The electric forces do not care if you turn all three directions around. That is the inversion of the last lesson. They do not care either if you then make half a turn about a level axis, say y. So do both, to the atom and to the photon, and the amplitude must come out the same."),
  work("First the photon",
    ["The photon flies up, along z, the gold arrow. It is right-handed, which means the amplitude 1/√2 for x and i/√2 for y. We write that as x + iy and leave out the 1/√2. The blue and the orange arrow are these two pieces.", moved], [
      ["Turned around, it flies down", "Inversion turns z into −z, so up becomes down.", point("+flight 2")],
      ["x + iy has become −x − iy", "It also turns x into −x and y into −y.", point("+shaking 2")],
      ["The half turn makes it fly up again", "Half a turn about y turns z and x around and leaves y alone, because y is the axle, the dotted line. Up and down change places again.", point("+flight 3")],
      ["−x − iy becomes x − iy", "Only the sign of x changes once more.", "What does the half turn make of −x − iy?", point("+shaking 3")],
    ], "What we have is x − iy. That is left-handed light, flying up, and no sign is left over in front."),
  read("Then the atom",
    "Turning all directions around does nothing to its m, for things that turn go on turning the same way. Look at a wheel from above. The blue piece of it goes to the opposite side, and its velocity is turned around too. That is the orange one. So the wheel still goes around as before.",
    wheelTurned,
    "But the inversion brings in the parity. The upper state of the atom gets its factor +1 or −1, and the lower state gets its own. Together that is a factor P: +1 if the upper and the lower state of the atom have equal parity, −1 if they have opposite parity.",
    "The half turn makes m = −1 out of m = +1, with the amplitude (1 − cos 180°)/2 = 1. So here no sign comes in.",
    "Now compare. The first case was right-handed light from m = +1, with the amplitude a. The two moves have made the second case out of it, left-handed light from m = −1, and a factor P. Both must have the same amplitude, so P times the new one is a. P is +1 or −1, and so the new one is P times a. So left-handed light goes up from m = −1 with the amplitude P a."),
  work("Look from the side",
    ["What can you see of it? Take an atom with m = +1 again, and light that leaves exactly to the side, in the sketch to the right. We ask along which line this light shakes.", fromTheSide], [
      ["Right-handed: a/2. Left-handed: P a/2", "At a right angle cos θ is 0, so both brackets are ½. And the left-handed light now has its P."],
      ["The light is (a/2) × ((x + iy) + P (x − iy))", "This time nothing tells the two kinds apart, since we only look at the shaking. So add the amplitudes. x and y are the two directions across this flight.", point("x", "y")],
      ["If P is −1: x + iy − (x − iy) = 2iy", "The x goes away, and only y stays. We tilted about y, so y still lies as it did, across the axis of the atom. The light shakes across that axis.", "Put in −1 for P. What is left?", point("y")],
      ["If P is +1: x + iy + x − iy = 2x", "Now only x stays. We have tilted by 90°, so in the tilted frame x is the line along the axis of the atom.", point("x", "axis")],
    ], "So the parity of the jump decides along which line the light shakes."),
  read("What the filter tells",
    "With P = −1 the light shakes across the axis of the atom. It is the light of a charge that runs in a circle. Look at the circle from its edge, and you see the charge go to and fro across the axis. The orange arrow under it shows how its light shakes.",
    { kind: "pair", names: ["P = −1: a charge", "P = +1: a magnet"], left: sender(false), right: sender(true), alt: "Two pictures to compare, both with a dotted upright axis. On the left an electron runs around the axis on a level circle. Below it a level arrow with two heads shows how the light shakes that goes to the side: across the axis. On the right a small level magnet turns around the axis. The arrow below it is upright: this light shakes along the axis." },
    "With P = +1 it shakes along the axis. It is the light of a tiny magnet that turns. There the magnetic field shakes across the axis, and the electric field stands at right angles to it, along the axis, like the blue arrow.",
    "The first kind is by far the stronger. A tiny magnet of this sort is itself a charge that goes around, and its amplitude is smaller by about the speed of the charge compared with the speed of light. In an atom that is about one hundredth. For the light you square it, and less than one part in ten thousand is left. So most of the light you see comes from jumps that change the parity of an atom.",
    "A polarizing filter tells the two apart, and so it tells you about a parity that nobody can see."),
  read("Light that bounces off an atom",
    "Now let light come in. The atom has spin zero at first. A right-handed photon flies up along the axis and is swallowed. Its +1 must go somewhere, so the atom is now in the state with spin one and m = +1. A moment later it lets a photon go. We have just worked out how: the count goes as 1 + cos² θ.",
    "So light is scattered most forward and back, and half as much to the side. And at 90 degrees the amplitudes for right-handed and left-handed are equal in size. Such a mixture is light that shakes along a straight line, as you have just seen."),
  read("Light that shakes along a line",
    "What if the light that comes in already shakes along a line? Such light is an equal mixture of right and left. So there are two ways through the atom, by m = +1 and by m = −1, and nothing tells which. Then we must add amplitudes, and now the sign counts.",
    "We take the usual kind of jump, with P = −1. (a stands in front of everything, so we leave it out.) From right-handed light in, right-handed comes out with (1 + cos θ)/2 and left-handed with −(1 − cos θ)/2. That is what we found for an atom with m = +1, with its P.",
    "And left-handed light in? It makes m = −1, and it is swallowed with one factor P, for swallowing is letting go run backward. From m = −1 right-handed light comes out with (1 − cos θ)/2, and left-handed with P (1 + cos θ)/2. Multiply both by the first P. Two factors P make 1. So left-handed comes out with (1 + cos θ)/2 and right-handed with −(1 − cos θ)/2. It is the first case with the names exchanged. The sketch holds all four: each way in has a row, and each way out a column. In the blue fields the hand stays the same.",
    inAndOut),
  work("Add the two ways",
    ["Light that shakes along x, in the plane of the two flights, is right plus left, each with 1/√2, because (x + iy) + (x − iy) leaves only x. What comes out?", scattered], [
      ["((1 + cos θ)/2 − (1 − cos θ)/2)/√2 = cos θ/√2", "This is the right-handed light that comes out: one piece from the right-handed half, the other from the left-handed half. ½ less ½ is nothing, and ½ cos θ comes twice.", point("x")],
      ["Left-handed light: cos θ/√2 as well", "The same with the names exchanged."],
      ["Together: shaking in the same plane, with the amplitude cos θ", "Right and left with equal amounts are again light that shakes along x. Now cos θ stands in front.", "Equal parts of right and left: what kind of light is that?", point("x", "+in the plane")],
      ["Light that shakes along y: right minus left", "y lies across this plane. (x + iy) − (x − iy) is 2iy. Only y is in it, and the factor i in front is shared by all of it, so nobody can notice it.", point("y")],
      ["((1 + cos θ)/2 + (1 − cos θ)/2)/√2 = 1/√2", "The left half now has a minus sign of its own, and minus times minus is plus. Then the two pieces add up instead, and cos θ goes away."],
      ["Shaking across the plane: amplitude 1 at every angle", "Left-handed light has the same size, with a minus sign. So it is right minus left again, just as it came in.", point("y", "+across")],
    ]),
  read("As much as you can see",
    "In words: you get as much light as you can see of the shaking from where you stand. Look along the line of the shaking, and you see nothing. For light that shakes in the plane this happens at 90°, where cos θ is 0. The blue lines show how much of the shaking each eye sees. The shaking across the plane you see in full from every angle.",
    seen,
    "It is just what an electron does that is shaken by a wave. We found it in the lesson on scattering with forces, and here it comes from keeping count of ħ."),
  number("Light that shakes in the plane of the two flights is scattered by such atoms. How many photons go off at 60°, in percent of those that go straight ahead? (cos 60° = 0.5.)", 25, "%", "The amplitude is cos θ. Square it.", "0.5² = 0.25, so 25 percent. Light that shakes across the plane would give 100 percent. An even mix of the two, like sunlight, gives (1 + 0.25)/2 = 62.5 percent, and that is (1 + cos² θ)/2 once more."),
  read("The blue sky again",
    "Look at a patch of blue sky at a right angle to the Sun. The air scatters sunlight to you, and with a polarizing filter you can see that it is strongly polarized. Now you can say why, and which way the light shakes.",
    { kind: "free", shows: "The Sun, a patch of air, and you", alt: "Sunlight flies level from the Sun on the left to a patch of air on the right. From there some of it goes straight down to you. Between the two flights is a right angle.", points: { sun: [-3.4, 0], air: [1.6, 0], eye: [1.6, -2.6] }, parts: [
      { ground: [[-4, -4.45], [3.4, -4.45]] }, { arrow: [[-2.6, 0], [0.85, 0]], tone: "gold", weight: "thick", label: "sunlight", side: "above", name: "sunlight" }, { arrow: [[1.6, -0.75], [1.6, -2.3]], tone: "blue", weight: "thick", label: "to you", side: "left", name: "scattered" },
      { angle: ["sun", "air", "eye"], tone: "purple", name: "right angle" }, { thing: "sun", at: "sun", size: 1.2 }, { circle: "air", r: 0.62, fill: true, tone: "blue", label: "air", name: "air" }, { thing: "person", at: [1.6, -4.45], size: 1.1 },
    ] }),
  ask("Light from the Sun is an even mix of right-handed and left-handed photons. For those scattered by exactly 90° the light shakes along a straight line. Which line?", 0, [["Across the direction in which the sunlight came", "Right. The sunlight could shake the atoms only across its own flight. Seen from the side, that is a single line. This is why the filter darkens the sky there."], ["Along the direction in which the sunlight came", "Light has no shaking along its flight, so nothing pushes the electrons that way."], ["Any line, all mixed", "That is so for light scattered straight ahead. At 90 degrees you see the shaking edge-on."]]),
  read("An atom of matter and antimatter",
    "Here is a stranger case. An electron and its opposite, the positron, can circle each other like a tiny hydrogen atom. This is positronium. It does not live long. The two meet and vanish, and all their energy goes off as light.",
    "Both have spin one half. In the lowest state the two spins are either opposite, spin zero, or parallel, spin one. The first kind lives about 1.25 × 10⁻¹⁰ seconds and ends in two photons. The second lives over a thousand times longer, about 1.4 × 10⁻⁷ seconds, and ends in three. The purple arrows in the sketch are the two spins. Why not both in two?",
    { kind: "pair", names: ["Spin zero", "Spin one"], left: positronium(false), right: positronium(true), alt: "Two pictures to compare. In both an electron and a positron circle each other, and an arrow beside each shows its spin. On the left the two arrows are opposite, and two photons fly off back to back. On the right both arrows point up, and three photons fly off in three directions." }),
  work("Can spin one end in two photons?",
    ["Say two photons come out. They fly back to back, one up and one down. About this line the spin-one atom has m = 1, 0 or −1. Now count for the photons, about the same line and always upward. A blue arrow is the ħ of a right-handed photon, along its flight. An orange one is that of a left-handed photon, against its flight. (“Right, left” means: the upper one right-handed, the lower one left-handed.)", pairs], [
      ["Both right-handed: +1 − 1 = 0", "The upper one has +1. The lower one has +1 along its own flight. But it flies the other way, so counted upward it has −1.", point("+both right", "title of both right")],
      ["Both left-handed: −1 + 1 = 0", "The same with the signs turned around.", point("+both left", "title of both left")],
      ["One of each: +2 or −2", "Upper right-handed and lower left-handed makes +1 + 1. The other case makes −1 − 1.", "What if the upper one is right-handed and the lower one left-handed?", point("+one of each", "title of one of each")],
      ["m = 1 and m = −1 are out", "The count must be the same before and after, and no pair of photons makes 1 or −1."],
    ]),
  read("Is the middle state left?",
    "Two photons cannot come from the spin-one atom with m = 1 or −1 about their line. So only m = 0 is left. Can that one do it? Turn everything by half a turn about a horizontal axis, the dotted line. The two photons change places, and a right-handed photon stays right-handed when you turn it. In the sketch blue and orange have only changed places. The two are alike, so the state is the same as before.",
    { kind: "pair", names: ["Both right", "After half a turn"], left: withAxle(linked()), right: withAxle(linked("half turn")), alt: "Two pictures to compare, each with a dotted level line through the middle. On the left the blue photon flies up and turns against the clock, seen from above, and the orange one flies down and turns with the clock. Both are right-handed. On the right everything has made half a turn about the dotted line. Now the orange one flies up and turns against the clock, and the blue one flies down and turns with the clock. Both are still right-handed. Without the colors the two pictures would be the same." },
    "Now do it to the atom. A spin-one state with m = 0 has the amplitude cos θ to be the middle state again after a tilt by θ, and at 180 degrees that is −1. So it must change its sign.",
    "By the last lesson such a number stays: what comes out of the atom must also change its sign in a half turn. So the pair must be the same and also have changed its sign. Only zero does that. So the amplitude is zero, and spin one cannot go to two photons. It has to find the slower way with three."),
  read("What one more photon costs",
    "Why over a thousand times slower? One more photon costs a factor of about 137. That number says how loosely a charge is tied to light. The rest, a factor of about 8, comes from the many ways to share the energy among three. To work that out you need the full theory of light and electrons, and it is beyond this course."),
  number("An electron at rest has an energy of 511 keV, and so has a positron. (1 keV is a thousand electronvolts.) Positronium with spin one turns into three photons. If they share the energy equally, how many keV does each get?", 340.7, "keV", "The two together have 2 × 511 keV.", "1,022 ÷ 3 = 340.7 keV. The three then fly apart at 120 degrees from each other. Usually the shares are not equal. But with spin zero there are nearly always two photons back to back, and they get 511 keV each. In solid matter and in the body too, most positrons end that way. Hospitals use such pairs to make pictures of the body (PET scans)."),
  read("Two linked photons",
    "Look closely at the pair from the spin-zero atom. It may be “both right” or “both left”, and nothing tells which. So the state is a mixture of the two, with equal amounts. How are they put together, with plus or with minus?",
    "Parity decides. The electron and the positron have opposite parity. (A deeper part a little further on shows where that comes from.) So this atom is odd: turn all directions around, and its state changes sign.",
    { kind: "pair", names: ["Both right", "Turned around"], left: linked(), right: linked("inversion"), alt: "Two pictures to compare. On the left the blue photon flies up and turns against the clock, seen from above, and the orange one flies down and turns with the clock. Both are right-handed. On the right everything is turned around. Now the blue one flies down and the orange one up, but each still turns the way it did. So both have become left-handed." },
    "What does that do to the photons? Turned around, each flies the other way, but it goes on turning as before. Follow the blue one. So a right-handed one has become left-handed, and “both right” is swapped with “both left”. (Half a turn is another move. It turned over the turning too, so there right stayed right.) To be odd, the state must be",
    "state of the pair = |both right⟩ − |both left⟩",
    "Swap the two, and the sign changes, as it should."),
  work("The same pair in x and y",
    ["What will the two photons do at polarizing filters? Put in that right-handed is x plus i times y, and left-handed is x minus i times y. For the photon that flies down it is the other way around, since its turning, seen from the same side, goes the other way. Write always the upper photon first, so xy means: the upper one along x, the lower one along y."], [
      ["“Both right” is (x + iy)(x − iy)", "The first bracket is the upper photon, the second one the lower photon."],
      ["(x + iy)(x − iy) = xx + yy − i (xy − yx)", "Multiply out. i times −i is 1, so yy gets a plus. The mixed pieces are −i xy and +i yx, and they do not cancel: xy and yx are two different pairs."],
      ["“Both left” is the same with +i", "There every i has the other sign: xx + yy + i (xy − yx)."],
      ["Both right minus both left: −2i (xy − yx)", "Subtract, and xx and yy are gone. Only xy − yx stays. The number in front does not matter for the comparison.", "Subtract the two. What is gone?"],
    ], "In words: if one photon is polarized along x, the other is surely polarized along y."),
  read("At right angles, always",
    "And because no direction across the flight is special, this holds for any two filters at right angles to each other. If one photon passes, so does the other, and if one stops, so does the other. With both filters along the same line it is the opposite: one passes and the other stops. In the sketch the thick line in each filter shows which light it lets through.",
    { kind: "pair", stacked: true, names: ["Filters at right angles", "Along the same line"], left: tested("level"), right: tested("upright"), alt: "Two pictures to compare. In both, two photons fly apart from a source to two filters, and the first filter stands upright. Above, the second filter lies at a right angle to it, and both photons pass. Below, the second filter stands upright too. The first photon passes, and the second one stops." },
    "In 1950 Chien-Shiung Wu and Irving Shaknov tested it, and it is so."),
  read("Going deeper: Why antimatter has the opposite parity",
    "In 1928 Paul Dirac looked for a Hamiltonian that fits relativity, so that H² = (p c)² + (m c²)². That is the rule for energy, momentum and mass from the lesson on energy in relativity. With ordinary numbers you cannot do that without a square root. With little tables you can. Take σx and σz from the lesson “Light and strange particles”. The square of each is 1, and σxσz = −σzσx. For motion along one line, try",
    "H = p c σx + m c² σz",
    "(For all three directions Dirac needed tables with four rows, since the spin comes in as well. The argument below stays the same.)"),
  work("Going deeper: Square it",
    ["Does it do what Dirac wanted? Multiply H by itself. The numbers p c and m c² may stand in any order, but the tables may not."], [
      ["(p c)² σx² + (m c²)² σz² + p c × m c² × (σxσz + σzσx)", "Four products: each piece with itself, and the two mixed ones, in both orders."],
      ["σx² = 1 and σz² = 1", "σx swaps up and down, and twice is as before. σz puts a minus on down, and twice is no minus."],
      ["σxσz + σzσx = 0", "One order is minus the other, so the mixed part is zero.", "Use σxσz = −σzσx. What is the last bracket?"],
      ["H² = (p c)² + (m c²)²", "You get (p c)² and (m c²)², and nothing else. It works."],
    ]),
  read("Going deeper: An energy below zero",
    "For an electron at rest p is 0. Then H = m c² σz, and its levels are +m c² and −m c². An energy below zero! Every electron ought to fall down there.",
    "Dirac's way out was to say that all these low states are full, so by the exclusion rule nobody can fall in. But take one electron out, and the gap acts like a thing with positive charge and positive energy. You know this from the holes in a semiconductor. This hole is the positron.",
    { kind: "bands", bands: [{ from: 0, to: 2.4, full: 1, label: "full" }, { from: 4.4, to: 6.8, label: "empty" }], jump: true, show: [], also: SEA, alt: "Two bands of energy with a wide gap between them. The upper one begins at plus m c² and is empty. The lower one ends at minus m c², below zero, and is full of electrons. An arrow lifts one electron from the lower band to the upper one. The gap that it leaves in the full band is the positron." }),
  work("Going deeper: The table that turns around",
    ["Now turn all directions around. Then p becomes −p, and the mass stays as it is. Which table is the one for turning around? If you turn around, let H act, and turn back, you must get the H with −p. (Turning back is the same table, since turning around twice is nothing.) So the table, put on both sides of H, has to change the sign of σx and leave σz alone. Try σz."], [
      ["σzσxσz = −σxσzσz", "Exchange the first two. That brings a minus sign."],
      ["−σxσzσz = −σx", "σz twice is 1. So σx changes its sign, as it should."],
      ["σzσzσz = σz", "Again two of them make 1. So σz stays."],
      ["σz is the parity of an electron at rest", "+1 for the state with +m c², and −1 for the state with −m c². (It could also be −σz, for nobody would notice a common sign.)", "What does σz do to the state with +m c², and what to the one with −m c²?"],
    ]),
  read("Going deeper: Count for the pair",
    "Now count for the pair. The electron adds a state with +1. The positron is a missing state with −1. Parities multiply. The full sea has some parity, and putting a state with −1 back in would change its sign. So taking it out changes the sign too.",
    "So the pair has (+1) × (−1) = −1. (In the lowest state their motion around each other is round, and it adds no sign.) With −σz you get the same.",
    "If electron and positron had equal parity, the two photons would come out as xx + yy, both polarized the same way. The experiment of Wu and Shaknov says no."),
  read("What troubled Einstein",
    "Let the photons fly far apart. You measure yours for handedness and find “right”. Then you know at once that the other one is right-handed too, for the pair is “both right” or “both left”. Or you put up a filter along x instead, and your photon passes. Then you know that the other one is polarized along y.",
    "But no photon can be both surely right-handed and surely polarized along y! A right-handed one passes a y filter only half the time. So it looks as if your choice here decided what kind of photon there is over there."),
  read("Fixed from the start?",
    "In 1935 Einstein, with Boris Podolsky and Nathan Rosen, argued about linked pairs. (Theirs were linked in place and momentum. David Bohm later told the story with spins.) They said: what happens here cannot change what is there. So both answers must have been fixed in the photon from the start, and quantum mechanics leaves something out.",
    "That sounds very reasonable. If you find a left glove in your drawer, you know that the other one is a right glove, and it was one all the time. For almost thirty years it seemed a matter of taste. Then, in 1964, John Bell found a way to ask nature."),
  read("Try it with lists",
    "Suppose Einstein is right. Then each photon carries a list with it: for a filter at 0° pass, at 30° pass, at 60° stop, and so on.",
    "Not every pair of lists will do. We know that with both filters at the same angle the two photons always do the opposite. So at every angle the second list says the opposite of the first. And with filters 90° apart they always do the same.",
    "What do such lists say about filters that are 30° apart?"),
  work("Somewhere it must switch",
    ["Keep the first filter at 0° and think of the second photon's list. Read it from 0° to 90°. Each row of the sketch is one kind of list.", lists], [
      ["At 0° it says the opposite of the first photon", "Same angle, opposite answers.", point("at 0°")],
      ["At 90° it says the same", "Filters 90° apart, same answers.", point("at 90°")],
      ["So somewhere between, it must switch", "It begins with the opposite and ends with the same. Go in three steps, from 0° to 30°, to 60°, to 90°. In every single pair the switch must happen in at least one of the three steps.", point("at 0°", "at 90°", "+between")],
      ["Each step has a switch in at least one third of the pairs", "No direction is special, so all three steps are equally good. With 300 pairs there are at least 300 switches. Shared out evenly, that is at least 100 for each step.", "Take 300 pairs. How many switches at least fall on the first step?", point("between", "+100 pairs")],
      ["30° apart: the same in at least 33 percent", "A switch in the first step means that at 30° the second photon no longer says the opposite of the first one at 0°. The two do the same.", point("at 30°")],
    ], "That is Bell's idea. It holds for any lists you can think of."),
  read("What the amplitudes say",
    "What does quantum mechanics say? If the first photon passes at 0°, the second is polarized along 90°. From there to a filter at 30° it is 60°. The part of its arrow along the filter is cos 60° = 0.5, the orange piece. So it passes with the chance cos² 60° = 25 percent. (And if the first one stops, the second is polarized along 0°. Then it stops at 30° with the chance sin² 30°, which is 25 percent too.)",
    bell,
    "So the two do the same in 25 percent of the pairs. That is less than any list can manage."),
  graph("Lists against quantum mechanics", "The graph shows how often both photons do the same, both pass or both stop, for each angle between the filters. The straight line is what simple lists give.", "photonpair", "Both begin at 0 and end at 100 percent, and they cross at 45 degrees. At 30 degrees quantum mechanics says 25 percent, and lists need at least 33."),
  read("The ways out",
    "Experiments have been done since the 1970s, mostly with pairs of visible or infrared photons. They agree with quantum mechanics.",
    "For years one could still doubt them: too many photons were missed, or the filters stood so close together that a message could have slipped across. In 2015 several experiments closed both of these ways out at once. In 2022 John Clauser, Alain Aspect and Anton Zeilinger got the Nobel Prize for this work.",
    "So there are no such lists. The only ways left to save them are strange: secret messages faster than light, or a world in which our choice of filter was settled together with the lists long ago."),
  ask("Can linked photons send news faster than light?", 0, [["No, each side alone sees only random results", "Right. Whatever is done with the other photon, yours passes half the time. The link shows only when both lists of results are laid side by side, and for that you need an ordinary message."], ["Yes, because the other photon changes at once", "The person over there has no way to notice. Their results are random, with or without your measurement."], ["Yes, but only over short distances", "It fails at any distance. The link itself has been tested over more than a thousand kilometers, and still nobody can use it to send a message."]]),
  read("Any spin from halves",
    "So far we needed the turning rules only for spin one half and spin one. How do we find them for spin 2, or for 17/2? We saw how two halves with parallel spins make a spin one. Go on like that. Three halves all up make a spin 3/2 with m = 3/2, since each brings ½. In general, 2j halves all up make the top state of spin j.",
    "Now tilt your axis by θ. Each half stays up with the amplitude cos(θ/2) and flips with −sin(θ/2). For all to stay up, the first must stay, and the second, and so on, so you multiply 2j times. The chance is the square of that. So the chance that the top state is found at the top again is",
    "cos²(θ/2) multiplied by itself 2j times",
    "Test it on spin one, with two halves. cos²(θ/2) is (1 + cos θ)/2, and two such factors make ((1 + cos θ)/2)². You know it from the first sorting of atoms."),
  work("The middle state again",
    ["For the other states you must count ways. Take the middle state of spin one: one half up and one down. It is an even mixture of up down and down up. Count from either of them and you find the same, so begin with up down. For it to end as one up and one down again, there are two ways.", { kind: "pair", names: ["Both stay", "Both flip"], left: middleAgain(false), right: middleAgain(true), alt: "Two pictures to compare. In both one half is up and one is down before, and again one is up and one down after. On the left the up stays up and the down stays down, each with the cosine of half θ. On the right the up flips down with minus the sine of half θ, and the down flips up with plus the sine of half θ." }], [
      ["Both stay: cos(θ/2) × cos(θ/2)", "Two halves, and each stays as it is.", point("left")],
      ["Or both flip: −sin(θ/2) × sin(θ/2)", "The up goes down with −sin(θ/2), and the down goes up with +sin(θ/2).", point("right")],
      ["cos²(θ/2) − sin²(θ/2)", "You cannot tell which, so you add.", "Same end, two ways. Add or square first?"],
      ["cos²(θ/2) − sin²(θ/2) = cos θ", "The rule for half angles from the lesson on spin one half."],
    ], "Just what stood in our table for spin one, without proof!"),
  number("An atom has spin 3/2 and is in its top state. You tilt the machine by 90°, where cos² 45° = 0.5. What is the chance, in percent, to find it in the top state again?", 12.5, "%", "Think of three halves that must all stay up.", "0.5 × 0.5 × 0.5 = 0.125, or 12.5 percent. For spin one it was 25 percent."),
  read("One formula for all of them",
    "Here is the general rule. It is the counting we have just done, for any number of halves.",
    "Start with a halves up and b down. You want c up and d down at the end, seen from the axis tilted by θ. Each up brings ½ to m and each down −½, and there are 2j in all. So a = j + m, b = j − m, c = j + m′ and d = j − m′, where m is the old value and m′ the new one.",
    "Say that k of the ups flip. Then a − k of them stay up, and to reach c, some c − a + k of the downs must flip up. The other d − k downs stay down. Take four halves, two up and two down, and ask for three up at the end. If no up flips, one of the downs must flip. If one up flips, both downs must. In the sketch the flipped ones are orange.",
    toThree,
    "So the rule is this. For each number of flips, take the amplitude of one way times the number of ways. Add them all, and set the sum right so that all chances add to 1. Together with e^(imφ) for a turn about the axis, this holds everything we ever need to know about turning any object in space. It came from the electron's two beams and from simple counting.",
    "The deeper part that comes next writes it down as one formula. You may skip it and lose nothing later."),
  work("Going deeper: One way, and how many ways",
    ["Write u for cos(θ/2) and v for sin(θ/2). Take one way with k flipped ups and collect its factors."], [
      ["The ups: (−v)^k u^(a − k)", "Each of the k that flip brings −v, and each of the a − k that stay brings u."],
      ["The downs: v^(c − a + k) u^(d − k)", "Here each flip brings +v. The number of flips is c − a + k, and d − k stay."],
      ["One way: (−1)^k u^(a + d − 2k) v^(c − a + 2k)", "Multiply all the u and v of one way. When you multiply powers, you add what stands above: a − k and d − k for u, k and c − a + k for v."],
      ["Ways to pick the ups: a!/(k!(a − k)!)", "Here a! means a × (a − 1) × … × 1, and 0! is 1. It is the number of ways to pick k things out of a, as in the lesson on probability. Pick 2 out of 4, and you have 24/(2 × 2) = 6."],
      ["Ways to pick the downs: b!/((c − a + k)!(d − k)!)", "The same count, now for c − a + k flips among the b downs."],
    ], "Count in how many ways it can be done, multiply by the amplitude of one way, and add over all k, since nothing tells how many have flipped."),
  read("Going deeper: The whole formula",
    "One thing is missing, a number in front that sets all of it right, so that the chances add to 1. With it the rule reads:",
    "amplitude = √(a! b! c! d!) × (the sum over k of F)",
    "F = (−1)^k u^(a + d − 2k) v^(c − a + 2k)/(k!(a − k)!(c − a + k)!(d − k)!)",
    "Leave out any k that would need fewer than none. Try it on the middle state of spin one, with one up and one down before and after, so a, b, c and d are all 1. Then k = 0 gives u² and k = 1 gives −v², which is cos²(θ/2) − sin²(θ/2), as we just found."),
  work("Going deeper: Where the root comes from",
    ["The two numbers of ways bring a! b! above the line. In the formula stands √(a! b! c! d!). Why?"], [
      ["At the start: N = (2j)!/(a! b!) orders", "A state with a ups and b downs treats all its halves alike. It is an even mixture of all the orders in which they can stand, and that is again picking a out of 2j."],
      ["Each order has the amplitude 1/√N", "Then the N squares add to 1."],
      ["At the end: N′ = (2j)!/(c! d!) orders, each with 1/√N′", "The same for c ups and d downs."],
      ["N × 1/√N × 1/√N′ = √(N/N′)", "Every starting order has just as many ways to the end. So count for one and multiply by N. Each way carries 1/√N from the start and 1/√N′ to the end.", "How much do all N starting orders bring together?"],
      ["√(N/N′) = √(c! d!)/√(a! b!)", "The (2j)! is in both and goes out."],
      ["a! b! × √(c! d!)/√(a! b!) = √(a! b! c! d!)", "Times the a! b! from the number of ways. A number divided by its root is its root."],
    ]),
  graph("From atoms to arrows", "Put 2j halves together, all up, and tilt the machine. Each spike is a beam. Start with two halves, which is spin one. Then add more and more.", "spinbeams", "With two halves you see the three beams of spin one. With 40 halves there are 41 beams, but only a dozen or so get a fair share of the atoms, those close to m = j cos θ. That is just where an ordinary arrow of length j would point. The more halves, the sharper it gets. For a bicycle wheel you see an arrow and no beams at all."),
  read("Detective work",
    "Now we can answer the question of this lesson. Shoot helium nuclei at carbon nuclei. Both have spin zero. At certain energies they merge for a moment into an oxygen nucleus with too much energy, and then it breaks up again into the same two pieces. What spin did the oxygen have?",
    "The pieces flew together along a line and had no spin of their own. Things that move along a line do not go around it. So about this line, the blue one, the angular momentum was zero. Whatever j is, m = 0.",
    detective,
    "Now a piece comes out at an angle θ. Tilt your axis along its flight. Again the pieces have nothing about this axis, so m′ must be 0 as well. The amplitude is the one for going from m = 0 to m′ = 0 under a tilt by θ. It is different for each j, and that will give the oxygen away."),
  read("What each spin would do",
    "Counting halves gives us the amplitudes. Spin zero has no halves to flip, so its amplitude is 1. For spin one we found cos θ.",
    "Spin two with m = 0 is four halves, two up and two down. It is an even mixture of all the orders they can stand in. So every order counts alike. We may begin with any one of them, and add all the ways that end with two up and two down again."),
  work("Four halves, two up and two down",
    ["Which ways are there from two up and two down to two up and two down? At the top of the sketch stands the start, and below it the four halves after each way. Those that have flipped are orange.", fourHalves], [
      ["All four can stay: cos⁴(θ/2)", "That is one way, with the factor cos(θ/2) four times.", point("start", "+all stay")],
      ["One up and one down can flip: −cos²(θ/2) sin²(θ/2)", "Two stay and two flip. The up that flips brings the minus sign.", point("start", "+one of four")],
      ["There are 2 × 2 = 4 ways to choose them", "Either of the two ups, with either of the two downs.", "In how many ways can one up and one down flip?", point("start", "one of four", "+other three")],
      ["Or all four flip: sin⁴(θ/2)", "One way. Two ups flip, so there are two minus signs, and they make a plus.", point("start", "+all flip")],
      ["cos⁴(θ/2) − 4 cos²(θ/2) sin²(θ/2) + sin⁴(θ/2)", "The same end, so add them all."],
    ]),
  read("Test it before you trust it",
    "Try the two tilts where you know the answer. With no tilt at all sin(θ/2) is 0 and cos(θ/2) is 1, and the amplitude is 1. At 180° it is the other way around, and the amplitude is 1 again. That is right: turn two up and two down upside down, and it is still two up and two down.",
    "But with its fourth powers the line looks worse than it is. Everything in it can be said with cos θ alone."),
  work("Make it short",
    ["This can be made short. We use that cosine squared plus sine squared is 1, and the rules for half angles."], [
      ["cos⁴(θ/2) + 2 cos²(θ/2) sin²(θ/2) + sin⁴(θ/2) = 1", "This is cosine squared plus sine squared, multiplied by itself."],
      ["The first and the last term together: 1 − 2 cos²(θ/2) sin²(θ/2)", "Bring the middle piece to the other side."],
      ["The whole: 1 − 6 cos²(θ/2) sin²(θ/2)", "There were −4 of them in the middle already.", "How many cos²(θ/2) sin²(θ/2) are taken away in all?"],
      ["cos²(θ/2) sin²(θ/2) = (1 − cos² θ)/4", "It is (1 + cos θ)/2 times (1 − cos θ)/2."],
      ["1 − 6 (1 − cos² θ)/4 = (3 cos² θ − 1)/2", "Six quarters are 3/2. 1 − 3/2 is −½, and in front of cos² θ stands 3/2."],
    ]),
  read("Three spins, three patterns",
    "Here is the list:",
    "spin zero: amplitude = 1",
    "spin one: amplitude = cos θ",
    "spin two: amplitude = (3 cos² θ − 1)/2",
    "Square it, and you have the pattern. So count the pieces at many angles and see which curve fits. In real life some helium nuclei bounce off without merging, and that blurs the pattern. But the method works, and it has given us the spins of a great many nuclei and particles."),
  graph("Read the hidden spin", "Go through the spins from 0 to 4 and see what makes each pattern different.", "hiddenspin", "Spin 0 sends its pieces out evenly, since it has no direction to remember. Spin j has j angles where nothing comes out. So if you find one gap, at 90 degrees, it was spin 1. With two gaps it was spin 2. The parity comes along for free. Turn all directions around, and cos θ becomes −cos θ. The amplitude then changes sign for odd j and keeps it for even j, so the hidden state is odd or even in just that way. (Helium and carbon nuclei themselves are even.)"),
  number("For spin 2 the amplitude is (3 cos² θ − 1)/2. At what angle, below 90°, do no pieces come out?", 54.7, "°", "Set 3 cos² θ equal to 1, so cos θ is 1 ÷ √3 = 0.577.", "The angle with cosine 0.577 is 54.7°. The second gap lies on the other side, at 125.3°."),
  read("A case from the laboratory",
    "The helium nuclei that bounce off without merging are a nuisance. Here is a cleaner way, used in an experiment published in 1962. Shoot carbon nuclei at carbon nuclei. Sometimes a helium nucleus flies off, and a neon nucleus with too much energy stays behind. That one breaks up too, into a second helium nucleus and oxygen. Every piece you can catch has spin zero: carbon, helium and oxygen.",
    "Now use only the cases in which the first helium nucleus flies off exactly along the beam. Then all the motion so far was on one line, and nothing had a spin of its own. So the neon must have m = 0 about this line, whatever its j is. It has been lined up, just by choosing which cases to count. In the sketch the three moments stand one below the other.",
    laboratory),
  read("Two states of neon",
    "For the second helium nucleus everything goes as before: its directions follow the square of the amplitude from m = 0 to m′ = 0.",
    "Two states of neon that lie close together, 5.63 and 5.80 MeV above the lowest one, gave two quite different patterns. The first has spin 3 and the second spin 1, both with odd parity. Go back to the graph and look at the two curves. You could not mix them up."),
  read("Two flashes in a row",
    "Here is the same trick with light. A nucleus of spin zero sends out a photon, and drops to a state in between. A moment later it sends out a second photon and ends with spin zero again. How do the two directions compare?",
    "You might expect that they have nothing to do with each other. But the first photon takes some angular momentum along, and what it takes is missing in the nucleus."),
  work("What the first flash leaves behind",
    ["Say the state in between has spin one. Take the line of the first photon as the axis and call its direction up.", flashes], [
      ["Before: 0", "The nucleus had spin zero, so it had nothing about any line.", point("+before", "nucleus")],
      ["The first photon goes up, with +1 or −1", "There is no photon with 0 along its flight.", point("+first")],
      ["The nucleus is left with −1 or +1 along this line, but never with 0", "Photon and nucleus together must still make 0.", "What must the nucleus have, if the sum is still 0?", point("nucleus", "+after")],
      ["The second photon follows 1 + cos² θ", "We know what such a state does. It is our atom with m = +1 or m = −1, and both give this count.", point("+second")],
    ], "So the second photon prefers to go the same way as the first, or just opposite, twice as often as to the side."),
  read("And with spin two in between?",
    "If the state in between has spin two, the nucleus again keeps only −1 or +1 along the line of the first photon. But now it is the turning rule for spin two that says how this looks from another direction. We can count it out.",
    "Take +1. (With −1 the two kinds of light only change places, and together they are as many.) Spin two is four halves, and m = +1 is three up and one down. We look along the second photon. That one also carries +1 or −1, and the nucleus ends with 0. So along this line the nucleus must have m′ = +1, again three up and one down, or m′ = −1, one up and three down. (There are four orders in each case, so again we may begin with any one of them.)"),
  work("Three up and one down",
    ["Write u for cos(θ/2) and v for sin(θ/2) again. An up that flips brings −v, and a down that flips brings +v. The sketch shows the start, up up up down, and what comes out of it. The flipped ones are orange.", threeUp], [
      ["To three up and one down: u⁴ − 3 u² v²", "All four stay, one way. Or one of the three ups flips and the down flips too, three ways, each with −u² v².", point("start", "+three up")],
      ["u² (u² − 3 v²) = (1 + cos θ)(2 cos θ − 1)/2", "u² is (1 + cos θ)/2 and v² is (1 − cos θ)/2. So the bracket is (1 + cos θ − 3 + 3 cos θ)/2, and that is 2 cos θ − 1."],
      ["To one up and three down: 3 u² v² − v⁴", "Two of the three ups flip, three ways, each with v² u². Or all four flip: three minus signs make a minus.", "Which flips lead from three up to only one up?", point("start", "+one up")],
      ["v² (3 u² − v²) = (1 − cos θ)(2 cos θ + 1)/2", "The bracket is (3 + 3 cos θ − 1 + cos θ)/2, and that is 1 + 2 cos θ."],
    ], "It gives (1 + cos θ)(2 cos θ − 1)/2 for one handedness and (1 − cos θ)(2 cos θ + 1)/2 for the other."),
  read("What the two amplitudes say",
    "Both amplitudes are worth a look before we go on. Straight ahead cos θ is 1, so the first, (1 + cos θ)(2 cos θ − 1)/2, is 1, and the second, (1 − cos θ)(2 cos θ + 1)/2, is 0. That must be so: the axis is still the same line, and m is still +1. Exactly to the side cos θ is 0, and they are −½ and ½. Both kinds of light go there equally often.",
    "The two kinds can be told apart. So to count all photons we square both and add, as we did for spin one."),
  work("Square both and add",
    ["First multiply out each of the two brackets. Then a short name for the piece they share will help: let w stand for 2 cos² θ − 1."], [
      ["(1 + cos θ)(2 cos θ − 1) = cos θ + w", "It is 2 cos θ − 1 + 2 cos² θ − cos θ, and 2 cos θ less cos θ leaves cos θ."],
      ["(1 − cos θ)(2 cos θ + 1) = cos θ − w", "It is 2 cos θ + 1 − 2 cos² θ − cos θ. The same two pieces, now subtracted.", "Multiply out the other one. Where is w in it?"],
      ["((cos θ + w)² + (cos θ − w)²)/4 = (cos² θ + w²)/2", "Each amplitude is half of its bracket, so each square is a quarter. The mixed pieces cancel, and the squares come twice."],
      ["w² = 4 cos⁴ θ − 4 cos² θ + 1", "The square of 2 cos² θ − 1."],
      ["Together: (1 − 3 cos² θ + 4 cos⁴ θ)/2", "cos² θ less four of them leaves −3 cos² θ."],
    ], "So the count goes as 1 − 3 cos² θ + 4 cos⁴ θ. The first photon tells you which way to look, and the second tells you the spin."),
  graph("The second photon", "Put a counter for the second photon at an angle θ from the first. Compare the two spins that the state in between might have.", "twoflashes", "Both give twice as many photons straight ahead as at 90 degrees. So those two places alone cannot tell the spins apart! Between them they differ. For spin one the count falls all the way from 0 to 90 degrees. For spin two it dips to 0.44 near 52 degrees and climbs again. The state between the two flashes lived perhaps a trillionth of a second. Nobody saw it. But its spin is written in the angles."),
  ask("How can one learn the spin of a state that lives a trillionth of a second?", 1, [["With a very fast camera", "There is nothing on a nucleus for a camera to see. And even a perfect picture would not show a number like j."], ["From the directions in which its products fly off", "Right. Each spin has its own pattern of angles, because no direction is special and the ħ must be accounted for."], ["It cannot be done", "It is done every day."]]),
  read("Putting two spins together",
    "What if a thing is made of two parts, each with its own spin? Take two halves. There are four states: up up, up down, down up and down down. Add the m of the parts: 1, 0, 0, −1. In the sketch each state stands at the height of its m.",
    families,
    "A spin one needs one state each with m = 1, 0 and −1. Take these away, and one state with m = 0 is left over. That is a spin zero, which has only this one. So ½ and ½ make 1 or 0."),
  read("The pair without a direction",
    "So two states have m = 0. Both are mixtures of up down and down up, one with a plus and one with a minus. Which is which? A spin one treats its two halves alike, so the spin-one state with m = 0 is (up down + down up)/√2. The spin-zero state is (up down − down up)/√2.",
    "Tilt your axis as you like, and the second one stays exactly as it is. We saw it with the two spins in hydrogen: with the minus sign the two ways add up to cos²(θ/2) + sin²(θ/2), and that is 1 at any angle. It has no direction.",
    "The nucleus of heavy hydrogen, the deuteron, is a proton and a neutron with total spin one. The spin-zero combination does not hold together. And the famous radio wave of hydrogen, 21 cm long, comes from a jump between the two combinations of electron and proton."),
  ask("Now combine three halves. Each can be up or down, so there are 2 × 2 × 2 = 8 states. Write down the m of each. Which total spins are possible?", 2, [["Only 3/2", "That is what you get when all three are parallel. But a spin 3/2 has only four states, and here there are eight. The other four must belong to something."], ["3/2, 1, ½ and 0", "Each half gives +½ or −½, so three of them always make half of an odd number. A total of 1 would need m = 1, 0 and −1, and none of the eight has that."], ["3/2 and ½", "Right. The m are 3/2 once, ½ three times, −½ three times and −3/2 once. One of each makes the spin 3/2. Two with ½ and two with −½ are left over, and that is a spin ½, twice."]]),
  read("One and a half",
    "Does it always go like this? Take any two spins, j₁ and j₂. The highest m is j₁ + j₂, and there is one way to get it: both parts at their top. So the largest total is j₁ + j₂.",
    "One step down there are two ways, since either part can give up one unit. One of them belongs to the largest total, and the other begins a new family, with a total one less. In the sketch, for the spins 3/2 and 1, each family is a stair of its own with its total j above it.",
    combined(3, 2),
    "Two steps down there are three ways, and a third family begins. Go on until the smaller spin has no more steps to give. A spin 1 can give up two steps at most, a spin ½ only one. After that no new way is added, and no new family begins. So the totals run from j₁ + j₂ down to the difference of the two, in whole steps, each of them once."),
  read("A deuteron with a neutron",
    "Now an example, a spin 1 with a spin ½, say a deuteron with a neutron. There are 3 × 2 = 6 states. The highest m is 3/2, so there is a total spin of 3/2, with four states. Two states are left, with m = ½ and −½. That is a total spin of ½.",
    "The same count holds for an electron that goes around in an atom with one ħ. With its own spin ½ it has a total of 3/2 or ½, and the two have slightly different energies. In a sodium lamp such electrons drop down and send out yellow light. So it is really two yellows, very close together."),
  work("Build the state with m = ½",
    ["What does the state with total spin 3/2 and m = ½ look like? Build it from three halves. Let the first two be the deuteron and the last one the neutron. In |+1,down⟩ stands first the m of the deuteron, then the neutron.", threeOrders], [
      ["(up up down + up down up + down up up)/√3", "It must treat all three alike, two up and one down. There are three such orders, each with the chance 1/3.", point("orders")],
      ["up up down = |+1,down⟩", "In the first term both halves of the deuteron are up, so the deuteron is at +1, and the neutron is down.", point("one row", "+first")],
      ["up down up + down up up = √2 × |0,up⟩", "The deuteron at 0 is (up down + down up)/√2. So without the root the two terms are √2 times the deuteron at 0, with the neutron up.", "What do the other two terms say about the deuteron?", point("two rows", "+others")],
      ["|3/2,½⟩ = √(1/3) |+1,down⟩ + √(2/3) |0,up⟩", "Divide both by √3. 1/√3 is √(1/3), and √2/√3 is √(2/3)."],
    ]),
  read("The other combination",
    "The same two pieces, the deuteron at +1 with the neutron down and the deuteron at 0 with the neutron up, also make the state with total spin ½. If the total is surely 3/2, nobody will ever find ½. So the one state must never be found in the other. In the language of arrows, the two are at right angles, like the blue and the orange one in the sketch: √(2/3) |+1, down⟩ − √(1/3) |0, up⟩.",
    "Check it. Multiply matching numbers and add, and you must get 0: √(1/3) × √(2/3) − √(2/3) × √(1/3) = 0. In plain numbers the first state has 0.577 and 0.816, and the second has 0.816 and −0.577. That is how far each arrow reaches to the right and up, and a minus means down. The two chances have changed places.",
    { kind: "arrows", arrows: [{ label: "total 3/2", name: "three halves", to: [Math.sqrt(1 / 3), Math.sqrt(2 / 3)], tone: "blue" }, { label: "", name: "one half", to: [Math.sqrt(2 / 3), -Math.sqrt(1 / 3)], tone: "orange" }], axes: [{ names: ["|+1,down⟩", "|0,up⟩"] }], also: [
      { text: "total ½", at: [0.3, -0.5], tone: "orange", name: "one half" }, { angle: ["three halves", "start", "one half"], tone: "purple", name: "right angle" }, { line: [[Math.sqrt(1 / 3), 0], [Math.sqrt(1 / 3), Math.sqrt(2 / 3)]], dash: true, tone: "blue", name: "three halves" }, { line: [[Math.sqrt(2 / 3), 0], [Math.sqrt(2 / 3), -Math.sqrt(1 / 3)]], dash: true, tone: "orange", name: "one half" },
    ], alt: "Two arrows of length 1 from one point, at right angles to each other. To the right is counted the amplitude for the deuteron at +1 with the neutron down, and upward the one for the deuteron at 0 with the neutron up. The arrow for the total 3/2 reaches 0.577 to the right and 0.816 up. The arrow for the total ½ reaches 0.816 to the right and 0.577 down." },
    "The square roots are called Clebsch-Gordan coefficients. There are long tables of them, and nobody knows them by heart. But they all come from demanding that no direction in space be special. (A deeper part further on shows how to work them out.)"),
  number("A deuteron and a neutron have a total spin of 3/2 and m = ½. You measure the spin of the neutron along the axis. What is the chance, in percent, to find it down?", 33.33, "%", "Square the amplitude in front of |+1, down⟩.", "√(1/3) squared is 1/3, or 33 percent. Then the deuteron is surely at +1, because the m of the two must add to ½."),
  number("Test the general rule. For spins 2 and 1 it gives the totals 3, 2 and 1. How many states are there in all?", 15, "", "Either (2j₁ + 1) × (2j₂ + 1), or add 2j + 1 for each total.", "5 × 3 = 15, and 7 + 5 + 3 = 15 as well. No state gets lost. That is a good test for any table of this kind."),
  read("Going deeper: The numbers for any two spins",
    "How do you find the numbers in front for other spins? You always know the state at the top: both m are as large as they can be. So we need a way to go down from there, one step at a time.",
    "Think of each spin as made of halves. “Step down” shall mean: turn one half from up to down, do this for each up half in turn, and add the results. So up up becomes down up + up down.",
    "What does it do to a spin j? Its state with a halves up and b down is an even mixture of all the orders they can stand in. Step down must lead to the next state, with one up less, times some number. We want this number."),
  work("Going deeper: The factor of one step",
    ["Say that there are N orders with a ups and b downs. Each has the amplitude 1/√N, so that the chances add to 1. The sketch shows it for three halves, two up and one down.", stepDown], [
      ["Each order leads to as many new ones as it has ups: a", "Any one of its ups can be the one that is turned.", point("from one")],
      ["Each new order comes from b + 1 old ones", "It has b + 1 downs, and any of them may be the one just turned.", point("to one")],
      ["There are N × a/(b + 1) new orders", "N orders lead to N a in all, but each new one has been counted b + 1 times. So there are a/(b + 1) times as many new orders as old ones.", "How many different new orders are there?", point("new")],
      ["Each of them gets (b + 1)/√N", "b + 1 shares of 1/√N."],
      ["That is (b + 1) × √(a/(b + 1)), or √(a(b + 1)), times the next state", "In the next state every order has 1 over the square root of the number of new orders. Multiply this by the number in front, and you have (b + 1)/√N again."],
      ["factor = √((j + m)(j − m + 1))", "There are 2j halves, each up brings ½ to m and each down −½. So a = j + m and b = j − m, and this is the step from m to m − 1."],
    ], "Try it on spin one. From the top, with j = 1 and m = 1, it is √(2 × 1) = √2. From the middle, with m = 0, it is √(1 × 2) = √2 as well."),
  read("Going deeper: Does it stay in the family?",
    "May we use this step on the total spin as well? Only if it never leads from one total to another.",
    "We know one kind of move that never does: a turn of the axes. It never leads out of a family, as we saw in the last lesson. So let us try to build our step out of turns. We take very small ones, for we want only a single half to change at a time."),
  work("Going deeper: A step made of two tiny turns",
    ["Take a tiny angle ε (epsilon). Then cos(ε/2) is as good as 1, and sin(ε/2) is as good as ε/2. So a tiny turn leaves the state as it was and adds a little. We write down only what it adds. Both tables are in the lesson “Spin one half”."], [
      ["Tilt by ε toward x: each up gets −ε/2 of down, each down gets ε/2 of up", "The table for a tilt, with −sin and +sin."],
      ["Turn about the line x instead: both get i ε/2", "The table for a turn about x, with i sin in both places."],
      ["Take −1 times the first and −i times the second", "We want the way from down to up to cancel, and the other one to stay."],
      ["From up to down: ε/2 + ε/2 = ε", "Minus times minus is plus, and −i × i is 1."],
      ["From down to up: −ε/2 + ε/2 = 0", "Here the first one brings a minus, and the second a plus.", "And what is left of the way from down to up?"],
    ], "So from these two you can mix one move that only turns ups into downs, and that is our step. A turned state is still in its family, and so is the state as it was. So what the turn adds is in the family too, and so is any sum of such pieces. A step down never leads out."),
  read("Going deeper: Test it on the deuteron",
    "Try it on the deuteron and the neutron. At the top is |+1, up⟩. The factor is √2 for the deuteron and 1 for the neutron, so step down gives √2 |0, up⟩ + |+1, down⟩. Divide by √3 to make the chances add up to 1, and you have the state we built above.",
    "Now two spins one, such as two deuterons. In |+1, 0⟩ the first number is the m of the one deuteron, and the second is the m of the other. Here every step has the factor √2. There are three families, with the totals 2, 1 and 0."),
  work("Going deeper: Two spins one",
    ["Start at the top, where both have m = +1. We go down, and at each new level we look for the state that is left over.", ladderOfTwo], [
      ["Total 2, m = 1: (|+1, 0⟩ + |0, +1⟩)/√2", "Step down from |+1, +1⟩. Either of the two can go down, both with √2, and then we divide so that the chances add to 1.", point("top", "+first step")],
      ["Total 2: (|+1, −1⟩ + 2 |0, 0⟩ + |−1, +1⟩)/√6", "Step down again, and both parts give |0, 0⟩. The squares are 1, 4 and 1, so divide by √6.", "Step down once more. Which pair of values can be reached in two ways?", point("first step", "+second step")],
      ["Total 1, m = 1: (|+1, 0⟩ − |0, +1⟩)/√2", "The other state with m = 1 excludes the first. There the total spin 1 begins."],
      ["Total 1: (|+1, −1⟩ − |−1, +1⟩)/√2", "Step down, and this time |0, 0⟩ cancels."],
      ["Total 0: (|+1, −1⟩ − |0, 0⟩ + |−1, +1⟩)/√3", "One state with m = 0 is left, the one that excludes both of these. With total 2 the products are 1 − 2 + 1 = 0, and with total 1 they are 1 − 1 = 0."],
    ]),
  read("Going deeper: One last test",
    "Test the last one. A spin 0 has nothing below it, so step down must give nothing at all. And so it does: |0, −1⟩ comes once with plus and once with minus, and so does |−1, 0⟩.",
    "These three moves fill every table: begin at the top, step down, and take what is left over and excludes the rest."),
  number("Two deuterons together have the total spin 2 and m = 0. You measure both along the axis. What is the chance, in percent, that both show 0?", 66.67, "%", "Square the amplitude in front of |0, 0⟩, which is 2/√6.", "4/6 is 0.667, or 67 percent. With total spin 1 it never happens, and with total spin 0 it is 1/3, or 33 percent. The three chances make 1, as they should, since the state |0, 0⟩ must be found in one of the three totals."),
  read("What came from so little",
    "Look back. We never asked what forces act in an atom, a nucleus or a pair of photons. We used two things: amplitudes add and multiply, and no direction in space is special. From that came the pattern of light, the polarized sky, the lifetime puzzle of positronium, the hidden spins of nuclei and the way spins add. The next lesson uses it on hydrogen, and the shapes of its clouds will come out.",
    "Two things did not come out. The size of an amplitude, how fast something happens, needs the forces. And the linked photons remain hard to swallow. The rules tell us exactly what we shall find, and it has always been found. How the world manages it without lists and without messages, nobody can tell you in a picture."),
], ["Spin j has 2j + 1 positions, m = j down to −j, and m about any axis is conserved.", "An atom with m = 1 sends its light out as 1 + cos² θ, one with m = 0 as sin² θ.", "No photon has 0 along its flight. So spin zero never goes to spin zero with one photon.", "Linked photons are tied together more tightly than any lists carried along could make them. But they carry no messages.", "Any spin can be built from halves, and that gives the turning rule for all of them. Big spins act like arrows.", "The angles at which the pieces fly off reveal the spin of a state that nobody saw.", "Spins j₁ and j₂ combine to all totals from their sum down to their difference."]);

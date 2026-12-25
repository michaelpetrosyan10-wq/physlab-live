import type { Of, Part, Tone } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

type Free = Of<"free">;
type Place = [number, number];
type Space = [number, number, number];
/** A place, so far from another and turned by so many degrees against the clock. */
const reach = (r: number, degrees: number, [x, y]: Place = [0, 0]): Place => [x + r * Math.cos((degrees * Math.PI) / 180), y + r * Math.sin((degrees * Math.PI) / 180)];
/** The same place, so far above or below the ground. */
const at = (r: number, degrees: number, up: number): Space => [...reach(r, degrees), up];
const UP: Space = [0, 0, 1];

/** The car goes 5 to the way it is headed. Meanwhile the slope pulls it `slope` farther to the north. */
const plans = (slope: number): Free => ({ kind: "free", shows: "Two ways of a car, seen from above", parts: [
  { arrow: [[0, 0], [0, 5 + slope]], tone: "blue", name: "plan 2" },
  { arc: [0, 0], r: 5 + slope, from: 90, to: 2, tip: true, dash: true, tone: "blue", name: "plan 2" },
  ...(slope ? [{ arrow: Array.from({ length: 21 }, (_, i): Place => [i / 4, slope * (i / 20) ** 2]), tone: "orange", name: "plan 1" } as Part] : [{ arrow: [[0, 0], [5, 0]], tone: "orange", name: "plan 1" } as Part]),
  { dot: [0, 0], name: "start" }, { text: "start", at: [0, -1.5], name: "start" },
  ...(slope
    ? [{ dot: [5.15, slope + 0.2], tone: "orange", size: 1.5, name: "plan 1" } as Part, { dot: [5 + slope, 0], tone: "blue", size: 1.5, name: "plan 2" } as Part, { arrow: [[-2.8, 4.2], [-2.8, 7.8]], tone: "gold", weight: "thick", name: "slope" } as Part, { text: "down-\nhill", at: [-2.8, 2.5], tone: "gold", name: "slope" } as Part]
    : [{ dot: [5, 0], size: 1.5, name: "end" } as Part, { text: "5 m", at: [5, -1.5], name: "end" } as Part]),
] });

/** Two numbers of a list, one above the other, in a box. */
const list = ([x, y]: Place, wide: number, upper: string, lower: string, tone: Tone, name: string): Part[] => [
  { line: [[x - wide / 2, y - 0.75], [x + wide / 2, y - 0.75], [x + wide / 2, y + 0.75], [x - wide / 2, y + 0.75]], closed: true, fill: true, weight: "thin", tone, name },
  { text: upper, at: [x, y + 0.34], name }, { text: lower, at: [x, y - 0.36], name },
];
/** An amplitude at each of the two homes, as an arrow upward or downward. */
const homes = ([x, y]: Place, [left, right]: Place, tone: Tone, name: string, labels: [string, string] = ["", ""]): Part[] => [
  { line: [[x - 0.75, y], [x + 0.75, y]], tone: "quiet", weight: "thin", name },
  ...[left, right].flatMap((high, i): Part[] => {
    const foot: Place = [x + (i ? 0.5 : -0.5), y];
    return [high ? { arrow: [foot, [foot[0], y + high]], is: Math.abs(high), tone, name } : { dot: foot, tone, name }, ...(labels[i] ? [{ text: labels[i], at: [foot[0] + (i ? 0.38 : -0.38), y + (high || 0.3) / 2], name } as Part] : [])];
  }),
];
/** A list of two amplitudes above, and below it what the mirror makes of it. */
const swapped = (a: number, b: number): Free => ({ kind: "free", shows: `The list ${a} and ${b}, and below it the list ${b} and ${a}`, parts: [
  ...homes([0, 1.5], [a, b], "blue", "before", [String(a), String(b)]), { arrow: [[0, 1.3], [0, 0.95]], tone: "purple", label: "", name: "Q" }, { text: "Q", at: [0.25, 1.13], tone: "purple", name: "Q" },
  ...homes([0, 0], [b, a], "orange", "after", [String(b), String(a)]),
] });

/** Wait and then Q, in blue, or Q and then wait, in orange, for a state that Q only multiplies by s. */
const square: Free = { kind: "free", shows: "Four states in a square, with two ways from the first to the last", alt: "Four states in the corners of a square. At the top left stands the state at the start, |ψ⟩. Waiting leads to the right, to the later state U |ψ⟩. Q leads down. From the start, Q gives s |ψ⟩ at the bottom left. Waiting leads from there to s U |ψ⟩ at the bottom right, and Q leads to the same place from the later state above it. So Q does to the later state what it did to the first: it multiplies it by s.", parts: [
  ...([["start", 0, 2.6, "|ψ⟩", "ink"], ["later", 5, 2.6, "U |ψ⟩", "blue"], ["after Q", 0, 0, "s |ψ⟩", "orange"], ["end", 5, 0, "s U |ψ⟩", "ink"]] as [string, number, number, string, Tone][]).flatMap(([name, x, y, text, tone]): Part[] => {
    const corners: Place[] = [[x - 1.05, y - 0.55], [x + 1.05, y - 0.55], [x + 1.05, y + 0.55], [x - 1.05, y + 0.55]];
    return [{ line: corners, closed: true, tone: "quiet", weight: "thin", name: "empty" }, { line: corners, closed: true, fill: true, tone, weight: "thin", name }, { text, at: [x, y], name }];
  }),
  { arrow: [[1.2, 2.6], [3.75, 2.6]], tone: "blue", name: "wait 1" }, { text: "wait", at: [2.45, 3], tone: "blue", name: "wait 1" }, { arrow: [[5, 1.9], [5, 0.7]], tone: "blue", name: "Q 1" }, { text: "Q", at: [5.45, 1.35], tone: "blue", name: "Q 1" },
  { arrow: [[0, 1.9], [0, 0.7]], tone: "orange", name: "Q 2" }, { text: "Q", at: [-0.45, 1.35], tone: "orange", name: "Q 2" }, { arrow: [[1.2, 0], [3.75, 0]], tone: "orange", name: "wait 2" }, { text: "wait", at: [2.45, -0.42], tone: "orange", name: "wait 2" },
] };

/** The three lowest waves in a trap from −2 to 2, one above the other. */
const trapWaves: Free = { kind: "free", shows: "Three waves in a trap", alt: "The three lowest waves in a trap, one above the other, with a dotted line down the middle. The lowest has one hump in the middle and is even. The next goes up on the left and down on the right by the same amount, so it is odd. The third goes down, up and down, the same on both sides, so it is even.", parts: [
  { line: [[-2, -0.6], [-2, 4.4]], weight: "thick", tone: "quiet" }, { line: [[2, -0.6], [2, 4.4]], weight: "thick", tone: "quiet" },
  ...[0, 1.8, 3.6].map((y): Part => ({ line: [[-2, y], [2, y]], weight: "thin", tone: "quiet" })),
  { line: [[0, -0.7], [0, 4.5]], dash: true, tone: "ink", name: "middle" },
  { curve: "0.6 cos(pi x / 4)", from: -2, to: 2, tone: "blue", weight: "thick", name: "first" },
  { curve: "1.8 - 0.6 sin(pi x / 2)", from: -2, to: 2, tone: "orange", weight: "thick", name: "second" },
  { curve: "3.6 + 0.6 cos(3 pi x / 4)", from: -2, to: 2, tone: "blue", weight: "thick", name: "third" },
  { text: "even", at: [2.6, 0.2], tone: "blue", name: "first" }, { text: "odd", at: [2.6, 1.8], tone: "orange", name: "second" }, { text: "even", at: [2.6, 3.6], tone: "blue", name: "third" },
] };

const inversion: Free = { kind: "free", shows: "A place and its image", view: { turn: 24, lift: 24 }, alt: "A level floor, seen from above at a slant. From a point in its middle one goes 2 meters east, 3 meters north and 1 meter up to a blue dot. The orange dot lies just opposite: 2 meters west, 3 meters south and 1 meter down. A second way leads there too. A mirror on the floor takes the blue dot straight down to a place 1 meter under the floor, and half a turn about the vertical takes that place around to the orange dot.",
  points: { O: [0, 0, 0], P: [2, 3, 1], M: [2, 3, -1], N: [-2, -3, -1] }, parts: [
    { line: [[-3, -4, 0], [3, -4, 0], [3, 4, 0], [-3, 4, 0]], closed: true, fill: true, tone: "gold", weight: "thin", name: "floor" },
    { line: ["O", [2, 0, 0]], tone: "blue", label: "2 m", name: "way" }, { line: [[2, 0, 0], [2, 3, 0]], tone: "blue", label: "3 m", name: "way" }, { line: [[2, 3, 0], "P"], tone: "blue", name: "way" }, { text: "1 m", at: [2.85, 3, 1.1], tone: "blue", name: "way" },
    { line: ["O", [-2, 0, 0], [-2, -3, 0]], tone: "orange", name: "image" }, { line: [[-2, -3, 0], "N"], tone: "orange", dash: true, name: "image" }, { line: [[0, 0, -1], [0, 0, 1.4]], tone: "quiet", weight: "thin", name: "axis" },
    { arc: [0, 0, -1], r: Math.sqrt(13), from: 56.31, to: 233, around: UP, tip: true, dash: true, tone: "purple", name: "turn" }, { text: "half\na turn", at: [-4.25, 0.95, 0], tone: "purple", name: "turn" },
    { arrow: "P M", dash: true, tone: "purple", weight: "thin", name: "mirror" },
    { dot: "O" }, { dot: "P", tone: "blue", size: 1.7, name: "way" }, { dot: "M", tone: "purple", name: "mirror" }, { dot: "N", tone: "orange", size: 1.7, name: "image" },
  ] };

/** Two dials: the axes at φ on the left, and the arrow at 2φ on the right. */
const dials: Free = { kind: "free", shows: "Two dials", alt: "Two dials beside each other. On the left your axes are turned by 10, then 20, then 30 degrees. On the right the arrow of length 1 stands at 20, then 40, then 60 degrees, each time twice as far.", parts: [
  { line: [[0, 0], [3.4, 0]], dash: true, tone: "quiet" }, { line: [[5.4, 0], [8.8, 0]], dash: true, tone: "quiet" },
  ...[10, 20, 30].flatMap((degrees, i): Part[] => [
    { line: [[0, 0], reach(3, degrees)], tone: "blue", name: `axes${degrees}` }, { text: `${degrees}°`, at: reach(3.45, degrees + 1), tone: "blue", name: `axes${degrees}` },
    { arrow: [[5.4, 0], reach(3, 2 * degrees, [5.4, 0])], tone: "orange", weight: i === 0 ? "normal" : "normal", name: `arrow${2 * degrees}` }, { text: `${2 * degrees}°`, at: reach(3.5, 2 * degrees, [5.4, 0]), tone: "orange", name: `arrow${2 * degrees}` },
  ]),
  { text: "your axes", at: [1.6, -0.6], tone: "blue", name: "axes" }, { text: "the arrow", at: [7, -0.6], tone: "orange", name: "arrow" },
] };

/** The wave with m = 2 at twelve places on a ring: at φ the arrow stands at 2φ. */
const ring: Free = { kind: "free", shows: "A ring with twelve arrows", alt: "A ring with twelve arrows on it, 30 degrees apart. At the first point, on the right, the arrow points to the right. At each next place it is turned by 60 degrees more, so halfway around the ring it points to the right again. A dotted line marks a new first point, 30 degrees ahead of the old one.", parts: [
  { circle: [0, 0], r: 2, tone: "quiet", name: "ring" },
  { line: [[0, 0], [2, 0]], tone: "blue", name: "first" }, { line: [[0, 0], reach(2, 30)], tone: "purple", dash: true, name: "new" },
  { angle: [[2, 0], [0, 0], reach(2, 30)], label: "30°", tone: "purple", name: "new" },
  ...Array.from({ length: 12 }, (_, i): Part[] => [{ dot: reach(2, 30 * i), tone: "orange", size: 0.8, name: "arrows" }, { arrow: [reach(2, 30 * i), reach(0.72, 60 * i, reach(2, 30 * i))], tone: "orange", name: "arrows" }]).flat(),
  { text: "first point", at: [3.75, 0], tone: "blue", name: "first" }, { text: "new one", at: [3.1, 0.9], tone: "purple", name: "new" },
] };
const unrolled: Free = { kind: "free", shows: "The ring as a straight line", alt: "The same ring, cut open at the first point and laid flat. Its length is 2πr. On it stand thirteen arrows, each turned by 60 degrees against the one before. The arrow has turned once after half of the length and twice at the end. The piece for one turn is one wavelength.", parts: [
  { line: [[0, 0], [12, 0]], tone: "quiet", name: "arrows" },
  ...Array.from({ length: 13 }, (_, i): Part[] => [{ dot: [i, 0], tone: "orange", size: 0.8, name: "arrows" }, { arrow: [[i, 0], reach(0.85, 60 * i, [i, 0])], tone: "orange", name: "arrows" }]).flat(),
  { span: [[0, -1.3], [12, -1.3]], label: "2πr", side: "below", tone: "blue", name: "around" },
  { span: [[0, 1.5], [6, 1.5]], label: "one wavelength", side: "above", tone: "purple", name: "wavelength" },
] };

/** The ring cut open at its first point, for any m. The first and the last arrow belong to the same place. */
const strip = (m: number): Free => ({ kind: "free", shows: `A ring cut open, with m = ${m}`, parts: [
  { line: [[0, 0], [12, 0]], tone: "quiet", name: "arrows" },
  ...Array.from({ length: 13 }, (_, i): Part[] => { const look = { tone: i % 12 ? "orange" : "purple", name: i % 12 ? "arrows" : "ends" } as const; return [{ dot: [i, 0], size: i % 12 ? 0.8 : 1.2, ...look }, { arrow: [[i, 0], reach(0.95, 30 * m * i, [i, 0])], weight: i % 12 ? "normal" : "thick", ...look }]; }).flat(),
  { text: "first point", at: [1.3, -1.5], tone: "purple", name: "ends" }, { text: "first point again", at: [10.55, -1.5], tone: "purple", name: "ends" },
] });

/** Home 1 alone as half even and half odd, and the two arrows of the amplitudes, which turn at different rates. */
const mixture: Free = { kind: "free", shows: "One list as the sum of two", alt: "Above, three pairs of arrows, one arrow for each home. The list 1 and 0 has one arrow of length 1 at home 1 and nothing at home 2. It equals two halves upward, the even part, plus one half upward and one half downward, the odd part. Below, two circles of the same size, 0.71, each with a dotted hand to the right, as it was at the start, and a solid hand that has turned. The hand for odd has turned farther.", parts: [
  ...homes([0, 2.2], [1, 0], "ink", "state"), ...homes([2.7, 2.2], [0.5, 0.5], "blue", "even"), ...homes([5.4, 2.2], [0.5, -0.5], "orange", "odd"),
  { text: "=", at: [1.35, 2.4], name: "even" }, { text: "+", at: [4.05, 2.4], name: "odd" },
  { text: "1 and 0", at: [0, 1.4], name: "state" }, { text: "even", at: [2.7, 1.4], tone: "blue", name: "even" }, { text: "odd", at: [5.4, 1.4], tone: "orange", name: "odd" },
  ...([["even", "blue", 2.7, -50], ["odd", "orange", 5.4, -115]] as [string, Tone, number, number][]).flatMap(([name, tone, x, angle]): Part[] => [
    { circle: [x, 0.2], r: 0.71, tone: "quiet", weight: "thin", name: `size ${name}, size` },
    { arrow: [[x, 0.2], [x + 0.71, 0.2]], tone, dash: true, name: `size ${name}, size` }, { text: "0.71", at: [x + 1.14, 0.2], tone, name: `size ${name}, size` },
    { arrow: [[x, 0.2], reach(0.71, angle, [x, 0.2])], tone, name: `later, later ${name}` },
  ]),
] };

/** Two waves whose k differ by a full turn for each step from atom to atom. */
const alike: Free = { kind: "free", shows: "Two waves over a row of atoms", alt: "A row of nine atoms, a distance b apart. Over it run two waves. The blue one, with k, is long, one wave for eight steps. The orange one, with k plus 2π over b, swings once more between every two atoms. They cross right above every atom, at the same height.", parts: [
  { line: [[0, 0], [8, 0]], weight: "thin", tone: "quiet" },
  { curve: "0.9 cos(2 pi x * 1.125)", from: 0, to: 8, tone: "orange", weight: "thin", name: "k + 2π/b" }, { curve: "0.9 cos(2 pi x / 8)", from: 0, to: 8, tone: "blue", name: "k" },
  ...Array.from({ length: 9 }, (_, i): Part[] => [{ line: [[i, -1.7], [i, 0.9 * Math.cos((Math.PI * i) / 4)]], dash: true, tone: "quiet", weight: "thin" }, { dot: [i, 0.9 * Math.cos((Math.PI * i) / 4)], size: 1.1, name: "same" }, { dot: [i, -1.7], tone: "gold", size: 1.8, name: "atoms" }]).flat(),
  { span: [[3, -1.7], [4, -1.7]], away: -18, label: "b", name: "b" }, { text: "k", at: [-0.45, 1.25], tone: "blue", name: "k" }, { text: "k + 2π/b", at: [2.2, 1.35], tone: "orange", name: "k + 2π/b" },
] };

const swings: Free = { kind: "free", shows: "A spin that swings around a field", view: { turn: 0, lift: 24 }, alt: "A magnetic field B points straight up. A spin leans away from it. Its tip goes around on a level circle, and a dotted arrow shows it at another time. Its part along the field is an arrow straight up, which stays the same. Its part to the side is a level arrow from the middle of the circle to the tip, and it goes around.", points: { O: [0, 0, 0], M: [0, 0, 1.7], tip: at(1.5, -35, 1.7) }, parts: [
  { line: ["O", [0, 0, 2.6]], dash: true, tone: "quiet" }, { arrow: [[-2.6, 0, 0.1], [-2.6, 0, 2.5]], tone: "gold", weight: "thick", label: "B", side: "above", name: "B" },
  { circle: "M", r: 1.5, around: UP, dash: true, tone: "blue", name: "side" },
  { arrow: ["O", at(1.5, 35, 1.7)], dash: true, weight: "thin", tone: "quiet", name: "spin" },
  { arrow: "O M", tone: "purple", weight: "thick", name: "along" }, { arrow: "M tip", tone: "blue", name: "side" }, { arrow: "O tip", tone: "orange", weight: "thick", name: "spin" },
  { text: "spin", at: [1.35, 0, 0.75], tone: "orange", name: "spin" }, { text: "stays", at: [-0.62, 0, 1], tone: "purple", name: "along" }, { text: "goes\naround", at: [2.45, 0, 1.75], tone: "blue", name: "side" },
] };

/** Time runs to the right, 8 for one period. Below, the field at four moments, as someone sees it whom the light flies to. */
const circular: Free = { kind: "free", shows: "Two waves and their sum at four moments", alt: "Time runs to the right through one period. The upper curve, the shaking along x, begins at its top. The lower curve, along y, is a quarter of a period behind: it begins at zero. Below them stands the field at four moments: at the start it points to the right, along x. A quarter of a period later it points up, along y. After half a period it points to the left, and after three quarters down.", parts: [
  { line: [[0, 4.6], [8, 4.6]], weight: "thin", tone: "quiet" }, { line: [[0, 2.6], [8, 2.6]], weight: "thin", tone: "quiet" },
  ...[0, 2, 4, 6].map((t): Part => ({ line: [[t, 0.9], [t, 5.4]], dash: true, tone: "quiet", weight: "thin" })),
  { curve: "4.6 + 0.75 cos(pi x / 4)", from: 0, to: 8, tone: "blue", name: "x" }, { curve: "2.6 + 0.75 sin(pi x / 4)", from: 0, to: 8, tone: "gold", name: "y" },
  { text: "x", at: [-0.5, 4.6], tone: "blue", name: "x" }, { text: "y", at: [-0.5, 2.6], tone: "gold", name: "y" },
  ...[0, 2, 4, 6].flatMap((t, i): Part[] => [{ arrow: [[t, 0], reach(0.75, 90 * i, [t, 0])], tone: "orange", weight: "thick", name: "field" }, { dot: [t, 0], name: "field" }, { text: ["0", "¼", "½", "¾"][i], at: [t, -1.25], name: "time" }]),
  { text: "period", at: [7.8, -1.25], name: "time" },
] };

/** x to the right and y up from its tip. Their shadows on the new axis, which is turned by 28 degrees, lie one behind the other. */
const PHI = 28, X = 3, Y = 2.8;
const along = (length: number) => reach(length, PHI);
const parted: Free = { kind: "free", shows: "An arrow with two parts, and a turned axis", alt: `An arrow with the part x to the right and the part y up. The new axes are turned against the clock by φ. Seen on the new x axis, x covers the piece x cos φ, and y covers one more piece, y sin φ, right behind it. The new y axis leans to the left, away from the old x axis.`, points: { O: [0, 0], A: [X, 0], R: [X, Y], F: along(X * Math.cos((PHI * Math.PI) / 180)), G: along(X * Math.cos((PHI * Math.PI) / 180) + Y * Math.sin((PHI * Math.PI) / 180)) }, parts: [
  { line: ["O", along(4.7)], tone: "purple", weight: "thin", name: "x′" }, { line: ["O", reach(2.9, 90 + PHI)], tone: "purple", weight: "thin", name: "y′" }, { text: "x′", at: along(5.05), tone: "purple", name: "x′" }, { text: "y′", at: reach(3.2, 90 + PHI), tone: "purple", name: "y′" },
  { line: "A F", dash: true, tone: "quiet" }, { line: "R G", dash: true, tone: "quiet" }, { angle: "O F A", tone: "quiet" },
  { line: "O F", weight: "thick", tone: "blue", label: "x cos φ", side: "above", name: "x cos φ" }, { line: "F G", weight: "thick", tone: "gold", label: "y sin φ", side: "above", name: "y sin φ" },
  { arrow: "O A", tone: "blue", label: "x", side: "below", name: "x" }, { arrow: "A R", tone: "gold", label: "y", side: "right", name: "y" },
  { angle: ["A", "O", along(1)], out: 1.3, tone: "purple", name: "φ" }, { text: "φ", at: [1.22, 0.33], tone: "purple", name: "φ" },
] };

/** A black disk, seen along the beam, with one electron that the field drags around. */
const disk: Free = { kind: "free", shows: "A disk with an electron on a circle", alt: "A black disk, seen by someone whom the light flies to. An electron goes around its middle on a circle of radius r, against the clock. An arrow for the force points along the circle, square to the radius. A bow with an arrowhead, marked ω, shows how it goes around.", points: { O: [0, 0], e: reach(1.5, 35) }, parts: [
  { circle: "O", r: 2.3, fill: true, tone: "quiet", name: "disk" }, { circle: "O", r: 1.5, dash: true, tone: "blue", name: "circle" },
  { line: "O e", tone: "blue", label: "r", name: "r" }, { dot: "O" }, { arc: "O", r: 1.5, from: 150, to: 235, tip: true, tone: "purple", weight: "normal", label: "ω", name: "ω" },
  { arrow: ["e", reach(1.7, 125, reach(1.5, 35))], tone: "orange", weight: "thick", name: "force" }, { text: "force", at: [-0.38, 1.86], tone: "orange", name: "force" }, { dot: "e", sign: "−", name: "electron" },
] };

/** Light goes up through a plate on a thread. Each bow turns as the light or the plate does. */
const onThread: Free = { kind: "free", shows: "A plate on a thread with light through it", view: { turn: 0, lift: 24 }, alt: "A round plate hangs level on a thread. Light flies up through it. Below the plate the light turns against the clock, seen from above, and carries plus ħ. Above the plate it turns the other way and carries minus ħ. The plate has begun to turn against the clock. It has taken up 2ħ.", parts: [
  { ground: [[-1.4, 3.2], [1.4, 3.2]] }, { line: [[0, 0, 0], [0, 0, 3.503]], tone: "quiet", weight: "thin", name: "thread" }, { text: "thread", at: [0.75, 2.75], tone: "quiet", name: "thread" },
  { circle: [0, 0, 0], r: 1.9, around: UP, fill: true, tone: "gold", name: "plate" }, { line: [[0, 0, 0], [0, 0, 1]], tone: "quiet", weight: "thin", name: "thread" },
  { wave: [[-0.95, 0, -2.9], [-0.95, 0, -0.95]], tip: true, tone: "blue", name: "in" }, { wave: [[-0.95, 0, 0], [-0.95, 0, 2.4]], tip: true, tone: "orange", name: "out" },
  { arc: [-0.95, 0, -1.9], r: 0.62, from: 200, to: 350, around: UP, tip: true, tone: "blue", name: "in" }, { arc: [-0.95, 0, 1.2], r: 0.62, from: 340, to: 190, around: UP, tip: true, tone: "orange", name: "out" },
  { arc: [0, 0, 0], r: 2.35, from: 285, to: 350, around: UP, tip: true, tone: "purple", weight: "normal", name: "plate" },
  { text: "+ħ", at: [-2, 0, -1.9], tone: "blue", name: "in" }, { text: "−ħ", at: [-2, 0, 1.3], tone: "orange", name: "out" }, { text: "+2ħ", at: [2.5, 0, -1], tone: "purple", name: "plate" },
] };

/** A thing with a name on a line, and maybe how it moves and how it spins. */
const thing = (place: Place, label: string, tone: Tone, name: string): Part => ({ circle: place, r: 0.36, tone, label, name, ...{ fill: true } });
const birth = (after: boolean): Free => ({ kind: "free", shows: after ? "A K and a Λ fly up on the line of the pion" : "A pion flies up to a proton with its spin up", parts: [
  { line: [[0, -0.6], [0, 6.2]], dash: true, tone: "quiet", name: "line" },
  ...(after
    ? [{ arrow: [[0, 3.6], [0, 5.6]], tone: "blue", name: "K" } as Part, thing([0, 3.6], "K", "blue", "K"), { arrow: [[0, 1.4], [0, 2.5]], tone: "purple", name: "Λ" } as Part, thing([0, 1.4], "Λ", "purple", "Λ"), { text: "spin ?", at: [1.1, 1.4], tone: "orange", name: "spin" } as Part]
    : [{ arrow: [[0, 0], [0, 3.1]], tone: "blue", name: "pion" } as Part, thing([0, 0], "", "blue", "pion"), { text: "pion", at: [0.95, 0], tone: "blue", name: "pion" } as Part, thing([0, 4.2], "", "gold", "proton"), { text: "proton", at: [1.2, 4.2], tone: "gold", name: "proton" } as Part, { arrow: [[-0.85, 3.7], [-0.85, 4.8]], tone: "orange", weight: "thick", name: "spin" } as Part, { text: "spin", at: [-0.85, 5.2], tone: "orange", name: "spin" } as Part]),
] });

/** The Λ at rest with its spin up breaks up: the proton flies off at θ from the spin, and the pion straight against it. `forward` says whether the spin of the proton points along its flight. */
const breaks = (theta: number, forward: boolean, amplitude: string): Free => {
  const slanted = theta % 180 !== 0, tip = slanted ? 1.24 : 1.56; // Equal momentum, so both arrows are equally long.
  const out = 90 - theta, p = reach(tip + 0.34, out), way = forward ? out : out + 180, from: Place = slanted ? reach(0.66, out - 90, p) : [0.62, p[1]];
  return { kind: "free", shows: "A Λ that breaks up", points: { O: [0, 0], p }, parts: [
    { line: [[0, theta ? -0.4 : -2.2], [0, 2.4]], dash: true, tone: "quiet", name: "axis" },
    { arrow: [reach(0.3, out), reach(tip, out)], tone: "blue", name: "proton" }, { arrow: [reach(0.3, out + 180), reach(tip, out + 180)], tone: "quiet", name: "pion" },
    ...(slanted ? [{ angle: [[0, 1], "O", "p"], label: "θ", tone: "purple", name: "θ" } as Part] : []),
    { arrow: slanted ? [[-0.56, -0.06], [-0.56, 0.78]] : [[-0.62, -0.42], [-0.62, 0.42]], tone: "orange", weight: "thick", name: "Λ" }, { circle: "O", r: 0.3, fill: true, tone: "purple", label: "Λ", name: "Λ" },
    { circle: "p", r: 0.34, fill: true, tone: "blue", label: "p", name: "proton" }, { arrow: [reach(0.42, way + 180, from), reach(0.42, way, from)], tone: "orange", weight: "thick", name: "proton" },
    { circle: reach(tip + 0.23, out + 180), r: 0.22, fill: true, tone: "quiet", name: "pion" }, { text: "pion", at: slanted ? [reach(tip + 0.23, out + 180)[0] + 0.1, reach(tip + 0.23, out + 180)[1] - 0.55] : [0.85, reach(tip + 0.23, out + 180)[1]], tone: "quiet", name: "pion" },
    { text: amplitude, at: [0.2, slanted ? -2.2 : -2.75], name: "amplitude" },
  ] };
};

/** What flies out of a thing at rest. The arrows are momenta, and they add up to zero. */
const pieces = (ways: Place[]): Free => ({ kind: "free", shows: `${ways.length} arrows out of one point`, parts: [
  ...ways.map((to, i): Part => ({ arrow: [[0, 0], to], tone: (["blue", "orange", "purple"] as const)[i], weight: "thick", name: `piece${i}` })), { dot: [0, 0], size: 1.6 },
] });

/** The table for tilting a spin one, with the row of the middle state in color. */
const tilts: Free = { kind: "free", shows: "The nine amplitudes of a tilt as a table", alt: "A table with three rows, one for each old state, and three columns, one for each new one, in the order up, middle, down. The entries are those in the text. The row of the middle state, with sine θ over root 2, cosine θ and minus sine θ over root 2, is colored.", parts: [
  { line: [[0, 1.1], [8.9, 1.1], [8.9, 2.2], [0, 2.2]], closed: true, fill: true, tone: "orange", weight: "none", name: "middle" },
  ...[0, 1.1, 2.2, 3.3].map((y): Part => ({ line: [[0, y], [8.9, y]], tone: "quiet", weight: "thin" })), ...[0, 3.15, 5.75, 8.9].map((x): Part => ({ line: [[x, 0], [x, 3.3]], tone: "quiet", weight: "thin" })),
  ...["up", "middle", "down"].flatMap((name, i): Part[] => [{ text: name, at: [[1.575, 4.45, 7.325][i], 3.75], tone: "blue", name: "new" }, { text: name, at: [-1.05, 2.75 - 1.1 * i], tone: "gold", name: "old" }]),
  ...[["(1 + cos θ)/2", "−sin θ/√2", "(1 − cos θ)/2"], ["sin θ/√2", "cos θ", "−sin θ/√2"], ["(1 − cos θ)/2", "sin θ/√2", "(1 + cos θ)/2"]].flatMap((row, i) => row.map((text, j): Part => ({ text, small: true, at: [[1.575, 4.45, 7.325][j], 2.75 - 1.1 * i], name: i === 1 ? "middle" : "table" }))),
] };

export const LESSON = lesson("symmetry-and-conservation", "Symmetry again", "Why are energy and momentum conserved?", "Learn how quantum mechanics turns each symmetry into a conservation law almost for free, and use it on molecules, on light and on a particle that breaks the mirror.", 84, [
  read("Two ways to the same place",
    "Here are two plans. Plan 1: turn your whole experiment by some angle, then let it run for a minute. Plan 2: let it run for a minute, then turn it. Do you end with the same thing?",
    "Take a wind-up car on a level floor. The left picture shows it from above, with north at the top. Let it run north for a minute, five meters far. Then turn the whole picture by a quarter turn to the right, and the car stands five meters to the east. That is the blue way. Or turn the car to the right first, and let it run east for a minute, the orange way. It ends at the same spot.",
    { kind: "pair", names: ["Level floor", "Slope to the north"], left: plans(0), right: plans(3), alt: "Two pictures to compare, both seen from above with north at the top. On the level floor a blue arrow goes 5 meters north, and a dotted bow carries its end around to the east. An orange arrow goes 5 meters east and ends at the same spot. On the floor that slopes down to the north the blue arrow is longer, and its bow ends farther east. The orange way starts east and bends to the north. The two ends are far apart." },
    "Now take a floor that slopes down to the north, the right picture. Run first and turn afterward: the car rolls downhill, gets far, and is then carried around to the east. Turn first: it runs across the slope and is pulled aside. This time the two plans end differently.",
    "So if the laws have no favorite direction, both plans must end with the same thing. And if some outside thing pulls to the north, they will not."),
  read("The same in four letters",
    "That is what we shall mean by a symmetry. Let Q stand for “do this to the thing”: turn it, shift it, reflect it. Let U stand for “wait a while”. The laws have the symmetry Q if",
    "Q U = U Q",
    "Read each side from right to left, as we read amplitudes. On the left: first wait, then do Q. On the right: first do Q, then wait. In words: it makes no difference which comes first.",
    "Q and U are not numbers. They are things that you do, and there the order can matter. First the sock and then the shoe is not the same as first the shoe and then the sock. So the line really says something.",
    "And it leads to what we are after in this lesson: why some things, such as energy and momentum, are conserved, which means that they stay the same. In ordinary mechanics it takes some work to get from a symmetry to a conservation law. In quantum mechanics it takes one line. That line is the heart of this lesson."),
  read("A molecule in the mirror",
    "First an example you can hold in your head. Two protons share one electron. Say the electron can be at the left proton, state 1, or at the right one, state 2. So its state is a list of two amplitudes, C₁ and C₂, one for each home.",
    { kind: "free", shows: "Two protons and a mirror line", alt: "Two protons side by side, with a dotted mirror line in the middle between them. Around the left proton lies the cloud of the electron, home 1, with the energy H₁₁. Around the right one is an empty place of the same size, home 2, with the energy H₂₂. An arrow marked H₂₁ leads from home 1 to home 2, and one marked H₁₂ leads back.", parts: [
      { circle: [-2.4, 0], r: 1.15, fill: true, tone: "blue", name: "home 1" }, { circle: [2.4, 0], r: 1.15, dash: true, tone: "blue", name: "home 2" },
      { line: [[0, -2.1], [0, 1.9]], dash: true, tone: "purple", label: "mirror", side: "above", name: "mirror" },
      { dot: [-2.4, 0], sign: "+", size: 1.4, name: "home 1" }, { dot: [2.4, 0], sign: "+", size: 1.4, name: "home 2" }, { dot: [-1.8, 0.62], sign: "−", size: 0.8, name: "electron" },
      { text: "home 1", at: [-2.4, 1.6], name: "home 1" }, { text: "home 2", at: [2.4, 1.6], name: "home 2" }, { text: "H₁₁", at: [-2.4, -1.65], tone: "blue", name: "home 1" }, { text: "H₂₂", at: [2.4, -1.65], tone: "blue", name: "home 2" },
      { arrow: [[-1, 0.35], [1, 0.35]], tone: "orange", name: "H₂₁" }, { text: "H₂₁", at: [-0.62, 0.85], tone: "orange", name: "H₂₁" }, { arrow: [[1, -0.35], [-1, -0.35]], tone: "gold", name: "H₁₂" }, { text: "H₁₂", at: [0.62, -0.85], tone: "gold", name: "H₁₂" },
    ] },
    "Let P be the reflection that swaps left and right. What was 1 becomes 2, and what was 2 becomes 1. So P swaps the two numbers in the list: 0.6 and 0.8 becomes 0.8 and 0.6.",
    "Is P a symmetry? That depends on what waiting does. Waiting is ruled by the Hamiltonian, the table of energies and links. The electron has the energy H₁₁ at home 1 and H₂₂ at home 2, and the links between the homes are H₁₂ and H₂₁. In the lesson “How states change” we found what a very short wait Δt makes of the two amplitudes:",
    "new C₁ = C₁ − (i/ħ)(H₁₁ C₁ + H₁₂ C₂) Δt",
    "and for C₂ the same with H₂₁ and H₂₂. So H₁₂ says how strongly home 2 feeds home 1, the lower arrow between the homes, and H₂₁ how strongly home 1 feeds home 2, the upper one."),
  work("Wait and swap, swap and wait",
    ["We try both orders and compare the lists at the end. Start with the electron surely at home 1, so the list is 1 and 0. To save writing, let δ (delta) stand for iΔt/ħ, which is very small.", { kind: "free", shows: "Two ways from one list", alt: "Two ways lead from the list 1 and 0 to an end on the right. The upper way, in blue, waits first and swaps then. Its lists are 1 minus δ H₁₁ and minus δ H₂₁, and then the same two numbers exchanged. The lower way, in orange, swaps first, which gives 0 and 1, and waits then. It ends with minus δ H₁₂ and 1 minus δ H₂₂.", parts: [
      ...list([0.4, 0], 0.8, "1", "0", "ink", "start"), ...[3.8, 7.8].flatMap((x) => [1.2, -1.2].map((y): Part => ({ line: [[x - 1.2, y - 0.75], [x + 1.2, y - 0.75], [x + 1.2, y + 0.75], [x - 1.2, y + 0.75]], closed: true, tone: "quiet", weight: "thin", name: "empty" }))),
      { arrow: [[0.95, 0.4], [2.5, 1.2]], tone: "blue", name: "wait 1" }, { text: "wait", at: [1.4, 1.25], tone: "blue", name: "wait 1" }, { arrow: [[0.95, -0.4], [2.5, -1.2]], tone: "orange", name: "swap 2" }, { text: "swap", at: [1.4, -1.25], tone: "orange", name: "swap 2" },
      { arrow: [[5.05, 1.2], [6.5, 1.2]], tone: "blue", name: "swap 1" }, { text: "swap", at: [5.7, 1.62], tone: "blue", name: "swap 1" }, { arrow: [[5.05, -1.2], [6.5, -1.2]], tone: "orange", name: "wait 2" }, { text: "wait", at: [5.7, -1.62], tone: "orange", name: "wait 2" },
      ...list([3.8, 1.2], 2.4, "1 − δ H₁₁", "−δ H₂₁", "blue", "waited"), ...list([7.8, 1.2], 2.4, "−δ H₂₁", "1 − δ H₁₁", "blue", "end 1"),
      ...list([3.8, -1.2], 2.4, "0", "1", "orange", "swapped"), ...list([7.8, -1.2], 2.4, "−δ H₁₂", "1 − δ H₂₂", "orange", "end 2"),
    ] }], [
      ["Wait: 1 − δ H₁₁ and −δ H₂₁", "Put C₁ = 1 and C₂ = 0 into the law. Home 1 keeps nearly all of it, and a little gets over to home 2 through the link.", point("start", "wait 1", "+waited")],
      ["Then swap: −δ H₂₁ and 1 − δ H₁₁", "P exchanges the two numbers. This is the end of the first way, P U.", point("waited", "swap 1", "+end 1")],
      ["Or swap first: 0 and 1", "Now the electron is surely at home 2.", point("start", "swap 2", "+swapped")],
      ["Then wait: −δ H₁₂ and 1 − δ H₂₂", "The law again, this time with C₁ = 0 and C₂ = 1. This is the end of the second way, U P.", "What does the short wait make of the list 0 and 1?", point("swapped", "wait 2", "+end 2")],
      ["The same end only if H₂₁ = H₁₂ and H₁₁ = H₂₂", "Compare the two ends, first number with first and second with second.", point("end 1", "end 2")],
    ], "Start at home 2, and you get the same two conditions. And a long wait is many short ones in a row. If the swap makes no difference in any of them, it makes none in the whole."),
  read("Swap the names in the table",
    "So here is a quick test. Swap 1 and 2 everywhere in the table: H₁₁ becomes H₂₂, and H₁₂ becomes H₂₁. If you get the same table back, then waiting treats both sides alike, and P U = U P.",
    "(To wait for a very short moment is to do nothing, plus a little of what the table H says. Doing nothing is the plain 1 in our lists, and it ended in the same place both ways. So only the little has to agree, and you may just as well write P H = H P.)",
    "For two protons H₁₁ = H₂₂ and H₁₂ = H₂₁, since one is just like the other. The electron is as well off at the left one as at the right one, and it leaks across as easily one way as the other."),
  ask("Replace the right proton by a helium nucleus, which pulls twice as strongly. Is swapping left and right still a symmetry for the electron?", 1, [["Yes, because there are still two homes", "Two homes are not enough. They must be equally good homes."], ["No, because H₁₁ and H₂₂ are now different", "Right. Swap first and then wait, or wait and then swap: you get different results. The mirror image of this molecule has the helium on the other side."], ["Yes, because the law of electricity has not changed", "The law has not. But we are looking at an electron near two given nuclei, and they are lopsided. Swap the nuclei as well, and the symmetry is back."]]),
  read("What stays the same",
    "Most states change when you do Q to them. The list 0.6 and 0.8 becomes 0.8 and 0.6 in the mirror, and that is another state. But some are special: Q gives the same state back, times a number. The list 0.71 and 0.71 comes back just as it was, so there the number is 1.",
    { kind: "pair", names: ["Another state", "The same state"], left: swapped(0.6, 0.8), right: swapped(0.71, 0.71), alt: "Two pictures to compare. In each a list of two amplitudes stands above as two arrows, one for each home, and below it stands what Q makes of it. On the left 0.6 and 0.8 becomes 0.8 and 0.6, so the longer arrow has changed sides. On the right 0.71 and 0.71 looks the same before and after." },
    "Call the number s, so Q |ψ⟩ = s |ψ⟩. (|ψ⟩, with the Greek letter psi, is the short sign for the whole state, here for the whole list.)",
    "What does such a number do? Q only moves the thing and loses nothing of it, so s has the size 1. All arrows are turned by the same angle, and nobody can see that. No arrow gets longer, and no two of them turn against each other."),
  work("The line I promised",
    ["Start in such a state and wait. The state you have then is U |ψ⟩. What does Q do to it?", square], [
      ["Q U |ψ⟩ = U Q |ψ⟩", "“Wait, then Q” is the same as “Q, then wait”. So in the sketch the blue way and the orange way end in the same corner. This is the symmetry, and this is the only place where we need it.", "On the left stands: wait, then Q. What may we write if Q is a symmetry?", point("wait 1", "Q 1", "Q 2", "wait 2")],
      ["U Q |ψ⟩ = U s |ψ⟩", "At the start the state was special. There Q only gives a factor s.", point("start", "Q 2", "+after Q")],
      ["U s |ψ⟩ = s U |ψ⟩", "Waiting multiplies the arrows by numbers and adds them. If all of them carry the same factor s before the wait, all of them carry it afterward. So s may step to the front.", point("after Q", "wait 2", "+end")],
      ["Q U |ψ⟩ = U Q |ψ⟩ = U s |ψ⟩ = s U |ψ⟩", "Here it is in one line. Read its two ends: Q, done to the later state U |ψ⟩, gives that state back, times s. So the later state also answers to Q with the very same number.", point("later", "Q 1", "end")],
    ], "That is all. A thing that has the number s now has it tomorrow and always, however complicated the forces inside it are. The number s is conserved."),
  graph("Keep it even", "Go back to the electron with two homes. Start with equal parts of both, the arrows pointing the same way. This state is its own mirror image, so s = +1, and we call it even. First keep both homes alike and change the link. Then make home 1 cost more.", "evenkeep", "With equal homes the electron stays even forever, whatever the link. As soon as the homes differ, the chance of still being even drops and comes back. Symmetry and conservation go together, and when one is broken, so is the other."),
  read("Only plus or minus",
    "Which numbers s can a reflection have? Reflect twice and you are back where you began. Each reflection brings one factor s. So s × s = 1, and s is +1 or −1. We say the state has even parity or odd parity.",
    "For our electron, equal parts with the arrows alike are even. Equal parts with opposite arrows are odd: swap the homes, and every sign flips. The list 0.71 and −0.71 becomes −0.71 and 0.71, and that is −1 times the old one.",
    "These are just the two states with definite energy, the sum of the two homes and their difference. And think of the electron in a trap, with a mirror standing on the dotted line: its lowest wave was even, the same to the left and to the right of the middle. The next one was odd, up on one side and down on the other. The third was even again. That is no accident.",
    trapWaves),
  work("Why a level is even or odd",
    ["Let a reflection P be a symmetry, and take a state |ψ⟩ with the definite energy E. We ask for the energy of its mirror image, P |ψ⟩."], [
      ["H |ψ⟩ = E |ψ⟩", "This is what definite energy means. The table H gives the same state back, times the number E."],
      ["H P |ψ⟩ = P H |ψ⟩", "Now let H act on the mirror image. P is a symmetry, so the order makes no difference."],
      ["P H |ψ⟩ = E P |ψ⟩", "H gives the number E, and a plain number may step to the front."],
      ["The mirror image has the energy E too", "H gives P |ψ⟩ back, times E. That is what the first line said about |ψ⟩.", "Read the two ends together: H P |ψ⟩ = E P |ψ⟩. What does it tell you about the mirror image?"],
      ["P |ψ⟩ = s |ψ⟩", "If an energy belongs to one state only, then the reflected state must be the same one, up to a factor."],
    ], "So it is even or odd. (Sometimes two states share one energy, and the mirror image is a new state. Then add the two and you have an even state, or subtract them and you have an odd one.)"),
  read("All three directions at once",
    "In real space, physicists like to turn all three directions around at once, x, y and z. It is called inversion. A thing 2 meters east, 3 meters north and 1 meter up, the blue dot, goes to 2 meters west, 3 meters south and 1 meter down, the orange dot.",
    inversion,
    "It is the same as looking in a mirror and then making half a turn. A mirror on the floor turns up into down. That is the dotted arrow straight down. Half a turn about the vertical, the dotted bow, turns east into west and north into south. So inversion asks nothing new if turning is allowed.",
    "The atoms' forces respect it, and nearly every energy level of an atom has its own parity."),
  read("Something Newton did not have",
    "Parity had no counterpart in Newton's mechanics. There you can reflect the path of a ball too, but you get a second path, and nothing follows for the first. A quantum state can be its own mirror image, up to a sign, and then the sign stays. It is a conserved quantity that quantum mechanics gave us.",
    "Is it always conserved? People thought so until 1956. For electricity and the strong force in nuclei it is, as far as anybody can tell, and nothing speaks against it for gravity. For the weak force it is not, as we shall see."),
  ask("An electron with two equal homes starts in the odd state. You wait an hour. What do you find?", 0, [["It is still odd, for certain", "Right. If both sides are alike, the number s = −1 never changes."], ["Even or odd, with equal chance", "It would need something lopsided to mix the two. Here there is nothing like that."], ["Even, because that has the lower energy", "To get there it would have to give the energy away, say as light. While it is left alone, both energy and parity stay."]]),
  read("Turning",
    "Now take turns about the vertical axis. Here it is handier to leave the thing alone and turn our axes, the lines from which we measure directions. For the two plans it makes no difference who is turned.",
    "Look at a state with your axes turned by the angle φ (phi). Say it is one of the special ones: it only picks up a factor. Which factors are possible? Two things settle it.",
    "First, turn by 10° and then by 20°. That must be the same as turning by 30°. So when angles add, factors multiply. The factor for 30° is the one for 10° times the one for 20°.",
    "Second, the factor must have size 1, because no chance may change. A thing does not get more likely when you look at it from another side."),
  work("What can the factor be?",
    ["A number of size 1 is an arrow of length 1. All that is left to find is its angle. Take an example: when you turn your axes by 10°, the arrow turns by 20°.", dials], [
      ["Axes 20°, arrow 40°", "Turning by 20° is turning by 10° twice. So we multiply by the same factor twice, and when arrows are multiplied, their angles add.", point("+axes20", "+arrow40")],
      ["Axes 30°, arrow 60°", "Once more the same.", "How far has the arrow turned at 30°?", point("+axes30", "+arrow60")],
      ["The arrow turns m times as far as the axes", "Three times the turn, three times the angle. So the angle of the arrow is always φ times one fixed number. Call it m. In our example m is 2, and in another state it may be another number."],
      ["The factor is e^(imφ)", "e^(iθ) is the arrow of length 1 at the angle θ, and here the angle is m φ. Only this kind of number does both: it has size 1, and it multiplies when the angles add."],
    ], "In words: the hidden arrow turns m times as fast as you turn your axes."),
  read("What the number m counts",
    "We are free to call m what we like. But it is an old friend. It is the angular momentum, counted in units of ħ. Here is why.",
    "Think of an electron on a ring of radius r. For a moment let φ be the place on the ring, the angle from some first point. Say the wave is e^(imφ). Then all arrows are equally long, and each step along the ring turns them by the same amount. In the sketch m is 2, so a step of 30° turns the arrow by 60°.",
    ring,
    "Is this one of our special states? Move the first point ahead by 30°, to the dotted line. Now every place on the ring has a number φ that is 30° smaller. But its arrow is still the old one. So into the old formula goes the old number, φ + 30°, and the wave is e^(im(φ + 30°)). That is e^(im × 30°) times e^(imφ): the same formula as before, with the same factor at every place. So it is a special state, and its number is m.",
    "What is the angular momentum of this electron?"),
  work("Once around the ring",
    ["Angular momentum about the middle of the ring is momentum times radius. We know the radius r. The momentum follows from the wavelength: it is h divided by the wavelength. Here is the same ring with m = 2, cut open at its first point and laid flat.", unrolled], [
      ["Once around: m turns of the arrow", "On the way around φ grows by 360°, and so the angle m φ grows by m times 360°.", point("arrows")],
      ["Wavelength = 2πr/m", "The way around is 2πr long. A wavelength is the piece in which the arrow turns once, and there are m such pieces.", "The way around is 2πr. How long is the piece for one turn?", point("around", "+wavelength")],
      ["Momentum = h m/(2πr) = mħ/r", "h divided by the wavelength. And ħ is short for h/2π."],
      ["Momentum times radius = mħ", "The r goes out."],
    ], "So a state with the number m has the angular momentum mħ around that axis. And since the number of a special state never changes, the angular momentum is conserved."),
  read("Which m are allowed?",
    "Go back to the electron on the ring, with its wave e^(imφ). The wave must fit when it comes around. After 360° you are at the same place, and one place has only one arrow. So the arrow must have made whole turns, and m is a whole number. In the sketch the ring is cut open again. With m = 2 the last arrow is the same as the first. With m = 1½ two different arrows would stand at one place.",
    { kind: "pair", stacked: true, names: ["m = 2: it fits", "m = 1½: it does not"], left: strip(2), right: strip(1.5), alt: "Two pictures to compare, one below the other. In each the ring is cut open at its first point and laid flat, with thirteen arrows from the first point around to the first point again. For m = 2 the arrow turns twice, so the last one points to the right like the first. For m = 1½ it turns one and a half times, so the last one points to the left, against the first." },
    "A spin is not a wave on a ring, so there it can be different. With spin one half we found that a full turn gives −1. That is an arrow turned by half of 360°, one way or the other, and it means m = ½ or −½.",
    "In general m is whole for some things and half of an odd number for others. There is nothing between, and here is the reason. The values of m go in steps of one, like the 1, 0 and −1 of the three beams of a spin-one atom. And they must be the same upward and downward, since no direction is special. If the highest is j, the lowest is −j. From the one to the other it is 2j, and that must be a whole number of steps. So j is 0, ½, 1, 3/2 and so on, but never one third."),
  number("A state has m = 3. You turn your axes by 30° about its axis. By how many degrees does the arrow of the amplitude turn?", 90, "°", "The angle in e^(imφ) is m times φ.", "3 × 30° = 90°, a quarter turn. Turn by 120° and the arrow is back where it was."),
  read("Shifts and waits",
    "Do the same with a shift along a line by a distance a. Two shifts in a row add, as two turns do. So again the factor is e^(ika) with some number k. It says how far the arrow turns for each meter.",
    "A state like that is a wave whose arrow turns at a steady rate along the line. One full turn is 2π in radians, so it takes the length 2π/k. That is the wavelength, and h divided by it is ħk. So the momentum is ħk. If the laws are the same here and there, the number k stays, and so does the momentum.",
    "And with waiting? If only time passes, the laws are the same before and after. Now Q is a wait too, say of an hour. An hour and then a minute, or a minute and then an hour: both plans end alike, as long as the laws do not change in between. Waits add up too, an hour and an hour make two. So here again the arrow of a special state turns at a steady rate. You know it as the hidden clock hand: in the time t the factor is e^(−iEt/ħ), and that E is the energy of the state. If the laws are the same at all times, it stays."),
  read("Four laws from one line",
    "So we have a table:",
    "Same laws after a shift in place: momentum stays.",
    "Same laws after a turn: angular momentum stays.",
    "Same laws at all times: energy stays.",
    "Same laws in the mirror: parity stays.",
    "In each line it is the same little proof. And look how general it is. We never said what the thing was made of. It may be an atom, a nucleus or a cat, with any forces at all inside."),
  work("Neither even nor odd",
    ["What if a state is not one of the special ones? Then it is a mixture of them, with an amplitude for each m or each k. Take the electron with two equal homes, and put it surely in home 1. Its list is 1 and 0. Swap the homes, and you get 0 and 1, which is another state. So it is neither even nor odd. What is conserved now?", mixture], [
      ["1 and 0 = 0.71 × even + 0.71 × odd", "Even is the list 0.71 and 0.71, odd is 0.71 and −0.71. Home 1 gets 0.5 + 0.5, and home 2 gets 0.5 − 0.5.", point("state", "+even", "+odd")],
      ["Chance for even: 0.71² = ½, and for odd the same", "In each circle you see one of the two amplitudes 0.71 as an arrow. The square of its length is the chance. So the state is half even and half odd.", point("+size")],
      ["Later: both arrows have turned, and both are as long as before", "Even and odd each have their own energy, so each arrow turns at its own rate. But an even state stays even, and an odd one stays odd. So nothing goes over from one to the other. (The dotted arrows show the start.)", "Now wait. What may happen to the two amplitudes 0.71, and what may not?", point("size", "+later")],
      ["Chance for even: still ½", "The chance is the square of the length.", point("size even", "later even")],
    ], "Every piece keeps its own number, so the chance for each value stays the same. You do see something change. The two arrows turn at different rates, so the electron will swing over to home 2 and back, again and again. But ask at any time “even or odd?”, and the chance is still one half for each."),
  ask("Which conserved quantity goes with the fact that the laws are the same in every direction?", 2, [["Energy", "That goes with time: the same laws today and tomorrow."], ["Momentum", "That goes with place: the same laws here and there."], ["Angular momentum", "Right. Turning the experiment changes nothing, so the number m for each axis stays."]]),
  ask("A ball falls to the ground, and its downward momentum grows. Which symmetry is missing for the ball?", 0, [["Shifting it up or down", "Right. At another height it has another potential energy, so a shift up or down matters. Sideways nothing changes, and the sideways momentum does stay. Take ball and Earth together and shift both, and the symmetry is whole again. So is the total momentum."], ["Shifting it sideways", "Over flat ground it makes no difference where you drop it. That is why the sideways momentum stays."], ["Waiting before you drop it", "It falls the same way tomorrow. That is why its energy stays the same."]]),
  read("Half a symmetry",
    "Sometimes only some shifts are allowed. In a crystal the atoms stand in even rows. You may shift it by one atom, or two, and it looks the same, but not by a third of one. Does anything survive? Yes. The factor for a shift by one atom, e^(ikb), is still conserved, where b is the distance between atoms.",
    alike,
    "But this factor does not tell all about k. Add 2π/b to k, and the angle kb grows by 2π. That only adds a full turn, and the factor is the same as before. What stays is the factor, and it cannot tell such values of k apart. In the sketch the blue wave has some k, and the orange one 2π/b more. Between the atoms they differ, but at every atom they are the same. So for an electron in a crystal ħk is conserved up to steps of 2πħ/b, which is h/b.",
    "Where does the momentum of such a step go? The crystal as a whole can take it up. That is what happens when X-rays or neutrons bounce off a crystal in sharp beams. They can hand over whole steps and nothing between, so only a few directions are possible."),
  read("One axis left",
    "Or put an atom in a magnetic field that points straight up. You may still turn everything about the vertical, since the field looks the same from every side. So the angular momentum about that axis is conserved.",
    "But if you tilt the atom, the field notices. So the angular momentum about a level axis is not conserved. You have seen this too: it is the spin that swings around the field like a top. Its part along the field, the purple arrow, stays, and its part to the side, the blue one, goes around.",
    swings,
    "So the rule is: as much symmetry as you have, as much is conserved. No more and no less."),
  read("Light that turns",
    "What is m for light? Take a photon flying along z. It can be polarized along x or along y, the two directions across its flight. Now make a mixture: amplitude 1/√2 for x and i/√2 for y.",
    "Multiplying by i turns an arrow by a quarter, counterclockwise. But as time goes on, the hidden hands turn clockwise, as e^(−iωt). So the hand of y is set back by a quarter turn, and y lags a quarter of a period behind. Follow it in a strong beam of such light. In the sketch time runs to the right. At first the electric field, the orange arrow, points along x. A quarter of a period later the shaking along x is at zero, and now the one along y is at its largest, so the field points along y. Then it points against x, then against y. It goes around like the hand of a clock. (The light in the sketch flies toward you, and there the field goes around against the clock.)",
    circular,
    "We call this right-handed circular light, R. With −i in place of i it goes the other way around, and we call it L. (In optics books the names are often the other way round.)"),
  work("Turn the axes under it",
    ["Is R one of our special states? Turn your axes by φ about z. Write x and y for the two old amplitudes, 1/√2 and i/√2, and x′ and y′ for the ones along the new axes.", parted], [
      ["x′ = x cos φ + y sin φ", "It is the rule for the two parts of any arrow when the axes are turned. The new x axis leans toward the old y axis, so it gets a share of both.", point("x′", "x cos φ", "y sin φ")],
      ["x′ = (cos φ + i sin φ)/√2", "Put in the two old amplitudes."],
      ["x′ = e^(iφ)/√2", "The arrow of length 1 at the angle φ reaches cos φ across and sin φ up. That is what stands in the bracket."],
      ["y′ = y cos φ − x sin φ = (i cos φ − sin φ)/√2", "The new y axis leans away from the old x axis, so there is a minus sign.", point("y′", "x", "y")],
      ["y′ = i (cos φ + i sin φ)/√2 = i e^(iφ)/√2", "Take an i out in front. That works because i × i sin φ is −sin φ.", "Can you find the same bracket again?"],
    ], "So the new y amplitude also gets the factor e^(iφ). Both amplitudes are the old ones, times the same number. It is R again."),
  read("Light has no middle",
    "Compare e^(iφ) with e^(imφ). So R is a special state with m = +1. It carries the angular momentum ħ along its flight. In the same way L has m = −1.",
    "An atom of spin one also has a state m = 0. A photon does not. Its light can shake in only two directions, both across its flight, so there are only two states. R and L are all there is.",
    "Why can an atom not leave out its middle state? You can move along beside the atom until it is at rest for you, and then no direction is special. Tilt your axis a little, and the state with m = +1 becomes a mixture that has some m = 0 in it. So the middle must exist. Beside a photon nobody can move along. Its direction of flight is always there, and you cannot tilt it away. Only things that move at the speed of light can leave out the middle like that."),
  read("Light can turn a disk",
    "So each photon of R light carries the energy ħω and the angular momentum ħ, where ω (omega) says how fast its field goes around, in radians per second. (The energy is h times the frequency. One turn is 2π radians, so ω is 2π times the frequency, and ħ is h divided by 2π. It is the same energy.)",
    "Let the light be swallowed by a black disk. Then the disk has to take up the angular momentum of every photon, and it must begin to turn. How strong is this effect? And does the old theory of light, which knows nothing about photons, agree?"),
  work("Count it in two ways",
    ["First with photons, then with the electric field. The light brings the energy W.", disk], [
      ["N = W/(ħω) photons", "Each photon brings ħω, so divide the whole energy by it."],
      ["Angular momentum = N ħ = W/(ħω) × ħ", "Each photon brings one ħ, and all of them turn the same way."],
      ["angular momentum = W/ω", "Planck's constant drops out. So something without ħ in it should also follow from the old theory.", "One ħ stands above the line and one below. What is left?"],
      ["Old theory: twist = force × r", "The field goes around and drags an electron in the disk around with it, on a circle of radius r. The twist, or torque, is the force along the circle times r.", point("force", "r", "electron")],
      ["Power = force × speed = force × r ω = twist × ω", "The power is the energy that the field delivers per second. And on a circle the speed is r times ω.", point("force", "ω", "electron")],
      ["Energy = angular momentum × ω", "Twist is angular momentum per second. So energy per second is ω times angular momentum per second, and after any time the energy is ω times the angular momentum."],
    ], "It is the same result, W/ω, once by counting photons and once by pushing electrons."),
  read("The plate on a thread",
    "In 1936 Richard Beth hung a small crystal plate on a thin thread and sent circular light through it. The plate was made so that R light, blue in the sketch, came out as L, orange.",
    onThread,
    "Each photon went in with +ħ and came out with −ħ, so the plate had to take up 2ħ. Only then is the sum still +ħ. It turned, very slightly, by the right amount."),
  number("A laser beam of 1 watt with a wavelength of 600 nm is R light, and a black disk swallows it. Twist is power ÷ ω, and ω is 3.14 × 10¹⁵ per second. What is the twist, in units of 10⁻¹⁶ newton meters?", 3.185, "× 10⁻¹⁶ N m", "1 ÷ (3.14 × 10¹⁵).", "About 3.2 × 10⁻¹⁶ newton meters. A dust grain on a lever arm of a millimeter would do far more. No wonder it took until 1936 to feel it.", 0.01),
  ask("A photon is polarized straight along x. What do you find if you measure its angular momentum along its flight?", 2, [["Zero, because its field does not go around", "Zero is right for the average over many photons. But no single photon ever gives zero, since there is no state m = 0."], ["ħ, since every photon has spin one", "It could as well be −ħ. Nothing in this state prefers one way around."], ["+ħ or −ħ, each half of the time", "Right. The state x is equal parts of R and L. And turn your axes by φ: R gets e^(iφ) and L gets e^(−iφ), so the amplitude to be along the new x is half their sum, cos φ. That is the old rule for a polarizing filter, cos² φ."]]),
  read("A particle that falls apart",
    "Now let us use it where nobody knows the details of the forces. The particle Λ (lambda) is like a neutron, but heavier, and it was first seen in cosmic rays. It has no charge and spin one half. After about 2.6 × 10⁻¹⁰ seconds it breaks up, most often into a proton and a pion with negative charge. (A pion is a particle about seven times lighter than a proton.) The proton has spin one half and the pion has none.",
    "Which way does the proton fly, compared with the spin of the Λ? It sounds as if you had to know the force that breaks it up. Let us see how far we get without it."),
  read("Lined up from birth",
    "To learn anything we need Λ particles whose spins point in a known direction. If they pointed every way, a count of the protons would come out even, whatever each single Λ does.",
    "How do you line up something that is gone so soon? You make it that way. Shoot a pion at a proton, and out come a Λ and a K meson. Pion and K have no spin. Say the pion flies upward, and the proton has its spin up, the orange arrow. Look only at a Λ that flies off exactly along the line of the pion. The K must then move on the same line, for sideways there was no momentum before.",
    { kind: "pair", names: ["Before", "After"], left: birth(false), right: birth(true), alt: "Two pictures to compare, both with one upright dotted line. Before, a pion flies up the line toward a proton that stands on it, and the spin of the proton points up. After, a K and a Λ both fly up the same line. Their two arrows together are as long as that of the pion. The spin of the Λ carries a question mark." }),
  ask("Before, the only spin was the proton's, pointing up along the line of flight. Now a Λ and a K move along that same line. What is the spin of the Λ?", 0, [["Up, for certain", "Right. Things that move along a line do not go around it, so no angular momentum about this line can hide in the motion. The K has no spin. So the +½ of the proton must now be in the Λ. We needed no word about the force that did it."], ["Up or down, with equal chance", "With the Λ down, the angular momentum about the line would have changed from +½ to −½, and nobody else could make up for it."], ["Nobody can know without the law of the force", "The force decides how often a Λ is made. But the count of ħ about the line must come out the same for any force that has no favorite direction."]]),
  read("Straight along the spin",
    "Now let it break up. Take a Λ at rest with its spin up, and ask first only about protons that fly straight up. The pion then flies straight down. Again all the motion is along the axis, so all the angular momentum about it must be in the spins, and the pion has no spin. So the proton must have its spin up. Let a be the amplitude for this.",
    "Protons that fly straight down must have their spin up too, for the same reason. Call that amplitude b. The orange arrows are the spins: in both pictures the one of the proton points the same way as that of the Λ.",
    { kind: "pair", names: ["Proton flies up", "Proton flies down"], left: breaks(0, true, "amplitude a"), right: breaks(180, false, "amplitude b"), alt: "Two pictures to compare. In both a Λ with its spin up stands in the middle. On the left the proton flies straight up with its spin up, and the pion straight down. The amplitude is a. On the right the proton flies straight down, again with its spin up, and the pion straight up. The amplitude is b." },
    "The rules cannot tell us a and b. How strongly the Λ breaks up one way or the other is a matter of the force. But they tell us everything else."),
  read("At any angle",
    "What about protons that fly off at an angle θ (theta) from the spin? Tilt your axis so that it points along their flight. Seen from there, the Λ is no longer simply up. From the lesson on spin one half: it has the amplitude cos(θ/2) to be up along the new axis, and sin(θ/2), in size, to be down along it. (Its sign will not matter, since we shall square it.)",
    { kind: "pair", names: ["Spin forward", "Spin backward"], left: breaks(50, true, "a cos(θ/2)"), right: breaks(50, false, "b sin(θ/2)"), alt: "Two pictures to compare. In both a Λ stands in the middle with its spin straight up. The proton flies off at the angle θ from the upright line, and the pion the opposite way. On the left the spin of the proton points forward, along its flight, and the amplitude is a times the cosine of half θ. On the right it points backward, against its flight, and the amplitude is b times the sine of half θ." },
    "If it is up along the new axis, a proton that flies along this axis does so with the amplitude a, and its own spin points forward. So this way has the amplitude a cos(θ/2). It is the picture on the left.",
    "If it is down along the new axis, the proton flies against the spin. That is the case b, and its spin points backward, as on the right. This way has the amplitude b sin(θ/2) in size.",
    "Do we add the amplitudes or the chances? The two ends can be told apart by the proton's spin, forward or backward, so we add chances:",
    "P(θ) = |a|² cos²(θ/2) + |b|² sin²(θ/2)"),
  work("Sort it by cos θ",
    ["In this form you cannot see yet how simple it is. Let us get rid of the half angles."], [
      ["cos²(θ/2) = (1 + cos θ)/2 and sin²(θ/2) = (1 − cos θ)/2", "Two rules that we worked out in the lesson on spin one half. Test them at 90°: cos² 45° is ½, and cos 90° is 0."],
      ["P(θ) = |a|² (1 + cos θ)/2 + |b|² (1 − cos θ)/2", "Put them in. Now we can sort."],
      ["The part without cos θ: ½ (|a|² + |b|²)", "The two ones in the brackets bring half of |a|² and half of |b|²."],
      ["The part with it: ½ (|a|² − |b|²) cos θ", "Here the second bracket brings a minus sign.", "And what stands in front of cos θ?"],
      ["|a|² + |b|² = 1 and |a|² − |b|² = α", "We only compare directions, so we may choose the sum as 1. Then |a|² and |b|² are the shares of the two cases. For the difference write α (alpha)."],
      ["P(θ) = ½ (1 + α cos θ)", "Put both parts together, with the ½ in front."],
    ], "In words: however complicated the force that breaks up the Λ, the count can only be an even spread plus a piece that goes as cos θ. One single number is left to measure. With α = 0 the spread is even. With α = 1 nothing at all would fly straight against the spin."),
  graph("Fit the measurement", "Here is our rule for the protons from the Λ, next to what was measured. The scale is such that an even spread is 1 everywhere. Change the share |a|² until your curve lies on the measured one.", "lambdadecay", "At 50 percent the protons fly off evenly. The measured curve needs about 87.5 percent, so α is about 0.75. That is 0.875 − 0.125. Seven times as many protons fly along the spin as against it, since 87.5 is 7 × 12.5. (This is for Λ particles that all have their spins lined up.) Even such a plain number can be wrong for a long time. For some forty years the books said 0.64. In 2019 an experiment in Beijing found about 0.75, and later work agrees that the old value was too low."),
  number("Take |a|² = 0.875 and |b|² = 0.125. For θ = 60°, cos² 30° is 0.75 and sin² 30° is 0.25. What is P(60°)?", 0.6875, "", "P = |a|² cos²(θ/2) + |b|² sin²(θ/2).", "0.875 × 0.75 + 0.125 × 0.25 = 0.6563 + 0.0313 = 0.6875. An even spread would be 0.5, so this is 1.375 times as much, as you can read from the graph."),
  ask("Put a mirror flat on the floor under the Λ. A spin arrow that points up still points up in it, because the turning looks the same. But a proton that flies up now flies down. If the decay respected the mirror, what would you count?", 1, [["Only protons that fly sideways", "Up and down would both be allowed. They would only have to be equally common."], ["As many protons along the spin as against it", "Right. Then |a|² = |b|² and α = 0. But α is about 0.75. So the force that breaks up the Λ, the weak force, does not respect the mirror. This was seen in 1957, soon after the first such discovery with cobalt nuclei."], ["Seven times as many along the spin", "That is what is measured. Its mirror image would have seven times as many against the spin, and that never happens."]]),
  read("What cannot happen",
    "Conservation laws are at their best when they forbid things. You need not know the forces to say what will not happen.",
    "Something at rest breaks into two pieces. Its momentum was zero, so the two must fly off back to back with equal momentum. Its energy was fixed too. Give the pieces more momentum, and both have more energy; give them less, and both have less. So only one momentum makes the sum right. Each piece has a definite energy, the same every time.",
    { kind: "pair", names: ["Two pieces", "Three pieces"], left: pieces([[0, 2], [0, -2]]), right: pieces([[0.3, 2.1], [1.5, -1.2], [-1.8, -0.9]]), alt: "Two pictures to compare, with arrows for the momentum of each piece. Two pieces fly off back to back, and their arrows are equally long. Three pieces fly off in three directions with arrows of different lengths, which add up to zero." },
    "That is a test. When a neutron in a nucleus turned into a proton and an electron, the electrons came out with all sorts of energies. Two pieces cannot do that, but three can share in many ways, one of them on the right. So there had to be a third piece that nobody saw. Wolfgang Pauli proposed it in 1930, and the neutrino was caught in 1956."),
  read("Spin forbids too",
    "Spin gives rules as well. A Λ cannot break into two pions, for example. Its spin is one half, so about any axis its m is ½ or −½. Two pions have no spin, and going around each other can only give whole numbers, since that is a wave which must fit on its ring. A half can never come out of whole numbers."),
  ask("A particle at rest breaks into two. One flies north. What does the other do?", 1, [["It can go anywhere", "Before, the momentum was zero. So it must be zero after."], ["It flies south with equal momentum", "Right. And this holds for any force that is the same everywhere, known or unknown."], ["It stays", "Then the momentum would not add up to zero."]]),
  number("A neutral pion at rest has 135 MeV of energy (a unit used for particles). It turns into two photons. How much energy does each have, in MeV?", 67.5, "MeV", "Equal and opposite momentum. For light, energy goes with momentum.", "Momentum of light is energy ÷ c. Equal momentum means equal energy, so 135 ÷ 2 = 67.5 MeV each."),
  read("The toolbox",
    "It is worth putting together what we know about turns, for we shall need it all in the next lesson. There are two tools: turns about the axis that m refers to, and tilts of this axis.",
    "The first tool is easy. Turn the axes by φ about the axis that m refers to: multiply the amplitude by e^(imφ). No state mixes with another. That holds for everything. For a spin one half, m is ½ or −½. For a spin one, it is 1, 0 or −1. For a photon along its flight, it is only 1 or −1."),
  read("The second tool: a tilt",
    "Tilt the axis by θ, and the states mix. Here is what each old state looks like from the new axis. You have met both tables, in “Sorting atoms” and in “Spin one half”. The sketch holds the one for spin one: each old state has a row.",
    tilts,
    "For spin one half: up has the amplitudes cos(θ/2) for up and −sin(θ/2) for down, and down has sin(θ/2) for up and cos(θ/2) for down.",
    "For spin one, always in the order up, middle, down: up has (1 + cos θ)/2, −sin θ/√2 and (1 − cos θ)/2.",
    "The middle has sin θ/√2, cos θ and −sin θ/√2.",
    "Down has (1 − cos θ)/2, sin θ/√2 and (1 + cos θ)/2.",
    "You need not learn them, but you can always check such a line. Square the three in the colored row and add: ½ sin² θ + cos² θ + ½ sin² θ = 1. The atom must be somewhere."),
  read("What a tilt never does",
    "Any other turn is made of these: a turn, a tilt and another turn. And a tilt never leads out of the family. A spin one stays a spin one, with its three states.",
    "Waiting does not lead out either: tilt and then wait, or wait and then tilt, it is the same. Say a thing answers to a tilt by the table for spin one. If it became a spin two while you wait, it would answer by another table afterward, and the two plans would end differently. So what answers to tilts like a spin one today does so tomorrow. The size of the spin, called j, is conserved too, not only its part m along some axis."),
  read("And the deepest why",
    "Do we now know why energy and momentum are conserved? We know that they must be if the laws are the same everywhere and always.",
    "Why the laws are the same everywhere and always, nobody knows. It is what we find."),
], ["A symmetry means: do it now and wait, or wait and do it then, and the result is the same. Q U = U Q.", "A state that Q only multiplies by a number s keeps that number forever. That is a conservation law.", "Reflections give parity, +1 or −1. Turns give e^(imφ), with the angular momentum mħ.", "Shifts give momentum and waiting gives energy.", "Circular photons carry +ħ or −ħ along their flight. There is no photon with m = 0.", "A Λ of spin one half must send out protons as ½(1 + α cos θ). The measured α is about 0.75, so the weak force does not respect the mirror.", "Conservation laws tell what cannot happen, without knowing the forces."]);

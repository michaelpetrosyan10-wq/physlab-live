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
const ring: Free = { kind: "free", shows: "A ring with twelve arrows", alt: "A ring with twelve arrows on it, 30 degrees apart. At the start, on the right, the arrow points to the right. At each next place it is turned by 60 degrees more, so halfway around the ring it points to the right again. A dotted line marks a new start, 30 degrees ahead of the old one.", parts: [
  { circle: [0, 0], r: 2, tone: "quiet", name: "ring" },
  { line: [[0, 0], [2, 0]], tone: "blue", name: "first" }, { line: [[0, 0], reach(2, 30)], tone: "purple", dash: true, name: "new" },
  { angle: [[2, 0], [0, 0], reach(2, 30)], label: "30°", tone: "purple", name: "new" },
  ...Array.from({ length: 12 }, (_, i): Part[] => [{ dot: reach(2, 30 * i), tone: "orange", size: 0.8, name: "arrows" }, { arrow: [reach(2, 30 * i), reach(0.72, 60 * i, reach(2, 30 * i))], tone: "orange", name: "arrows" }]).flat(),
  { text: "start", at: [3.35, 0], tone: "blue", name: "first" }, { text: "new start", at: [3.35, 0.9], tone: "purple", name: "new" },
] };
const unrolled: Free = { kind: "free", shows: "The ring as a straight line", alt: "The same ring, cut open at the start and laid flat. Its length is 2πr. On it stand thirteen arrows, each turned by 60 degrees against the one before. The arrow has turned once after half of the length and twice at the end. The piece for one turn is one wavelength.", parts: [
  { line: [[0, 0], [12, 0]], tone: "quiet", name: "arrows" },
  ...Array.from({ length: 13 }, (_, i): Part[] => [{ dot: [i, 0], tone: "orange", size: 0.8, name: "arrows" }, { arrow: [[i, 0], reach(0.85, 60 * i, [i, 0])], tone: "orange", name: "arrows" }]).flat(),
  { span: [[0, -1.3], [12, -1.3]], label: "2πr", side: "below", tone: "blue", name: "around" },
  { span: [[0, 1.5], [6, 1.5]], label: "one wavelength", side: "above", tone: "purple", name: "wavelength" },
] };

/** The ring cut open at its first point, for any m. The first and the last arrow belong to the same place. */
const strip = (m: number): Free => ({ kind: "free", shows: `A ring cut open, with m = ${m}`, parts: [
  { line: [[0, 0], [12, 0]], tone: "quiet", name: "arrows" },
  ...Array.from({ length: 13 }, (_, i): Part[] => { const look = { tone: i % 12 ? "orange" : "purple", name: i % 12 ? "arrows" : "ends" } as const; return [{ dot: [i, 0], size: i % 12 ? 0.8 : 1.2, ...look }, { arrow: [[i, 0], reach(0.95, 30 * m * i, [i, 0])], weight: i % 12 ? "normal" : "thick", ...look }]; }).flat(),
  { text: "start", at: [0.6, -1.5], tone: "purple", name: "ends" }, { text: "start again", at: [11.1, -1.5], tone: "purple", name: "ends" },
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
const parted: Free = { kind: "free", shows: "An arrow with two parts, and a turned axis", alt: `An arrow with the part x to the right and the part y up. The new axes are turned counterclockwise by φ. Seen on the new x axis, x covers the piece x cos φ, and y covers one more piece, y sin φ, right behind it. The new y axis leans to the left, away from the old x axis.`, points: { O: [0, 0], A: [X, 0], R: [X, Y], F: along(X * Math.cos((PHI * Math.PI) / 180)), G: along(X * Math.cos((PHI * Math.PI) / 180) + Y * Math.sin((PHI * Math.PI) / 180)) }, parts: [
  { line: ["O", along(4.7)], tone: "purple", weight: "thin", name: "x′" }, { line: ["O", reach(2.9, 90 + PHI)], tone: "purple", weight: "thin", name: "y′" }, { text: "x′", at: along(5.05), tone: "purple", name: "x′" }, { text: "y′", at: reach(3.2, 90 + PHI), tone: "purple", name: "y′" },
  { line: "A F", dash: true, tone: "quiet" }, { line: "R G", dash: true, tone: "quiet" }, { angle: "O F A", tone: "quiet" },
  { line: "O F", weight: "thick", tone: "blue", label: "x cos φ", side: "above", name: "x cos φ" }, { line: "F G", weight: "thick", tone: "gold", label: "y sin φ", side: "above", name: "y sin φ" },
  { arrow: "O A", tone: "blue", label: "x", side: "below", name: "x" }, { arrow: "A R", tone: "gold", label: "y", side: "right", name: "y" },
  { angle: ["A", "O", along(1)], out: 1.3, tone: "purple", name: "φ" }, { text: "φ", at: [1.22, 0.33], tone: "purple", name: "φ" },
] };

/** A black disk, seen along the beam, with one electron that the field drags around. */
const disk: Free = { kind: "free", shows: "A disk with an electron on a circle", alt: "A black disk, seen by someone the light is flying toward. An electron goes around its middle on a circle of radius r, counterclockwise. An arrow for the force points along the circle, at right angles to the radius. A curved arrow with an arrowhead, marked ω, shows how it goes around.", points: { O: [0, 0], e: reach(1.5, 35) }, parts: [
  { circle: "O", r: 2.3, fill: true, tone: "quiet", name: "disk" }, { circle: "O", r: 1.5, dash: true, tone: "blue", name: "circle" },
  { line: "O e", tone: "blue", label: "r", name: "r" }, { dot: "O" }, { arc: "O", r: 1.5, from: 150, to: 235, tip: true, tone: "purple", weight: "normal", label: "ω", name: "ω" },
  { arrow: ["e", reach(1.7, 125, reach(1.5, 35))], tone: "orange", weight: "thick", name: "force" }, { text: "force", at: [-0.38, 1.86], tone: "orange", name: "force" }, { dot: "e", sign: "−", name: "electron" },
] };

/** Light goes up through a plate on a thread. Each bow turns as the light or the plate does. */
const onThread: Free = { kind: "free", shows: "A plate on a thread with light through it", view: { turn: 0, lift: 24 }, alt: "A round plate hangs level on a thread. Light flies up through it. Below the plate the light turns counterclockwise, seen from above, and carries plus ħ. Above the plate it turns the other way and carries minus ħ. The plate has begun to turn counterclockwise. It has taken up 2ħ.", parts: [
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

export const LESSON = lesson("symmetry-and-conservation", "Symmetry again", "Why are energy and momentum conserved?", "Learn how quantum mechanics turns each symmetry into a conservation law almost for free, and use it on molecules, on light and on a particle that breaks the mirror.", 88, [
  read("Two ways to the same place",
    "We've used the conservation of energy and momentum all through this course, and it has never let us down. But why should nature keep such careful accounts? In quantum mechanics there's a surprisingly short answer, and it starts with a question that seems to have nothing to do with energy. If you do two things to an experiment, does it matter which one you do first?",
    "Take a wind-up car on a level floor, seen from above with north at the top. One plan is to let it run north for a minute, which takes it five meters, and then turn the whole picture a quarter turn to the right. The other plan is to turn the car to the right first and then let it run. Either way it ends up five meters to the east.",
    { kind: "pair", names: ["Level floor", "Slope to the north"], left: plans(0), right: plans(3), alt: "Two pictures to compare, both seen from above with north at the top. On the level floor a blue arrow goes 5 meters north, and a dotted bow carries its end around to the east. An orange arrow goes 5 meters east and ends at the same spot. On the floor that slopes down to the north the blue arrow is longer, and its bow ends farther east. The orange way starts east and bends to the north. The two ends are far apart." },
    "Now let the floor slope down to the north. If the car runs first, it goes downhill and gets a long way, and then the turn carries it around to the east. If you turn it first, it drives across the slope and drifts off to the side. This time the two plans end in different places.",
    "So comparing the two plans is a test. If the laws have no favorite direction, turning first or turning last can't make a difference. If something outside is pulling toward the north, it does."),
  read("The same in four letters",
    "We can use that test to say exactly what we mean by a symmetry. Let Q stand for something you do to the experiment, like turning it, shifting it or reflecting it, and let U stand for waiting a while. Q is a symmetry of the laws if",
    "Q U = U Q",
    "We read each side from right to left, just as we do with amplitudes. The left side says to wait and then do Q, and the right side says to do Q and then wait. The equation says you get the same result in either order.",
    "Q and U aren't numbers. They're operations, things you do, and with operations the order often matters. Putting on your socks and then your shoes is not the same as putting on your shoes and then your socks. So when Q U does equal U Q, we've learned something real about the laws.",
    "What we've learned turns out to be a conservation law. In ordinary mechanics it takes some work to get from a symmetry to a quantity that stays the same. In quantum mechanics it takes one line, and I promise to show it to you as soon as we have an example to try it on."),
  read("A molecule in the mirror",
    "The simplest example is two protons sharing one electron. The electron can be at the left proton, which we call state 1, or at the right one, state 2. So its state is just a list of two amplitudes, C₁ and C₂, one for each home.",
    { kind: "free", shows: "Two protons and a mirror line", alt: "Two protons side by side, with a dotted mirror line in the middle between them. Around the left proton lies the cloud of the electron, home 1, with the energy H₁₁. Around the right one is an empty place of the same size, home 2, with the energy H₂₂. An arrow marked H₂₁ leads from home 1 to home 2, and one marked H₁₂ leads back.", parts: [
      { circle: [-2.4, 0], r: 1.15, fill: true, tone: "blue", name: "home 1" }, { circle: [2.4, 0], r: 1.15, dash: true, tone: "blue", name: "home 2" },
      { line: [[0, -2.1], [0, 1.9]], dash: true, tone: "purple", label: "mirror", side: "above", name: "mirror" },
      { dot: [-2.4, 0], sign: "+", size: 1.4, name: "home 1" }, { dot: [2.4, 0], sign: "+", size: 1.4, name: "home 2" }, { dot: [-1.8, 0.62], sign: "−", size: 0.8, name: "electron" },
      { text: "home 1", at: [-2.4, 1.6], name: "home 1" }, { text: "home 2", at: [2.4, 1.6], name: "home 2" }, { text: "H₁₁", at: [-2.4, -1.65], tone: "blue", name: "home 1" }, { text: "H₂₂", at: [2.4, -1.65], tone: "blue", name: "home 2" },
      { arrow: [[-1, 0.35], [1, 0.35]], tone: "orange", name: "H₂₁" }, { text: "H₂₁", at: [-0.62, 0.85], tone: "orange", name: "H₂₁" }, { arrow: [[1, -0.35], [-1, -0.35]], tone: "gold", name: "H₁₂" }, { text: "H₁₂", at: [0.62, -0.85], tone: "gold", name: "H₁₂" },
    ] },
    "Let P be the reflection that swaps left and right. It turns state 1 into state 2 and state 2 into state 1, so all it does to the list is swap the two numbers. A list of 0.6 and 0.8 becomes 0.8 and 0.6.",
    "Is P a symmetry? That depends on what waiting does, and waiting is governed by the Hamiltonian. That's our table of energies and links: the electron has the energy H₁₁ at home 1 and H₂₂ at home 2, and H₁₂ and H₂₁ link the two homes. In the lesson “How states change” we found what a very short wait Δt does to the amplitudes:",
    "new C₁ = C₁ − (i/ħ)(H₁₁ C₁ + H₁₂ C₂) Δt",
    "The rule for C₂ looks the same, with H₂₁ and H₂₂. So H₁₂ tells us how strongly home 2 feeds home 1, and H₂₁ how strongly home 1 feeds home 2."),
  work("Wait and swap, swap and wait",
    ["Let's try both orders and compare the lists we end up with. We'll start with the electron certainly at home 1, so the list is 1 and 0. To save writing, let δ (delta) stand for iΔt/ħ, which is very small.", { kind: "free", shows: "Two ways from one list", alt: "Two ways lead from the list 1 and 0 to an end on the right. The upper way, in blue, waits first and swaps then. Its lists are 1 minus δ H₁₁ and minus δ H₂₁, and then the same two numbers exchanged. The lower way, in orange, swaps first, which gives 0 and 1, and waits then. It ends with minus δ H₁₂ and 1 minus δ H₂₂.", parts: [
      ...list([0.4, 0], 0.8, "1", "0", "ink", "start"), ...[3.8, 7.8].flatMap((x) => [1.2, -1.2].map((y): Part => ({ line: [[x - 1.2, y - 0.75], [x + 1.2, y - 0.75], [x + 1.2, y + 0.75], [x - 1.2, y + 0.75]], closed: true, tone: "quiet", weight: "thin", name: "empty" }))),
      { arrow: [[0.95, 0.4], [2.5, 1.2]], tone: "blue", name: "wait 1" }, { text: "wait", at: [1.4, 1.25], tone: "blue", name: "wait 1" }, { arrow: [[0.95, -0.4], [2.5, -1.2]], tone: "orange", name: "swap 2" }, { text: "swap", at: [1.4, -1.25], tone: "orange", name: "swap 2" },
      { arrow: [[5.05, 1.2], [6.5, 1.2]], tone: "blue", name: "swap 1" }, { text: "swap", at: [5.7, 1.62], tone: "blue", name: "swap 1" }, { arrow: [[5.05, -1.2], [6.5, -1.2]], tone: "orange", name: "wait 2" }, { text: "wait", at: [5.7, -1.62], tone: "orange", name: "wait 2" },
      ...list([3.8, 1.2], 2.4, "1 − δ H₁₁", "−δ H₂₁", "blue", "waited"), ...list([7.8, 1.2], 2.4, "−δ H₂₁", "1 − δ H₁₁", "blue", "end 1"),
      ...list([3.8, -1.2], 2.4, "0", "1", "orange", "swapped"), ...list([7.8, -1.2], 2.4, "−δ H₁₂", "1 − δ H₂₂", "orange", "end 2"),
    ] }], [
      ["Wait: 1 − δ H₁₁ and −δ H₂₁", "We put C₁ = 1 and C₂ = 0 into the rule. Nearly all of the amplitude stays at home 1, and a little leaks through the link to home 2.", point("start", "wait 1", "+waited")],
      ["Then swap: −δ H₂₁ and 1 − δ H₁₁", "P just exchanges the two numbers, and that completes the first plan, P U.", point("waited", "swap 1", "+end 1")],
      ["Or swap first: 0 and 1", "Now we go back and try the other order. The swap puts the electron at home 2.", point("start", "swap 2", "+swapped")],
      ["Then wait: −δ H₁₂ and 1 − δ H₂₂", "It's the same rule for waiting, but this time with C₁ = 0 and C₂ = 1. That completes the second plan, U P.", "What does the short wait do to the list 0 and 1?", point("swapped", "wait 2", "+end 2")],
      ["The same end only if H₂₁ = H₁₂ and H₁₁ = H₂₂", "For the two lists to agree, their first numbers have to match, and so do their second numbers.", point("end 1", "end 2")],
    ], "If you start at home 2 instead, you get the same two conditions, and every other state is a mixture of those two starts. The conditions are enough for a wait of any length, too, because a long wait is just many short ones in a row, and you can move the swap past them one at a time."),
  read("Swap the names in the table",
    "That gives us a quick test for a mirror symmetry like this one. Swap the labels 1 and 2 everywhere in the table, so that H₁₁ becomes H₂₂ and H₁₂ becomes H₂₁. If you get the same table back, waiting treats both sides alike, and P U = U P.",
    "Two protons pass the test, because they're identical. The electron has the same energy at either one, and it leaks across just as easily in one direction as in the other.",
    "You can also write the test as P H = H P. A very short wait does almost nothing, plus a small change given by the table H. Doing nothing can't care about the order, so the only thing left to check is whether P and H can trade places."),
  ask("Replace the right proton with a helium nucleus, which pulls twice as strongly. Is swapping left and right still a symmetry for the electron?", 1, [["Yes, because there are still two homes", "Having two homes isn't enough. They have to be equally good homes, and the electron is held much more tightly at the helium."], ["No, because H₁₁ and H₂₂ are now different", "Right. Swapping and then waiting gives a different result from waiting and then swapping. In the mirror image of this molecule, the helium is on the other side."], ["Yes, because the law of electricity has not changed", "The law hasn't changed, but we're asking about an electron near two particular nuclei, and those are lopsided. If you swapped the nuclei along with the electron, you'd have the symmetry back."]]),
  read("What stays the same",
    "Now that we have a symmetry, let's look for something it conserves. Most states change when you do Q to them. In the mirror, 0.6 and 0.8 becomes 0.8 and 0.6, which is a different state. But a few states are special, because Q gives back the same state multiplied by a number. The list 0.71 and 0.71 comes back exactly as it was, so there the number is 1.",
    { kind: "pair", names: ["Another state", "The same state"], left: swapped(0.6, 0.8), right: swapped(0.71, 0.71), alt: "Two pictures to compare. In each a list of two amplitudes stands above as two arrows, one for each home, and below it stands what Q makes of it. On the left 0.6 and 0.8 becomes 0.8 and 0.6, so the longer arrow has changed sides. On the right 0.71 and 0.71 looks the same before and after." },
    "We'll call that number s. If we write |ψ⟩ (the Greek letter psi) for the whole state, which here means the whole list, then a special state is one with Q |ψ⟩ = s |ψ⟩.",
    "Q moves the thing around without losing any of it, so s must have size 1. All it can do is turn every arrow in the list by the same angle. That doesn't change any length, or the angle between any two arrows, so no experiment on this state could tell the difference."),
  work("The line I promised",
    ["Suppose we start in one of these special states and wait. The state we have then is U |ψ⟩. Is it still special, and if so, what's its number? To find out, we do Q to it.", square], [
      ["Q U |ψ⟩ = U Q |ψ⟩", "Because Q is a symmetry, waiting and then doing Q is the same as doing Q and then waiting. In the drawing, the blue route and the orange route end at the same corner. This is the only place where we use the symmetry.", "The left side says to wait and then do Q. What can we write instead if Q is a symmetry?", point("wait 1", "Q 1", "Q 2", "wait 2")],
      ["U Q |ψ⟩ = U s |ψ⟩", "Now Q acts on the state we started with, and we know what it does there. It just multiplies by s.", point("start", "Q 2", "+after Q")],
      ["U s |ψ⟩ = s U |ψ⟩", "Waiting multiplies the amplitudes by numbers and adds them up. If they all carry the same factor s before the wait, they all still carry it afterward, so we can move s to the front.", point("after Q", "wait 2", "+end")],
      ["Q U |ψ⟩ = U Q |ψ⟩ = U s |ψ⟩ = s U |ψ⟩", "Here's the whole argument in one line, and the two ends tell the story. When Q acts on the later state U |ψ⟩, it gives that state back multiplied by s, the very same number as before.", point("later", "Q 1", "end")],
    ], "That's the entire proof. If a thing has the number s now, it will have it tomorrow and forever, no matter how complicated the forces inside it are. The number s is conserved."),
  graph("Keep it even", "Let's watch this happen to the electron with two homes. It starts with equal parts of both, and the two arrows point the same way. That state is its own mirror image, so s = +1, and we call it even. First keep the two homes alike and change the strength of the link. Then give home 1 some extra energy.", "evenkeep", "As long as the homes are equal, the electron stays even forever, however strong the link is. As soon as they differ, the chance of finding it still even drops, comes back, and drops again. Once the symmetry is broken, the conservation law is gone too."),
  read("Only plus or minus",
    "What values can s have for a reflection? If you reflect something twice, you're back where you began. Each reflection multiplies by s, so s × s = 1, and s has to be +1 or −1. We say that the state has even parity or odd parity.",
    "For our electron, equal parts with the arrows pointing the same way are even. Equal parts with opposite arrows are odd, because swapping the homes flips every sign: 0.71 and −0.71 becomes −0.71 and 0.71, which is −1 times the original. These two are exactly the states of definite energy that we found for two homes, the sum and the difference.",
    "The electron in a trap did the same thing. Its lowest wave was even, the same on both sides of the middle. The next was odd, up on one side and down on the other, and the third was even again. That can't be an accident, so let's see where it comes from.",
    trapWaves),
  work("Why a level is even or odd",
    ["Let the reflection P be a symmetry, and take a state |ψ⟩ with a definite energy E. What's the energy of its mirror image, P |ψ⟩?"], [
      ["H |ψ⟩ = E |ψ⟩", "This is what it means to have a definite energy. The table H gives back the same state, multiplied by the number E."],
      ["H P |ψ⟩ = P H |ψ⟩", "To get the energy of the mirror image, we let H act on it. Since P is a symmetry, we're allowed to switch the order."],
      ["P H |ψ⟩ = E P |ψ⟩", "Now H acts on the original state and gives E, which is a plain number, so it can move to the front."],
      ["The mirror image has the energy E too", "H gives P |ψ⟩ back multiplied by E, which is just what the first line said about |ψ⟩.", "Put the two ends together: H P |ψ⟩ = E P |ψ⟩. What does that tell you about the mirror image?"],
      ["P |ψ⟩ = s |ψ⟩", "If there's only one state with this energy, then the mirror image has to be that same state, up to a factor."],
    ], "And for a reflection that factor is +1 or −1, so the state is even or odd. Sometimes two different states share an energy, and the mirror image really is a new state. Then you can add the two to make an even state, or subtract them to make an odd one."),
  read("All three directions at once",
    "In real space, physicists usually reflect all three directions at once, x, y and z. This is called inversion. Start from some center point. A thing 2 meters east of it, 3 meters north and 1 meter up goes to 2 meters west, 3 meters south and 1 meter down, straight through the center and out the other side.",
    inversion,
    "You can get the same result with an ordinary mirror and half a turn. A mirror lying on the floor changes up into down, and then half a turn about the vertical changes east into west and north into south. So if the laws don't care about turning, asking whether they allow inversion is the same as asking whether they allow a mirror.",
    "The electric forces in an atom do allow it, and that's why nearly every energy level of an atom has a definite parity."),
  read("Something Newton did not have",
    "In Newton's mechanics you can also reflect the path of a ball, but all you get is a second path that would be allowed too. You learn nothing new about the first one. A quantum state, though, can be its own mirror image up to a sign, and then the sign can never change. So parity is a conserved quantity that classical physics had no idea about.",
    "Is it always conserved? Until 1956 nearly everyone took that for granted. It holds for electricity and for the strong force in nuclei, as far as anyone can tell, and we have no reason to doubt it for gravity. But the weak force breaks it, and before this lesson is over we'll catch it in the act."),
  ask("An electron with two equal homes starts in the odd state. You wait an hour. What do you find?", 0, [["It is certainly still odd", "Right. The two sides are alike, so the number s = −1 can never change."], ["Even or odd, with equal chance", "Something lopsided would be needed to mix the two, and there's nothing lopsided here."], ["Even, because that has the lower energy", "To get there it would have to give away the extra energy, for example as light. As long as it's left alone, its energy and its parity both stay the same."]]),
  read("Turning",
    "The proof works for any symmetry, so let's try it on turning about the vertical axis. It's a little easier to leave the thing alone and turn our axes, the lines we measure directions from. The comparison of the two plans works just as well that way.",
    "Take one of the special states, which only picks up a factor when we turn our axes by the angle φ (phi). What could that factor be? Two facts settle it.",
    "The first is that turns add up. Turning by 10° and then by 20° is the same as turning by 30°, so the factor for 30° must be the factor for 10° times the factor for 20°.",
    "The second is that the factor must have size 1. A thing doesn't become more likely to be there just because you look at it from another side."),
  work("What can the factor be?",
    ["A number of size 1 is an arrow of length 1, so all we need to find is its angle. Suppose that when you turn your axes by 10°, the arrow turns by 20°.", dials], [
      ["Axes 20°, arrow 40°", "Turning by 20° means turning by 10° twice, so we multiply by the same factor twice. When you multiply arrows, their angles add.", point("+axes20", "+arrow40")],
      ["Axes 30°, arrow 60°", "One more turn of 10° adds another 20° to the arrow.", "How far has the arrow turned at 30°?", point("+axes30", "+arrow60")],
      ["The arrow turns m times as far as the axes", "The arrow always keeps pace with the axes, so its angle is φ times some fixed number, which we'll call m. In our example m is 2, but another state could have a different number."],
      ["The factor is e^(imφ)", "We write e^(iθ) for the arrow of length 1 at the angle θ, and here the angle is m φ. It has size 1, and it multiplies when the angles add, which is everything we asked for."],
    ], "So every special state for turning has its own number m, which tells you how fast its arrow turns as you turn your axes. And by our proof, m is conserved."),
  read("What the number m counts",
    "It would be strange if this conserved number were something we'd never met. In fact it's an old friend: m is the angular momentum, counted in units of ħ. We can see that with an electron on a ring.",
    "For the moment, let φ be the electron's place on the ring, measured as an angle from some starting point. Say its wave is e^(imφ). Then all the arrows have the same length, and each step along the ring turns them by the same amount. In the drawing m is 2, so every 30° along the ring turns the arrow by 60°.",
    ring,
    "Is this one of our special states? Turn the axes by moving the starting point ahead by 30°, to the dotted line. Every place on the ring now has an angle φ that's 30° smaller, but the arrow there hasn't changed. So to get the right arrow from the new φ, we have to add the 30° back, and the wave becomes e^(im(φ + 30°)). That's e^(im × 30°) times e^(imφ), the same wave with the same factor at every place. So it is a special state, and its number is m.",
    "All that's left is to find the electron's angular momentum and see whether m shows up in it."),
  work("Once around the ring",
    ["Angular momentum about the center of the ring is momentum times the radius r, and momentum is h divided by the wavelength. So we need the wavelength. Here's the same ring with m = 2, cut open at its starting point and laid flat.", unrolled], [
      ["Once around: m turns of the arrow", "On the way around the ring φ grows by 360°, so the arrow's angle m φ grows by m times 360°.", point("arrows")],
      ["Wavelength = 2πr/m", "A wavelength is the distance in which the arrow turns once. The arrow turns m times in the whole length 2πr, so there are m wavelengths in it.", "The distance around is 2πr. How long is the piece for one turn?", point("around", "+wavelength")],
      ["Momentum = h m/(2πr) = mħ/r", "We divide h by the wavelength, and ħ is just short for h/2π."],
      ["Momentum times radius = mħ", "The radius cancels, so the size of the ring doesn't matter."],
    ], "So a state with the number m has the angular momentum mħ around that axis. We know m can't change if the laws are the same in every direction, and that's why angular momentum is conserved."),
  read("Which m are allowed?",
    "The electron on the ring can't have just any m, because its wave has to fit. When you've gone all the way around, you're back at the same place, and one place can only have one arrow. So the arrow must have made a whole number of turns, which makes m a whole number. With m = 1½, the wave would arrive back at the starting point with its arrow pointing the wrong way.",
    { kind: "pair", stacked: true, names: ["m = 2: it fits", "m = 1½: it does not"], left: strip(2), right: strip(1.5), alt: "Two pictures to compare, one below the other. In each the ring is cut open at its start and laid flat, with thirteen arrows from the start around to the start again. For m = 2 the arrow turns twice, so the last one points to the right like the first. For m = 1½ it turns one and a half times, so the last one points to the left, against the first." },
    "Spin isn't a wave on a ring, so it doesn't have to follow that rule. We found that a full turn multiplies a spin one half by −1. That's an arrow turned by half of 360°, in one direction or the other, which means m = ½ or −½.",
    "Are other fractions possible, like one third? No. The values of m go in steps of one, like the 1, 0 and −1 of the three beams from a spin-one atom. And since no direction is special, the list must look the same going up as going down: if the highest value is j, the lowest is −j. The distance between them is 2j, and it has to be a whole number of steps. So j can be 0, ½, 1, 3/2 and so on, and nothing in between."),
  number("A state has m = 3. You turn your axes by 30° about its axis. By how many degrees does the arrow of the amplitude turn?", 90, "°", "The angle in e^(imφ) is m times φ.", "3 × 30° = 90°, a quarter turn. If you turned the axes by 120°, the arrow would be back where it started."),
  read("Shifts and waits",
    "Now let's shift everything along a line by a distance a. Shifts add up just as turns do, so by the same reasoning the factor must be e^(ika). The number k tells us how far the arrow turns for each meter.",
    "A state like that is a wave whose arrow turns at a steady rate along the line. A full turn is 2π radians, so it takes a distance of 2π/k, and that's the wavelength. Divide h by it and you get the momentum, ħk. So if the laws are the same here as over there, k can't change, and momentum is conserved.",
    "What about time? Let Q itself be a wait, say of an hour. As long as the laws don't change, waiting an hour and then a minute is the same as waiting a minute and then an hour, so this is a symmetry too. Waits also add up, so once more the arrow of a special state has to turn at a steady rate.",
    "That's the hidden clock hand we've known all along. In a time t the factor is e^(−iEt/ħ), where E is the energy of the state. So if the laws are the same today as tomorrow, energy is conserved."),
  read("Four laws from one line",
    "That answers the question we started with, and we got more than we asked for:",
    "Same laws after a shift in place: momentum is conserved.",
    "Same laws after a turn: angular momentum is conserved.",
    "Same laws at all times: energy is conserved.",
    "Same laws in the mirror: parity is conserved.",
    "All four come from the same little proof, and nowhere in it did we say what the thing was made of. It could be an atom, a nucleus or a whole planet, and the forces inside it can be as complicated as you like, as long as they have the symmetry."),
  work("Neither even nor odd",
    ["There's a gap to fill, though. Our proof was about special states, and most states aren't special. Put the electron certainly in home 1, so its list is 1 and 0. Swapping the homes gives 0 and 1, which is a different state, so this one is neither even nor odd. Is anything conserved now?", mixture], [
      ["1 and 0 = 0.71 × even + 0.71 × odd", "We can write it as a mixture of special states. Even is the list 0.71 and 0.71, and odd is 0.71 and −0.71. When we add the two, home 1 gets 0.5 + 0.5 and home 2 gets 0.5 − 0.5.", point("state", "+even", "+odd")],
      ["Chance for even: 0.71² = ½, and for odd the same", "Each amplitude is an arrow of length 0.71, and the chance is the square of that length. So if you ask whether the electron is even or odd, either answer is equally likely.", point("+size")],
      ["Later: both arrows have turned, and both are as long as before", "The even and odd states have different energies, so their arrows turn at different rates. But even stays even and odd stays odd, so nothing can pass from one arrow to the other. The dotted arrows show where they started.", "Now wait. What can change about the two amplitudes 0.71, and what can't?", point("size", "+later")],
      ["Chance for even: still ½", "The chance depends only on the length of the arrow, and the length hasn't changed.", point("size even", "later even")],
    ], "So in a mixture, the chance of each value is conserved. That's true for a mixture of different m, k or E as well, and it's what the conservation laws say about a state that has no definite value. The electron isn't just sitting there, though. Because the two arrows turn at different rates, it swings over to home 2 and back, again and again. But whenever you ask “even or odd?”, the chance is still one half for each."),
  ask("Which conserved quantity goes with the fact that the laws are the same in every direction?", 2, [["Energy", "Energy goes with time, with the laws being the same today and tomorrow."], ["Momentum", "Momentum goes with place, with the laws being the same here and there."], ["Angular momentum", "Right. Turning the experiment changes nothing, so the number m about any axis can't change."]]),
  ask("A ball falls to the ground, and its downward momentum grows. Which symmetry is missing for the ball?", 0, [["Shifting it up or down", "Right. The ball has a different potential energy at a different height, so shifting it up or down matters. Shifting it sideways doesn't, and its sideways momentum does stay the same. If you shift the ball and the Earth together, the symmetry is back, and their total momentum is conserved."], ["Shifting it sideways", "Over flat ground it makes no difference where you drop it, and that's why its sideways momentum doesn't change."], ["Waiting before you drop it", "It would fall in exactly the same way tomorrow, and that's why its energy is conserved."]]),
  read("Half a symmetry",
    "Sometimes a symmetry is only partly there. The atoms in a crystal are evenly spaced, a distance b apart. If you shift the crystal by one atom, or by two, it looks the same, but if you shift it by a third of that distance, it doesn't. So momentum isn't conserved for an electron moving through it. Something is left, though: the factor for a shift by one atom, e^(ikb), is still conserved.",
    alike,
    "But that factor doesn't tell you everything about k. If you add 2π/b to k, the angle kb grows by 2π, which is a full turn, and the factor is the same as before. That's what the drawing shows. The two waves are quite different between the atoms, but they agree at every atom. So for an electron in a crystal, ħk is conserved only up to steps of 2πħ/b, which is h/b.",
    "When the electron's ħk jumps by one of those steps, the crystal as a whole takes up the difference. The same thing happens when X-rays or neutrons bounce off a crystal. They can hand over whole steps and nothing in between, so only a few directions are possible, and they come out in sharp beams."),
  read("One axis left",
    "Something similar happens when you put an atom in a magnetic field that points straight up. You can still turn everything about the vertical, because the field looks the same from every side. So the angular momentum about that axis is conserved.",
    "If you tilt the atom, though, the energy in the field changes. So the angular momentum about a horizontal axis is not conserved. You've already seen this in the spin that swings around a field like a top. Its part along the field stays the same, while its part to the side keeps going around.",
    swings,
    "You get exactly as much conservation as you have symmetry."),
  read("Light that turns",
    "Now let's use all this on light. What's m for a photon? Suppose it's flying along z. It can be polarized along x or along y, the two directions at right angles to its flight. We'll take a mixture of the two, with amplitude 1/√2 for x and i/√2 for y.",
    "The i means that the arrow for y is a quarter turn counterclockwise from the arrow for x. But as time passes, the arrows turn clockwise, as e^(−iωt), so y is always a quarter of a period behind. In a strong beam of this light you can follow what that does to the electric field. At first the field points along x. A quarter of a period later the x part has dropped to zero and the y part is at its largest, so the field points along y. Then it points opposite to x, and then opposite to y. It goes around in a circle.",
    circular,
    "This is called right-handed circular light, or R. If you use −i instead of i, the field goes around the other way, and that's left-handed light, L. If the light is coming toward you, as in the drawing, the field of R goes around counterclockwise. Many optics books use the two names the other way around, so check before you compare."),
  work("Turn the axes under it",
    ["Is R one of our special states? To find out, we turn our axes by φ about z and work out the new amplitudes. Let x and y be the two old amplitudes, 1/√2 and i/√2, and x′ and y′ the amplitudes along the new axes.", parted], [
      ["x′ = x cos φ + y sin φ", "Amplitudes for polarization follow the same rule as the two parts of any arrow when you turn the axes. The new x axis leans toward the old y axis, so it gets a share of both.", point("x′", "x cos φ", "y sin φ")],
      ["x′ = (cos φ + i sin φ)/√2", "Now we put in the two old amplitudes."],
      ["x′ = e^(iφ)/√2", "The arrow of length 1 at the angle φ reaches cos φ across and sin φ up, and that's exactly what we have in the parentheses."],
      ["y′ = y cos φ − x sin φ = (i cos φ − sin φ)/√2", "We do the same for the new y axis. It leans away from the old x axis, which is where the minus sign comes from.", point("y′", "x", "y")],
      ["y′ = i (cos φ + i sin φ)/√2 = i e^(iφ)/√2", "If we pull an i out to the front, the same expression appears again, because i × i sin φ is −sin φ.", "Can you find the same expression in parentheses again?"],
    ], "Both new amplitudes are the old ones multiplied by the same factor, e^(iφ). So we still have R, and it is a special state."),
  read("Light has no middle",
    "Compare that factor with e^(imφ) and you see that R has m = +1. So an R photon carries the angular momentum ħ along its flight. In the same way, an L photon has m = −1.",
    "A spin-one atom has a third state in between, with m = 0, but a photon doesn't. Light can only be polarized in two directions, both at right angles to its flight, so it has only two states, and R and L use them up.",
    "Why can't an atom do without its middle state? You can always move along with the atom, so that it's at rest as far as you're concerned, and then no direction is special. Tilt your axis a little, and the state with m = +1 becomes a mixture that contains some m = 0, so that state has to exist. But you can't move along with a photon. Its direction of flight is always there, and no tilt will make it go away. Only things that travel at the speed of light can do without the middle."),
  read("Light can turn a disk",
    "So an R photon carries the angular momentum ħ, and it also carries the energy ħω. Here ω (omega) tells us how fast the field goes around, in radians per second. This is the same energy as h times the frequency, because ω is 2π times the frequency and ħ is h divided by 2π.",
    "Now let a black disk swallow the light. It takes up the angular momentum of every photon, so it has to start turning. How much angular momentum does it get? And does the old theory of light, which knows nothing about photons, give the same answer?"),
  work("Count it in two ways",
    ["We'll count photons first, and then we'll do it again with the electric field alone. Let W be the total energy the light delivers.", disk], [
      ["N = W/(ħω) photons", "Each photon delivers ħω, so we divide the total energy by that."],
      ["Angular momentum = N ħ = W/(ħω) × ħ", "Each photon also delivers one ħ, and they all turn the disk in the same direction."],
      ["Angular momentum = W/ω", "Planck's constant cancels! A result with no ħ in it ought to follow from the old theory as well, so let's see if it does.", "There's one ħ on top and one on the bottom. What's left?"],
      ["Old theory: torque = force × r", "The field goes around and drags an electron in the disk with it, on a circle of radius r. The torque, or twist, on the disk is the force along that circle times r.", point("force", "r", "electron")],
      ["Power = force × speed = force × r ω = torque × ω", "Power is the energy the field delivers each second. The electron goes around at the rate ω, so its speed is r times ω, and the force times r is the torque again.", point("force", "ω", "electron")],
      ["Energy = angular momentum × ω", "Torque is the angular momentum delivered each second. So in every second the energy is ω times the angular momentum, and that's true of the totals as well."],
    ], "That's W/ω again, once from counting photons and once from a field pushing on electrons."),
  read("The plate on a thread",
    "In 1936 Richard Beth actually measured this. He hung a small crystal plate from a very thin thread and sent circular light through it. The plate was made so that R light going in came out as L light.",
    onThread,
    "Each photon went in with +ħ and came out with −ħ. The total has to stay +ħ, so the plate must have picked up 2ħ from every photon. And it did turn, very slightly, by just the right amount."),
  number("A black disk swallows a 1 watt laser beam of R light with a wavelength of 600 nm. The twist on the disk is power ÷ ω, and ω is 3.14 × 10¹⁵ per second. How large is the twist, in units of 10⁻¹⁶ newton meters?", 3.185, "× 10⁻¹⁶ N m", "1 ÷ (3.14 × 10¹⁵).", "It's about 3.2 × 10⁻¹⁶ newton meters. The weight of a speck of dust at the end of a one-millimeter arm would twist the disk far more, so it's no wonder nobody had felt this before the 1930s.", 0.01),
  ask("A photon is polarized straight along x. What do you find if you measure its angular momentum along its flight?", 2, [["Zero, because its field does not go around", "Zero is the right average over many photons. But a single photon never gives zero, because it has no state with m = 0."], ["ħ, since every photon has spin one", "It could just as well be −ħ, because nothing in this state prefers one direction of turning over the other."], ["+ħ or −ħ, each half of the time", "Right. The state x is made of equal parts of R and L. If you turn your axes by φ, R gets the factor e^(iφ) and L gets e^(−iφ), so the amplitude to be polarized along the new x is half their sum, which is cos φ. Its square, cos² φ, is the old rule for a polarizing filter."]]),
  read("A particle that falls apart",
    "Conservation laws are even more useful when we don't know the forces. The particle Λ (lambda) is like a neutron, only heavier, and it was first seen in cosmic rays. It has no charge and spin one half. After about 2.6 × 10⁻¹⁰ seconds it breaks up, most often into a proton and a negative pion, a particle about seven times lighter than the proton. The proton has spin one half, and the pion has no spin.",
    "In which direction does the proton fly, compared with the spin of the Λ? You'd think we couldn't say anything without knowing the force that breaks it up. Let's see how far we can get without it."),
  read("Lined up from birth",
    "First we need Λ particles whose spins point in a known direction. If their spins pointed every which way, the protons would come out evenly in all directions, no matter what each single Λ was doing.",
    "But how do you line up something that's gone in less than a billionth of a second? You make it already lined up. When a pion hits a proton, a Λ and a K meson can come out, and neither the pion nor the K has any spin. Suppose the pion flies upward and the proton's spin is up. We'll look only at a Λ that flies off exactly along the pion's line. The K has to move along the same line, because there was no sideways momentum to begin with.",
    { kind: "pair", names: ["Before", "After"], left: birth(false), right: birth(true), alt: "Two pictures to compare, both with one upright dotted line. Before, a pion flies up the line toward a proton that stands on it, and the spin of the proton points up. After, a K and a Λ both fly up the same line. Their two arrows together are as long as that of the pion. The spin of the Λ carries a question mark." }),
  ask("Before, the only spin was the proton's, pointing up along the line of flight. Now a Λ and a K move along that same line. What is the spin of the Λ?", 0, [["Up, for certain", "Right. Things moving along a line aren't going around it, so their motion has no angular momentum about that line. The K has no spin, so the proton's +½ must now be in the Λ. And we didn't need to know anything about the force that did it."], ["Up or down, with equal chance", "With the Λ down, the angular momentum about the line would have changed from +½ to −½, and nothing else is there to make up the difference."], ["Nobody can know without the law of the force", "The force decides how often a Λ gets made. But the angular momentum about the line must come out the same for any force that has no favorite direction."]]),
  read("Straight along the spin",
    "Now let the Λ break up. Take one at rest with its spin up, and look first at protons that fly straight up while the pion flies straight down. Again all the motion is along the axis, so all the angular momentum about it must be in the spins. The pion has none, so the proton's spin has to be up. Let a be the amplitude for this.",
    "The proton could also fly straight down, and by the same argument its spin is up again. We'll call that amplitude b.",
    { kind: "pair", names: ["Proton flies up", "Proton flies down"], left: breaks(0, true, "amplitude a"), right: breaks(180, false, "amplitude b"), alt: "Two pictures to compare. In both a Λ with its spin up stands in the middle. On the left the proton flies straight up with its spin up, and the pion straight down. The amplitude is a. On the right the proton flies straight down, again with its spin up, and the pion straight up. The amplitude is b." },
    "Symmetry can't tell us what a and b are, because how readily the Λ breaks up each way depends on the force. But once we have those two numbers, symmetry tells us everything else."),
  read("At any angle",
    "What about a proton that flies off at some angle θ (theta) from the spin? The trick is to tilt our axis so that it points along the proton's flight. Along that new axis the Λ is no longer simply up. From the lesson on spin one half, its amplitude to be up along it is cos(θ/2), and its amplitude to be down has the size sin(θ/2). We can ignore the sign of the second one, because we're going to square it.",
    { kind: "pair", names: ["Spin forward", "Spin backward"], left: breaks(50, true, "a cos(θ/2)"), right: breaks(50, false, "b sin(θ/2)"), alt: "Two pictures to compare. In both a Λ stands in the middle with its spin straight up. The proton flies off at the angle θ from the vertical line, and the pion the opposite way. On the left the spin of the proton points forward, along its flight, and the amplitude is a times the cosine of half θ. On the right it points backward, against its flight, and the amplitude is b times the sine of half θ." },
    "If the Λ is up along the new axis, then the proton is flying along the spin, which we've already dealt with. The amplitude for that is a, and the proton's spin points forward, along its flight. So this case has the amplitude a cos(θ/2).",
    "If the Λ is down along the new axis, the proton is flying against the spin. That's the case with amplitude b, and the proton's spin points backward. So this one has the amplitude b sin(θ/2), again apart from the sign.",
    "Should we add the amplitudes or the chances? You could tell the two cases apart by checking whether the proton's spin points forward or backward, so we add the chances:",
    "P(θ) = |a|² cos²(θ/2) + |b|² sin²(θ/2)"),
  work("Sort it by cos θ",
    ["This result is even simpler than it looks. To see it, we need to get rid of the half angles."], [
      ["cos²(θ/2) = (1 + cos θ)/2 and sin²(θ/2) = (1 − cos θ)/2", "We worked out these two rules in the lesson on spin one half. You can check them at 90°, where cos² 45° is ½ and cos 90° is 0."],
      ["P(θ) = |a|² (1 + cos θ)/2 + |b|² (1 − cos θ)/2", "We put them into P(θ), and now we can separate the parts with and without cos θ."],
      ["The part without cos θ: ½ (|a|² + |b|²)", "The 1 in each set of parentheses gives half of |a|² and half of |b|²."],
      ["The part with it: ½ (|a|² − |b|²) cos θ", "The minus sign comes from the second set of parentheses.", "And what's in front of cos θ?"],
      ["|a|² + |b|² = 1 and |a|² − |b|² = α", "We only want to compare directions, so we can choose the sum to be 1. Then |a|² and |b|² are the shares of the two cases, and we'll call their difference α (alpha)."],
      ["P(θ) = ½ (1 + α cos θ)", "Now we put the two parts back together."],
    ], "So however complicated the force is, the protons can only come out as an even spread plus a piece that goes as cos θ. The force gets to choose just one number, α. With α = 0 the spread is even, and with α = 1 no proton would ever fly straight against the spin."),
  graph("Fit the measurement", "Here's our rule for the protons from the Λ, next to what was measured. The scale is chosen so that an even spread is 1 everywhere. Change the share |a|² until your curve lies on top of the measured one.", "lambdadecay", "At 50 percent the protons come out evenly. To match the measured curve you need about 87.5 percent, which makes α = 0.875 − 0.125, or about 0.75. So if all the Λ particles have their spins lined up, seven times as many protons fly along the spin as against it. Even a simple number like this can be wrong for a long time. For about forty years the books said 0.64, until an experiment in Beijing found about 0.75 in 2019, and later work agrees that the old value was too low."),
  number("Take |a|² = 0.875 and |b|² = 0.125. For θ = 60°, cos² 30° is 0.75 and sin² 30° is 0.25. What is P(60°)?", 0.6875, "", "P = |a|² cos²(θ/2) + |b|² sin²(θ/2).", "0.875 × 0.75 + 0.125 × 0.25 = 0.6563 + 0.0313 = 0.6875. An even spread would give 0.5, so this is 1.375 times as much, which you can also read off the graph."),
  ask("Put a mirror flat on the floor under the Λ. In the mirror, a spin that points up still points up, because the rotation looks the same. But a proton that flies up now flies down. If the decay respected the mirror, what would you count?", 1, [["Only protons that fly sideways", "Protons could still fly up or down. There would just have to be as many going up as going down."], ["As many protons along the spin as against it", "Right. Then |a|² = |b|² and α = 0. But we just found α to be about 0.75, so the weak force, which breaks up the Λ, doesn't respect the mirror. This was seen in 1957, soon after the same discovery had been made with cobalt nuclei."], ["Seven times as many along the spin as against it", "That's what we actually measure. In the mirror image there would be seven times as many against the spin, and that never happens."]]),
  read("What cannot happen",
    "We got a lot out of the Λ without knowing its force. You can often go further and say that something can't happen at all.",
    "Suppose something at rest breaks into two pieces. Its momentum was zero, so the pieces have to fly off back to back with equal momentum. The total energy is fixed too. If you gave the pieces more momentum, both would have more energy, and if you gave them less, both would have less, so only one momentum gives the right total. That means each piece comes out with the same energy every time.",
    { kind: "pair", names: ["Two pieces", "Three pieces"], left: pieces([[0, 2], [0, -2]]), right: pieces([[0.3, 2.1], [1.5, -1.2], [-1.8, -0.9]]), alt: "Two pictures to compare, with arrows for the momentum of each piece. Two pieces fly off back to back, and their arrows are equally long. Three pieces fly off in three directions with arrows of different lengths, which add up to zero." },
    "This once led to a famous puzzle. When a neutron in a nucleus turned into a proton and an electron, the electrons came out with all sorts of energies. Two pieces can't do that, but three can, because they can share the energy in many ways. So in 1930 Wolfgang Pauli proposed that there was a third piece nobody had seen. It's called the neutrino, and it was finally caught in 1956."),
  read("Spin forbids too",
    "Spin rules things out as well. A Λ can't break into two pions, for example. It has spin one half, so its m is ½ or −½ about any axis. Two pions have no spin, and when they move around each other they can only have a whole number for m, because that motion is a wave that has to fit when it comes around. You can't make a half out of whole numbers."),
  ask("A particle at rest breaks into two. One flies north. What does the other do?", 1, [["It can fly off in any direction", "The momentum was zero before, so it has to add up to zero afterward too."], ["It flies south with equal momentum", "Right. And that holds for any force that is the same everywhere, whether we know it or not."], ["It stays where the particle was", "Then the total momentum would point north, and before the breakup it was zero."]]),
  number("A neutral pion at rest has 135 MeV of energy (a unit used for particles). It turns into two photons. How much energy does each have, in MeV?", 67.5, "MeV", "The photons have equal and opposite momentum. For light, energy is proportional to momentum.", "The momentum of light is its energy ÷ c, so equal momentum means equal energy. Each photon gets 135 ÷ 2 = 67.5 MeV."),
  read("The toolbox",
    "Before we go on, let's collect what we know about turns, because we'll need all of it in the next lesson. There are two tools, one for turning about the axis that m refers to and one for tilting that axis.",
    "Turning about the axis is the easy one. If you turn your axes by φ, each amplitude gets multiplied by e^(imφ), and the states don't mix. That works for everything. For spin one half, m is ½ or −½. For spin one it's 1, 0 or −1, and for a photon along its flight it's only 1 or −1."),
  read("The second tool: a tilt",
    "If you tilt the axis by θ, the states do mix, and each old state becomes a combination of the new ones. We worked out the amplitudes in “Sorting atoms” and “Spin one half”. The table in the drawing is the one for spin one, with a row for each old state.",
    tilts,
    "For spin one half: up has the amplitudes cos(θ/2) for up and −sin(θ/2) for down, and down has sin(θ/2) for up and cos(θ/2) for down.",
    "For spin one, always in the order up, middle, down: up has (1 + cos θ)/2, −sin θ/√2 and (1 − cos θ)/2.",
    "The middle has sin θ/√2, cos θ and −sin θ/√2.",
    "Down has (1 − cos θ)/2, sin θ/√2 and (1 + cos θ)/2.",
    "You don't have to memorize these, and it's easy to check that a row is right. The atom must be found in one of the three states, so the squares have to add up to 1. For the colored row, ½ sin² θ + cos² θ + ½ sin² θ = 1."),
  read("What a tilt never does",
    "With those two tools you can make any turn at all: turn about the axis, tilt it, and turn again. And however you do it, you never leave the family. A spin one is still a spin one, with its three states.",
    "Waiting can't take you out of the family either. Suppose something that follows the tilt table for spin one turned into a spin two while you waited. Then it would follow a different table afterward, and tilting before the wait would give a different result from tilting after it. If the laws have no favorite direction, that can't happen. So the size of the spin, j, is conserved too, and not only its part m along some axis."),
  read("And the deepest why",
    "So why are energy and momentum conserved? Because the laws are the same everywhere and at all times. Once you accept that, quantum mechanics leaves no other possibility.",
    "But why are the laws the same everywhere and at all times? Nobody knows. That's simply how we've found the world to be, every time we've checked."),
], ["Q is a symmetry if doing it before a wait gives the same result as doing it after: Q U = U Q.", "If Q only multiplies a state by a number s, the state keeps that number forever. That is a conservation law.", "Reflections give parity, +1 or −1. Turns give e^(imφ), with the angular momentum mħ.", "If the laws are the same everywhere, momentum is conserved. If they are the same at all times, energy is.", "Circular photons carry +ħ or −ħ along their flight. There is no photon with m = 0.", "The protons from a Λ of spin one half must come out as ½(1 + α cos θ). The measured α is about 0.75, so the weak force does not respect the mirror.", "Conservation laws tell you what cannot happen, even when you don't know the forces."]);

import type { Of, Part, Tone } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

/*
 * The sketches of this lesson. Up is blue and down is gold, also for the two amplitudes C₊ and C₋. A tilt is purple, the electron and its state are orange.
 */
type At = [x: number, y: number];
type Free = Of<"free">;
const box = (x0: number, y0: number, x1: number, y1: number): At[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** A place so far from the start in a direction, in degrees from the right and against the clock. */
const polar = (long: number, angle: number): At => [long * Math.cos((angle * Math.PI) / 180), long * Math.sin((angle * Math.PI) / 180)];

/** The turning about a line for both kinds of spin, one unit of ħ two steps high. */
const rungs: Free = { kind: "free", shows: "Rungs for the turning about a line", alt: "Two ladders side by side. The one for spin one has rungs at +1, 0 and −1. The one for spin one half has only two, at +½ and −½, and nothing at 0. In both ladders a double arrow from one rung to the next is one step long.", parts: [
  { line: [[2.1, 0], [5.6, 0]], dash: true, tone: "quiet", name: "middle" },
  ...([[0, 1, "+1"], [0, 0, "0"], [0, -1, "−1"], [4.2, 0.5, "+½"], [4.2, -0.5, "−½"]] as const).flatMap(([x, y, text]): Part[] => [{ line: [[x - 0.9, 2 * y], [x + 0.9, 2 * y]], weight: "thick", tone: x ? "orange" : "blue", name: x ? "half" : "one" }, { text, at: [x + 1.4, 2 * y], name: x ? "half" : "one" }]),
  { arrow: [[0, 0.12], [0, 1.88]], both: true, weight: "thin", tone: "purple", name: "step" }, { arrow: [[0, -1.88], [0, -0.12]], both: true, weight: "thin", tone: "purple", name: "step" }, { arrow: [[4.2, -0.88], [4.2, 0.88]], both: true, weight: "thin", tone: "purple", name: "step" },
  { text: "spin one", at: [0.2, -2.75], name: "one" }, { text: "spin one half", at: [4.4, -2.75], name: "half" }, { text: "one step", at: [2.85, 0.42], tone: "purple", name: "step" },
] };

/** A state as a ball with its name in it, and the arrow from one to the next. */
const state = (at: At, label: string, tone: Tone, name: string): Part => ({ thing: "ball", at, size: 1.3, tone, label, side: "in", name, plain: /^[a-z]/.test(label) });
const leg = (a: At, b: At, tone: Tone, name: string, label?: string, side?: "above" | "below"): Part => {
  const t = 0.78 / Math.hypot(b[0] - a[0], b[1] - a[1]), at = (k: number): At => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  return { arrow: [at(t), at(1 - t)], tone, name, ...(label && { label, side }) };
};
/** The even mixture goes through T: two ways lead to up in T, and two to down. */
const evenMixture: Free = { kind: "free", shows: "The even mixture on its way into T", alt: "Two arrows, each marked 1/√2, lead into +S and −S. From +S one arrow, cos g, goes to +T and one, −sin g, to −T. From −S one arrow, p, goes to +T and one, q, to −T.", parts: [
  { arrow: [[-2.6, 1.8], [-0.78, 1.8]], tone: "blue", label: "1/√2", side: "above", name: "in" }, { arrow: [[-2.6, -1.8], [-0.78, -1.8]], tone: "gold", label: "1/√2", side: "below", name: "in" },
  state([0, 1.8], "+S", "blue", "S"), state([0, -1.8], "−S", "gold", "S"), state([5, 1.8], "+T", "purple", "up"), state([5, -1.8], "−T", "purple", "down"),
  leg([0, 1.8], [5, 1.8], "blue", "up", "cos g", "above"), leg([0, 1.8], [5, -1.8], "blue", "down"), leg([0, -1.8], [5, 1.8], "gold", "up"), leg([0, -1.8], [5, -1.8], "gold", "down", "q", "below"),
  { text: "−sin g", at: [4.35, -0.5], tone: "blue", name: "down" }, { text: "p", at: [3.75, 0.45], tone: "gold", name: "up" },
] };
/** Two tilts of 10°: an electron that is up at the start and at the end was up or down in between. */
const twoTilts: Free = { kind: "free", shows: "Two ways from up to up over two tilts", alt: "An electron is up at the start and up at the end, with a tilt of 10° and then 10° more. The upper way goes over up in between, with cos g and cos g on its two arrows. The lower way goes over down, with −sin g and then sin g.", parts: [
  state([0, 0], "up", "blue", "ends"), state([3.5, 1.5], "up", "blue", "stays"), state([3.5, -1.5], "down", "gold", "back"), state([7, 0], "up", "blue", "ends"),
  leg([0, 0], [3.5, 1.5], "blue", "stays", "cos g", "above"), leg([3.5, 1.5], [7, 0], "blue", "stays", "cos g", "above"), leg([0, 0], [3.5, -1.5], "gold", "back", "−sin g", "below"), leg([3.5, -1.5], [7, 0], "gold", "back", "sin g", "below"),
  { text: "tilt 10°", at: [1.3, -2.75], tone: "purple", name: "tilts" }, { text: "10° more", at: [5.7, -2.75], tone: "purple", name: "tilts" },
] };

/** What the world would be like if 60° were enough. Down along a line is the arrow the other way on this line. */
const tooSoon: Free = { kind: "free", shows: "Three lines through one place", alt: "Three lines through one place: one upright, one that leans by 60° to the right and one that leans by 60° to the left. A blue arrow points up. An orange arrow, down along the right line, points to the lower left. A green arrow, down along the left line, points to the lower right. The two arrows point in different directions.", points: { O: [0, 0], U: [0, 2], R: polar(2.6, 30), L: polar(2.6, 150), DR: polar(2.6, 210), DL: polar(2.6, 330) }, parts: [
  { line: "O R", dash: true, tone: "orange", name: "right" }, { line: "O L", dash: true, tone: "green", name: "left" }, { line: "O DR", dash: true, tone: "orange", name: "right" }, { line: "O DL", dash: true, tone: "green", name: "left" },
  { angle: "U O R", label: "60°", tone: "orange", name: "right" }, { angle: "U O L", label: "60°", tone: "green", name: "left" }, { arrow: "O U", label: "up", side: "above", tone: "blue", name: "up" },
  { arrow: ["O", polar(2.2, 210)], tone: "orange", name: "down right" }, { arrow: ["O", polar(2.2, 330)], tone: "green", name: "down left" },
  { text: "down along\nthe right line", at: [-2.1, -2], tone: "orange", name: "down right" }, { text: "down along\nthe left line", at: [2.1, -2], tone: "green", name: "down left" },
] };

/** Up and down as directions in the room, and as the two lines on which a state is drawn. */
const inSpace: Free = { kind: "free", shows: "Two arrows that point opposite ways", points: { O: [0, 0], U: [0, 1.7], D: [0, -1.7] }, parts: [
  { arrow: "O U", label: "up", side: "above", tone: "blue", name: "up" }, { arrow: "O D", label: "down", side: "below", tone: "gold", name: "down" }, { angle: "U O D", is: 180, tone: "purple", name: "angle" }, { text: "180°", at: [-1.35, 0], tone: "purple", name: "angle" },
] };
const onPaper: Free = { kind: "free", shows: "Two lines at a right angle, with a state as an arrow", points: { O: [0, 0], X: [2.6, 0], Y: [0, 2.6], S: polar(2.3, 35), A: [polar(2.3, 35)[0], 0], B: [0, polar(2.3, 35)[1]] }, parts: [
  { arrow: "O X", label: "up", side: "right", tone: "blue", name: "up" }, { arrow: "O Y", label: "down", side: "above", tone: "gold", name: "down" }, { angle: "X O Y", tone: "purple", name: "angle" },
  { line: "A S", dash: true, tone: "quiet", name: "parts" }, { line: "B S", dash: true, tone: "quiet", name: "parts" }, { arrow: "O S", tone: "orange", name: "state" }, { text: "C₊", at: [polar(2.3, 35)[0], -0.36], tone: "blue", name: "parts" }, { text: "C₋", at: [-0.42, polar(2.3, 35)[1]], tone: "gold", name: "parts" },
] };

/** The state with C₊ = C₋ = 0.707 on this paper, five units long, and the two lines of T, turned by half of 60°. */
const U = (long: number) => polar(5 * long, 30), V = (long: number) => polar(5 * long, 120);
const onBothLines: Free = { kind: "free", shows: "A state on the lines of S and on those of T", alt: "On paper two gray lines at a right angle, up in S to the right and down in S upward. The orange state lies halfway between them. Two purple lines, up in T and down in T, are turned by 30° against the gray ones. Along up in T lie a blue arrow of 0.612 and then a gold one of 0.354, and they end where the state's part on this line ends. The part along down in T is 0.259.", points: { O: [0, 0], S: polar(5, 45) }, parts: [
  { arrow: ["O", [5.7, 0]], weight: "thin", tone: "quiet", label: "up in S", side: "below", name: "S" }, { arrow: ["O", [0, 4.7]], weight: "thin", tone: "quiet", name: "S" }, { text: "down in S", at: [0.75, 5.1], tone: "quiet", name: "S" },
  { arrow: ["O", U(1.22)], weight: "thin", tone: "purple", name: "T" }, { text: "up in T", at: [6.15, 3.5], tone: "purple", name: "T" }, { arrow: ["O", V(0.75)], weight: "thin", tone: "purple", name: "T" }, { text: "down in T", at: [-2.6, 3.7], tone: "purple", name: "T" },
  { arc: "O", r: 5.2, from: 0, to: 30, tone: "purple", label: "30°", side: "right", name: "angle" }, { line: ["S", U(0.966)], dash: true, tone: "orange", name: "part up" }, { line: ["S", V(0.259)], dash: true, tone: "orange", name: "part down" }, { arrow: "O S", tone: "orange", weight: "thick", name: "state" },
  { arrow: ["O", U(0.612)], tone: "blue", label: "0.612", side: "below", name: "parts" }, { arrow: [U(0.612), U(0.966)], tone: "gold", label: "0.354", side: "below", name: "parts" }, { arrow: ["O", V(0.259)], tone: "green", label: "0.259", side: "left", name: "check" },
] };

/** One more or less common turn: the angle between the two amplitudes stays. */
const amplitudesAt = (plus: number, minus: number): Free => ({ kind: "free", shows: `Two arrows of the same length, C₊ turned by ${plus} degrees and C₋ by ${minus} degrees`.replace("-", "minus "), points: { O: [0, 0], P: polar(2.2, plus), M: polar(2.2, minus) }, parts: [
  { line: [[0, 0], [2.7, 0]], dash: true, tone: "quiet", name: "ahead" }, { arrow: "O P", tone: "blue", label: "C₊", side: "above", name: "plus" }, { arrow: "O M", tone: "gold", label: "C₋", side: "below", name: "minus" }, { angle: "P O M", label: "40°", tone: "purple", out: 1.4, name: "angle" },
] });

/** The machine from above at every half turn, and under it the two amplitudes, which turn half as far, one each way. */
const halfAsFast: Free = { kind: "free", shows: "Arrows after 0, 180, 360, 540 and 720 degrees", alt: "A table of arrows. In the first row, for the machine seen from above, the arrow points right at 0°, left at 180°, right at 360°, left at 540° and right at 720°. In the row for C₊ it points right, up, left, down and right. In the row for C₋ it points right, down, left, up and right. At 360° the machine is back, and both amplitudes point the opposite way. At 720° all three are back.", parts: [
  { line: box(2 * 1.6 - 0.72, -3.6, 2 * 1.6 + 0.72, 1.35), closed: true, fill: true, tone: "purple", weight: "none", name: "once" },
  ...[0, 180, 360, 540, 720].flatMap((turn, i): Part[] => {
    const x = i * 1.6, spin = (y: number, angle: number, tone: Tone, name: string): Part => { const [a, b] = polar(0.5, angle); return { arrow: [[x - a, y - b], [x + a, y + b]], tone, name }; };
    return [{ text: `${turn}°`, at: [x, 1], small: true, tone: "purple", name: "turns" }, { circle: [x, 0], r: 0.62, tone: "quiet", weight: "thin", name: "machine" }, spin(0, turn, "ink", "machine"), spin(-1.6, turn / 2, "blue", "plus"), spin(-2.9, -turn / 2, "gold", "minus")];
  }),
  { text: "machine", at: [-1.7, 0], small: true, name: "machine" }, { text: "C₊", at: [-1.4, -1.6], tone: "blue", name: "plus" }, { text: "C₋", at: [-1.4, -2.9], tone: "gold", name: "minus" },
] };

/** A beam of neutrons in two halves, and the two arrows of ½ that they bring to the counter. */
const twoHalves = (turned: boolean): Free => ({ kind: "free", shows: "A beam in two halves that meet again at a counter", parts: [
  { line: [[-2.5, 0], [-1.6, 0]], weight: "thick", name: "beam" }, { arrow: [[-1.6, 0], [-0.9, 1], [0.9, 1], [1.6, 0]], tone: "blue", name: "upper" }, { arrow: [[-1.6, 0], [-0.9, -1], [0.9, -1], [1.6, 0]], tone: "gold", name: "lower" }, { thing: "detector", at: [1.75, 0], size: 0.9, name: "counter" },
  ...(turned ? ([{ line: box(-0.62, 0.62, 0.62, 1.38), closed: true, fill: true, tone: "purple", name: "field" }, { text: "360°", at: [0, 1.76], tone: "purple", name: "field" }, { arrow: [[-0.5, -2.1], [0.5, -2.1]], tone: "gold", name: "sum" }, { arrow: [[0.5, -2.5], [-0.5, -2.5]], tone: "blue", name: "sum" }] as Part[])
    : ([{ arrow: [[-1, -2.3], [0, -2.3]], tone: "blue", name: "sum" }, { arrow: [[0, -2.3], [1, -2.3]], tone: "gold", name: "sum" }] as Part[])),
  { text: turned ? "½ − ½ = 0" : "½ + ½ = 1", at: [0, -3.1], name: "sum" },
] });

/** Two electrons change places on a level circle, both with their spin up. */
const swapped: Free = { kind: "free", shows: "Two electrons on a level circle around a vertical line", alt: "Two electrons, one on the left and one on the right of a dotted vertical line. From each an arrow points up, its spin. Two bows on a level circle show the half turn: the blue one goes from the right around the back to the left, the gold one from the left around the front to the right.", view: { turn: 0, lift: 30 }, parts: [
  { line: [[0, 0, -0.7], [0, 0, 2]], dash: true, tone: "quiet", name: "axis" }, { arc: [0, 0, 0], r: 2.2, from: 14, to: 164, around: [0, 0, 1], tip: true, tone: "blue", name: "turn" }, { arc: [0, 0, 0], r: 2.2, from: 194, to: 344, around: [0, 0, 1], tip: true, tone: "gold", name: "turn" },
  ...([[2.2, "blue"], [-2.2, "gold"]] as const).flatMap(([x, tone]): Part[] => [{ thing: "ball", at: [x, 0, 0], size: 0.62, tone, name: "electrons" }, { arrow: [[x, 0, 0.4], [x, 0, 1.7]], tone: "orange", name: "spins", ...(x > 0 && { label: "up", side: "above" as const }) }]),
  { text: "half a turn", at: [0, 0, 2.35], tone: "quiet", name: "axis" },
] };

/** A direction in the room. x is to the right, y away from us along the line of flight, z up. */
type In3D = [x: number, y: number, z: number];
const toward = (long: number, tilt: number, swing: number): In3D => { const [up, out] = polar(long, tilt), [x, y] = polar(out, swing); return [x, y, up]; };
const ROOM = { turn: 35, lift: 32 }, AXES: Part[] = [["up", [0, 0, 2.5], "above"], ["x", [2.6, 0, 0], "right"], ["y", [0, 2.2, 0], "right"]].map(([label, tip, side]): Part => ({ arrow: [[0, 0, 0], tip as In3D], weight: "thin", tone: "quiet", label: label as string, side: side as "above", name: "axes" }));
const direction: Free = { kind: "free", shows: "A direction in space", alt: "Three thin lines from one place: up, x to the right and y away from us. An orange arrow, the direction of the electron, leans from the upright line by the angle θ. Below it a dotted line on the floor is swung by the angle φ from x toward y.", view: ROOM, points: { O: [0, 0, 0], Z: [0, 0, 2.5], X: [2.6, 0, 0], P: toward(2.8, 38, 42), F: [toward(2.8, 38, 42)[0], toward(2.8, 38, 42)[1], 0] }, parts: [
  ...AXES, { line: "O F", dash: true, tone: "blue", name: "swing" }, { line: "F P", dash: true, tone: "quiet", name: "swing" }, { angle: "X O F", label: "φ", tone: "blue", out: 1.6, name: "swing" }, { angle: "Z O P", label: "θ", tone: "purple", out: 1.3, name: "tilt" }, { arrow: "O P", tone: "orange", weight: "thick", name: "electron" },
] };

/** Three directions in the flat plane, seen from above, each with its two amplitudes. C₊ is laid to the right each time. */
const flatPlane: Free = { kind: "free", shows: "Three directions in the horizontal plane with their two amplitudes", alt: "The horizontal plane seen from above, with three thin arrows from one place: x to the right, the opposite of x to the left, and y upward. At the end of each stand the two amplitudes, C₊ in blue, which always points right, and C₋ in gold. At x the gold one points right too, at the opposite of x it points left, and at y it points up, a quarter turn from the blue one.", parts: [
  ...([["x", [1.7, 0], [2.75, -0.7]], ["opposite of x", [-1.7, 0], [-3.1, -0.6]], ["y", [0, 1.5], [0.35, 0.8]]] as const).flatMap(([label, [x, y], [a, b]]): Part[] => [{ arrow: [[0, 0], [x, y]], weight: "thin", tone: "quiet", name: label }, { text: label, at: [a, b], tone: "quiet", name: label }]),
  { arrow: [[2.2, 0.17], [3.3, 0.17]], tone: "blue", name: "x" }, { arrow: [[2.2, -0.17], [3.3, -0.17]], tone: "gold", name: "x" }, { arrow: [[-3.2, 0], [-2.1, 0]], tone: "blue", name: "opposite of x" }, { arrow: [[-3.2, 0], [-4.3, 0]], tone: "gold", name: "opposite of x" },
  { arrow: [[0, 2], [1.1, 2]], tone: "blue", label: "C₊", side: "right", name: "y" }, { arrow: [[0, 2], [0, 3.1]], tone: "gold", label: "C₋", side: "above", name: "y" },
] };

/** Swing, tilt, swing: the three angles of any position. The last turn goes around the new up. */
const threeTurns: Free = { kind: "free", shows: "Three turns one after the other", alt: "A blue bow on the floor, β, swings from x toward y around the vertical line. A purple angle, θ, leads from up down to a new line that leans to this side. A gold bow, γ, goes around this new line, the new up.", view: ROOM, points: { O: [0, 0, 0], Z: [0, 0, 2.5], P: toward(2.8, 38, 42) }, parts: [
  ...AXES.slice(0, 2), { line: [[0, 0, 0], toward(2.1, 90, 42)], dash: true, tone: "blue", name: "beta" }, { arc: [0, 0, 0], r: 1.5, from: 0, to: 42, around: [0, 0, 1], tip: true, tone: "blue", label: "β", side: "right", name: "beta" },
  { angle: "Z O P", label: "θ", tone: "purple", out: 1.3, name: "theta" }, { arrow: "O P", tone: "orange", name: "new up" }, { text: "new up", at: toward(3.15, 38, 42), tone: "orange", name: "new up" }, { arc: toward(2, 38, 42), r: 0.62, from: 130, to: 430, around: toward(1, 38, 42), tip: true, tone: "gold", name: "gamma" }, { text: "γ", at: [1.58, 1.11, 1.6], tone: "gold", name: "gamma" },
] };

/** The ways of C₊ and C₋ through a swing, a tilt and a second swing. A swing turns an arrow by the angle that stands there, a tilt multiplies it by a number. */
const threeSteps: Free = { kind: "free", shows: "The ways of C₊ and C₋ through a swing, a tilt and a second swing", alt: "Two lanes from left to right, up above and down below. In the swing β the blue arrow of C₊ is turned by β/2 and the gold arrow of C₋ by −β/2. In the tilt, a box in the middle, C₊ goes on to up with cos and to down with −sin, and C₋ goes to up with sin and to down with cos, all of θ/2. In the swing γ all that is up is turned by γ/2, and all that is down by −γ/2.", parts: [
  { line: box(2.1, -2.7, 6.9, 2.7), closed: true, fill: true, tone: "purple", weight: "none", name: "tilt" },
  ...([[[0, 1.8], [2, 1.8], "blue", "plus in"], [[0, -1.8], [2, -1.8], "gold", "minus in"], [[7, 1.8], [9, 1.8], "ink", "up out"], [[7, -1.8], [9, -1.8], "ink", "down out"], [[2.2, 1.8], [6.8, 1.8], "blue", "to up"], [[2.2, -1.8], [6.8, -1.8], "gold", "to down"], [[2.2, -1.62], [6.8, 1.62], "gold", "to up"], [[2.2, 1.62], [6.8, -1.62], "blue", "to down"]] as const).map(([from, to, tone, name]): Part => ({ arrow: [[...from], [...to]], tone, name })),
  ...([["β/2", 0.9, 2.3, "blue", "plus in"], ["−β/2", 0.9, -2.35, "gold", "minus in"], ["γ/2", 7.9, 2.3, "ink", "up out"], ["−γ/2", 7.9, -2.35, "ink", "down out"], ["cos", 4.4, 2.25, "blue", "to up"], ["cos", 4.4, -2.25, "gold", "to down"], ["sin", 6.2, 0.45, "gold", "to up"], ["−sin", 6.22, -0.4, "blue", "to down"], ["C₊", -0.5, 1.8, "blue", "plus in"], ["C₋", -0.5, -1.8, "gold", "minus in"], ["up", 9.6, 1.8, "ink", "up out"], ["down", 9.85, -1.8, "ink", "down out"], ["swing β", 0.9, 3.25, "ink", "names"], ["tilt θ", 4.5, 3.25, "ink", "names"], ["swing γ", 8, 3.25, "ink", "names"]] as const).map(([text, x, y, tone, name]): Part => ({ text, at: [x, y], tone, name })),
] };

/** A tilt toward x as a wheel with the axle y, and the swing that brings the axle to x. */
const wheelOfTilt: Free = { kind: "free", shows: "A wheel in the plane of up and x, with its axle along y", alt: "A flat wheel stands in the plane of up and x. A bow with an arrowhead leads along its rim from up over to x, the tilt. Its axle, an orange arrow, points along y, away from us, dotted where the wheel hides it. A blue bow on the floor, β, leads from y a quarter turn back to x.", view: { turn: 30, lift: 26 }, parts: [
  { circle: [0, 0, 0], r: 1.7, around: [0, 1, 0], fill: true, tone: "gold", weight: "thin", name: "wheel" }, { arrow: [[0, 0, 0], [0, 0, 2.5]], weight: "thin", tone: "quiet", label: "up", side: "above", name: "axes" }, { arrow: [[0, 0, 0], [3.1, 0, 0]], weight: "thin", tone: "quiet", label: "x", side: "right", name: "axes" },
  { line: [[0, -1.3, 0], [0, 0, 0]], tone: "orange", name: "axle" }, { line: [[0, 0, 0], [0, 2.1, 0]], dash: true, tone: "orange", name: "axle" }, { arrow: [[0, 2.1, 0], [0, 3.6, 0]], tone: "orange", name: "axle" }, { text: "y, the axle", at: [0, 4, 0.5], tone: "orange", name: "axle" }, { arc: [0, 0, 0], r: 1.5, from: 97, to: 172, around: [0, 1, 0], tip: true, tone: "purple", weight: "normal", name: "tilt" }, { text: "tilt", at: [0.37, 0.21, 0.8], tone: "purple", name: "tilt" },
  { arc: [0, 0, 0], r: 2.7, from: 85, to: 5, around: [0, 0, 1], tip: true, tone: "blue", label: "β", side: "right", name: "swing" },
] };

/** A half swing, a tilt with the unknown table a, b, c, d, and the half swing back, for each way through. */
const thereAndBack: Free = { kind: "free", shows: "The ways of up and down through a swing, a tilt and a swing back", alt: "Two lanes from left to right, up above and down below. In the first swing the up lane gets the factor i and the down lane −i. In the tilt, a box in the middle, a leads from up to up, d from down to down, b from down to up and c from up to down. In the swing back the up lane gets −i and the down lane i.", parts: [
  { line: box(2.1, -1.95, 5.5, 1.95), closed: true, fill: true, tone: "purple", weight: "none", name: "tilt" },
  { arrow: [[0, 1.2], [2, 1.2]], tone: "blue", label: "i", side: "above", name: "up in" }, { arrow: [[0, -1.2], [2, -1.2]], tone: "gold", label: "−i", side: "below", name: "down in" }, { arrow: [[5.6, 1.2], [7.6, 1.2]], tone: "blue", label: "−i", side: "above", name: "up out" }, { arrow: [[5.6, -1.2], [7.6, -1.2]], tone: "gold", label: "i", side: "below", name: "down out" },
  { arrow: [[2.2, 1.2], [5.4, 1.2]], label: "a", side: "above", name: "a" }, { arrow: [[2.2, -1.2], [5.4, -1.2]], label: "d", side: "below", name: "d" }, { arrow: [[2.2, -1.05], [5.4, 1.05]], name: "b" }, { arrow: [[2.2, 1.05], [5.4, -1.05]], name: "c" }, { text: "b", at: [2.65, -0.32], name: "b" }, { text: "c", at: [2.65, 0.35], name: "c" },
  ...([["swing", 1], ["tilt", 3.8], ["swing back", 6.6]] as const).map(([text, x]): Part => ({ text, at: [x, 2.45], name: "names" })), ...([["up", -0.55, 1.2], ["down", -0.75, -1.2]] as const).map(([text, x, y]): Part => ({ text, at: [x, y], name: `${text} in, ${text} out` })),
] };

/** Chances as areas: the lower side is the first electron, the left side the second. Drawn for a tilt of 60°, where up has 0.75. */
const twoElectrons: Free = { kind: "free", shows: "A square whose sides are divided into up and down", alt: "A square with the side 1. Its lower side stands for the first electron and its left side for the second. Each is divided into a long blue piece for up, 0.75, and a short gold piece for down, 0.25. So the square falls into four fields: a large one for both up, two narrow ones for one up and one down, and a small one in the corner for both down.", parts: [
  { line: box(0, 0, 4, 4), closed: true, dash: true, tone: "quiet", name: "all" }, { line: box(0, 0, 3, 3), closed: true, fill: true, tone: "blue", label: "both up", name: "both up" }, { line: box(0, 3, 3, 4), closed: true, fill: true, tone: "green", label: "one of each", name: "one each" }, { line: box(3, 0, 4, 3), closed: true, fill: true, tone: "green", name: "one each" }, { line: box(3, 3, 4, 4), closed: true, fill: true, tone: "gold", name: "both down" }, { text: "both\ndown", at: [3.5, 3.5], tone: "gold", small: true, name: "both down" },
  { line: [[0, -0.18], [2.95, -0.18]], weight: "thick", tone: "blue", label: "up", side: "below", name: "side up" }, { line: [[3.05, -0.18], [4, -0.18]], weight: "thick", tone: "gold", label: "down", side: "below", name: "side down" }, { line: [[-0.18, 0], [-0.18, 2.95]], weight: "thick", tone: "blue", label: "up", side: "left", name: "side up" }, { line: [[-0.18, 3.05], [-0.18, 4]], weight: "thick", tone: "gold", label: "down", side: "left", name: "side down" },
] };

export const LESSON = lesson("spin-half", "Spin one half", "What has to turn twice to get back to where it started?", "Ask an electron which way it points and it has only two answers. Find out where the half angles come from, why a turn of 360 degrees doesn't bring it back, and how two numbers can hold any direction in space.", 115, [
  read("The simplest thing there is",
    "In 1922, Otto Stern and Walther Gerlach sent a beam of silver atoms between the poles of a very uneven magnet. A silver atom has 47 electrons. Forty-six of them pair up and cancel each other's magnetism, so the whole atom acts like one tiny magnet, and that magnet belongs to the one electron left over.",
    "If the little magnet could point in any direction, the atoms would have landed in one wide smear. Instead they made two separate marks. Some atoms went up, some went down, and none ended up in between.",
    "It took a few years to understand what they'd seen. The electron has angular momentum of its own, which we call its spin. Measured along any line, in units of ħ, it's either +½ or −½, and that's where the name spin one half comes from. Remember that angular momentum along a line only changes in whole steps of ħ. Going from −½ to +½ already takes one whole step, so there's no room for a value in between, and two values make two beams.", rungs,
    "The drawing shows it next to the spin one from the last lesson. The steps are the same size on both ladders, but spin one has a rung at 0 and spin one half doesn't."),
  read("One question, two answers",
    "Whichever way you turn the machine, you always get two beams. That makes this the simplest quantum system there is, because a question with fewer than two possible answers wouldn't be a question. Systems like this are called qubits, and they're what quantum computers are built from.",
    "From now on I'll just say “electron,” although a real experiment uses a whole atom that carries one, like silver. A bare electron is charged, and the magnet pushes on that charge so strongly that you'd hardly notice the spin.",
    "In the last lesson I handed you a table of amplitudes for spin one and asked you to trust it. This time we'll work out the whole table ourselves. All we need are the rules for amplitudes and one more idea, that no direction in space is special. The laws are the same whether a machine stands upright, leans, or lies on its side."),
  graph("Turn the machine", "Prepare electrons that are “up,” then tilt the machine and measure them along another direction. Watch how the chance of getting “up” again changes.", "spinhalf", "At 90 degrees the chance is one half, and at 180 degrees the electron is certain to be down. In between, the chance is the square of the cosine of half the angle. Why half? That's what we want to find out."),
  ask("An electron is “up”. You measure it sideways, at 90 degrees. What do you find?", 1, [["Nothing, since it has no sideways spin", "You always get +½ or −½, whichever way the machine is turned. Even when it's lying on its side, it never finds zero."], ["Left or right, each half the time", "Right. And after that measurement, the electron isn't up anymore."], ["Always right", "Nothing about “up” prefers right over left. If the answer were always right, one direction would be special."]]),
  read("What we are looking for",
    "Say machine S stands upright. An electron has some amplitude C₊ to come out up in S and some amplitude C₋ to come out down. Those two numbers say everything there is to say about its spin, because up and down are the complete list of possible results. They're our base states, just as +S, 0S and −S were for spin one.",
    "Now take a second machine, T, that's turned some other way. The same electron has amplitudes C₊′ and C₋′ to come out up or down in T. (The little mark is read “prime.”) If we know the first pair of numbers, how do we get the second?",
    "An electron can reach up in T by way of up in S or by way of down in S. So we multiply along each way and add, exactly as we did in the last lesson:",
    "C₊′ = ⟨+T | +S⟩ C₊ + ⟨+T | −S⟩ C₋",
    "There's another line like it for C₋′, with −T in place of +T. That makes four brackets altogether, and once we've found them, we'll know what any electron will do in T."),
  read("What we know before we start",
    "We already know three things. The first is that the electron always comes out somewhere, so the two chances add to 1. That means |C₊|² + |C₋|² = 1, and the same goes for the primed pair.",
    "The second is that only the turn from S to T can matter. If we picked up the whole laboratory and turned all of it together, or set T a little farther along the beam, no chance would change. So the table for a tilt of 10° is the same no matter where the tilt starts.",
    "The third is that two turns in a row must do the same thing as the single turn that leaves the machine in the same position. If we go from S to T to U and add up the ways in between, we have to get the table for going straight from S to U.",
    "There's also something we're free to choose. Amplitudes are arrows, and if you turn C₊ and C₋ by the same angle, no chance changes, because every sum you make from them turns along and keeps its length. We'll use that freedom to make our tables as simple as possible."),
  read("One unknown angle",
    "Let's start with a tilt. Lean T to the right by an angle θ (theta) and send in an electron that's up in S. It has one amplitude to be up in T and one to be down, and their squares add to 1.",
    "In general, those amplitudes are arrows that could point any way. For tilts about one line, though, we can use our freedom to make all of them ordinary numbers, positive or negative, with no i. That isn't obvious, and I owe you a proof. It'll come near the end, when we have the tools for it.",
    "Two numbers whose squares add to 1 are the short sides of a right triangle whose long side is 1. That's Pythagoras. So if g is the angle in the corner, the two numbers are cos g and sin g, apart from their signs. We'll say that our electron has the amplitude cos g to be up in T and −sin g to be down. With a plus sign we'd be describing a tilt to the left.",
    { kind: "triangle", base: 0.8, high: 0.6, labels: { base: "cos g", high: "sin g", long: "1", angle: "g" } },
    "Now the whole problem has come down to one angle. We don't know how g depends on the tilt θ yet, but we do know where it starts. With no tilt, up has to stay up, so the amplitudes are 1 and 0, and g is 0."),
  work("And an electron that is down in S?", [
    "That's half of the table. For the other half, take an electron that's down in S, and call its amplitudes p for up in T and q for down in T. Again p² + q² = 1.",
    "It may look as if p and q could be anything beyond that. But the chances have to add to 1 for every mixture of up and down, and that turns out to be a strong demand. Let's try the even mixture, C₊ = C₋ = 1/√2. In the drawing, blue goes by way of up in S and gold by way of down.", evenMixture,
  ], [
    ["Up in T: (cos g + p)/√2", "There are two ways to get there. By S-up it's 1/√2 × cos g, by S-down it's 1/√2 × p, and we add them.", point("in", "S", "up")],
    ["Down in T: (q − sin g)/√2", "Two ways lead here as well, this time with −sin g and q.", point("in", "S", "down")],
    ["Up squared: (cos² g + 2 p cos g + p²)/2", "To get the chance, we square the amplitude. The √2 on the bottom becomes 2.", point("S", "up")],
    ["Down squared: (q² − 2 q sin g + sin² g)/2", "Down works the same way.", point("S", "down")],
    ["Together: 1 + p cos g − q sin g", "When we add the two chances, cos² g + sin² g makes 1 and so does p² + q², and half of that is 1. Only the two middle terms are left over.", "Add the two chances. Which squares combine to make 1?"],
    ["p cos g = q sin g", "The electron has to come out somewhere, so the total must be exactly 1. That can only happen if the two leftover terms cancel."],
  ], "So p and q aren't free after all. The angle g ties them down too."),
  read("Four numbers, one unknown",
    "The equation p cos g = q sin g says that p and q are in the same proportion as sin g and cos g. And since the squares add to 1 for both pairs, they have to be the same pair, unless both signs are flipped. If sin g = 0.6 and cos g = 0.8, for example, then p and q are either 0.6 and 0.8 or −0.6 and −0.8, and nothing else will fit.",
    "The case of no tilt tells us which it is. Down has to stay down then, so q must be +1 when g is 0. That gives p = sin g and q = cos g.",
    "Now we have all four entries of the table, with only one unknown in them:",
    "C₊′ = cos(g) C₊ + sin(g) C₋",
    "C₋′ = −sin(g) C₊ + cos(g) C₋",
    "These are the four brackets we were after: ⟨+T | +S⟩ is cos g, ⟨+T | −S⟩ is sin g, and so on. You may recognize the pattern from the lesson on vectors, where it told us how the two parts of an arrow change when you turn the map."),
  work("Tilt twice", [
    "We still have to find out which g belongs to which tilt θ. This is where two turns in a row come in handy, because tilting by 10° and then by 10° more has to do the same thing as one tilt of 20°.",
    "Start with an electron that's up. After both tilts it can be up again, and there are two ways for that to happen.", twoTilts,
  ], [
    ["It stays up twice: cos g × cos g", "Both tilts are 10°, so they have the same g. Each time, the amplitude for up to stay up is cos g.", point("ends", "stays")],
    ["Or it goes down and comes back: −sin g × sin g", "Going from up to down has the amplitude −sin g, and coming back from down to up has sin g.", point("ends", "back")],
    ["cos² g − sin² g", "Both ways lead to the same end, so we add their amplitudes.", point("stays", "back", "ends")],
    ["cos² g − sin² g = cos 2g", "In the lesson on algebra we found that cos(a + b) = cos a cos b − sin a sin b. Here a and b are both g.", "Do you remember the rule for cos(a + b)? Put g for both a and b."],
    ["The g of 20° is twice the g of 10°", "A single tilt of 20° has a g of its own, and the amplitude for staying up is the cosine of it. That has to agree with what we just found. (Other angles have the same cosine, but g starts at 0 and grows smoothly as we tilt, so for small tilts there's no doubt which one it is.)"],
    ["Any two tilts: cos g₁ cos g₂ − sin g₁ sin g₂ = cos(g₁ + g₂)", "Nothing here depended on the tilts being equal. Whenever you add two tilts, their g's add too."],
  ], "So g grows evenly with θ, and three times the tilt has three times the g. That means g is θ times some fixed number, and that number is all we still have to find."),
  ask("Suppose g were equal to the tilt θ itself. What would the rule say about a machine that is upside down, at θ = 180°?", 0, [["An electron that was up still comes out up", "Right. cos 180° is −1, and its square is 1. But the “up” of an upside-down machine is our down, so our electron really has to come out down. That means g can't be θ."], ["An electron that was up now comes out down", "That's what really happens, but it isn't what this rule says. cos² 180° is 1, not 0."], ["It comes out up or down, half the time each", "For that, cos² g would have to be one half, and that happens at 45°, not at 180°."]]),
  read("Half angles",
    "That upside-down machine is the clue we need. When you tilt by 180°, an electron that was up is certain to come out down, so cos g has to be zero there.",
    "The first angle whose cosine is zero is 90°. If g is 90° when θ is 180°, and g grows evenly, then g is half of θ all the way along. That's the orange line in the drawing.",
    "But there's a loophole. The cosine is also zero at 270° and at 450°. What if g grew faster and had already reached 270° by the time the machine was upside down? That's the blue line, and it would pass 90° much earlier, at a tilt of only 60°.",
    { kind: "curves", x: [0, 200], y: [0, 300], names: ["θ", "g"], curves: [{ of: "x / 2", tone: "orange", from: 0, to: 180, name: "half" }, { of: "1.5 x", label: "faster?", tone: "blue", from: 0, to: 180, name: "fast" }], marks: [{ x: 180, name: "half", drop: ["180°", "90°"] }, { x: 60, on: 1, name: "fast", drop: ["60°", ""] }, { x: 180, on: 1, name: "fast", drop: ["", "270°"] }], also: [{ text: "g = θ/2", at: [135, 34], tone: "orange", name: "half" }] },
    "We'd better make sure that can't happen."),
  work("Could it come sooner?", [
    "Let's suppose it did happen, and see where it gets us. If cos g were already zero at a tilt of 60°, an electron that's up would never come out up in a machine tilted by 60°.", tooSoon,
  ], [
    ["Up is surely down along the line 60° to the right", "If it can't come out up along that line, it has to come out down. That's the orange arrow.", point("up", "right", "+down right")],
    ["Up is surely down along the line 60° to the left", "No direction is special, so a tilt to the left has to work just like a tilt to the right. This is the green arrow.", point("up", "left", "+down left")],
    ["“Down to the right” = “up” = “down to the left”", "Once an electron is certain to be down along some line, there's nothing more to say about its spin. So all three would have to be names for the same state.", "What do these two facts together say about the state “up”?", point("down right", "up", "down left")],
    ["But a machine can tell them apart", "Take some electrons that are down along the right line and others that are down along the left line, and measure them all along the right line. The first group always comes out down. In the second group, some come out up, as we always see when the two lines are different. So these can't be the same state.", point("right", "left", "down right", "down left")],
    ["At 180° there is no such trouble", "Tilt by 180° to the right or to the left and the machine ends up along the same line, so there's nothing to contradict."],
  ], "The same thing goes wrong for any tilt short of 180°, because until then the right line and the left line are different. So cos g first reaches zero at 180°, and the loophole is closed."),
  read("The table for a tilt",
    "So g = θ/2, and here's the table we were looking for:",
    "C₊′ = cos(θ/2) C₊ + sin(θ/2) C₋",
    "C₋′ = −sin(θ/2) C₊ + cos(θ/2) C₋",
    "Let's try it where we already know the answer. With no tilt, cos 0° = 1 and sin 0° = 0, so nothing changes. At θ = 180° we need cos 90° = 0 and sin 90° = 1, so up and down trade places. At θ = 90° we need cos 45° = sin 45° = 0.707, and the square of that is one half, the even chance you saw on the graph.",
    "Notice that we never had to measure an angle to get this. We knew that there are two beams, that no direction is special, and that you can turn a machine upside down, and the whole curve followed from that."),
  read("Opposite, or at right angles?",
    "Is there a way to picture where the half comes from? In space, up and down are opposite, 180° apart. But as states, what matters is that they rule each other out: an electron that's up is never found down. The way to draw that is with two lines at a right angle, because an arrow along one of them has no part at all along the other.",
    "So take a sheet of paper and draw one line for “up in S” and another at a right angle to it for “down in S.” The state of the electron is an arrow of length 1, the orange one, and C₊ and C₋ are its parts along the two lines. This paper isn't space, so don't worry that the line for down happens to run up the page.",
    { kind: "pair", names: ["In space", "As states"], left: inSpace, right: onPaper, alt: "Two pictures to compare. In space the arrow for up and the arrow for down point opposite ways, 180° apart. As states up and down are two lines on paper at a right angle. The state is an orange arrow between them, and its parts along the two lines are C₊ and C₋." },
    "Turning the machine upside down changes up into down. That's half a turn in space, but on the paper it's only a quarter turn, from one line to the other. Every smaller tilt gets cut in half the same way.",
    "Light is different. Its two opposite polarizations, vertical and horizontal, really are 90° apart in space. That's why a filter turned by θ passes cos² θ of polarized light, with no half in it."),
  graph("The amplitudes themselves", "These are the amplitudes before we square them, for an electron that starts out up. Follow them past 360 degrees.", "halfamp", "At 90° both have a size of 0.71, which squares to one half. At 180° the amplitude for up is zero. Then something odd happens. At 360° the electron is certain to be up again, but its amplitude is −1, not +1, and only at 720° is it back where it began. We'll come back to that soon."),
  number("The chance is the squared cosine of half the angle. At 60°, cos 30° = 0.866. What is the chance of “up”, in percent?", 75, "%", "Square 0.866.", "0.866² = 0.75, or 75 percent. If you forget to cut the angle in half, you get cos² 60°, which is only 25 percent."),
  number("Electrons start as up. You want them down, so you use four filters. The first is tilted by 45°, and each one 45° more than the one before, so the last is at 180°. The share that passes each one is the squared cosine of 22.5°, which is 0.854. What percent get through all four?", 53, "%", "Each filter passes 0.854 of what reaches it, so you need 0.854 × 0.854 × 0.854 × 0.854.", "0.854⁴ is about 0.53. With only the last filter, at 180°, not a single electron would get through, so adding filters lets more of them pass! With 90 filters, each turned 2° from the one before, 97 percent make it. Every filter turns the electron a little, and almost none are lost."),
  read("Going deeper: Why ninety filters lose so little",
    "Where does that 97 percent come from? Each filter is turned by 2° from the one before, and half of that is 1°. Since cos 1° is 0.99985, its square is 0.9997, so a filter stops only 3 electrons out of 10,000. Ninety filters stop about 90 × 3 = 270 out of 10,000, a little less than 3 percent.",
    "But why is it better to use more filters with smaller turns? The share that a filter stops is sin² of half its turn, and for small angles the sine shrinks in step with the angle. So if you make the turn half as big, each filter stops only a quarter as many. You need twice as many filters to get all the way around, so together they stop half as many as before. With 180 filters the loss is down to 1.4 percent, and if you make the turns small enough, you can lead nearly every electron from up to down."),
  work("Work one through", [
    "So far our electron has started out as plain up, so we only needed one of the two amplitudes. Now let's take one with C₊ = 0.707 and C₋ = 0.707 and tilt the machine by 60°. What's the chance that it comes out up?",
    "Here it is on our sheet of paper, with the lines for S. The state is the orange arrow, halfway between them.", onBothLines,
  ], [
    ["Half of 60° is 30°, with cos 30° = 0.866 and sin 30° = 0.5", "The table needs half the tilt, and forgetting that is the most common mistake. On the paper, it means that the lines for T are turned by 30°.", point("+T", "+angle")],
    ["By S-up: 0.866 × 0.707 = 0.612. By S-down: 0.5 × 0.707 = 0.354", "The electron can get to T-up by way of S-up or by way of S-down, so we multiply along each way.", point("+parts")],
    ["C₊′ = 0.612 + 0.354 = 0.966", "Both ways lead to the same end, so we add the amplitudes first. On the paper, the two pieces laid end to end reach exactly as far along T's line as the orange arrow does.", "What comes next, adding or squaring?", point("parts", "state", "+part up")],
    ["0.966² = 0.933, or 93 percent", "Squaring always comes last."],
    ["Check: C₋′ = −0.5 × 0.707 + 0.866 × 0.707 = 0.259", "To check our work, we use the other line of the table to get the amplitude for down. It's the green arrow.", point("state", "+part down", "+check")],
    ["0.259² = 0.067, and 0.933 + 0.067 = 1", "The two chances add to 1, as they should. It's worth doing this every time, because it catches a wrong sign."],
  ]),
  read("Why is it so likely?",
    "How can it be 93 percent, when the electron is an even mixture of up and down? To see why, tilt the machine by 90° instead. Half of that is 45°, so C₊′ is 0.707 × 0.707 + 0.707 × 0.707 = 1. In a machine lying on its side, this electron is certain to be up! So it does point in a definite direction, and that direction is sideways, like the orange arrow in the drawing. (We're back in real space here, not on the sheet of paper.)",
    { kind: "arrows", arrows: [{ label: "up in S", size: 3, angle: 90, tone: "blue" }, { label: "up in T", size: 3, angle: 30, tone: "purple" }, { label: "the electron", size: 3, angle: 0, tone: "orange" }], between: [{ of: ["up in S", "up in T"], label: "60°" }, { of: ["up in T", "the electron"], label: "30°" }] },
    "Our machine at 60° is only 30° away from that direction. No direction is special, so we can start from there and use the rule for a tilt of 30°, which gives cos² 15° = 0.933. It's the same answer, and now it isn't surprising."),
  read("Not one or the other",
    "There's a tempting way to misread “an even mixture of up and down.” You could think that the electron really is up or really is down, half the time each, and we just don't know which.",
    "That idea makes its own prediction, so we can test it. If the electron is up, its chance of coming out up in the machine at 60° is cos² 30° = 0.75. If it's down, the chance is sin² 30° = 0.25. With half of each we'd have 0.5 × 0.75 + 0.5 × 0.25, which is 50 percent.",
    "The experiment gives 93. So the electron isn't secretly one or the other. The two amplitudes together describe a direction, and you'd never find it by looking at either one alone."),
  number("An electron has C₊ = 0.6 and C₋ = 0.8. You tilt the machine by 90°. What is the chance of “up” there, in percent? (cos 45° = sin 45° = 0.707)", 98, "%", "There are two ways to get to up. Multiply along each one, add the results, and only then square.", "0.6 × 0.707 + 0.8 × 0.707 = 0.99, and 0.99² = 0.98, or 98 percent. If you got 50, you squared too soon and worked out 0.36 × 0.5 + 0.64 × 0.5. This electron points a little below sideways, only 16° away from the up of your machine."),
  read("Turning around the arrow itself",
    "So much for tilting. We can also leave T upright and swing it around the vertical by an angle φ (phi). An electron that was up is still up, and one that was down is still down, so the sizes of C₊ and C₋ can't change. But the two arrows can still turn.",
    "They might not turn by the same amount. Say one turned by 50° and the other by 10°, as on the left side of the drawing. We're always free to turn both by a common angle, so let's turn both back by 30°. That leaves +20° and −20°, as on the right, and no chance has changed. The one thing we can't get rid of is the 40° between them.",
    { kind: "pair", names: ["50° and 10°", "+20° and −20°"], left: amplitudesAt(50, 10), right: amplitudesAt(20, -20) },
    "So we can always arrange things so that C₊ turns by some angle λ (lambda) and C₋ turns by −λ. (Here λ is an angle and has nothing to do with wavelength.) How large is λ for a given φ? We can find it the way we found g, by first seeing how it grows and then using one case where we're sure of the answer."),
  work("How large is λ?", [
    "The case we're sure about is the electron we just met, the one that points sideways. We'll call its direction x. Its amplitudes are 1/√2 and 1/√2. Remember, too, that e^(iλ) is an arrow of length 1 turned by the angle λ.",
    { kind: "arrows", chain: true, arrows: [{ label: "½", name: "plus", size: 0.5, angle: 35, tone: "blue" }, { label: "½", name: "minus", size: 0.5, angle: -35, tone: "gold" }], sum: "cos λ", between: [{ of: ["sum", "plus"], label: "λ" }], also: [{ line: "start sum", dash: true, tone: "orange", name: "ahead" }, { angle: "start sum plus", label: "λ", name: "angle" }] },
  ], [
    ["Turn twice as far, and λ is twice as large", "When one turn follows another, we multiply the arrows, and that adds their angles. So λ grows evenly with φ, just as g did with θ."],
    ["After the turn: e^(iλ)/√2 and e^(−iλ)/√2", "The two arrows keep their length and turn by λ in opposite directions, like the blue and gold ones in the drawing.", point("plus", "minus", "angle")],
    ["Along the new x: ½ e^(iλ) + ½ e^(−iλ)", "Now we ask for the amplitude to point along the machine's new x. That means tilting the machine by 90° so that its up lies along that line, and the table for a tilt multiplies each arrow by 1/√2 once more. So we're adding two arrows of length ½.", point("plus", "minus")],
    ["½ e^(iλ) + ½ e^(−iλ) = cos λ", "The arrows lean to opposite sides by the same angle, so their sideways parts cancel. Each one reaches ½ cos λ straight ahead, and together that's cos λ.", "One arrow leans left by λ, and the other leans right by λ. What's left when you add them?", point("plus", "minus", "angle", "+sum")],
    ["At φ = 180° this must be zero", "After half a turn, the machine's x points exactly the opposite way, so the electron has no chance of being found along it."],
    ["λ = 90° at φ = 180°", "That's the first angle where cos λ is zero. It can't get there any sooner, for the same reason as with the tilt: short of half a turn, swinging to one side and swinging to the other put x along two different lines."],
  ], "So λ = φ/2, and we have half angles again."),
  read("The table for a swing",
    "So this is what happens when you swing the machine by φ around the vertical:",
    "C₊′ = e^(iφ/2) C₊ and C₋′ = e^(−iφ/2) C₋",
    "If no chance of up or down has changed, why should we care? Because one arrow has turned one way and the other has turned the other way, so the angle between them has changed by φ. That angle tells us which way the electron points sideways, as we'll see when we come to electrons that point in any direction.",
    "Which of the two arrows gets the plus sign is just a convention. If you made the other choice everywhere, all the chances would come out the same."),
  ask("An electron is up. You turn the measuring machine by 40° about the vertical, without tilting it. What is the chance of “up” now?", 2, [["cos² 20°, about 88 percent", "That would be right for a tilt of 40°. Here the machine's up still points straight up."], ["50 percent, since sideways is now unknown", "Sideways was just as uncertain before you turned the machine. And the question is about up."], ["100 percent", "Right. Only the angle of the amplitude has changed, and on its own that can't be seen."]]),
  read("Around once is not enough",
    "What happens if you swing the machine all the way around, so that φ = 360°? The rule contains half of that, so e^(iφ/2) is an arrow turned by 180°, which is −1. The other factor, e^(−iφ/2), has turned by 180° in the opposite direction, and that's −1 too. Both amplitudes have changed sign.", halfAsFast,
    "Look at the middle column of the drawing. The machine points the same way it did at 0°, but the blue and gold arrows both point backward.",
    "Tilting all the way around does the same thing. Half of 360° is 180°, where the cosine is −1 and the sine is 0, so C₊′ = −C₊ and C₋′ = −C₋.",
    "So it doesn't matter which axis you use. A full turn multiplies everything by −1. The machine is exactly where it started, and the amplitudes aren't."),
  work("Catch the sign being picked up", [
    "We can even watch the sign being picked up along the way. Take an electron with C₊ = 0.8 and C₋ = 0.6, and tilt the machine by 180° again and again.",
    { kind: "arrows", arrows: [{ label: "", name: "start", to: [0.8, 0.6], tone: "orange" }, { label: "180°", name: "half", to: [0.6, -0.8], tone: "purple" }, { label: "360°", name: "once", to: [-0.8, -0.6], tone: "green" }], axes: [{ names: ["C₊", "C₋"] }], also: [{ circle: [0, 0], r: 1, dash: true, tone: "quiet", name: "circle" }, { text: "0°", at: [0.97, 0.76], tone: "orange", name: "start" }, { text: "and 720°", at: [1.43, 0.76], tone: "orange", name: "twice" }] },
  ], [
    ["Tilt by 180°: C₊′ = C₋ and C₋′ = −C₊", "This is the tilt table with cos 90° = 0 and sin 90° = 1. The two amplitudes trade places, and the one that goes from up to down gets a minus sign.", point("start", "axes0")],
    ["After 180°: 0.6 and −0.8", "The 0.6 is now the amplitude for up. The 0.8 has gone to down and turned negative. On our sheet of paper, the state has made a quarter turn.", point("start", "+half", "axes0")],
    ["After 360°: −0.8 and −0.6", "Do it again. By now each of the two numbers has gone from up to down once, so each has picked up one minus sign.", "Use the same rule once more. What comes out?", point("start", "half", "+once", "axes0")],
    ["After 720°: 0.8 and 0.6", "The second full turn flips both signs again, and the state is back where it began.", point("start", "+twice", "axes0")],
  ], "So it takes 720 degrees to bring everything back. With spin one, the arrows turn by the whole angle φ and not by half of it, so once around is enough."),
  read("Does the sign matter?",
    "As long as you turn everything together, it doesn't, because a chance is a square and the square of −1 is 1. To notice the sign, you have to compare something that has been turned with something that hasn't.",
    "Neutrons let us do that, because they have spin one half too. Split a beam of them in two, send one half through a magnetic field, and bring the halves back together. A spin circles around a magnetic field, as you saw in the lessons on magnets, so by choosing the right field we can turn the spins in that half exactly once around.",
    "Put a counter where the two halves arrive in step, each bringing an arrow of length ½. If neither half was turned, ½ + ½ = 1 and all the neutrons show up. But if the upper half has gone through a full turn, its arrow has flipped. Then ½ − ½ = 0, and the bright spot goes dark, all because of a turn that seems to change nothing.",
    { kind: "pair", names: ["Neither turned", "Upper half turned"], left: twoHalves(false), right: twoHalves(true), alt: "Two pictures to compare. In both a beam of neutrons parts into an upper and a lower half, which meet again at a counter. In the first the two arrows, blue and gold and each ½ long, point the same way, ½ + ½ = 1. In the second a field turns the spins of the upper half by 360°. Now its blue arrow points back over the gold one, ½ − ½ = 0." },
    "Two teams did this experiment in 1975, and the minus sign was there."),
  graph("Turn one half of the beam", "Here's that experiment. The beam is split, one half is turned, and the two are joined again at a counter where they arrive in step. In a real experiment some neutrons get out of step, so there's a slider for that too.", "fullturn", "The count is lowest at 360 degrees, even though the neutrons are facing the same way as at the start. You have to go all the way to 720 degrees to get the first count back. If fewer neutrons are in step, the count rises and falls less, but it still takes 720 degrees."),
  ask("How do we know that a full turn changes the sign?", 0, [["By making it interfere with one that wasn't turned", "Right. A sign only shows up when there's something to compare it with."], ["By looking very closely at the electron after its turn", "On its own, it looks exactly the same as before. Every chance is a square, and squaring hides the sign."], ["We don't, because the sign is only a convention", "Which direction we call plus is a convention. But the counter really does go from bright to dark."]]),
  read("Try it with a cup",
    "You can feel something like this in your own arm. Hold a cup of water flat on your palm and turn it all the way around, passing it under your arm without spilling. The cup is back the way it was, but your arm is twisted. Now keep turning it the same way, over your head this time, and after the second turn your arm is straight again.",
    "There's no quantum mechanics in a cup, and your arm isn't an electron. But the trick shows something true about space. When a thing is attached to its surroundings, one full turn isn't the same as no turn at all, and yet two full turns are. The electron's amplitudes follow that same pattern."),
  read("Going deeper: Two spins that change places",
    "Two lessons ago, we had to take it from experiment that electrons subtract when they trade places. We had no idea why spin should have anything to do with it, but now we can see a connection.",
    "Here's what we knew. Swapping two identical particles multiplies the amplitude by some number s. If you swap them twice, everything is as it was, so s × s = 1. That leaves s = +1 for particles that add and s = −1 for particles that subtract, and electrons turn out to have −1.",
    "Now put two electrons on opposite sides of a center, both with spin up, and turn the whole pair by half a turn around the vertical line through the center. The left one ends up on the right, the right one ends up on the left, and both are still up. Nobody could tell the new picture from the old one.", swapped,
    "But what has happened to the amplitude?"),
  work("Going deeper: The factor for half a turn", [
    "That half turn did two things at once. The electrons traded places, and each of their spins was turned as well. Let's collect the factors one at a time.",
  ], [
    ["The swap: s", "Trading places brings the factor s, which is either +1 or −1."],
    ["One spin: i", "Each spin was turned by 180° around the vertical. The amplitude for up turns by half of that, and a quarter turn is the factor i. (It's −i if you count the turn the other way.)", "If the spin is turned by 180°, how far does its amplitude for up turn?"],
    ["Two spins: i × i = −1", "There are two electrons, so we get that factor twice. It comes out the same with −i."],
    ["The whole factor: s × (−1)", "This is the swap and the two spins together."],
    ["s × (−1) = 1", "Now we make an assumption: since the picture looks exactly the same, its amplitude is the same too. Then the whole factor has to be 1."],
    ["s = −1", "No other number will do it."],
  ], "So the electrons have to subtract!"),
  read("Going deeper: Other spins",
    "Does the same argument tell us that photons and helium nuclei add? Let's try two atoms with spin one, both in the state +S. A turn of 180° now turns each amplitude by the whole 180°, so each atom brings −1 and the two together bring +1. That makes s = +1, so they add. Photons have spin one too, and they fit. A helium nucleus has spin zero, which means its amplitude doesn't turn at all, and again s = +1.",
    "In general, if a particle has m units of spin along the line, its amplitude turns by m × 180°, and two of them turn by m × 360°. If m is a whole number, that's a whole number of turns, and nothing changes. If m is half of an odd number, there's half a turn left over, and s has to make up for it with a minus sign. With m = 3/2, for example, the total is 540°, or one and a half turns.",
    "So we get back the two families from that lesson. Particles with whole spin are bosons, and they add. Particles with half-odd spin, like ½ and 3/2, are fermions, and they subtract."),
  read("Going deeper: Is this a proof?",
    "Have we really proved it? No. We've shown that the minus sign for a swap and the minus sign for a full turn belong together, but only by making an assumption.",
    "We assumed that if the picture looks the same, the amplitude must be the same. But we've just met a case where that isn't true. An electron that has made one full turn looks exactly as it did before, and its amplitude has changed sign. The pair of electrons could be hiding a minus sign too, and we'd never notice by looking at it.",
    "To rule that out you need relativity and antiparticles, which is how Wolfgang Pauli proved it in 1940. The assumption does turn out to be right for every kind of particle we know."),
  read("Any direction you like",
    "Now that we can tilt and swing, let's put the two together. Suppose an electron is up along some direction that's tilted from the vertical by θ and swung around the vertical by φ. What are its two amplitudes in our upright machine S?", direction,
    "The orange arrow is the electron's direction, and θ is its angle from the vertical. The dotted line on the floor runs right below it, and φ is how far that line is swung from x toward y.",
    "There's one machine where the answer is easy. If it points the same way as the electron, the electron is simply up, and the amplitudes are 1 and 0. So we'll start with that machine and bring it back to S, one step at a time.",
    "To get it into that position, you'd swing it by φ and then tilt it by θ. To go back, you undo the last step first, the way you take off your shoes before your socks. So we tilt it by −θ and then swing it by −φ."),
  work("Bring the machine back", [
    "We start in the machine that points along the electron, so C₊ = 1 and C₋ = 0.",
  ], [
    ["Tilt by −θ, up: cos(−θ/2) × 1 = cos(θ/2)", "This is the first line of the tilt table. The cosine is the same for an angle and its negative."],
    ["Tilt by −θ, down: −sin(−θ/2) × 1 = sin(θ/2)", "Now the second line. The sine of a negative angle is negative, so the two minus signs cancel.", "The table has −sin(θ/2) here. What happens to the minus sign if the tilt is −θ?"],
    ["Swing by −φ: up times e^(−iφ/2), down times e^(iφ/2)", "This is the swing table, with both signs flipped because the angle is −φ."],
    ["C₊ = cos(θ/2) e^(−iφ/2) and C₋ = sin(θ/2) e^(iφ/2)", "All that's left is to put the sizes and the turns together."],
  ], "So the tilt θ sets the sizes of the two arrows, and the swing φ sets the angle between them."),
  read("Try some cases",
    "Let's see what this gives for three directions in the horizontal plane, where θ = 90°. Both arrows then have the size cos 45° = sin 45° = 1/√2, so only the angle between them can change. The drawing shows the plane from above, with C₊ in blue and C₋ in gold at the end of each direction. Since a common turn makes no difference, I've turned each pair so that the blue arrow points to the right.", flatPlane,
    "Along x, φ is 0 and both amplitudes are 1/√2. In the direction opposite to x, φ is 180°, so one arrow turns back by 90° and the other turns ahead by 90°. Now they point opposite ways, and the amplitudes are 1/√2 and −1/√2.",
    "Along y, φ is 90°. Each arrow turns by 45°, which puts them a quarter turn apart. A quarter turn is the factor i, so the amplitudes are 1/√2 and i/√2.",
    "Up and down are equally likely in all three cases, so an upright machine can't tell these electrons apart. The difference is all in the angle between the two arrows, and that angle is the direction in the plane."),
  read("Every state points somewhere",
    "We can also read this backward. Give me any two amplitudes, and I can get θ from their sizes and φ from the angle between them. So every state of a spin one half is “up” along some direction!",
    "Let's try it with C₊ = 0.5 and C₋ = 0.866 i. The squares are 0.25 and 0.75, which add to 1, so that's a proper state. If cos(θ/2) = 0.5, then θ/2 is 60° and θ is 120°. The i says that the second arrow is a quarter turn ahead of the first, so φ is 90°. This electron is up along a direction that leans toward y and points a little below the horizontal, like the orange arrow.",
    { kind: "free", shows: "The vertical line and y, with a direction below the horizontal", alt: "An upright arrow, up, and a level dotted line, the horizontal, with an arrow along y to the right. The orange arrow, up for this electron, is 120° away from the upright one and points to the right and a little downward, below the horizontal.", points: { O: [0, 0], Z: [0, 2.4], P: polar(2.6, -30) }, parts: [{ line: [[-1.6, 0], [0, 0]], dash: true, tone: "quiet", name: "plane" }, { arrow: [[0, 0], [3.2, 0]], weight: "thin", tone: "quiet", label: "y", side: "right", name: "plane" }, { text: "horizontal", at: [-1.3, -0.4], tone: "quiet", name: "plane" }, { arrow: "O Z", weight: "thin", tone: "quiet", label: "up", side: "above", name: "up" }, { arrow: "O P", tone: "orange", weight: "thick", name: "electron" }, { angle: "Z O P", label: "120°", tone: "purple", out: 1.6, name: "angle" }] },
    "That's not true for spin one. Its state 0S isn't up along any direction at all. In the table from the last lesson, the amplitude to go from 0S to +T is sin θ/√2, so the chance is never more than ½, no matter how you tilt T. If 0S were up along some direction, the chance there would have to be 1."),
  number("An electron has C₊ = 0.8 and C₋ = 0.6. It is up along a direction tilted from the vertical. By how many degrees? (cos 36.9° = 0.8)", 73.8, "°", "0.8 is the cosine of half the tilt.", "Half the tilt is 36.9°, so the tilt itself is 73.8°. The chances check out too, since 0.64 + 0.36 = 1."),
  read("Any turn at all",
    "We can handle a tilt and we can handle a swing, but there are plenty of other ways to turn a machine. Luckily, you can reach any position in just three steps: swing the machine around the vertical, tilt it, and then swing it again around its own new axis. In the drawing, those are the blue, purple and gold angles, and a deeper screen later on shows why three steps are always enough.", threeTurns,
    "So if we combine the three tables, we'll have a single one that covers every possible turn. We'll call the angles β (beta), θ and γ (gamma) and follow C₊ and C₋ through the steps. The only thing to remember is that when you multiply turned arrows, their angles add."),
  work("Three tables into one", [
    "An electron has the amplitudes C₊ and C₋ in S. What are its amplitudes after a swing by β, a tilt by θ, and a swing by γ?",
    "In the drawing, whatever comes from C₊ is blue and whatever comes from C₋ is gold. A swing turns an arrow by the angle written next to it, and the tilt multiplies it by the cosine or sine of θ/2.", threeSteps,
  ], [
    ["First swing: e^(iβ/2) C₊ and e^(−iβ/2) C₋", "This is the swing table with β as the angle.", point("plus in", "minus in")],
    ["Tilt, up: cos(θ/2) e^(iβ/2) C₊ + sin(θ/2) e^(−iβ/2) C₋", "The first line of the tilt table now works on the two amplitudes we just found. Two ways lead to up, so there are two terms.", point("plus in", "minus in", "to up")],
    ["Tilt, down: −sin(θ/2) e^(iβ/2) C₊ + cos(θ/2) e^(−iβ/2) C₋", "The second line does the same for down.", point("plus in", "minus in", "to down")],
    ["Last swing: up times e^(iγ/2), down times e^(−iγ/2)", "This is the swing table again, now with γ.", point("up out", "down out")],
    ["In the up line C₊ is turned by (β + γ)/2, and C₋ by (γ − β)/2", "On its way to up, C₊ is turned by β/2 and then by γ/2, while C₋ is turned by −β/2 and then by γ/2.", "Add the angles. On the way to up, how far has C₊ been turned, and how far has C₋?", point("plus in", "minus in", "to up", "up out")],
    ["In the down line C₊ is turned by (β − γ)/2, and C₋ by −(β + γ)/2", "For anything that ends as down, the last swing is −γ/2.", point("plus in", "minus in", "to down", "down out")],
  ], "Now we just have to write it all in one piece. It helps to notice that (γ − β)/2 is the same as −(β − γ)/2."),
  read("The table for every turn",
    "Here's what we get:",
    "C₊′ = cos(θ/2) e^(i(β + γ)/2) C₊ + sin(θ/2) e^(−i(β − γ)/2) C₋",
    "C₋′ = −sin(θ/2) e^(i(β − γ)/2) C₊ + cos(θ/2) e^(−i(β + γ)/2) C₋",
    "It looks worse than it is. The tilt alone decides the sizes, and the two swings only turn the arrows. If you set β and γ to zero, you get the simple tilt table back.",
    "Whatever way you turn a spin one half, these two lines tell you what happens to it."),
  work("One example: a turn about x", [
    "When we tilt toward x, the machine turns around the line y. It's like a wheel with y as its axle, the orange arrow in the drawing, and “up” rolls over toward x along the rim. How would we turn the machine around x instead?", wheelOfTilt,
  ], [
    ["Swing by β = −90°, tilt by θ, swing back by γ = 90°", "A tilt always goes around the machine's own y. So we first swing the machine a quarter turn, which lays its y along the old x, then tilt it, and then swing it back.", point("axle", "+swing", "axes")],
    ["β + γ = 0°, so e^(i(β + γ)/2) = 1", "This is the turn that goes with cos(θ/2) in both lines, and it disappears."],
    ["β − γ = −180°, so e^(−i(β − γ)/2) = i", "Half of −180° is −90°, and the minus sign in front makes it +90°, a quarter turn. The other one, e^(i(β − γ)/2), is a quarter turn back, which is −i.", "What is −90° − 90°, and half of it?"],
    ["C₊′ = cos(θ/2) C₊ + i sin(θ/2) C₋", "Put those factors into the first line."],
    ["C₋′ = i sin(θ/2) C₊ + cos(θ/2) C₋", "In the second line, −sin(θ/2) × (−i) gives i sin(θ/2)."],
  ], "The sizes are the same as for a tilt toward x, as they should be, since no direction is special. Only the i tells you that we turned around a different line."),
  read("Going deeper: Why three steps are enough",
    "Suppose somebody has left machine T in some odd position. Can you always get there from S with a swing, a tilt and another swing?",
    "Start with only the direction that T calls up. It leans away from the vertical by some angle θ, toward some side. So swing your machine around the vertical until it's ready to tilt toward that side, and call that angle β. Then tilt it by θ, and your up matches T's.",
    "What could still be different? Two machines with the same up can only differ by a turn around that line. Make that turn, call it γ, and they agree completely.",
    "We didn't use anything special about T's position, so this works for all of them."),
  work("Going deeper: Is every such table a turn?", [
    "We can ask the question the other way around, too. Our table has a first row a, b and a second row −b*, a*, with |a|² + |b|² = 1. (The star flips the angle of an arrow, so if a is turned by (β + γ)/2, then a* is turned by −(β + γ)/2.)",
    "Now somebody hands you any two arrows a and b whose squares add to 1. Is there always a turn that goes with them?",
  ], [
    ["The size of a is cos(θ/2), and that gives the tilt", "Any size from 0 to 1 is the cosine of some angle between 90° and 0°. Then the size of b is automatically sin(θ/2), because the squares add to 1."],
    ["The arrow a has the angle (β + γ)/2, and the arrow b has the angle (γ − β)/2", "You can read those off the first line of our table."],
    ["Add the two angles and you have γ", "In the sum, β/2 cancels and γ/2 appears twice."],
    ["Subtract them and you have β", "This time γ/2 cancels and β/2 appears twice.", "How do you get β out of these two angles?"],
    ["Try it: a at 50° and b at 10°", "Then γ = 60° and β = 40°. To check, (40° + 60°)/2 = 50° and (60° − 40°)/2 = 10°."],
  ], "So the answer is yes, there's a turn for every such table. It also shows that three numbers are enough to describe any position. Two of them say where up points, and the third says how far the machine is turned around that line."),
  ask("Take an electron that is up. In plan 1 you turn it by 90° about the vertical z, then by 90° about y. In plan 2 you do the same two turns in the other order. The turn about y takes up into x. Do both end the same?", 1, [["Yes, two quarter turns are two quarter turns", "Try it with a book. Turn it around two different axes, then start over and do the turns in the other order. It ends up in two different positions."], ["No. Plan 1 ends along x, plan 2 ends along y", "Right. In plan 1 the first turn does nothing you can see, and the second takes up to x. In plan 2 the electron goes to x first and then swings around to y. If you now measure along x, plan 1 gives “up” every time, and plan 2 only half the time."], ["No, but nobody could ever measure the difference", "You could, by measuring along x. One plan gives 100 percent “up,” and the other gives 50."]]),
  read("Two debts paid",
    "I promised you a proof that a tilt needs no i, and before we can do that, there's a smaller debt to settle. We've been turning C₊ and C₋ by common angles whenever it made a table simpler. Were we making the same choice every time? The chances can't tell us, because a common turn doesn't change them. We need a number that does change.",
    "Here's one. Call the first row of a table a, b and the second row c, d, and work out a d − b c.",
    "For the tilt, that's cos² + sin² = 1, because b and c have opposite signs. For the swing, b and c are zero, and e^(iφ/2) × e^(−iφ/2) = 1 because the two angles cancel. So we get 1 both times.",
    "It also stays 1 when one turn follows another, because the number for two turns in a row is the product of the two separate numbers. (The deeper screen after this one shows why.) Every turn is made of tilts and swings, so without saying so, we've been making the same choice all along: a d − b c = 1."),
  work("Going deeper: Two tables in a row", [
    "Say the first table has the rows a, b and c, d, and the second has the rows p, q and r, s. (Those are old letters with new meanings.) To combine them we add up all the ways through, as we did in the last lesson.",
  ], [
    ["Upper row: p a + q c, then p b + q d", "From up to up, you can take a and then p, or c and then q. From down to up, it's b and then p, or d and then q."],
    ["Lower row: r a + s c, then r b + s d", "The ways that end as down use r and s instead."],
    ["(p a + q c)(r b + s d) − (p b + q d)(r a + s c)", "This is a d − b c for the combined table, one pair of corners multiplied minus the other pair."],
    ["p a r b and q c s d cancel", "Multiplying out gives eight products. These two appear once with a plus and once with a minus."],
    ["What is left: p s a d + q r b c − p s b c − q r a d", "The other four survive.", "Which four are left?"],
    ["(p s − q r)(a d − b c)", "Those four are just this product multiplied out."],
  ], "So the number for two turns in a row is the product of their two numbers, and 1 × 1 = 1."),
  read("The first debt: what is still open",
    "Does that settle the common angle completely? Take a table with a d − b c = 1 and turn all four of its arrows by 20°. Each product contains two arrows, so it turns by 40°, and a d − b c isn't 1 anymore. That choice isn't allowed.",
    "For the number to stay 1, twice the common angle has to be a whole number of full turns. So the angle is either 0°, which changes nothing, or 180°, which puts a minus sign in front of the whole table.",
    "That sign is the only freedom left. Could we use it to get rid of the −1 after a full turn? No, and you can see why by following a tilt from 0° to 360°. Along the way cos(θ/2) slides smoothly from 1 to −1, and we could only fix the end by making the table jump somewhere in the middle. The minus sign is here to stay."),
  work("The second debt: swing, tilt and swing back", [
    "The second debt is the bigger one. Why can we write the table for a tilt with ordinary numbers and no i?",
    "Try this with your hand. Swing it halfway around the vertical, tilt it by θ, and swing it back. Altogether that's a tilt to the other side, by −θ. Now let's do the same thing with tables. The tilt by θ has the rows a, b and c, d, and we don't know yet what kind of numbers those are. In the drawing, up runs along the top, down runs along the bottom, and the box is the tilt.", thereAndBack,
  ], [
    ["The half turn: up times i, down times −i", "Half of 180° is 90°, which is a quarter turn of the arrow. On the way back, the two factors are the other way around.", point("up in", "down in", "up out", "down out")],
    ["Up to up: i × a × (−i) = a", "An electron that goes in as up and comes out as up picks up i and then −i. Their product is 1, so a doesn't change.", point("up in", "a", "up out")],
    ["Down to down: −i × d × i = d", "The same two factors cancel here, so d doesn't change either.", point("down in", "d", "down out")],
    ["Down to up: −i × b × (−i) = −b", "This one goes in as down and gets −i, then comes out as up and gets −i again. Together those make −1.", "This one goes in as down and comes out as up. Which two factors does it get?", point("down in", "b", "up out")],
    ["Up to down: i × c × i = −c", "This one gets i twice, which makes −1 as well.", point("up in", "c", "down out")],
  ], "So the table for a tilt by −θ has the rows a, −b and −c, d."),
  read("The second debt: the same table twice",
    "There's another way to get the table for −θ. A tilt by −θ undoes a tilt by θ, and in the last lesson we learned how to undo a table: flip it over its diagonal and put a star on every number. That gives the rows a*, c* and b*, d*.",
    "Now we have the same tilt written in two ways, so the two tables must agree in every place. (As we just saw, they could still differ by a minus sign in front. But with no tilt both of them change nothing, so they don't.) Comparing them gives:",
    "a = a* and d = d* and −b = c*",
    "The star flips the angle of an arrow. If an arrow doesn't change when you flip it, it must point straight ahead or straight back, so a and d are ordinary numbers. And since neither a star nor a minus sign changes a length, b and c have the same size.",
    "That leaves only the direction of the arrow b. It has to be the same for all tilts around one line, because otherwise two tilts in a row would give an a that isn't an ordinary number. So the direction of b just tells us which way we're leaning. For a tilt toward x we can call it zero, and then there's no i anywhere, as I claimed. For a tilt toward y or away from it, it's a quarter turn, and that's where the i came from when we turned the machine around x."),
  read("Going deeper: Why the last angle stays the same",
    "Why does b have to point the same way for all tilts around one line? Take two such tilts, 1 and 2, and do them one after the other. The upper left number of the combined table is a₂ a₁ + b₂ c₁. Two tilts in a row are just another tilt, so that has to be an ordinary number. The first product already is one, so the second must be one too.",
    "Now, c₁ is −b₁*, and the star flips the angle of b₁. So the angle of b₂ c₁ is the angle of b₂ minus the angle of b₁, plus half a turn from the minus sign. That's an ordinary number only if b₁ and b₂ lie along the same line."),
  ask("Someone offers you this table for a turn: 0.8 and 0.6 in the first row, 0.6 and 0.8 in the second. In each row and in each column the squares add to 1. Is it a turn?", 1, [["Yes, since all the chances add to 1", "They do for an electron that starts as up or as down. But try the even mixture, 0.707 and 0.707. Both amplitudes come out as 0.99, so the two chances add to 1.96, and that's impossible."], ["No, since a d − b c is 0.28 and not 1", "Right. A minus sign is missing. Put −0.6 in the lower left corner and you get 0.64 + 0.36 = 1, which is the table for a tilt of about 74°."], ["No, since a turn must have an i in it somewhere", "A tilt toward x doesn't need one, as we just showed. What's wrong here is a sign."]]),
  read("Two halves make a one",
    "There's one more thing I asked you to take on trust, the table for spin one in the last lesson. We can now build part of it out of two electrons.",
    "Put two electrons side by side, both up, and tilt the machine by θ. Each of them has a chance of cos²(θ/2) to stay up and sin²(θ/2) to go down. They don't affect each other, so to get the chance for both results together we multiply, and the same goes for the amplitudes.",
    "What can come out? Both can be up, one can be up and one down, or both can be down. That's three possible results, just like the three beams of a spin one. Could that be more than a coincidence?"),
  work("Three chances from two electrons", [
    "We'll need two rules about half angles. They come from the rules for cos(a + b) and sin(a + b), with θ/2 for both angles: cos θ = cos²(θ/2) − sin²(θ/2), and sin θ = 2 sin(θ/2) cos(θ/2).",
    "In the drawing, chances are areas, and the whole square is 1. The bottom side belongs to the first electron and the left side to the second. It's drawn for a tilt of 60°.", twoElectrons,
  ], [
    ["cos²(θ/2) = (1 + cos θ)/2", "Put 1 − cos²(θ/2) in place of sin²(θ/2) in the first rule. That gives cos θ = 2 cos²(θ/2) − 1, and we solve it for cos²(θ/2). It's the blue part of each side.", point("side up")],
    ["sin²(θ/2) = (1 − cos θ)/2", "This is what's left of the 1, the gold part.", point("side down")],
    ["Both up: cos²(θ/2) × cos²(θ/2) = ((1 + cos θ)/2)²", "Both have to stay up, so we multiply the chance by itself. And that's exactly the chance for a spin-one atom to be up again!", "Where have you seen this square before?", point("side up", "+both up")],
    ["One up and one down: 2 cos²(θ/2) sin²(θ/2)", "This can happen in two ways, because either electron could be the one that's up. You could look to see which, so the chances add. They're the two green areas.", point("+one each")],
    ["2 cos²(θ/2) sin²(θ/2) = ½ sin² θ", "Squaring the second rule gives sin² θ = 4 sin²(θ/2) cos²(θ/2), and we have half of that. It's the chance for the middle beam of a spin one.", point("one each")],
    ["Both down: ((1 − cos θ)/2)²", "Here we multiply sin²(θ/2) by itself, and we get the chance for the lower beam.", point("side down", "+both down")],
  ], "All three chances match, so it's no coincidence. Two halves with parallel spins act as a spin one."),
  read("The amplitudes agree too",
    "Matching chances could still hide wrong signs, so let's check the amplitudes. An electron stays up with the amplitude cos(θ/2) and goes down with −sin(θ/2). So both up has the amplitude cos²(θ/2), and both down has sin²(θ/2), because the two minus signs cancel.",
    "The middle takes more thought. The middle state of a spin one treats its two halves alike, so it's an equal mixture of “first up, second down” and “first down, second up,” with the amplitude 1/√2 for each. Our two electrons reach either one with the amplitude −sin(θ/2) cos(θ/2), because one of them goes down and the other stays up. Adding the two ways gives:",
    "−2 sin(θ/2) cos(θ/2)/√2 = −sin θ/√2",
    "Look back at the table for spin one, and there it is, the second number in the first column, minus sign and all. The other two numbers in that column are cos²(θ/2) and sin²(θ/2).",
    "Why did we add amplitudes this time, when we added chances before? Because we're asking a different question. Before, we looked to see which electron was up. Now we only ask whether the pair is in the middle state, and both ways lead there. The two amplitudes happen to be equal, so the chance is ½ sin² θ either way."),
  read("And the swing",
    "What if we swing the machine around the vertical by φ? If both electrons are up, each brings a factor e^(iφ/2). We multiply the two, so their angles add and we get e^(iφ), just as the last lesson said.",
    "If one is up and one is down, we get e^(iφ/2) × e^(−iφ/2) = 1, so 0S doesn't turn. If both are down, it's e^(−iφ). At 360° all three numbers are 1. Each half has changed its sign, but two minus signs make a plus, and that's why a spin one is back after a single turn.",
    "So most of what we took on trust there can be built from halves. The lesson on hydrogen's radio wave does the rest of the table, and the lesson on angular momentum builds all the other spins in the same way."),
  number("Two electrons are both up. You measure both along a direction tilted by 90°. What is the chance, in percent, that you find one up and one down?", 50, "%", "It's twice the squared cosine of 45° times the squared sine of 45°, and both of those squares are 0.5.", "2 × 0.5 × 0.5 = 0.5, or 50 percent. It's the same half that goes into the middle beam when you tilt a spin one by 90°."),
  read("What we put in, and what came out",
    "Look at how little we started with: there are two beams, amplitudes multiply and add, and no direction in space is special. From that we got the chance at every angle, the reason for the half angles, and a minus sign after a full turn, which was later confirmed in the laboratory.",
    "One thing we didn't get is why the electron has two beams in the first place, and not one or three. Our argument has nothing to say about that. We only know it because we've looked at electrons, protons and neutrons, and that's what they do.",
    "And don't picture the electron as a little ball turning on its axis. It has so little mass, and it's so small, that the surface of such a ball would have to move far faster than light to give it this much spin. Besides, a ball that has turned once is back where it started, and an electron isn't."),
], ["A spin one half gives only two answers, no matter which direction you ask about.", "If you tilt the machine by θ, the chance for up to stay up is cos²(θ/2).", "The half is there because up and down are 180° apart in space but only 90° apart as states.", "Swinging the machine around the vertical by φ only turns the two arrows, by φ/2 one way and φ/2 the other.", "A 360° turn flips the sign, and experiments with neutrons show it. It takes 720° to be truly back.", "Every state of a spin one half is “up” along some direction, and its two amplitudes tell you which.", "Two halves with parallel spins act as a spin one."]);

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
const swapped: Free = { kind: "free", shows: "Two electrons on a level circle around an upright line", alt: "Two electrons, one on the left and one on the right of a dotted upright line. From each an arrow points up, its spin. Two bows on a level circle show the half turn: the blue one goes from the right around the back to the left, the gold one from the left around the front to the right.", view: { turn: 0, lift: 30 }, parts: [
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
const flatPlane: Free = { kind: "free", shows: "Three directions in the flat plane with their two amplitudes", alt: "The flat plane seen from above, with three thin arrows from one place: x to the right, the opposite of x to the left, and y upward. At the end of each stand the two amplitudes, C₊ in blue, which always points right, and C₋ in gold. At x the gold one points right too, at the opposite of x it points left, and at y it points up, a quarter turn from the blue one.", parts: [
  ...([["x", [1.7, 0], [2.75, -0.7]], ["opposite of x", [-1.7, 0], [-3.1, -0.6]], ["y", [0, 1.5], [0.35, 0.8]]] as const).flatMap(([label, [x, y], [a, b]]): Part[] => [{ arrow: [[0, 0], [x, y]], weight: "thin", tone: "quiet", name: label }, { text: label, at: [a, b], tone: "quiet", name: label }]),
  { arrow: [[2.2, 0.17], [3.3, 0.17]], tone: "blue", name: "x" }, { arrow: [[2.2, -0.17], [3.3, -0.17]], tone: "gold", name: "x" }, { arrow: [[-3.2, 0], [-2.1, 0]], tone: "blue", name: "opposite of x" }, { arrow: [[-3.2, 0], [-4.3, 0]], tone: "gold", name: "opposite of x" },
  { arrow: [[0, 2], [1.1, 2]], tone: "blue", label: "C₊", side: "right", name: "y" }, { arrow: [[0, 2], [0, 3.1]], tone: "gold", label: "C₋", side: "above", name: "y" },
] };

/** Swing, tilt, swing: the three angles of any position. The last turn goes around the new up. */
const threeTurns: Free = { kind: "free", shows: "Three turns one after the other", alt: "A blue bow on the floor, β, swings from x toward y around the upright line. A purple angle, θ, leads from up down to a new line that leans to this side. A gold bow, γ, goes around this new line, the new up.", view: ROOM, points: { O: [0, 0, 0], Z: [0, 0, 2.5], P: toward(2.8, 38, 42) }, parts: [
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

export const LESSON = lesson("spin-half", "Spin one half", "What has to turn twice to look the same?", "Learn the spin of the electron: only two answers, where the half angles come from, why 360 degrees is not a full turn, and how two numbers hold any direction in space.", 110, [
  read("The simplest thing there is",
    "In 1922 Otto Stern and Walther Gerlach sent a beam of silver atoms through a very uneven magnet. In silver all the electrons pair off and cancel, except one. (Silver has 47 electrons, an odd number. In a pair the two spins are opposite, so one is left over.)",
    "If that last little magnet could point anywhere, the atoms would have spread into a broad smear. They found two separate marks. Up and down, nothing between.",
    "A few years later it was understood that the electron itself has a spin, called one half. The name counts the turning about a line, in units of ħ. It is +½ or −½. From one to the other is one whole step, and there is no room for a third value between. So there are two beams.", rungs,
    "Compare the two ladders in the sketch. Every step is equally long, one unit. For spin one a rung falls on 0. For spin one half none does."),
  read("One question, two answers",
    "However you turn the machine, there are always two beams. It is the simplest system there can be: one question, two answers. The bits of quantum computers are systems of this kind.",
    "(With bare electrons the machine hardly works, since the field also pushes on their charge. So people use whole atoms, like silver, that carry one such electron. We shall say “electron” for short.)",
    "In the last lesson we took the amplitudes for spin one from a table, and I asked you to trust it. For spin one half we shall find them all ourselves. We need only the rules of amplitudes and one more idea: no direction in space is special. The laws are the same whether a machine stands upright, leans or lies on its side."),
  graph("Turn the machine", "Prepare electrons “up”, then measure along another direction.", "spinhalf", "At 90 degrees it is an even chance. At 180 it is certain to be down. In between it follows the square of the cosine of half the angle. Our task is to find out why it must be half."),
  ask("An electron is “up”. You measure it sideways, at 90 degrees. What do you find?", 1, [["Nothing, since it has no sideways spin", "You always get one of two full answers. A sideways machine never finds zero."], ["Left or right, each half the time", "Right. And after that it is no longer up."], ["Always right", "Nothing prefers right to left. A fixed answer would make one direction special."]]),
  read("What we are looking for",
    "Machine S stands upright. An electron has an amplitude C₊ to be up in S and an amplitude C₋ to be down. Two numbers, and they say all there is to say about its spin. For up and down are the base states here, a complete list, as +S, 0S and −S were for spin one.",
    "A second machine T is turned in some way. In T the same electron has amplitudes C₊′ and C₋′ (read “C plus prime” and “C minus prime”). We want the table that turns the first pair into the second.",
    "It has 2 × 2 = 4 entries. An electron that is up in S has an amplitude to be up in T, and one to be down in T. An electron that is down in S has two more. Then C₊′ is the first rule of the last lesson once again, the way by S-up plus the way by S-down:",
    "C₊′ = ⟨+T | +S⟩ C₊ + ⟨+T | −S⟩ C₋",
    "And the same for C₋′, with −T at the end. The four brackets are what we are looking for."),
  read("What we know before we start",
    "Three things. First, the chances add to 1, so |C₊|² + |C₋|² = 1, and the same with primes. The electron always comes out in one of the two beams.",
    "Second, only how T is turned compared with S can matter. If we turn the whole laboratory, or move T farther along, no chance changes. So the table for a tilt of 10° is the same wherever we start to tilt.",
    "Third, two turns in a row must do the same as the single turn that has the same effect. Go from S to T to U, and add over the ways in between.",
    "One freedom is left. If you turn both arrows, C₊ and C₋, by the same angle, no chance changes. It is as if you had turned the sheet of paper on which the arrows are drawn: whatever you add from them turns along, and nothing gets longer or shorter. So we may choose that common angle in the most convenient way."),
  read("One unknown angle",
    "Tilt T by an angle θ (theta), so that its “up” leans to the right. Take an electron that is up in S. Its two amplitudes in T are two arrows whose squared lengths add to 1.",
    "For this kind of turn we can choose the common angles so that every arrow points straight ahead or straight back. Then ordinary numbers will do, with no i in them. (That one choice serves for all tilts about the same line. I owe you the proof. It comes near the end, when we have the tools for it.)",
    "Two numbers whose squares add to 1 are the short sides of a right triangle whose long side is 1. That is Pythagoras. In such a triangle, with an angle g in its corner, one short side is cos g and the other is sin g. So for some angle g the first is cos g and the second is sin g, up to a sign. The sketch has all these letters. We take −sin g. (With a plus sign you would get the rule for a tilt to the left.) So this electron has the amplitude cos g to be up in T, and −sin g to be down.",
    { kind: "triangle", base: 0.8, high: 0.6, labels: { base: "cos g", high: "sin g", long: "1", angle: "g" } },
    "We do not know yet how large g is for a given tilt θ. We only know where it begins. With no tilt g is 0, and the amplitudes are 1 and 0: up stays up."),
  work("And an electron that is down in S?", [
    "That was half of the table. Now the other half. Say that an electron which is down in S has the amplitudes p for up in T and q for down in T. Again p² + q² = 1.",
    "Are p and q free? No. The total chance must stay 1 for every mixture of up and down. So try the even one, C₊ = C₋ = 1/√2, for which the chances are ½ and ½. Blue comes by S-up, gold by S-down.", evenMixture,
  ], [
    ["Up in T: (cos g + p)/√2", "Two ways lead there. By S-up it is 1/√2 × cos g, by S-down it is 1/√2 × p. Add them.", point("in", "S", "up")],
    ["Down in T: (q − sin g)/√2", "In the same way: 1/√2 × (−sin g) by S-up, and 1/√2 × q by S-down.", point("in", "S", "down")],
    ["Up squared: (cos² g + 2 p cos g + p²)/2", "Multiply out the square. The square of √2 is 2.", point("S", "up")],
    ["Down squared: (q² − 2 q sin g + sin² g)/2", "The same for down.", point("S", "down")],
    ["Together: 1 + p cos g − q sin g", "Add the two. cos² g + sin² g is 1, and p² + q² is 1. Half of both together is 1. What is left are the two pieces in the middle.", "Add the two chances. Which squares make a 1 together?"],
    ["p cos g = q sin g", "The electron must be somewhere, so the total has to be 1. Then the last two pieces must cancel."],
  ], "So p and q are not free at all."),
  read("Four numbers, one unknown",
    "Read the last line again: p cos g = q sin g. It says that p is to q as sin g is to cos g. So p and q are sin g and cos g, both times one common number. And the squares of both pairs add to 1, so that number can only be +1 or −1. Try it: with sin g = 0.6 and cos g = 0.8 we need 0.8 p = 0.6 q, and p² + q² = 1. That is 0.6 and 0.8, or −0.6 and −0.8, and nothing else.",
    "That leaves the same pair, exchanged, and this time without the minus sign: p = sin g and q = cos g. (Both with a minus sign would fit as well. But with no tilt at all, when g is 0, the table must change nothing, so q has to be +1 there.)",
    "So the whole table has only one unknown left in it, the angle g:",
    "C₊′ = cos(g) C₊ + sin(g) C₋",
    "C₋′ = −sin(g) C₊ + cos(g) C₋",
    "So ⟨+T | +S⟩ is cos g, ⟨+T | −S⟩ is sin g, and so on. You have seen this pattern before. It is the rule for the two parts of an arrow when the map is turned, in the lesson on vectors."),
  work("Tilt twice", [
    "Which g belongs to which θ? Tilt by 10° and then by 10° more. That has to be the same as a single tilt of 20°.",
    "Start with an electron that is up. In two steps it can be up at the end in two ways.", twoTilts,
  ], [
    ["It stays up twice: cos g × cos g", "Each tilt of 10° has the same g. From up to up the amplitude is cos g.", point("ends", "stays")],
    ["Or it goes down and comes back: −sin g × sin g", "From up to down it is −sin g. From down to up it is sin g.", point("ends", "back")],
    ["cos² g − sin² g", "Same end, so add them.", point("stays", "back", "ends")],
    ["cos² g − sin² g = cos 2g", "Now trigonometry says so. In the lesson on algebra we found cos(a + b) = cos a cos b − sin a sin b. Put g for both. (Test it with g = 30°: 0.75 − 0.25 = 0.5, and that is cos 60°.)", "Do you remember the rule for cos(a + b)? Put g for both a and b."],
    ["The g of 20° is twice the g of 10°", "For the single tilt of 20° the amplitude to stay up is the cosine of its own g. The two amplitudes must be the same, so this g is twice the old one. (Other angles have the same cosine. But g starts at 0 and grows without a jump as we tilt, so for small tilts there is no doubt.) Twice the tilt has twice the g."],
    ["Any two tilts: cos g₁ cos g₂ − sin g₁ sin g₂ = cos(g₁ + g₂)", "It goes the same way with any two tilts, g₁ for the first and g₂ for the second. When the tilts add, the g's add."],
  ], "So g grows evenly with θ: three times the tilt has three times the g, and half the tilt has half. It is θ times some fixed number, and that number is all we still have to find."),
  ask("Suppose g were equal to the tilt θ itself. What would the rule say about a machine that is upside down, at θ = 180°?", 0, [["The electron is still surely up", "Right. cos 180° is −1, and its square is 1. But the up of an upside-down machine is our down, so the electron should be surely down. So g cannot be θ."], ["The electron is surely down", "That is what really happens. But the rule says cos² 180°, and that is 1, not 0."], ["It is an even chance", "For that, cos² g must be one half, and this would come at 45°, not at 180°."]]),
  read("Half angles",
    "So one sure fact fixes everything. Tilt by 180° and the machine is upside down. What was up is now certainly down.",
    "So cos g must be zero at θ = 180°, which it is if g = 90°. Then g is 90° when θ is 180°, and since g grows evenly, it is always half of θ. That is the orange line in the sketch.",
    "But wait. The cosine is also zero at 270°, and at 450°. Could g run faster, and be 270° when the machine is upside down? Then it would be 90° already at a tilt of 60°. That is the blue line. It runs three times as fast, and it crosses the dotted 90° three times as soon.",
    { kind: "curves", x: [0, 200], y: [0, 300], names: ["θ", "g"], curves: [{ of: "x / 2", tone: "orange", from: 0, to: 180, name: "half" }, { of: "1.5 x", label: "faster?", tone: "blue", from: 0, to: 180, name: "fast" }], marks: [{ x: 180, name: "half", drop: ["180°", "90°"] }, { x: 60, on: 1, name: "fast", drop: ["60°", ""] }, { x: 180, on: 1, name: "fast", drop: ["", "270°"] }], also: [{ text: "g = θ/2", at: [135, 34], tone: "orange", name: "half" }] },
    "We must look at that before we go on."),
  work("Could it come sooner?", [
    "Suppose that g ran so fast, and that cos g were zero already at 60°, say. What would the world be like?", tooSoon,
  ], [
    ["Up is surely down along the line 60° to the right", "Then an electron that is up in S has no chance to be up in a machine that leans by 60° to the right. Down along this line is the orange arrow.", point("up", "right", "+down right")],
    ["Up is surely down along the line 60° to the left", "No direction is special. What holds for a tilt to the right holds for a tilt to the left. This is the green arrow.", point("up", "left", "+down left")],
    ["“Down to the right” = “up” = “down to the left”", "If an electron is surely down along some line, there is nothing more to say about its spin. So all three would be names for one and the same state.", "What do the two lines say together about the state “up”?", point("down right", "up", "down left")],
    ["But a machine can tell them apart", "Take electrons that are down along the right line, and others that are down along the left line. Measure both along the right line. The first are always down there. Of the second some come out up, and that is what one sees whenever the two lines are different. So they are different states.", point("right", "left", "down right", "down left")],
    ["At 180° there is no such trouble", "Lean by 180° to the right or to the left, and you end on the same line. There “down to the right” and “down to the left” really are the same."],
  ], "For any tilt short of 180° the right line and the left line are different lines, and the same argument forbids it. So 180° is the first time."),
  read("The table for a tilt",
    "So g = θ/2, always:",
    "C₊′ = cos(θ/2) C₊ + sin(θ/2) C₋",
    "C₋′ = −sin(θ/2) C₊ + cos(θ/2) C₋",
    "Check it where we know the answer. With no tilt, cos 0° = 1 and sin 0° = 0, and nothing changes. At θ = 180°, cos 90° = 0 and sin 90° = 1, and up and down change places. At θ = 90°, cos 45° = sin 45° = 0.707, and squared that is one half: an even chance, as you saw in the graph.",
    "We measured no angle for this. We put in that there are two beams, and that a machine can be turned upside down."),
  read("Opposite, or at right angles?",
    "Up and down are opposite in space, 180° apart. But as states they are as different as two things can be, like lines at right angles, 90° apart. That is why angles are cut in half.",
    "What do right angles have to do with it? Draw two lines on paper, one for “up in S” and one for “down in S”, as on the right side of the sketch. A state is an arrow of length 1, the orange one, and C₊ and C₋ are its parts along the two lines. (The paper is not the room. On it “down” happens to point upward, and that means nothing.) An arrow along the first line has no part at all along the second. That is what “never found in the other” means, and it takes a right angle.",
    { kind: "pair", names: ["In space", "As states"], left: inSpace, right: onPaper, alt: "Two pictures to compare. In space the arrow for up and the arrow for down point opposite ways, 180° apart. As states up and down are two lines on paper at a right angle. The state is an orange arrow between them, and its parts along the two lines are C₊ and C₋." },
    "So when the machine makes half a turn in space, the arrow on this paper makes only a quarter turn.",
    "Compare light. Its two opposite polarizations, upright and flat, really are 90° apart in space. There a filter turned by θ passes cos² θ of polarized light, as you saw in the lesson on polarization, with no half."),
  graph("The amplitudes themselves", "Here are the amplitudes, not their squares, for an electron that starts as up. Follow them past 360 degrees.", "halfamp", "At 90° both are 0.71 in size, and squared that is one half each. At 180° up is zero. At 360° the electron is certainly up again, but the amplitude is −1, not +1. Only after 720° is it back where it began."),
  number("The chance is the squared cosine of half the angle. At 60°, cos 30° = 0.866. What is the chance of “up”, in percent?", 75, "%", "Square 0.866.", "0.75, or 75 percent. Without the half you would get cos² 60°, only 25 percent."),
  number("Electrons start as up. You want them down, so you use four filters. The first is tilted by 45°, and each one 45° more than the one before, so the last is at 180°. The share that passes each one is the squared cosine of 22.5°, which is 0.854. What percent get through all four?", 53, "%", "0.854 × 0.854 × 0.854 × 0.854.", "0.854⁴ is about 0.53. With only the last filter, at 180°, not one electron would get through. Adding filters lets more pass! With 90 filters, each turned by 2°, it is 97 percent. Each small question turns the electron a little, almost without loss."),
  read("Going deeper: Why ninety filters lose so little",
    "Where do the 97 percent come from? Each filter is turned by 2° against the one before. Half of that is 1°, and cos 1° is 0.99985. Squared, it is 0.9997. So a filter stops only 3 electrons in 10,000. Ninety filters stop 90 × 3 = 270 in 10,000, not quite 3 percent, and about 97 percent get through.",
    "Why does it help to take more filters with smaller turns? The share that a filter stops is the square of a sine, sin² of half the turn. For small angles the sine goes with the angle. So make the turn half as big, and the sine is half as big, and its square only a quarter. You need twice as many filters, so together they stop half as many as before. With 180 filters it is 1.4 percent. Make the turns as small as you like, and nearly every electron follows the filters around, from up to down."),
  work("Work one through", [
    "So far the electron started as plain up, and only one of the two arrows counted. Now take one with C₊ = 0.707 and C₋ = 0.707, and tilt the machine by 60°. What is the chance of “up” there?",
    "Draw it on our paper with the two lines, up in S and down in S. The state is the orange arrow, halfway between them.", onBothLines,
  ], [
    ["Half of 60° is 30°, with cos 30° = 0.866 and sin 30° = 0.5", "The table wants half the tilt. That is the first thing to do, and the first thing people forget. So on paper the lines of T are turned by 30°.", point("+T", "+angle")],
    ["By S-up: 0.866 × 0.707 = 0.612. By S-down: 0.5 × 0.707 = 0.354", "The electron can get to T-up in two ways, by S-up and by S-down. Multiply along each.", point("+parts")],
    ["C₊′ = 0.612 + 0.354 = 0.966", "It is the same end, so add the amplitudes. The two arrows end just where the part of the state on this line ends. The dotted line leads there from the tip of the state.", "What comes next, adding or squaring?", point("parts", "state", "+part up")],
    ["0.966² = 0.933, or 93 percent", "Square it, last of all."],
    ["Check: C₋′ = −0.5 × 0.707 + 0.866 × 0.707 = 0.259", "The other line of the table, for down in T. On paper this is the green arrow, the part of the state along the other purple line.", point("state", "+part down", "+check")],
    ["0.259² = 0.067, and 0.933 + 0.067 = 1", "The two chances make 1. Always do this check. It takes a moment, and it catches a wrong sign."],
  ]),
  read("Why is it so likely?",
    "93 percent, and yet the electron is an even mixture of up and down. Tilt the machine by 90° instead. Half of that is 45°, and C₊′ is 0.707 × 0.707 + 0.707 × 0.707 = 1. So this electron is surely up along a line that lies sideways, at 90°. It is the orange arrow, now in space and not on paper.",
    { kind: "arrows", arrows: [{ label: "up in S", size: 3, angle: 90, tone: "blue" }, { label: "up in T", size: 3, angle: 30, tone: "purple" }, { label: "the electron", size: 3, angle: 0, tone: "orange" }], between: [{ of: ["up in S", "up in T"], label: "60°" }, { of: ["up in T", "the electron"], label: "30°" }] },
    "From there to our machine at 60° it is only 30°, and the rule for a tilt of 30° says cos² 15° = 0.933. (It does not matter that this tilt begins at a line which lies sideways, for no direction is special.) Two roads, one answer."),
  read("Not one or the other",
    "Suppose you had thought: it is really up or down, half and half, and I just do not know which.",
    "Then you would add chances. If it is up, its chance in the machine at 60° is cos² 30° = 0.75. If it is down, it is sin² 30° = 0.25. So 0.5 × 0.75 + 0.5 × 0.25, and you would expect 50 percent.",
    "The experiment says 93. The two arrows together know a direction that neither knows alone."),
  number("An electron has C₊ = 0.6 and C₋ = 0.8. You tilt the machine by 90°. What is the chance of “up” there, in percent? (cos 45° = sin 45° = 0.707)", 98, "%", "Two ways to the same end. Multiply along each, add, and only then square.", "0.6 × 0.707 + 0.8 × 0.707 = 0.99, and 0.99² = 0.98, or 98 percent. If you got 50, you squared too soon: 0.36 × 0.5 + 0.64 × 0.5. This electron points a little below the sideways line, only 16° away from the up of your machine."),
  read("Turning around the arrow itself",
    "That was the tilt. Now the other kind of turn. Leave T upright and turn it about the vertical by an angle φ (phi). An electron that was up is still up, and one that was down is still down. So the sizes of C₊ and C₋ stay as they are. But the arrows may turn.",
    "We choose the common angle so that they turn by equal amounts in opposite directions, λ (lambda) and −λ. (Here λ is an angle and no wavelength.)",
    "May we do that? Say the turn of the machine turned one arrow by 50° and the other by 10°, away from the dotted line, as on the left. Now turn both back by 30°. That is a common turn, and it changes no chance. It leaves +20° and −20°, as on the right. So any two angles can be shared out like this. What nobody can take away is the difference between them, here 40°.",
    { kind: "pair", names: ["50° and 10°", "+20° and −20°"], left: amplitudesAt(50, 10), right: amplitudesAt(20, -20) },
    "How large is λ for a given φ? We find it as we found g: first how it grows, and then one sure fact."),
  work("How large is λ?", [
    "For the sure fact take the electron we just met, which points sideways, along what we call x. Its amplitudes are 1/√2 and 1/√2. And remember that e^(iλ) is an arrow of length 1 turned by λ.",
    { kind: "arrows", chain: true, arrows: [{ label: "½", name: "plus", size: 0.5, angle: 35, tone: "blue" }, { label: "½", name: "minus", size: 0.5, angle: -35, tone: "gold" }], sum: "cos λ", between: [{ of: ["sum", "plus"], label: "λ" }], also: [{ line: "start sum", dash: true, tone: "orange", name: "ahead" }, { angle: "start sum plus", label: "λ", name: "angle" }] },
  ], [
    ["Turn twice as far, and λ is twice as large", "Turn twice and the angles add, for arrows are multiplied when one step follows another. So λ grows evenly with φ, as g did with θ."],
    ["After the turn: e^(iλ)/√2 and e^(−iλ)/√2", "Both arrows keep their length 1/√2. One is turned by λ, the other by λ the other way. The sketch shows the two directions, blue and gold.", point("plus", "minus", "angle")],
    ["Along the new x: ½ e^(iλ) + ½ e^(−iλ)", "What is its amplitude to point along the new x of the machine? To ask along a line that lies sideways, tilt the machine by 90°, until its up lies there. The table for a tilt has cos 45° and sin 45° for that, 1/√2 from up and 1/√2 from down. So multiply each arrow by 1/√2 once more, and add the two ways. Now both are ½ long, as in the sketch.", point("plus", "minus")],
    ["½ e^(iλ) + ½ e^(−iλ) = cos λ", "The two arrows lean to opposite sides by the same angle. The parts to the side cancel, so only the part straight ahead is left, and that is cos λ for each. Twice one half of it is cos λ.", "One arrow leans to the left by λ, the other to the right. What is left of the sum?", point("plus", "minus", "angle", "+sum")],
    ["At φ = 180° this must be zero", "After half a turn the machine's x points the opposite way, so the chance to be found along it must be zero."],
    ["λ = 90° at φ = 180°", "That is the first angle where cos λ is zero. It cannot happen sooner, for the same reason as with the tilt: turned less than halfway to one side or to the other, x ends on two different lines."],
  ], "So λ = φ/2, half angles again."),
  read("The table for a swing",
    "Here is the rule for a turn by φ about the vertical:",
    "C₊′ = e^(iφ/2) C₊ and C₋′ = e^(−iφ/2) C₋",
    "Does this matter, if no chance of up or down has changed? Yes. One arrow has turned by φ/2 one way and the other by φ/2 the other way. So the angle between the two arrows has changed by φ, and that tells which way the electron points sideways.",
    "(Which of the two gets the plus sign is a matter of agreement. Take the other choice everywhere and no chance changes.)"),
  ask("An electron is up. You turn the measuring machine by 40° about the vertical, without tilting it. What is the chance of “up” now?", 2, [["cos² 20°, about 88 percent", "That is for a tilt of 40°. Here the machine's up still points up."], ["50 percent, since sideways is now unknown", "Sideways was unknown before as well. We are asking about up."], ["100 percent", "Right. Only the angle of the amplitude has changed, and by itself nobody can see that."]]),
  read("Around once is not enough",
    "Put φ = 360° in what we found. e^(iφ/2) becomes e^(i × 180°), an arrow turned half around, which is −1. And e^(−iφ/2) is turned half around the other way, which is −1 as well. Both amplitudes have changed their sign.", halfAsFast,
    "The middle column of the sketch shows it. The machine, seen from above, points as it did at 0°. The blue and the gold arrow point the opposite way.",
    "The tilt gave the same: half of 360° is 180°, and cos 180° = −1, while sin 180° = 0. So C₊′ = −C₊ and C₋′ = −C₋.",
    "So whatever axis you use, a full turn multiplies everything by −1. The machine stands exactly as before, and the amplitudes do not."),
  work("Catch the sign being picked up", [
    "You can even catch the sign being picked up. Take an electron with C₊ = 0.8 and C₋ = 0.6, and tilt the machine by 180° again and again.",
    { kind: "arrows", arrows: [{ label: "", name: "start", to: [0.8, 0.6], tone: "orange" }, { label: "180°", name: "half", to: [0.6, -0.8], tone: "purple" }, { label: "360°", name: "once", to: [-0.8, -0.6], tone: "green" }], axes: [{ names: ["C₊", "C₋"] }], also: [{ circle: [0, 0], r: 1, dash: true, tone: "quiet", name: "circle" }, { text: "0°", at: [0.97, 0.76], tone: "orange", name: "start" }, { text: "and 720°", at: [1.43, 0.76], tone: "orange", name: "twice" }] },
  ], [
    ["Tilt by 180°: C₊′ = C₋ and C₋′ = −C₊", "The table with half of 180°: cos 90° = 0 and sin 90° = 1. Up and down have changed places, and one of them has got a minus sign.", point("start", "axes0")],
    ["After 180°: 0.6 and −0.8", "The 0.6 has moved up. The 0.8 has moved down and got the minus sign. On our paper the arrow has made a quarter turn.", point("start", "+half", "axes0")],
    ["After 360°: −0.8 and −0.6", "Do it a second time, and each has been in both places, so each has got it once.", "The same rule once more. What comes out?", point("start", "half", "+once", "axes0")],
    ["After 720°: 0.8 and 0.6", "The second full turn takes the two minus signs away again. The arrow lies where it began.", point("start", "+twice", "axes0")],
  ], "You need 720 degrees to bring everything back. For spin one it is different. There the arrows turn by the whole angle φ, and once around is enough."),
  read("Does the sign matter?",
    "By itself, no, for the square is the same. Turn the whole world once around and nothing has happened.",
    "But split a beam of neutrons, which also have spin one half. Send one half through a magnetic field that turns the spins all the way around, and bring the two halves together. (You know from the lessons on magnets how a field does that. A spin in a field circles around its direction, and the longer it stays in the field, the farther it turns.)",
    "Let each half bring an arrow ½ long to a bright place, the upper half a blue one and the lower half a gold one. Without the turn they agree: ½ + ½ = 1, and all the neutrons arrive. Now the turned half arrives with a minus sign: ½ − ½ = 0, and the bright places have become dark.",
    { kind: "pair", names: ["Neither turned", "Upper half turned"], left: twoHalves(false), right: twoHalves(true), alt: "Two pictures to compare. In both a beam of neutrons parts into an upper and a lower half, which meet again at a counter. In the first the two arrows, blue and gold and each ½ long, point the same way, ½ + ½ = 1. In the second a field turns the spins of the upper half by 360°. Now its blue arrow points back over the gold one, ½ − ½ = 0." },
    "Two teams did this in 1975."),
  graph("Turn one half of the beam", "A neutron beam is split, one half is turned, and the two are joined. The counter stands where the two halves arrive in step. In a real experiment not all neutrons keep step, so there is a slider for that.", "fullturn", "At 360 degrees the count is lowest, although the neutrons are back in the same position. It takes 720 degrees to get the first count again. With fewer neutrons in step the swing is smaller, but it still takes 720 degrees."),
  ask("How do we know that a full turn changes the sign?", 0, [["By letting it interfere with one that was not turned", "Right. A sign shows only when compared with something."], ["By looking at the electron", "Alone it looks quite the same. Every chance is a square, and a square hides the sign."], ["It is only a convention", "Which way we call plus is a convention. That the counter goes from bright to dark is not."]]),
  read("Try it with a cup",
    "Hold a cup of water flat on your palm. Turn it all the way around, under your arm, without spilling. Now your arm is twisted. Turn it once more the same way, over your head, and your arm is straight again. Twice around, not once.",
    "Your arm is not an electron, and there is no quantum mechanics in a cup. But the trick shows something true about space. For a thing that is tied to its surroundings, one full turn is not the same as no turn, and two full turns are. Electrons are the kind of thing that makes use of this."),
  read("Going deeper: Two spins that change places",
    "Two lessons ago we took it from experiment that two electrons subtract when they change places. Why should spin have a say in that? Now you can see a connection.",
    "Remember the argument from that lesson. A swap multiplies the amplitude by some number s. Swap twice, and all is as before, so s × s = 1. Then s is +1 for things that add, or −1 for things that subtract. For electrons it is −1. We did not know why.",
    "Now put two electrons at equal distances to the left and to the right of a center, both with spin up. Turn the pair as a whole by half a turn about the vertical line through the center, along the two bows in the sketch. The left one is now on the right, the right one is on the left, and both are still up. Nothing in the world could tell this picture from the one before.", swapped,
    "What has become of the amplitude?"),
  work("Going deeper: The factor for half a turn", [
    "Two things have happened. The electrons have changed places, and each spin has been turned. Let us count the factors, one at a time.",
  ], [
    ["The swap: s", "First, the electrons have changed places. That brings the factor s, which is +1 or −1."],
    ["One spin: i", "Second, each spin was turned by 180° about its own upright line. The arrow of an up turns by half of that, and a quarter turn is the factor i. (Or −i, if you count the other way.)", "How far does the arrow of an up turn, when the spin is turned by 180°?"],
    ["Two spins: i × i = −1", "There are two of them. Two quarter turns make half a turn. With −i it is the same: (−i) × (−i) is −1 too."],
    ["The whole factor: s × (−1)", "The swap and the two spins together."],
    ["s × (−1) = 1", "Now suppose that a picture which looks just the same also has just the same amplitude. Then the whole factor must be 1."],
    ["s = −1", "The only number that does it."],
  ], "The electrons have to subtract!"),
  read("Going deeper: Other spins",
    "Does the same argument make helium nuclei and photons add? Try it with two atoms of spin one, both in the state +S. There a turn of 180° turns each arrow by the whole 180°, and each brings −1. The two together bring +1, so s = +1, and they add. With spin zero no arrow turns at all, and again s = +1. The helium nucleus is of this kind.",
    "In general, a spin with m units along the line turns its arrow by m × 180°, and two of them by m × 360°. That is a whole number of turns if m is whole, and half a turn too much if m is half of an odd number. For m = 3/2, say, it is 540°, one turn and a half, and s must make up for it with a minus.",
    "So here is the list of bosons and fermions once more: whole spins add, and halves subtract."),
  read("Going deeper: Is this a proof?",
    "The minus sign after a swap and the minus sign after a full turn belong together. Is this a proof? No.",
    "The gap is in the word “suppose”. The same picture could also come back with a minus sign, and by looking at it nobody would know. We have just met such a case: an electron after one full turn looks the same, and its amplitude has changed its sign.",
    "To rule that out you need relativity and antiparticles, as Pauli did in 1940. But nature agrees: for every kind of particle we know, the whole factor is +1."),
  read("Any direction you like",
    "Put the two turns together. Take an electron that is up along some direction, tilted from the vertical by θ and swung around the vertical by φ. What are its two amplitudes in the upright machine S?", direction,
    "The orange arrow is this direction. θ is the angle between it and the upright line. For φ look at the floor: the dotted line lies right under the arrow, and φ is how far it is swung from x toward y.",
    "In a machine that points its way it is simply up, with the amplitudes 1 and 0. So begin there, and bring that machine back to S, step by step. We have the table for each step.",
    "How was that machine put in its place? It was swung by φ, and then tilted by θ. To go back, undo the last step first, as with socks and shoes: first tilt it back, by −θ. Then swing it back, by −φ."),
  work("Bring the machine back", [
    "Start with C₊ = 1 and C₋ = 0 in the machine that points along the electron.",
  ], [
    ["Tilt by −θ, up: cos(−θ/2) × 1 = cos(θ/2)", "The first line of the table for a tilt. The cosine is the same for an angle to the left and to the right."],
    ["Tilt by −θ, down: −sin(−θ/2) × 1 = sin(θ/2)", "The second line. The minus sign has gone because the angle is negative, and the sine of a negative angle is negative.", "The table has −sin(θ/2) here. What happens to the minus sign if the tilt is −θ?"],
    ["Swing by −φ: up times e^(−iφ/2), down times e^(iφ/2)", "Then swing it back, and each arrow gets its turn. The angle is −φ, so both signs are the other way around than in the rule."],
    ["C₊ = cos(θ/2) e^(−iφ/2) and C₋ = sin(θ/2) e^(iφ/2)", "Put the size and the turn together."],
  ], "The tilt θ sets the sizes of the two arrows. The swing φ sets the angle between them."),
  read("Try some cases",
    "We leave out a common turn of both arrows, since nobody can see it. Take three directions in the flat plane, with θ = 90°. Then both sizes are cos 45° = sin 45° = 1/√2, and the only thing to find is the angle between the arrows. The sketch shows the plane from above, and at each direction its two arrows, C₊ in blue and C₋ in gold. Each pair is turned so that the blue one points to the right.", flatPlane,
    "Along x, φ is 0, and both are 1/√2.",
    "Along the opposite of x, φ is 180°. One arrow turns by 90° back and the other by 90° ahead, so they are half a turn apart: 1/√2 and −1/√2.",
    "Along y, a quarter turn from x, they turn by 45° each and end a quarter turn apart. A quarter turn is the factor i, so they are 1/√2 and i/√2.",
    "Up and down get equal chances in all three. Only the angle between the two arrows is different, and that angle is the direction in the flat plane."),
  read("Every state points somewhere",
    "Now read it backwards. Give me any two amplitudes. Their sizes give θ, and the angle between them gives φ. So every state of a spin one half is “up” along some direction.",
    "Try it with C₊ = 0.5 and C₋ = 0.866 i. The squares are 0.25 and 0.75, and they add to 1. Now cos(θ/2) = 0.5 belongs to 60°, so θ is 120°. The second arrow is a quarter turn ahead of the first, so φ is 90°. This electron is up along a line that leans by 120° from the vertical, toward y. It is the orange arrow, and it points below the flat plane.",
    { kind: "free", shows: "The upright line and y, with a direction below the flat plane", alt: "An upright arrow, up, and a level dotted line, the flat plane, with an arrow along y to the right. The orange arrow, up for this electron, is 120° away from the upright one and points to the right and a little downward, below the flat plane.", points: { O: [0, 0], Z: [0, 2.4], P: polar(2.6, -30) }, parts: [{ line: [[-1.6, 0], [0, 0]], dash: true, tone: "quiet", name: "plane" }, { arrow: [[0, 0], [3.2, 0]], weight: "thin", tone: "quiet", label: "y", side: "right", name: "plane" }, { text: "flat plane", at: [-1.3, -0.4], tone: "quiet", name: "plane" }, { arrow: "O Z", weight: "thin", tone: "quiet", label: "up", side: "above", name: "up" }, { arrow: "O P", tone: "orange", weight: "thick", name: "electron" }, { angle: "Z O P", label: "120°", tone: "purple", out: 1.6, name: "angle" }] },
    "This is not so for spin one. There the state 0S is up along no direction at all. In the table of the last lesson the amplitude from 0S to +T is sin θ/√2. Its square is never more than ½, and along its own line it would have to be 1."),
  number("An electron has C₊ = 0.8 and C₋ = 0.6. It is up along a direction tilted from the vertical. By how many degrees? (cos 36.9° = 0.8)", 73.8, "°", "0.8 is the cosine of half the tilt.", "Half the tilt is 36.9°, so the tilt is 73.8°. Check the chances: 0.64 + 0.36 = 1."),
  read("Any turn at all",
    "Every other turn is made from these two kinds. However you turn a machine, three steps will do it: about the vertical, then a tilt, then about its own new axis. (A later step shows why.) In the sketch the first is blue, the tilt purple and the last gold.", threeTurns,
    "So we are after one table that serves for every position a machine can have. Call the three angles β (beta), θ and γ (gamma), and multiply the three tables: go through the steps one by one, and watch what happens to C₊ and C₋. When turned arrows are multiplied, their angles add."),
  work("Three tables into one", [
    "An electron has C₊ and C₋ in S. What are its amplitudes after the swing β, the tilt θ and the swing γ?",
    "Follow the arrows in the sketch, blue for what comes from C₊ and gold for what comes from C₋. In a swing stands the angle by which an amplitude is turned, in the tilt the number by which it is multiplied, cos or sin of θ/2.", threeSteps,
  ], [
    ["First swing: e^(iβ/2) C₊ and e^(−iβ/2) C₋", "The rule for a swing by β.", point("plus in", "minus in")],
    ["Tilt, up: cos(θ/2) e^(iβ/2) C₊ + sin(θ/2) e^(−iβ/2) C₋", "The first line of the tilt, with the two new amplitudes in the places of C₊ and C₋. Two ways lead to up.", point("plus in", "minus in", "to up")],
    ["Tilt, down: −sin(θ/2) e^(iβ/2) C₊ + cos(θ/2) e^(−iβ/2) C₋", "The second line of the tilt.", point("plus in", "minus in", "to down")],
    ["Last swing: up times e^(iγ/2), down times e^(−iγ/2)", "The rule for a swing once more, now by γ.", point("up out", "down out")],
    ["In the up line C₊ is turned by (β + γ)/2, and C₋ by (γ − β)/2", "The angles add. C₊ has picked up β/2 and γ/2, while C₋ has picked up −β/2 and γ/2.", "Add the angles. How far has C₊ been turned in the up line, and how far C₋?", point("plus in", "minus in", "to up", "up out")],
    ["In the down line C₊ is turned by (β − γ)/2, and C₋ by −(β + γ)/2", "Here the last swing brings −γ/2 to both.", point("plus in", "minus in", "to down", "down out")],
  ], "Now write the turns in one piece. Note that (γ − β)/2 is −(β − γ)/2."),
  read("The table for every turn",
    "And here it is:",
    "C₊′ = cos(θ/2) e^(i(β + γ)/2) C₊ + sin(θ/2) e^(−i(β − γ)/2) C₋",
    "C₋′ = −sin(θ/2) e^(i(β − γ)/2) C₊ + cos(θ/2) e^(−i(β + γ)/2) C₋",
    "It looks worse than it is. The sizes come from the tilt alone. The two turns around an axis only turn the arrows. And with β and γ zero you have the old tilt again.",
    "These two lines hold everything there is to know about turning a spin one half."),
  work("One example: a turn about x", [
    "We tilted toward x, and that is a turn about the line y. Picture a wheel in the plane of the tilt, as in the sketch, with “up” rolling over to the right. Its axle, the orange arrow, is y, the line of flight. How do you turn about x instead?", wheelOfTilt,
  ], [
    ["Swing by β = −90°, tilt by θ, swing back by γ = 90°", "First swing the machine by a quarter turn about the vertical, along the blue bow, so that its y lies along the old x. A tilt goes about the machine's own y, so now it is the turn we want. Then swing it back.", point("axle", "+swing", "axes")],
    ["β + γ = 0°, so e^(i(β + γ)/2) = 1", "So the two amplitudes that stay what they are have no turn, only cos(θ/2)."],
    ["β − γ = −180°, so e^(−i(β − γ)/2) = i", "Half of −180° is −90°, and the minus in front makes it +90°, a quarter turn. The other one, e^(i(β − γ)/2), is a quarter turn back, −i.", "What is −90° − 90°, and half of it?"],
    ["C₊′ = cos(θ/2) C₊ + i sin(θ/2) C₋", "Put it into the first line."],
    ["C₋′ = i sin(θ/2) C₊ + cos(θ/2) C₋", "And into the second: −sin(θ/2) × (−i) is i sin(θ/2)."],
  ], "The sizes are those of the old tilt, as they must be. Only the i tells that the turn went about another line."),
  read("Going deeper: Why three steps are enough",
    "Somebody has put the machine T into some odd position. Can you always get there from S with a swing, a tilt and another swing?",
    "Look first only at the line that T calls up. It leans by some angle θ from the vertical, toward some side. So swing your machine about the vertical until it will tilt to that side. This angle is β. Then tilt it by θ. Now its up is the up of T.",
    "What can still be wrong? The two machines have the same up, so they can differ only by a turn about this line. Make that turn, and call it γ. Now they agree in everything.",
    "We used nothing special about the position, so it works for all of them."),
  work("Going deeper: Is every such table a turn?", [
    "Now go the other way. Our table has a first row a, b and a second row −b*, a*, with |a|² + |b|² = 1. (The star turns the angle of an arrow around. Compare: a is cos(θ/2) turned by (β + γ)/2, and in the lower corner stands the same size, turned by −(β + γ)/2.)",
    "Somebody hands you two arrows a and b whose squares add to 1. Does every table like this belong to a turn?",
  ], [
    ["The size of a is cos(θ/2), and that gives the tilt", "A size between 0 and 1 is always the cosine of some angle from 0° to 90°. The size of b is then sin(θ/2) by itself, because the squares add to 1."],
    ["The arrow a has the angle (β + γ)/2, and the arrow b has the angle (γ − β)/2", "That is what stands in the first line of our table."],
    ["Add the two angles and you have γ", "β/2 cancels, and γ/2 comes twice."],
    ["Subtract them and you have β", "Now γ/2 cancels, and β/2 comes twice.", "How do you get β out of these two angles?"],
    ["Try it: a at 50° and b at 10°", "Then γ = 60° and β = 40°. Check: (40° + 60°)/2 = 50°, and (60° − 40°)/2 = 10°."],
  ], "Yes. So no table is left over, and three numbers say all there is to say about a position. Two of them tell where up points, and the third how far the machine is turned about that line."),
  ask("Take an electron that is up. In plan 1 you turn it by 90° about the vertical z, then by 90° about y. In plan 2 you do the same two turns in the other order. The turn about y takes up into x. Do both end the same?", 1, [["Yes, two quarter turns are two quarter turns", "Try it with a book: turn it about two different axes, then in the other order. It ends in two different positions."], ["No. Plan 1 ends along x, plan 2 ends along y", "Right. In plan 1 the first turn does nothing visible, and the second takes up to x. In plan 2 it goes to x first and then swings around to y. If you now measure along x, plan 1 gives “up” for sure, and plan 2 only half the time."], ["No, but nobody could measure the difference", "Measure along x. One plan gives 100 percent, the other 50 percent."]]),
  read("Two debts paid",
    "I owe you two proofs. The first is about the common angle of the arrows. We chose it as we liked. But what did we choose? The chances cannot tell, for they do not change when all arrows turn together. We need a number that does.",
    "Here is one. Take any of our tables, call the first row a, b and the second row c, d, and work out a d − b c. Multiply the two in the corners from upper left to lower right, and take away the product of the other two.",
    "For the tilt it is cos² + sin² = 1. There b is the sine and c is minus the sine, and minus times minus makes plus. For the turn about the vertical it is e^(iφ/2) × e^(−iφ/2) = 1, because the two angles cancel, and b and c are zero.",
    "Both times it is 1. And if two tables have the value 1, so does the table for both turns in a row. (Multiply it out once, and you will see it. The deeper step after this one does it.) Every turn is made of tilts and swings, so this was our choice: always a d − b c = 1."),
  work("Going deeper: Two tables in a row", [
    "The first table has the rows a, b and c, d. The second one has the rows p, q and r, s. (Old letters with new meanings.) We multiply them as in the last lesson, along the rows of the second and down the columns of the first.",
  ], [
    ["Upper row: p a + q c, then p b + q d", "From up to up there are two ways: a and then p, or c and then q. From down to up: b and then p, or d and then q."],
    ["Lower row: r a + s c, then r b + s d", "The same with the second row of the second table."],
    ["(p a + q c)(r b + s d) − (p b + q d)(r a + s c)", "This is the number for both tables together: corner times corner, minus corner times corner."],
    ["p a r b and q c s d cancel", "Multiply out. There are eight products, and these two come once with plus and once with minus."],
    ["What is left: p s a d + q r b c − p s b c − q r a d", "The four others.", "Which four are left?"],
    ["(p s − q r)(a d − b c)", "It is a product again. Multiply it out, and you get back the same four."],
  ], "So the number for two turns in a row is the product of their two numbers. And 1 × 1 = 1."),
  read("The first debt: what is still open",
    "How much freedom is left once we have chosen this? Take a table with a d − b c = 1 and turn all four of its arrows by a common angle, say by 20°. Each of the two products has two of these arrows in it, so it is turned by 20° twice, by 40°, and so is a d − b c. It is no longer 1.",
    "For which common angle does it stay 1? Twice the angle must be a whole number of full turns. So the angle is 0° or 180°. The first changes nothing, and the second puts a minus sign in front of the whole table.",
    "It leaves nothing open but one sign, plus or minus, in front of the whole table. Could we not choose it so that a full turn brings +1? No. Follow a tilt from 0° to 360°, and cos(θ/2) goes smoothly from 1 to −1, with no place where the sign could jump. The full turn has shown that this sign is there to stay."),
  work("The second debt: swing, tilt and swing back", [
    "The second debt is bigger. Why may a tilt have only plain numbers in its table, with no i?",
    "Do three things to the machine. Swing it half way around the vertical, tilt it by θ, and swing it half way back. Try it with your hand: all together it is a tilt to the other side, by −θ. Now do the same with the tables. The tilt by θ has the rows a, b and c, d, and we do not know yet what kind of numbers they are. In the sketch up runs above and down below, and the box is the tilt.", thereAndBack,
  ], [
    ["The half turn: up times i, down times −i", "Half of 180° is 90°, a quarter turn of the arrow. On the way back it is the other way around: up times −i, down times i.", point("up in", "down in", "up out", "down out")],
    ["Up to up: i × a × (−i) = a", "An electron that goes in as up and comes out as up gets an i and loses an i. So a stays as it is.", point("up in", "a", "up out")],
    ["Down to down: −i × d × i = d", "And so does d.", point("down in", "d", "down out")],
    ["Down to up: −i × b × (−i) = −b", "But one that changes over on the way gets the factor of down going in, and coming out the factor for the way back as up. Both are −i, and together they make −1.", "This one goes in as down and comes out as up. Which two factors does it get?", point("down in", "b", "up out")],
    ["Up to down: i × c × i = −c", "The same with i twice. So b and c change their signs.", point("up in", "c", "down out")],
  ], "So a tilt by −θ has the rows a, −b and −c, d."),
  read("The second debt: the same table twice",
    "On the other hand, a tilt by −θ undoes a tilt by θ. And you know from the last lesson how to undo a table: flip it over its diagonal and put a star on each number.",
    "So we have the same table twice, once with the rows a, −b and −c, d, and once with the rows a*, c* and b*, d*. (As we just saw, two such tables could still differ by a minus sign in front. But with no tilt at all both of them change nothing, so there is none.) Compare the two, place by place:",
    "a = a* and d = d* and −b = c*",
    "The star turns the angle of an arrow around. Only an arrow that lies on the line across is its own mirror image, and that is an ordinary number. So a and d are plain numbers. And b and c have the same size, for a star and a minus sign turn an arrow and do not change its length.",
    "One angle is still open, the direction of the arrow b. It must be the same for all tilts about one line, for if it were not, two tilts in a row would give an a that is not plain. So this angle only says to which side we lean. For a tilt toward x we may call it zero, and then there is no i anywhere. For a tilt toward y, or away from it, it is a quarter turn, and those are the i's in our example about the line x."),
  read("Going deeper: Why the last angle stays the same",
    "Why would two tilts in a row give an a that is not plain, if the direction of b were not the same for both?",
    "Call the tilts 1 and 2, and do them one after the other. The new upper left number is a₂ a₁ + b₂ c₁. The two tilts together are again a tilt, so this number must be plain. The first product is plain already, so the second must be plain too.",
    "Now c₁ is −b₁*, and the star turns the angle of b₁ around. So the angle of b₂ c₁ is the angle of b₂ minus the angle of b₁, and the minus sign in front adds only half a turn. That makes a plain number only if b₁ and b₂ lie along the same line."),
  ask("Someone offers you this table for a turn: 0.8 and 0.6 in the first row, 0.6 and 0.8 in the second. In each row and in each column the squares add to 1. Is it a turn?", 1, [["Yes, since all the chances add to 1", "They do for an electron that starts as up or as down. But try the even mixture, 0.707 and 0.707. It comes out with 0.99 for up and 0.99 for down. The two chances add to 1.96, and that cannot be."], ["No, since a d − b c is 0.28 and not 1", "Right. A minus sign is missing. Put −0.6 in the lower left corner, and you have 0.64 + 0.36 = 1. That is the table for a tilt of about 74°."], ["No, since a turn must have an i in it somewhere", "A tilt toward x needs none, as we have just shown. What is wrong here is a sign."]]),
  read("Two halves make a one",
    "In the last lesson I asked you to trust a table for spin one. Now we can build a part of it.",
    "Put two such electrons side by side, both up, and tilt the machine by θ. Each of them has its own chance to stay up, cos²(θ/2), and to go down, sin²(θ/2). They do not disturb each other. So when we ask for both results together, we multiply, the amplitudes and the chances alike.",
    "What can come out? Both up, one up and one down, or both down. That is three results, as with the three beams of a spin one."),
  work("Three chances from two electrons", [
    "Two rules about half angles will help. Both come from the rule for cos(a + b) and its partner for sin(a + b), with θ/2 for both angles: cos θ = cos²(θ/2) − sin²(θ/2), and sin θ = 2 sin(θ/2) cos(θ/2).",
    "In the sketch chances are areas, and the whole square is 1. The lower side of the square belongs to the first electron, the left side to the second, and each is 1 long. It is drawn for a tilt of 60°.", twoElectrons,
  ], [
    ["cos²(θ/2) = (1 + cos θ)/2", "Put 1 − cos²(θ/2) for sin²(θ/2) in the first rule. Then cos θ = 2 cos²(θ/2) − 1. Add 1 on both sides and halve. This is the blue piece of each side.", point("side up")],
    ["sin²(θ/2) = (1 − cos θ)/2", "What is left of the 1, the gold piece.", point("side down")],
    ["Both up: cos²(θ/2) × cos²(θ/2) = ((1 + cos θ)/2)²", "Both have to be up, so multiply (1 + cos θ)/2 by itself. You have seen that before. It is the rule for a spin-one atom to be up again!", "Where have you seen this square before?", point("side up", "+both up")],
    ["One up and one down: 2 cos²(θ/2) sin²(θ/2)", "It can happen in two ways, the first up or the second up. You could look which, so the chances add. These are the two green fields.", point("+one each")],
    ["2 cos²(θ/2) sin²(θ/2) = ½ sin² θ", "Square the second rule: sin² θ = 4 sin²(θ/2) cos²(θ/2). We have half of that. It is the chance for the middle beam.", point("one each")],
    ["Both down: ((1 − cos θ)/2)²", "Twice sin²(θ/2), multiplied. It is the chance for the lower beam.", point("side down", "+both down")],
  ], "So two halves with parallel spins act as a spin one."),
  read("The amplitudes agree too",
    "They do, signs and all. For one electron the amplitude to stay up is cos(θ/2), and to go down it is −sin(θ/2). So both up has cos²(θ/2), and both down has sin²(θ/2), for minus times minus is plus.",
    "And the middle? The middle state of a spin one treats its two halves alike. So it is an equal mixture of “first up, second down” and “first down, second up”, each with the amplitude 1/√2, so that the chances are ½ and ½. Two electrons that start up reach each of these with −sin(θ/2) cos(θ/2): one goes down and the other stays up. Add the two ways:",
    "−2 sin(θ/2) cos(θ/2)/√2 = −sin θ/√2",
    "Look back at the table for spin one. It is the second number of the first column, with its minus sign, and cos²(θ/2) and sin²(θ/2) are the other two.",
    "Why did we add amplitudes here, and chances before? Because the questions are different. Before, we looked which electron was up. Now we ask only whether the pair is in the middle state, and both ways lead to it. Since the two amplitudes are equal, the chance is ½ sin² θ both times."),
  read("And the swing",
    "Now turn the machine about the vertical by φ instead. Each of the two ups gets e^(iφ/2), and to combine them you multiply, so the angles add: e^(iφ), just as the last lesson said.",
    "With one up and one down it is e^(iφ/2) × e^(−iφ/2) = 1, so 0S does not turn. With both down it is e^(−iφ). These are the three numbers for a swing. At 360° they are all 1. Two minus signs have made a plus, and that is why a spin one is back after a single turn.",
    "So what we took on trust there can be built from halves. The lesson on hydrogen's radio wave does the rest of the table, and the lesson on angular momentum builds all other spins in the same way."),
  number("Two electrons are both up. You measure both along a direction tilted by 90°. What is the chance, in percent, that you find one up and one down?", 50, "%", "Twice the squared cosine of 45° times the squared sine of 45°. Both squares are 0.5.", "2 × 0.5 × 0.5 = 0.5, or 50 percent. It is the same half that takes the middle beam for spin one at 90°."),
  read("What we put in, and what came out",
    "Look back at how little we used. Two beams. Amplitudes that multiply and add. No special direction. From that we got the chance at every angle, the half angles and the minus sign after a full turn.",
    "There is something we did not get. Why does the electron have two beams and not three, or one? The argument does not say. That it is so with electrons, protons and neutrons is a fact we have learned from them.",
    "And do not picture a little ball turning on its axis. The turning of a ball is its mass times its speed times its size, roughly. The electron has very little mass and hardly any size, so the speed must make up for it. A ball as small as we know the electron to be would need a surface moving far faster than light. And a ball that has turned once is simply back."),
], ["A spin one half has only two answers, along whatever direction you ask.", "Tilt the machine by θ: the chance to stay up is cos²(θ/2).", "The half comes from this: up and down are 180° apart in space, but 90° apart as states.", "Turn about the vertical by φ and only the arrows turn, by φ/2 one way and φ/2 the other.", "A 360° turn flips the sign. Neutrons show it. You need 720° to be truly back.", "Every state of a spin one half is “up” along some direction, given by two amplitudes.", "Two parallel halves act as a spin one."]);

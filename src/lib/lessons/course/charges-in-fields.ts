import type { Of, Part, Sketch } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

// The drawings of this lesson. They are computed from the numbers of the text, as far as it gives any.
type Place = [number, number];
const RAD = Math.PI / 180;
const count = (n: number) => Array.from({ length: n }, (_, i) => i);
/** A place at the distance r, in degrees from the right, against the clock. */
const polar = (r: number, degrees: number, [x, y]: Place = [0, 0]): Place => [x + r * Math.cos(degrees * RAD), y + r * Math.sin(degrees * RAD)];
const plus = ([x, y]: Place, right: number, up: number): Place => [x + right, y + up];
/** A field that goes straight through the picture, at each of these places. */
const through = (xs: number[], ys: number[], sign: "into" | "out"): Part[] => xs.flatMap((x) => ys.map((y): Part => ({ dot: [x, y], sign, tone: "quiet", size: 0.6, name: "field" })));

/** The same push all the time, once along a field and once always sideways. */
const twoPaths: Sketch = {
  kind: "pair", names: ["Electric field E", "Magnetic field B"],
  left: { kind: "free", shows: "A plus charge that is shot to the right in a field that points down. The push points down everywhere with the same strength, and the path is a parabola", parts: [
    ...[0.5, 1.7, 2.9].map((x): Part => ({ arrow: [[x, 0.7], [x, -3.3]], tone: "quiet", weight: "thin", name: "field" })), { line: count(9).map((i): Place => [i * 0.44, -0.17 * (i * 0.44) ** 2]), smooth: true, dash: true, tone: "blue", name: "path" }, { arrow: [[3.3, -0.17 * 3.3 ** 2], [3.6, -0.17 * 3.6 ** 2]], tone: "blue", weight: "thin", name: "path" },
    ...[0, 1.2, 2.3].flatMap((x): Part[] => [{ arrow: [[x, -0.17 * x * x], [x, -0.17 * x * x - 0.95]], tone: "orange", label: x ? "" : "push", side: "left", name: "push" }, { dot: [x, -0.17 * x * x], sign: "+", size: 0.85, name: "charge" }]),
  ] },
  right: { kind: "free", shows: "The same charge in a magnetic field that points into the picture. The push always points to the center with the same strength, and the path is a counterclockwise circle", parts: [
    ...through([-1.8, -0.6, 0.6, 1.8], [-1.8, -0.6, 0.6, 1.8], "into"), { circle: [0, 0], r: 1.6, dash: true, tone: "blue", name: "path" }, { arc: [0, 0], r: 1.6, from: 98, to: 118, tip: true, tone: "blue", name: "path" },
    ...[-90, 0, 180].flatMap((a): Part[] => [{ arrow: [polar(1.6, a), polar(0.65, a)], tone: "orange", name: "push" }, { dot: polar(1.6, a), sign: "+", size: 0.85, name: "charge" }]),
  ] },
};

/** The momentum at eight places of the circle, and the same eight arrows drawn from one point. */
const turningArrow: Sketch = {
  kind: "pair", names: ["The path", "The momentum p"],
  left: { kind: "free", shows: "A circle with eight equal arrows along it, evenly spaced", parts: [
    { circle: [0, 0], r: 1.5, dash: true, tone: "quiet", name: "path" }, { line: [[0, 0], polar(1.5, 157.5)], label: "R", name: "radius" },
    ...count(8).map((i): Part => ({ arrow: [polar(1.5, 45 * i), polar(1.1, 45 * i + 90, polar(1.5, 45 * i))], tone: i ? "blue" : "orange", label: i ? "" : "p", side: "right", name: "arrows" })),
  ] },
  right: { kind: "free", shows: "The same eight arrows, drawn from one point. Their tips lie on a circle", parts: [
    { circle: [0, 0], r: 1.1, dash: true, tone: "purple", name: "tips" }, { text: "2π p", at: [0, -1.5], tone: "purple" },
    ...count(8).map((i): Part => ({ arrow: [[0, 0], polar(1.1, 45 * i + 90)], tone: i ? "blue" : "orange", label: i ? "" : "p", side: "above", name: "arrows" })),
  ] },
};

/** A plus charge around a field that points to the right. For it the turn goes with the clock, seen along the field. */
const corkscrew: Of<"free"> = ((): Of<"free"> => {
  // Once around is 2π × 1.4 = 8.8 across, while it gets 3.3 farther along. So the parts of the velocity are as 8 to 3.
  const at = (a: number): [number, number, number] => [(3.3 * a) / 360, 1.4 * Math.sin(a * RAD), 1.4 * Math.cos(a * RAD)];
  const piece = (from: number, to: number) => count(19).map((i) => at(from + ((to - from) * i) / 18));
  const P = at(270), along = 1.05, across = 2.8;
  return { kind: "free", shows: "A charge that winds around a field like a corkscrew. At one place its velocity is split into a part along the field and a part across it", view: { turn: -40, lift: 14 }, parts: [
    ...[[0, 180], [360, 540], [720, 900]].map(([a, b]): Part => ({ line: piece(a, b), tone: "quiet", name: "path" })),
    { arrow: [[-1.6, 0, 0], [11.2, 0, 0]], tone: "blue", name: "B" }, { text: "B", at: [11.7, 0, 0], tone: "blue", name: "B" },
    ...[[-90, 0], [180, 360], [540, 720], [900, 990]].map(([a, b]): Part => ({ line: piece(a, b), tone: "orange", weight: "thick", name: "path" })),
    { line: [[P[0], P[1], P[2] + across], [P[0] + along, P[1], P[2] + across], [P[0] + along, P[1], P[2]]], dash: true, tone: "quiet" },
    { arrow: [P, [P[0], P[1], P[2] + across]], tone: "purple", label: "across", side: "left" }, { arrow: [P, [P[0] + along, P[1], P[2]]], tone: "purple", label: "along", side: "below" }, { arrow: [P, [P[0] + along, P[1], P[2] + across]], label: "v", side: "right" }, { dot: P, sign: "+", size: 0.9, name: "charge" },
  ] };
})();

/** Every push adds the same energy, so the radii grow as the roots of 1, 2, 3 ... */
const cyclotron: Of<"free"> = ((): Of<"free"> => {
  const gap = 0.32, parts: Part[] = [];
  const half = (side: 1 | -1): Place[] => count(37).map((i) => polar(2.35, side * (90 - 5 * i) + (side < 0 ? 180 : 0), [side * gap, 0]));
  parts.push(...([1, -1] as const).map((side): Part => ({ line: half(side), closed: true, fill: true, tone: "gold", weight: "thin", name: "halves" })));
  let y = -0.35;
  for (const i of count(8)) {
    const r = 0.62 * Math.sqrt(i + 1), side = i % 2 ? -1 : 1, up = i % 2 ? -1 : 1;
    parts.push({ arc: [side * gap, y + up * r], r, from: side > 0 ? -90 : 90, to: side > 0 ? 90 : 270, tone: "blue", ...(i === 7 ? { tip: true, weight: "thin" } : {}), name: "path" });
    if (i) parts.push({ arrow: [[-side * gap, y], [side * gap, y]], tone: "orange", weight: "thin", name: "pushes" });
    y += up * 2 * r;
  }
  parts.push({ arrow: [[-gap, -0.35], [gap, -0.35]], tone: "orange", weight: "thin", name: "pushes" }, { dot: [-gap - 0.1, -0.35], sign: "+", size: 0.8, name: "start" }, { text: "gap", at: [0, 2.75], name: "gap" }, { text: "push", at: [0, -2.75], tone: "orange", name: "pushes" });
  return { kind: "free", shows: "Two hollow half discs with a gap between them, seen from above. A plus charge starts near the middle and spirals outward through half circles that get larger. Each time it crosses the gap it is pushed forward", parts };
})();

/** A plate with a slit in it, and particles that go through half a circle behind it. */
const plate = (to: number): Part[] => [{ line: [[-1.3, 0], [-0.16, 0]], weight: "thick", name: "plate" }, { line: [[0.16, 0], [to, 0]], weight: "thick", name: "plate" }];
const halfCircles: Of<"free"> = { kind: "free", shows: "A flat plate with a slit. Two particles come up through the slit, turn to the right through half a circle, and hit the plate from above. The one with more momentum makes the larger circle and lands farther away", parts: [
  ...through([1.5, 4.7, 6.8], [0.8], "out"), ...through([2.2, 6.35], [2], "out"), ...through([4.7], [3.05], "out"), ...plate(9.2),
  { arrow: [[0, -1.5], [0, 0.1]], name: "in" }, { arc: [3, 0], r: 3, from: 180, to: 0, tip: true, tone: "blue", name: "small" }, { arc: [4, 0], r: 4, from: 180, to: 0, tip: true, tone: "orange", label: "more momentum", side: "above", name: "large" },
  { dot: [3, 0], tone: "blue", name: "small" }, { line: [[3, 0], polar(3, 60, [3, 0])], tone: "blue", label: "R", name: "small" }, { span: [[0, 0], [6, 0]], away: -20, label: "2 R", side: "below", name: "small" }, { text: "slit", at: [-0.9, -0.75] },
] };

/** Two equal rings that cross at the slit, one turned to the left and one to the right. */
const twoRings: Of<"free"> = ((): Of<"free"> => {
  const R = 3, a = 9, ring = (turn: number, tone: "blue" | "gold", name: string): Part[] => {
    const at: Place = [R * Math.cos(turn * RAD), R * Math.sin(turn * RAD)];
    return [{ arc: at, r: R, from: 180 + turn, to: 360 - turn, dash: true, tone, name }, { arc: at, r: R, from: 180 + turn, to: -turn, tone, weight: "thick", name }, { arc: at, r: R, from: 90, to: 76, tip: true, tone, weight: "thick", name }];
  };
  return { kind: "free", shows: "Two equal rings that are held together at the slit and turned a little against each other. Above the plate they are apart, and on the far side they cross again, on the plate", parts: [
    ...plate(7.2), ...ring(a, "blue", "left"), ...ring(-a, "gold", "right"), { dot: [0, 0], size: 1.5, name: "slit" }, { text: "slit", at: [-0.85, -0.6], name: "slit" }, { dot: [2 * R * Math.cos(a * RAD), 0], tone: "orange", size: 1.8, name: "again" }, { text: "here again", at: [7.9, 0.75], tone: "orange", name: "again" },
  ] };
})();

const slanted: Of<"free"> = ((): Of<"free"> => {
  const R = 3, a = 20, M: Place = [R * Math.cos(a * RAD), R * Math.sin(a * RAD)];
  return { kind: "free", shows: "A plate with a slit. A particle starts through it with a lean of α to the left and goes around a circle whose middle M lies a little above the plate. The line from the slit to M makes the same angle α with the plate", rough: "α is drawn much larger than 5°.", points: { S: [0, 0], M, H: [M[0], 0], L: [2 * M[0], 0], up: [0, 3.2], out: polar(3.2, 90 + a) }, parts: [
    ...plate(6.9), { arc: "M", r: R, from: 180 + a, to: -a, tip: true, tone: "blue", name: "path" }, { line: "S up", dash: true, tone: "quiet", name: "ahead" }, { arrow: "S out", tone: "blue", name: "start" }, { angle: "up S out", label: "α", name: "α", out: 2 },
    { line: "S M", tone: "purple", weight: "thick", label: "R", side: "above", name: "R" }, { angle: "out S M", tone: "purple", name: "square" }, { angle: "H S M", label: "α", name: "α", out: 1.3 }, { dot: "M", tone: "purple", size: 1.4, label: "M", side: "above", name: "M" },
    { line: "M H", dash: true, tone: "quiet", name: "R cos α" }, { span: "S H", away: -18, label: "R cos α", side: "below", tone: "gold" }, { span: "S L", away: -52, label: "2 R cos α", side: "below", tone: "orange", name: "landing" }, { dot: "L", tone: "orange", size: 1.6, name: "landing" }, { dot: "S", size: 1.2 },
  ] };
})();

/** Four corkscrews that leave one point at the same angle to the axis, from behind and from the side. */
const cone: Of<"free"> = ((): Of<"free"> => {
  const r = 0.62, X = 2.9, L = 4.4;
  const tones = ["orange", "blue", "purple", "gold"] as const;
  return { kind: "free", shows: "Four particles that leave one point toward four sides, at the same angle to the axis. Seen from behind, along the axis, they are four circles through one point. Seen from the side they swing away from the axis and all cross it again at one place, after one full turn", parts: [
    ...tones.map((tone, i): Part => ({ circle: polar(r, 90 * i), r, tone, name: "circles" })), { dot: [0, 0], size: 1.7, name: "axis" }, { text: "from behind", at: [0, -1.85] },
    { line: [[X, 0], [X + L * 1.28, 0]], dash: true, tone: "quiet", name: "axis" },
    ...tones.map((tone, i): Part => ({ line: count(45).map((k): Place => [X + (L * k) / 36, r * (Math.sin(90 * i * RAD) - Math.sin((90 * i + 10 * k) * RAD))]), tone, name: "side" })),
    { dot: [X, 0], size: 1.7, label: "source", side: "left", name: "source" }, { dot: [X + L, 0], size: 1.7, name: "meet" }, { text: "one turn later", at: [X + L * 0.82, -1.85] },
  ] };
})();

/** Computed for two tubes of the radius 1 with a gap of half that, the lines as they leave the wall and come back to it. */
const tubes: Of<"free"> = ((): Of<"free"> => {
  const lines: Place[][] = [[[0, 0.25], [0.36, 0.28], [0.71, 0.37], [0.92, 0.48], [1.11, 0.63], [1.24, 0.82], [1.28, 1]], [[0, 0.5], [0.24, 0.53], [0.46, 0.62], [0.63, 0.79], [0.69, 1]], [[0, 0.72], [0.12, 0.73], [0.23, 0.77], [0.33, 0.85], [0.38, 0.95], [0.39, 1]]];
  const whole = lines.map((line) => [...line.map(([x, y]): Place => [-x, y]).reverse(), ...line.slice(1)]);
  return { kind: "free", shows: "Two metal tubes in line, cut open along the axis, with a gap between them. Lines run from the wall of the left tube to the wall of the right one and sag in toward the axis on the way. An electron that flies above the axis is pushed forward and inward in the first half of the gap, forward and outward in the second", parts: [
    ...[1, -1].flatMap((up) => [...whole.map((line): Part => ({ line: line.map(([x, y]): Place => [x, up * y]), smooth: true, tone: "blue", weight: "thin", name: "lines" })), ...[-1, 1].map((side): Part => ({ line: [[side * 0.25, up], [side * 2.5, up]], weight: "thick", name: "tubes" }))]),
    { text: "tube", at: [-1.6, 1.3], name: "tubes" }, { text: "tube", at: [1.6, 1.3], name: "tubes" }, { line: [[-2.6, 0], [2.6, 0]], dash: true, tone: "quiet", label: "axis", side: "right", name: "axis" }, { arrow: [[-2.6, 0.6], [-1.7, 0.6]], label: "electron", side: "below", name: "electron" },
    { arrow: [[-0.98, 0.52], [-0.36, 0.28]], tone: "orange", name: "in" }, { text: "in", at: [-0.98, 0.24], tone: "orange", name: "in" }, { arrow: [[0.36, 0.28], [0.98, 0.52]], tone: "purple", name: "out" }, { text: "out", at: [0.98, 0.24], tone: "purple", name: "out" },
  ] };
})();

/** One line of that field beside the axis, with the pushes on an electron that flies to the right: it is sped up, or slowed down. The inward push is always in the slow half. */
const halves = (faster: boolean): Of<"free"> => {
  const left: Place[] = [[-1.3, 1.17], [-0.42, 0.7]], right: Place[] = [[0.42, 0.7], [1.3, 1.17]];
  const [inward, outward] = faster ? [left, right] : [[...right].reverse(), [...left].reverse()], side = faster ? -1 : 1;
  return { kind: "free", shows: faster ? "The electron is sped up. In the left half it is slow, and the push points forward and in toward the axis. In the right half it is fast, and the push points forward and out" : "The electron is slowed down. In the left half it is fast, and the push points backward and out. In the right half it is slow, and the push points backward and in toward the axis", parts: [
    { line: [[-1.65, 1.6], [-1.3, 1.17], [-0.9, 0.87], [-0.42, 0.7], [0, 0.66], [0.42, 0.7], [0.9, 0.87], [1.3, 1.17], [1.65, 1.6]], smooth: true, tone: "blue", weight: "thin", name: "line" }, { line: [[-1.9, 0], [1.9, 0]], dash: true, tone: "quiet", name: "axis" }, { arrow: [[-1.9, -0.95], [1.9, -0.95]], name: "electron" },
    { arrow: inward, tone: "orange", weight: "thick", name: "in" }, { arrow: outward, tone: "purple", weight: "thick", name: "out" }, { text: "in", at: [0.95 * side, 1.65], tone: "orange", name: "in" }, { text: "out", at: [-0.95 * side, 1.65], tone: "purple", name: "out" }, { text: "slow", at: [0.95 * side, -0.48], tone: "orange", name: "in" }, { text: "fast", at: [-0.95 * side, -0.48], tone: "purple", name: "out" },
  ] };
};

/** A field line with its tip. */
const flow = (line: Place[], name = "lines"): Part[] => [{ line, smooth: true, tone: "blue", weight: "thin", name }, { arrow: line.slice(-2), tone: "blue", weight: "thin", name }];
/** The field lines of five rings of current with the radius 1, computed. The current comes toward you above the axis. */
const shortCoil: Of<"free"> = { kind: "free", shows: "A short coil, cut open along its axis. The field lines come from the left, lean in toward the axis to get into the coil, run straight inside, and lean away again at the other end. At the left mouth the field is split into a part along the axis and a small part that points at the axis. At the right mouth that small part points away from the axis", points: { P: [-1.3, 0.84], K: [-1.3, 0.26], Q: [-0.54, 0.26], p: [1.3, 0.84], k: [1.3, 1.42] }, parts: [
  ...[1, -1].flatMap((up): Part[] => [
    ...flow(([[-3, 1.23], [-2.4, 0.86], [-2, 0.65], [-1.7, 0.52], [-1.4, 0.42], [-1.1, 0.34], [-0.8, 0.29], [0, 0.25], [0.8, 0.29], [1.1, 0.34], [1.4, 0.42], [1.7, 0.52], [2, 0.65], [2.4, 0.86], [3, 1.23]] as Place[]).map(([x, y]) => [x, up * y])),
    ...flow(([[-1.9, 1.75], [-1.7, 1.32], [-1.4, 0.92], [-1.1, 0.69], [-0.8, 0.58], [-0.4, 0.52], [0, 0.5], [0.4, 0.52], [0.8, 0.58], [1.1, 0.69], [1.4, 0.92], [1.7, 1.32], [1.9, 1.75]] as Place[]).map(([x, y]) => [x, up * y])),
    ...[-0.8, -0.4, 0, 0.4, 0.8].map((x): Part => ({ dot: [x, up], sign: up > 0 ? "out" : "into", tone: "gold", size: 0.85, name: "coil" })),
  ]),
  { line: [[-3.1, 0], [3.1, 0]], dash: true, tone: "quiet", label: "axis", side: "right", name: "axis" }, { arrow: "P Q", tone: "blue", name: "whole" }, { arrow: "K Q", tone: "purple", name: "along" }, { arrow: "P K", tone: "orange", name: "leaning part" }, { arrow: "p k", tone: "orange", name: "leaning part" }, { text: "leaning part", at: [0, 1.62], tone: "orange", name: "leaning part" },
] };

/** Seen along the axis, the way the particle flies. The coil is the large ring. */
const alongAxis = (parts: Part[]): Part[] => [{ circle: [0, 0], r: 2.2, tone: "gold", weight: "thick", name: "coil" }, { dot: [0, 0], size: 1.4, label: "axis", side: "below", name: "axis" }, ...parts, { dot: [1.45, 0], sign: "+", size: 1.05, name: "charge" }];
const threePushes: Sketch = { kind: "pair", names: ["At the mouth", "Inside"],
  left: { kind: "free", shows: "A coil seen along its axis. A plus charge to the right of the axis flies away from you. The leaning part of the field points left, to the axis, and the push points up, around the axis", parts: alongAxis([
    { arrow: [[1.45, 0], [0.4, 0]], tone: "blue", name: "leaning" }, { text: "leaning part", at: [-0.35, 0.5], tone: "blue", name: "leaning" }, { arrow: [[1.45, 0], [1.45, 1.35]], tone: "orange", name: "push" }, { text: "push", at: [0.75, 1.3], tone: "orange", name: "push" }]) },
  right: { kind: "free", shows: "The same charge farther in. The field points away from you everywhere. The charge moves up, around the axis, and the push points left, to the axis", parts: alongAxis([
    ...through([-1.3, -0.3], [-1.25, 1.25], "into"), ...through([-1.3], [0], "into"), ...through([0.7], [-1.25], "into"), { arrow: [[1.45, 0], [1.45, 1.35]], tone: "purple", name: "turning" }, { text: "speed", at: [0.6, 1], tone: "purple", name: "turning" }, { arrow: [[1.45, 0], [0.3, 0]], tone: "orange", name: "push" }, { text: "push", at: [0.85, -0.42], tone: "orange", name: "push" }]) },
};

/** The circle of the radius r, slid back along the axis to where there is no field. All lines through it came in through the side. */
const fluxTube: Of<"free"> = ((): Of<"free"> => {
  // Far out a line is at the height `from`, inside the coil at y, and at x it goes in through the side of the tube.
  const r = 1.15, line = (from: number, y: number, x: number): Place[] => { const t = (r - y) / (from - y), middle = x + 0.62 * Math.log(t / (1 - t)); return [...count(12).map((i): Place => { const at = -3.3 + 0.5 * i; return [at, y + (from - y) / (1 + Math.exp((at - middle) / 0.62))]; }), [3.9, y]]; };
  return { kind: "free", shows: "A tube around the axis, from a circle far outside the coil to a circle of the radius r inside it. Field lines come in through the side of the tube, turn along the axis, and leave through the circle on the right", parts: [
    { line: [[-3.4, r], [2.4, r]], tone: "gold", name: "tube" }, { line: [[-3.4, -r], [2.4, -r]], tone: "gold", name: "tube" }, { circle: [-3.4, 0], r: [0.34, r], tone: "gold", weight: "thin", dash: true, name: "tube" }, { text: "no field here", at: [-2.25, 0.3], tone: "quiet", name: "tube" },
    { circle: [2.4, 0], r: [0.34, r], fill: true, tone: "gold", weight: "thick", name: "circle" }, { line: [[-3.8, 0], [4.1, 0]], dash: true, tone: "quiet", name: "axis" }, { line: [[2.4, 0], [2.4, r]], name: "circle" }, { text: "r", at: [2.4, r + 0.33], name: "circle" },
    ...[1, -1].flatMap((up) => [line(3.1, 0.72, 0.1), line(2.1, 0.33, -1.1)].flatMap((places) => flow(places.map(([x, y]): Place => [x, up * y])))), { text: "B", at: [4.25, 0.55], tone: "blue", name: "lines" },
    { arrow: [[0.1, r + 0.75], [0.1, r + 0.02]], tone: "orange", name: "leaning part" }, { text: "leaning part", at: [1.45, r + 0.95], tone: "orange", name: "leaning part" }, { arrow: [[0.1, -r - 0.75], [0.1, -r - 0.02]], tone: "orange", name: "leaning part" },
  ] };
})();

/** Seen along the axis again. The electron needs m u²/r = q² B² r/(4 m) to stay on its circle, just half of the push q u B. */
const halfLeft: Of<"free"> = { kind: "free", shows: "A coil seen along its axis. An electron goes around the axis on a circle of the radius r, with the speed u. The push q u B points straight at the axis. It is split into two equal halves, one after the other: the first is used up to hold the electron on its circle, the second is left over", parts: [
  { circle: [0, 0], r: 2, dash: true, tone: "quiet", name: "path" }, { dot: [0, 0], size: 1.4, label: "axis", side: "left", name: "axis" }, { line: [[0, 0], [-1.42, 1.42]], tone: "quiet", weight: "thin", label: "r", name: "path" },
  { arrow: [[2, 0], [2, 1.35]], tone: "gold", label: "u", side: "right", name: "u" }, { arrow: [[2, 0], [0.4, 0]], tone: "orange", weight: "thick", label: "q u B", side: "above", name: "push" }, { dot: [2, 0], size: 2.4, name: "electron" },
  { arrow: [[2, -0.5], [1.2, -0.5]], tone: "blue", name: "used up" }, { text: "used up", at: [2.75, -0.5], tone: "blue", name: "used up" }, { arrow: [[1.2, -0.5], [0.4, -0.5]], tone: "purple", name: "left over" }, { text: "left over", at: [0.55, -0.95], tone: "purple", name: "left over" },
] };

/** What a lens does to paths at two distances: both lean by their distance over f. */
const toTheFocus: Of<"free"> = { kind: "free", shows: "Two electrons fly level beside an axis, one twice as far out as the other. At the lens both paths begin to lean, the outer one twice as much, and they meet the axis at the same place, at the distance f behind the lens", points: { P: [0, 1.6], Q: [0, 0.8], O: [0, 0], F: [5, 0], ahead: [5, 1.6] }, parts: [
  { line: [[-1.9, 0], [5.8, 0]], dash: true, tone: "quiet", name: "axis" }, { circle: "O", r: [0.16, 2.1], fill: true, tone: "gold", weight: "thin", name: "lens" }, { text: "lens", at: [0, 2.5], tone: "gold", name: "lens" },
  { line: "P ahead", dash: true, tone: "quiet", name: "ahead" }, { line: [[-1.9, 1.6], [0, 1.6]], tone: "orange", name: "path" }, { arrow: [[-1.2, 1.6], [-0.5, 1.6]], tone: "orange", weight: "thin", name: "path" }, { line: "P F", tone: "orange", name: "path" }, { line: [[-1.9, 0.8], [0, 0.8]], tone: "blue", name: "second" }, { arrow: [[-1.2, 0.8], [-0.5, 0.8]], tone: "blue", weight: "thin", name: "second" }, { line: "Q F", tone: "blue", name: "second" }, { dot: "F", size: 1.5, name: "path, second" },
  { angle: "ahead P F", label: "lean", name: "lean", out: 2 }, { span: [[-1.35, 0], [-1.35, 1.6]], label: "r", side: "left", name: "r" }, { span: "O F", away: -26, label: "f", side: "below", name: "f" },
] };

/** Rays at the heights h meet at 8 − h²/2: the outer ones too early. */
const outerRays: Of<"free"> = { kind: "free", shows: "Level rays go through a lens. Those near the axis meet at one place. Those farther out are bent more and cross the axis earlier. So at the place where the inner ones meet, the outer ones hit a small disc around it", parts: [
  { line: [[-1.6, 0], [9.4, 0]], dash: true, tone: "quiet", name: "axis" }, { circle: [0, 0], r: [0.3, 2.5], fill: true, tone: "gold", weight: "thin", name: "lens" }, { text: "lens", at: [0, 2.95], tone: "gold", name: "lens" },
  ...[0.7, -0.7, 1.9, -1.9].map((h): Part => ({ line: [[-1.6, h], [0, h], [9, h * (1 - 9 / (8 - h * h / 2))]], tone: Math.abs(h) > 1 ? "orange" : "blue", name: Math.abs(h) > 1 ? "outer rays" : "inner rays" })),
  { line: [[7.76, 1.9 * (1 - 7.76 / 6.195)], [7.76, -1.9 * (1 - 7.76 / 6.195)]], tone: "purple", weight: "thick", name: "disc" }, { text: "small disc", at: [7.5, -1.25], tone: "purple", name: "disc" }, { text: "outer rays", at: [4.1, 1.75], tone: "orange", name: "outer rays" },
] };

/** The tiny square in the hump of the field. In front of the hump the field leans in, behind it out. */
const tinySquare: Of<"free"> = { kind: "free", shows: "A small square beside the axis, where the field is strongest. Along its lower and its upper side the field points to the right, a little more strongly above. On its left side the field leans toward the axis, on its right side away from it", rough: "The leaning parts are drawn much too large.", points: { a: [-1, 1], b: [1, 1], c: [1, 3], d: [-1, 3] }, parts: [
  { line: [[-3.2, 0], [3.4, 0]], dash: true, tone: "quiet", label: "axis", side: "below", name: "axis" }, { line: "a b c d", closed: true, fill: true, tone: "gold", weight: "thin", name: "square" }, { span: [[-2.7, 0], [-2.7, 1]], label: "r", side: "left", name: "r" }, { line: [[-2.7, 1], [-1, 1]], dash: true, tone: "quiet", name: "r" },
  { arrow: [[-0.72, 1], [0.72, 1]], tone: "blue", name: "long sides" }, { arrow: [[-1, 3], [1.2, 3]], tone: "blue", name: "long sides" }, { text: "stronger", at: [0, 3.5], tone: "blue", name: "long sides" },
  { arrow: [[-1, 2.45], [-1, 1.55]], tone: "orange", label: "leans in", side: "left", name: "outward sides" }, { arrow: [[1, 1.55], [1, 2.45]], tone: "orange", label: "leans out", side: "right", name: "outward sides" },
] };

/** Where the field has to be, for circles that grow and for one circle. */
const twoMachines: Sketch = { kind: "pair", names: ["Growing circles", "One circle"],
  left: { kind: "free", shows: "A round disc full of field. The path of a particle spirals in it from the middle to the rim", parts: [
    { circle: [0, 0], r: 2.1, fill: true, tone: "gold", weight: "thin", name: "field" }, { line: count(73).map((i) => polar(1.85 * Math.sqrt((i + 1) / 73), 25 * i)), smooth: true, tone: "blue", name: "path" }, { dot: polar(1.85 / Math.sqrt(73), 0), tone: "blue", name: "path" },
  ] },
  right: { kind: "free", shows: "Only a narrow ring is full of field. The path is one circle inside of it. At one place an arrow along the path pushes the particle forward", parts: [
    { line: [...count(37).map((i) => polar(2.1, 10 * i)), ...count(37).map((i) => polar(1.6, 360 - 10 * i))], closed: true, fill: true, tone: "gold", weight: "none", name: "field" }, ...[2.1, 1.6].map((r): Part => ({ circle: [0, 0], r, tone: "gold", weight: "thin", name: "field" })),
    { circle: [0, 0], r: 1.85, tone: "blue", name: "path" }, { arrow: [[0.5, 1.85], [-0.6, 1.85]], tone: "orange", weight: "thick", name: "push" }, { text: "push", at: [0, 1.2], tone: "orange", name: "push" },
  ] },
};

/** The force that a circle of another size needs, and what two fields give there. A percent of the force is drawn as large as a percent of the radius. */
const neededAndGiven: Of<"curves"> = { kind: "curves", x: [-1.3, 1.7], y: [0, 4.6], names: ["too far out", "force"], ticks: { x: [[0, "true circle"], [1, "1%"]] }, rough: "The changes of the force are drawn much too large.", curves: [
  { of: "2.6 - x", label: "needed", tone: "orange", to: 1.25 }, { of: "2.6 - 0.6 x", label: "n = 0.6", tone: "blue", to: 1.25 }, { of: "2.6 - 1.5 x", label: "n = 1.5", tone: "purple", to: 1.25 },
], also: [{ line: [[1, 0], [1, 2.3]], dash: true, tone: "quiet", name: "here" }] };

/** Between the poles of a ring: the field gets weaker outward, to the right, and so its lines bulge that way. In numbers: (−k y, 1 − k x). */
const bulge = 0.16;
const poles: Part[] = [{ ground: [[3.2, 2.3], [-1.7, 2.3]], name: "poles" }, { ground: [[-1.7, -2.3], [3.2, -2.3]], name: "poles" }];
const bulging = (xs: number[]): Part[] => xs.flatMap((x) => flow(count(9).map((i): Place => [x - (bulge * (i * 0.5625 - 2.25) ** 2) / 2, i * 0.5625 - 2.25])));
const uprightLoop: Of<"free"> = { kind: "free", shows: "The gap between two poles, seen from the side. The middle of the ring is on the left. The field lines go up and bulge outward, to the right. A small loop stands on the middle plane. One walks up its inner side, outward along the top, and down its outer side", rough: "The loop and the bulge are drawn much too large.", parts: [
  ...poles, { line: [[0.05, 0], [1.45, 0], [1.45, 1.4], [0.05, 1.4]], closed: true, fill: true, tone: "gold", weight: "thin", name: "loop" }, ...bulging([-1.2, 0.8, 2.95]), { line: [[-1.9, 0], [3.5, 0]], dash: true, tone: "quiet", name: "middle plane" },
  { arrow: [[0.05, 0.1], [0.05, 1.35]], tone: "orange", label: "+1.00", side: "left", name: "inner" }, { arrow: [[1.45, 1.3], [1.45, 0.05]], tone: "orange", label: "−0.99", side: "right", name: "outer" }, { arrow: [[1.35, 0], [0.15, 0]], tone: "orange", name: "bottom" }, { text: "0", at: [0.4, -0.38], tone: "orange", name: "bottom" },
  { arrow: [[0.15, 1.4], [1.4, 1.4]], tone: "purple", name: "top" }, { text: "−0.01", at: [1.3, 1.82], tone: "purple", name: "share" }, { text: "inward", at: [-1.35, -2.95], tone: "quiet" }, { text: "outward", at: [2.8, -2.95], tone: "quiet" },
] };
const tilted: Of<"free"> = { kind: "free", shows: "The same gap. A particle in the middle is pushed straight in, to the left. One above the middle is pushed in and a little down, and one below it in and a little up, always at a right angle to the field", rough: "The bulge is drawn much too large.", parts: [
  ...poles, ...bulging([-1.1, 1.1, 3.1]), { line: [[-1.9, 0], [3.5, 0]], dash: true, tone: "quiet", name: "middle plane" },
  ...[1.45, 0, -1.45].flatMap((y): Part[] => {
    const P: Place = [1.1 - (bulge * y * y) / 2, y], k = bulge * y;
    return [{ arrow: [P, plus(P, -1.75, -1.75 * k)], tone: "orange", weight: "thick", label: y > 0 ? "force" : "", side: "above", name: "force" }, { angle: [plus(P, -k, 1), P, plus(P, -1, -k)], tone: "orange", name: "force" }, { dot: P, size: 2, name: "particle" }];
  }), { text: "field", at: [2.2, 1.2], tone: "blue", name: "lines" }, { text: "inward", at: [-1.35, -2.95], tone: "quiet" }, { text: "outward", at: [2.8, -2.95], tone: "quiet" },
] };

/** Four poles, north at the upper right and the lower left. The field is (−y, −x), and its lines are x² − y² = c. The particle is positive and flies away from you. */
const fourPoles = (shows: string, parts: Part[]): Sketch => {
  // A line ends on the pole, whose face is x y = 1.65.
  const line = (c: number): Place[] => { const end = Math.sqrt((Math.hypot(c, 3.3) - c) / 2); return count(13).map((i): Place => { const y = end * (1 - i / 6); return [Math.sqrt(c + y * y), y]; }); };
  const pole = count(9).map((i): Place => { const x = 0.72 * (2.3 / 0.72) ** (i / 8); return [x, 1.65 / x]; });
  return told({ kind: "free", shows, parts: [
    ...[0, 90, 180, 270].flatMap((turn): Part[] => {
      const by = ([x, y]: Place): Place => (turn === 0 ? [x, y] : turn === 90 ? [-y, x] : turn === 180 ? [-x, -y] : [y, -x]);
      return [{ line: [...pole, [2.75, 1.4], [1.4, 2.75]].map((p) => by(p as Place)), closed: true, fill: true, tone: turn % 180 ? "blue" : "gold", weight: "thin", name: "poles" }, { text: turn % 180 ? "S" : "N", at: by([1.68, 1.68]), plain: true, name: "poles" },
        // From north to south on each side: down on the right, up on the left, to the left above, to the right below.
        ...[0.32, 1.35].flatMap((c) => { const way = line(c).map(by); return flow(turn % 180 ? way.reverse() : way); })];
    }), { circle: [0, 0], r: 0.07, fill: true, name: "middle" }, ...parts,
  ] });
};
const strayed = (P: Place, k: number, tone: "orange" | "purple", label: string, name: string): Part[] => [{ arrow: [P, [P[0] * k, P[1] * k]], tone, name }, { dot: P, sign: "+", size: 0.95, name }, { text: label, at: [P[0] * 2.25, P[1] * 2.05], tone, name }];

/** A lens from the side. One that squeezes is thick in the middle, one that spreads is thin there. */
const glass = (x: number, high: number, wide: number, squeezes: boolean, name: string): Part => {
  const edge = count(9).map((i): Place => { const y = high * (i / 4 - 1), t = (y / high) ** 2; return [wide * (squeezes ? 1 - t : 0.3 + 0.7 * t), y]; });
  return { line: [...edge.map(([w, y]): Place => [x + w, y]), ...[...edge].reverse().map(([w, y]): Place => [x - w, y])], closed: true, fill: true, tone: squeezes ? "gold" : "blue", weight: "thin", name };
};
/** x = 1 cm, f = 4 m, d = 2 m. A meter along is drawn as long as half a centimeter across. */
const throughBoth: Of<"free"> = { kind: "free", shows: "A particle comes in level, 1 cm above the middle. The first magnet turns it down. At the second magnet, 2 m farther on, it is only 0.5 cm above the middle. This one turns it back up, but only half as much, so behind the pair the path still leans down", rough: "The distances from the middle are drawn much too large.", parts: [
  { line: [[-2, 0], [6.4, 0]], dash: true, tone: "quiet", name: "middle" }, glass(0, 2.6, 0.26, true, "first"), glass(2, 2.6, 0.26, false, "second"), { text: "squeezes", at: [-0.5, 3.05], tone: "gold", name: "first" }, { text: "spreads", at: [2.6, 3.05], tone: "blue", name: "second" },
  { line: [[2, 1], [4, 0]], dash: true, tone: "purple", name: "alone" }, { line: [[-2, 2], [0, 2], [2, 1]], tone: "orange", weight: "thick", name: "path" }, { arrow: [[2, 1], [5.6, 0.1]], tone: "orange", weight: "thick", name: "out" },
  { span: [[-1.4, 0], [-1.4, 2]], label: "x = 1 cm", side: "left", name: "x" }, { span: [[2, 0], [2, 1]], tone: "ink", name: "half" }, { text: "0.5 cm", at: [1.15, 0.45], name: "half" }, { span: [[0, -2.6], [2, -2.6]], away: -14, label: "d = 2 m", side: "below", name: "d" },
] };

/** Five lenses in a row with d/f = ½. The places follow from the law of the next steps. */
const fiveLenses: Of<"free"> = ((): Of<"free"> => {
  const x = [2.1, 1, 0.4, -0.4, -1.4], step = 2.1;
  return { kind: "free", shows: "Five lenses in a row, at equal distances. Numbers 1, 3 and 5 squeeze, 2 and 4 spread. A particle flies straight from one to the next. At the first three it is above the middle, at the last two below it", parts: [
    { line: [[-0.9, 0], [4 * step + 0.9, 0]], dash: true, tone: "quiet", name: "middle" }, ...x.flatMap((_, i): Part[] => [glass(i * step, 2.6, 0.24, i % 2 === 0, `lens${i + 1}`), { text: String(i + 1), at: [i * step, 3.05], name: `lens${i + 1}` }]),
    { line: x.map((y, i): Place => [i * step, y]), tone: "orange", weight: "thick", name: "path" }, ...x.map((y, i): Part => ({ dot: [i * step, y], tone: "orange", size: 1.6, name: "path" })),
    ...x.map((y, i): Part => ({ text: `x${"₁₂₃₄₅"[i]}`, at: [i * step + (i === 3 ? -0.62 : 0.65), y + (i < 3 ? 0.42 : i === 3 ? -0.42 : 0.35)], tone: "orange", name: "places" })), { span: [[step, -2.6], [2 * step, -2.6]], away: -12, label: "d", side: "below", name: "d" },
  ] };
})();
/** f = 4 m and d = 2 m again: from 0.6 to 1, and then the lens takes away half of 1. */
const oneKink: Of<"free"> = { kind: "free", shows: "Lenses 2, 3 and 4 in a row. The particle goes up from the place x₂ to x₃. Without lens 3 it would go on along the dotted line. The lens turns it down, so that it comes to x₄, lower than the dotted line by d/f times x₃", points: { A: [0, 1.2], B: [3, 2], C: [6, 1.8], free: [6, 2.8] }, parts: [
  { line: [[-0.8, 0], [7.4, 0]], dash: true, tone: "quiet", name: "middle" }, glass(0, 3.1, 0.24, false, "lens 2"), glass(3, 3.1, 0.24, true, "lens 3"), glass(6, 3.1, 0.24, false, "lens 4"),
  ...[2, 3, 4].map((n, i): Part => ({ text: String(n), at: [3 * i, 3.5], name: `lens ${n}` })), { line: "B free", dash: true, tone: "purple", name: "straight on" }, { line: "A B", tone: "orange", weight: "thick", name: "before" }, { line: "B C", tone: "orange", weight: "thick", name: "after" },
  ...(["A", "B", "C"] as const).map((at): Part => ({ dot: at, tone: "orange", size: 1.6, name: "places" })), { span: [[0, 0], [0, 1.2]], tone: "ink", name: "x₂, places" }, { span: [[3, 0], [3, 2]], tone: "ink", name: "x₃, places" }, { span: [[6, 0], [6, 1.8]], tone: "ink", name: "x₄, places" }, { text: "x₂", at: [0.55, 0.55], name: "x₂, places" }, { text: "x₃", at: [3.68, 0.85], name: "x₃, places" }, { text: "x₄", at: [5.4, 0.85], name: "x₄, places" },
  { arrow: "free C", tone: "purple", name: "taken" }, { text: "(d/f) x₃", at: [7.45, 2.4], tone: "purple", name: "taken" }, { span: [[0, -3.1], [3, -3.1]], away: -12, label: "d", side: "below", name: "d" }, { span: [[3, -3.1], [6, -3.1]], away: -12, label: "d", side: "below", name: "d" },
] };

/** A leaning stick, with the pull that is felt on its shaking foot, and the part of it across the stick. */
const stick = (up: 1 | -1, lean: number, pull: number, across: string): Of<"free"> => {
  const L = 3, foot: Place = [0, 0.45 * up], top = plus(foot, L * Math.sin(lean * RAD), L * Math.cos(lean * RAD)), long = (pull / 640) * 1.9, share = long * Math.sin(lean * RAD) * 1.6;
  return { kind: "free", shows: up > 0 ? "A stick with a weight on top that leans to the right, its foot at the highest place. The pull on the weight points up. Its small part across the stick points back toward upright" : "The same stick with its foot at the lowest place. It leans a little less. The pull on the weight points down. Its small part across the stick points away from upright", parts: [
    { line: [[-1, 0], [1, 0]], dash: true, tone: "quiet", name: "middle" }, { arrow: [[-0.75, 0], [-0.75, 0.45 * up]], tone: "quiet", weight: "thin", name: "foot" }, { line: [foot, plus(foot, 0, 3)], dash: true, tone: "quiet", name: "upright" }, { line: [foot, top], weight: "thick", tone: "gold", name: "stick" },
    { angle: [plus(foot, 0, 1), foot, top], label: up > 0 ? "0.105" : "0.095", name: "lean", out: 1.9 },
    { arrow: [top, plus(top, 0, long * up)], tone: "blue", label: String(pull), side: "right", name: "pull" }, { arrow: [top, plus(top, -up * share * Math.cos(lean * RAD), up * share * Math.sin(lean * RAD))], tone: "orange", label: across, side: up > 0 ? "left" : "right", name: "across" }, { dot: top, size: 2.6, name: "weight" },
  ] };
};
const shakenStick: Sketch = { kind: "pair", names: ["Foot at the top", "Foot at the bottom"], rough: "The lean and the shaking are drawn larger than they are.", left: stick(1, 20, 622, "65"), right: stick(-1, 14, 642, "61") };

/** A plus charge that starts at rest between a field E that points up and a field B that points toward you: x = t − sin t, y = 1 − cos t. */
const arches: Of<"free"> = { kind: "free", shows: "A plus charge starts at rest. The field E points up, and B points toward you. It rises, bends to the right, comes down and stands still, again and again, in arches along a horizontal line", parts: [
  ...through(count(4).map((i) => (i + 0.5) * Math.PI), [0.7, 2.85], "out"), { line: count(65).map((i): Place => { const t = (i * 4 * Math.PI) / 64; return [t - Math.sin(t), 1 - Math.cos(t)]; }), tone: "blue", weight: "thick", name: "path" }, ...[0, 2 * Math.PI].map((x): Part => ({ arrow: [[x + 2.9, 2], [x + 3.7, 2]], tone: "blue", weight: "thick", name: "path" })),
  { arrow: [[-1.1, 0], [-1.1, 2.2]], tone: "gold", label: "E", side: "left", name: "E" }, ...[0, 2 * Math.PI, 4 * Math.PI].map((x): Part => ({ dot: [x, 0], sign: "+", size: 0.9, name: "rest" })), { text: "at rest", at: [2 * Math.PI, -0.95], name: "rest" }, { text: "B", at: [2 * Math.PI, 2.85], tone: "quiet", name: "field" }, { arrow: [[8.3, -0.95], [10.6, -0.95]], tone: "purple", name: "drift" }, { text: "drift", at: [11.6, -0.95], tone: "purple", name: "drift" },
] };
const inPeace: Of<"free"> = { kind: "free", shows: "A plus charge that flies to the right. The field E points up, and B points toward you. The electric force points up, the magnetic force points down, and they are equally large", parts: [
  ...through([-2.6, -1.3, 1.3, 2.6], [-1.3, 1.3], "out"), { arrow: [[-3.4, -1], [-3.4, 1]], tone: "gold", label: "E", side: "left", name: "E" },
  { arrow: [[0, 0], [0, 1.7]], tone: "orange", label: "q E", side: "left", name: "q E" }, { arrow: [[0, 0], [0, -1.7]], tone: "blue", label: "q v B", side: "left", name: "q v B" }, { arrow: [[0, 0], [2, 0]], tone: "purple", label: "v", side: "above", name: "v" }, { dot: [0, 0], sign: "+", size: 1.3, name: "charge" },
] };

/** Its description is what it shows, without a list of its many small parts. */
const told = (sketch: Sketch, more = ""): Sketch => {
  const words = sketch.kind === "pair" ? ([sketch.left, sketch.right] as const).map((half, i) => `${sketch.names?.[i]}: ${half.kind === "free" ? half.shows : more}.`).join(" ") : sketch.kind === "free" ? `${sketch.shows}.` : undefined;
  return words ? { ...sketch, alt: sketch.rough ? `${words} (${sketch.rough})` : words } : sketch;
};

export const LESSON = lesson("charges-in-fields", "Steering charges", "How do you bend a beam of particles?", "Learn how electric and magnetic fields bend, sort, focus and guide charged particles, from mass spectrometers and electron microscopes to accelerators kilometers around.", 162, [
  read("Round and round",
    "Suppose you have a beam of electrons or protons and you want it to go somewhere. You can't touch it, and it's moving at thousands of kilometers per second. All you have to steer it with is an electric field, a magnetic field, or both. It's surprising how much you can do with that: weigh atoms, take pictures of them, or keep particles circling in a ring for hours.",
    "An electric field is the easy one, because it pushes a charge along the field just as gravity pulls on a stone. Shoot a charge across a uniform field, one that's the same everywhere, and it flies in a parabola, like a thrown ball. It gains speed along the field and keeps the speed it had across it.",
    "A magnetic field B does something stranger. Its force is q v × B, so it acts only on a charge q that's moving with some velocity v, and it's always at right angles to the motion and to the field. A force like that can't speed the charge up or slow it down, because no part of it points forward or backward. All it can do is turn it.",
    told(twoPaths),
    "And it keeps turning it at the same rate. If the charge moves straight across a uniform field, the force is q times v times B, and none of those three ever changes. Try it on foot: walk at a steady pace and turn a little to the left after every step, always by the same angle. You'll end up where you started, because you've walked in a circle.",
    "That's the path on the right in the drawing. The small crosses are the tails of arrows, which means B points into the picture."),
  work("How large is the circle?", ["Take a charge q with mass m and speed v moving across a field B. To find the radius R of its circle, we'll write down the force in two ways: how much force it takes to stay on the circle, and how much the field provides.", { kind: "bend", field: "into", charge: "+", labels: { push: "force", radius: "R" }, show: ["field", "velocity", "push", "path", "radius"] }], [
    ["Needed: m v²/R", "Anything moving in a circle has to be pushed toward the center all the time, like a stone on a string. In the lesson on gravity we found that its acceleration is v²/R, and multiplying by the mass gives the force.", point("push", "radius")],
    ["Provided: q v B", "The magnetic force always points to the center of the circle, and since the charge moves at right angles to the field, it has its full strength.", "Which force is there to do this job?", point("push", "field", "velocity")],
    ["m v²/R = q v B", "Nothing else is pushing on the charge, so the two have to be equal."],
    ["m v/R = q B", "We can divide both sides by v, which removes one of the two v's on the left."],
    ["R = m v/(q B) = p/(q B)", "Now solve for R, and notice that m v is just the momentum p."],
  ], "So the circle gets bigger if the particle is heavy or fast, and smaller if the field is strong. If you know the field and the charge, measuring the radius tells you the momentum. Almost everything in this lesson comes out of this one little formula."),
  work("Try it on a proton", ["Let's see what size of circle we're talking about. Say a proton crosses a field of 1 tesla at 5 million meters per second."], [
    ["p = 1.67 × 10⁻²⁷ × 5 × 10⁶ = 8.35 × 10⁻²¹ kg·m/s", "The momentum is mass times speed, and a proton's mass is 1.67 × 10⁻²⁷ kg."],
    ["q B = 1.6 × 10⁻¹⁹ × 1", "A proton's charge is 1.6 × 10⁻¹⁹ coulombs, and the field is 1 tesla."],
    ["R = 8.35 × 10⁻²¹ ÷ (1.6 × 10⁻¹⁹) = 0.052 m", "Dividing one by the other gives a radius of just 5.2 cm."],
  ], "The proton is going more than a hundredth of the speed of light, and it still turns around in a space about the size of your hand."),
  read("The same formula at any speed",
    "We used p = m v to get there, and that stops being true close to the speed of light. But R = p/(q B) goes on working at any speed, as long as you use the relativistic momentum. To see why, let's derive it again without saying anything about what p is made of.",
    "What holds at every speed is that force is the change in momentum each second. Here the momentum is an arrow that keeps its length and only turns.",
    told(turningArrow),
    "In the drawing, the arrows on the left show the momentum at different places along the path. On the right are the same arrows, all drawn from one point. While the particle goes around its circle once, the arrow turns around once, and its tip travels along the dotted circle. That circle has radius p, so the tip covers a distance of 2π p.",
    "One trip takes a time 2π R/v, so the momentum changes by 2π p ÷ (2π R/v) = p v/R each second. That has to equal the force q v B. The v cancels, and we're back at R = p/(q B). Since we never asked what p was, the radius always gives you the true momentum."),
  read("If it also moves along the field",
    "So far the charge has moved straight across the field. If it comes in at a slant, we split its velocity v into a part across the field and a part along it.",
    told(corkscrew),
    "The part across gets turned in a circle, as before. The part along the field feels no force, because v × B is zero when v and B point the same way. And the force that does the turning is at right angles to the field, so it can't change the motion along the field either.",
    "The charge therefore circles and moves steadily forward at the same time, which makes a corkscrew. The formula for R still works if you use only the part of the momentum that goes across the field."),
  graph("The size of the circle", "Here's the radius of a proton's circle in fields of different strength. Change its speed and see what happens to the curve. Then look at the time for one trip around.", "cyclotron", "Twice the speed gives twice the radius, and twice the field gives half the radius, just as the formula says. The odd thing is the readout: the time for one trip doesn't change at all, however fast the proton goes."),
  work("A lucky fact", ["You'd think a faster particle would get around sooner. Let's work out the time T for one trip and see why it doesn't."], [
    ["T = 2π R/v", "The time is the length of the circle divided by the speed."],
    ["T = (2π/v) × m v/(q B)", "Now we put in the radius we found.", "R has a v in it, and we divide by v. What happens to the speed?"],
    ["T = 2π m/(q B)", "The speed cancels. A particle that's twice as fast has a circle twice as long, so it needs exactly the same time."],
    ["T = 2π × 1.67 × 10⁻²⁷ ÷ (1.6 × 10⁻¹⁹) = 65.6 × 10⁻⁹ s", "For a proton in 1 tesla that comes to 65.6 billionths of a second, the number you saw in the graph."],
  ], "All protons in the same field go around in step, fast ones on big circles and slow ones on small ones."),
  read("The first round accelerators",
    "Around 1930, Ernest Lawrence turned that fact into a machine. It's called a cyclotron, and his first one fit in the palm of a hand. Two hollow metal halves sit in a magnetic field with a gap between them, and an electric voltage across the gap keeps switching direction.",
    told(cyclotron),
    "Inside the hollow metal there's no electric field, so the particle feels only the magnet and goes through half a circle. Then it reaches the gap, where the voltage gives it a push and it speeds up.",
    "Half a trip later it's back at the gap, but now it's going the other way, so the same voltage would slow it down. The voltage has to have switched by then. And here's where we're lucky: half a trip always takes the same time, so one steady rhythm works for the slow particle near the center and for the fast one near the edge.",
    "Every crossing adds some speed, and more speed means a bigger circle, so the particle spirals outward until it reaches the rim."),
  read("The luck does not last",
    "The speed canceled in T only because we used p = m v. Close to the speed of light the momentum grows faster than the speed does. The circle then grows more than the speed, each trip takes longer, and the particles fall out of step with the voltage.",
    "When does that start to hurt? The time for a trip is 2π R/v with R = p/(q B), so it goes as p/v. In the lesson on mass and energy we found that p/v is the total energy divided by c². So if the total energy goes up by 2%, a trip takes 2% longer.",
    "A proton has 938 million electron volts even when it's at rest, which is its m c². (An electron volt, eV, is the energy an electron gets from 1 volt.) So 20 million more is about 2%.",
    "That may sound harmless, but it adds up. If every trip runs 2% late, then after 25 trips the proton is half a trip late, and it meets the voltage pointing the wrong way. That's why the simple cyclotron runs into trouble with protons at some 10 to 20 million electron volts."),
  ask("Two slow protons circle in the same field, one twice as fast. Which gets around first?", 2, [["The faster one", "It does move faster, but its circle is also twice as long."], ["The slower one", "Its circle is smaller, but it's slower by exactly the same factor."], ["Both together", "Right. The time for a trip doesn't depend on the speed, as long as they stay well below the speed of light."]]),
  read("Sorting by momentum",
    "Since the radius tells you the momentum, a magnet can sort particles for us. We just need a way to see how big each circle is.",
    told(halfCircles),
    "Take a flat plate with a narrow slit and put a uniform magnetic field behind it. In the drawing the field points straight at you, and the dots are the tips of its arrows. A particle enters through the slit, straight ahead, goes through half a circle and runs into the same plate from behind. The line from the slit to that spot is a full diameter of the circle, so the particle lands a distance 2 R from the slit.",
    "More momentum means a bigger circle and a landing spot farther away. So if you put film or a row of detectors along the plate, you can see at a glance how many particles there are of each momentum."),
  read("But the beam opens a little",
    "There seems to be a problem, though. A real beam always spreads a little, so some particles enter a few degrees to the left and others a few degrees to the right. Shouldn't that smear everything out?",
    told(twoRings),
    "You can find out with two equal rings. Lay one on top of the other, pinch them together at one point of the rim, and turn the upper one slightly around that point. The point you're holding is the slit, and the rings are the paths of two particles that started in slightly different directions.",
    "The rings separate, but then they cross again almost exactly on the far side, at the orange dot. That's half a trip away, right where the plate is. So particles that spread apart at the slit come back together just where we want to catch them. Let's work out how good this is."),
  work("Where does a slanted start land?", ["All the particles have the same momentum, so they all have the same radius R. But one of them starts at an angle α (alpha) to the left of straight ahead. How far from the slit does it land?", told(slanted)], [
    ["The center is a distance R away, at right angles to the start", "The force is at right angles to the motion and points to the center of the circle, which is M in the drawing. For a particle that starts straight ahead, that direction runs along the plate.", point("start", "R", "M", "square")],
    ["Turn the start by α, and this line turns by α too", "The two stay at right angles, so they turn together. Now the center sits a little off the plate, though it's still a distance R from the slit.", point("α", "R", "start", "ahead")],
    ["Along the plate the center is at R cos α", "We want the distance along the plate, and the line from the slit to M is tilted by α. The part of it that lies along the plate is R cos α.", "How far along the plate do you get if you go a distance R at an angle α to it?", point("R", "+R cos α")],
    ["It lands at 2 R cos α", "The slit and the landing spot are both on the circle, so they're equally far from its center. That puts the center halfway between them, and the full distance is twice as long.", point("+landing", "path", "R cos α")],
    ["R = 50 cm, α = 5°: 100 × 0.9962 = 99.62 cm", "A particle starting straight ahead would land at 100 cm. Starting 5° off, it misses that spot by less than half a centimeter."],
    ["α = −5°: 99.62 cm too", "The cosine is the same on both sides, so it doesn't matter whether the particle starts to the left or to the right."],
  ], "For small angles the cosine is very nearly 1, so all these particles land almost in the same place. The magnet has not only sorted the beam but focused it too, without our doing anything extra."),
  graph("Half a turn", "These particles circle with a radius of 50 cm, and the second kind has slightly more momentum. Open the beam wider and see how big each spot gets.", "halfturn", "The curves are flat on top, so a beam that opens 5° to each side still makes a spot less than half a centimeter wide. A 2% difference in momentum moves the spot by 2 cm, so the two kinds are easy to tell apart. If you open the beam wider you catch more particles, but the spots grow until they overlap."),
  work("Weighing atoms", ["The same half circle can weigh atoms. An ordinary atom is neutral, so a field won't steer it, but knock off one electron and it has the charge q of a single proton. Now send a mixture of such atoms through the same voltage and then into the magnet. How does the radius depend on the mass m?"], [
    ["energy = q × voltage", "A voltage tells you how much energy each coulomb gets. All these atoms have the same charge and cross the same voltage, so light or heavy, they all get the same energy."],
    ["energy = ½ m v²", "They start almost at rest, so all of it is energy of motion."],
    ["½ m v² = m² v²/(2 m) = p²/(2 m)", "The radius depends on the momentum, so we'd like to have p here instead of v. Multiplying the top and bottom by m does it, because m² v² is p²."],
    ["p = √(2 m × energy)", "Now solve for the momentum."],
    ["R = √(2 m × energy)/(q B)", "And put it into R = p/(q B). The energy, the charge and the field are the same for every atom, so only the mass can make a difference.", "What is the only thing here that is not the same for all atoms?"],
    ["4 times the mass: √4 = 2 times the radius", "So the radius goes as the square root of the mass, and heavier atoms land farther out."],
  ], "This is a mass spectrometer. It can separate atoms of the same element that differ only in weight, and it can tell you what's in a drop of blood. It can even tell you how old a rock is, by counting the atoms in it that slowly turn into other atoms, along with the ones they've turned into."),
  work("Work one through: two kinds of neon", ["Take neon atoms that have each lost one electron, send them through 1,000 volts and then into a field of 0.05 tesla. Where do they land?", "The lighter kind of neon has a mass of 20 units, which is 3.32 × 10⁻²⁶ kg. (One unit is very nearly the mass of a proton.) The charge is 1.6 × 10⁻¹⁹ coulombs."], [
    ["energy = 1.6 × 10⁻¹⁹ × 1,000 = 1.6 × 10⁻¹⁶ joules", "We start with the energy, which is charge times voltage."],
    ["2 × 3.32 × 10⁻²⁶ × 1.6 × 10⁻¹⁶ = 10.6 × 10⁻⁴²", "To get the radius we need the momentum, and for that we need 2 m × energy."],
    ["p = √(2 × 3.32 × 10⁻²⁶ × 1.6 × 10⁻¹⁶) = 3.26 × 10⁻²¹ kg·m/s", "The momentum is the square root of that. The root of 10.6 is 3.26, and the root of 10⁻⁴² is 10⁻²¹."],
    ["R = p/(q B) = 3.26 × 10⁻²¹ ÷ (1.6 × 10⁻¹⁹ × 0.05) = 0.41 m", "Dividing by charge times field gives the radius."],
    ["√(22/20) = 1.049", "Some neon atoms have a mass of 22 units. We don't have to start over for them, because only the mass is different and the radius goes as its square root.", "The heavier atoms have 22 units instead of 20. By what factor is their circle larger?"],
    ["0.41 × 1.049 = 0.43 m", "So the heavier atoms have a radius about 2 cm larger."],
    ["2 × 0.43 − 2 × 0.41 = 0.04 m", "They land at 2 R, which doubles the difference. The two spots are 4 cm apart."],
  ], "In 1912, J. J. Thomson saw neon split in two in a similar kind of machine. It was the first sign that atoms of an ordinary, stable element don't all weigh the same."),
  number("In a mass spectrometer, carbon-12 atoms make a circle of radius 50 cm. Carbon-14 atoms, with 14 units of mass instead of 12, enter with the same energy and charge. How much farther from the slit do they land, in cm?", 8, "cm", "The radius goes as the square root of the mass. And don't forget that they land at 2 R from the slit.", "The new radius is 50 × √(14/12) = 54.0 cm. That's 4.0 cm more, so they land 8.0 cm farther away. Machines of this kind count carbon-14 atoms to find the age of old wood."),
  read("Catch more of them",
    "Our half circle wastes most of the particles. A source sends them out in all directions, but the magnet brings together only the ones that start a little to the left or right. A particle that starts upward, along the field, feels no force in that direction, so it climbs on a corkscrew until it hits a wall. What we catch is just a thin, flat sheet. Can we do better?"),
  read("A whole cone in one spot",
    "We can, by putting that corkscrew to work. Place the source inside a long coil, where the field runs along the axis. A particle that leaves at an angle now circles and moves forward at the same time.",
    told(cone),
    "Look at it from behind, along the axis, and you don't notice the forward motion. All you see is a circle that starts on the axis, like the four on the left. A circle comes back to where it started, so after one full turn the particle is back on the axis.",
    "How far forward has it moved by then? That's its speed along the axis times the time for one turn. The time is the same for all of them, and the forward speed is the same for all particles that have the same momentum and leave at the same angle to the axis. So they all cross the axis at the same point, whichever side they started toward. You can see that happen on the right, where the four paths are drawn from the side.",
    "Now we're collecting a whole cone of particles instead of a thin sheet, and a ring-shaped opening lets just that cone through. Machines like this were used to study the electrons that come out of radioactive atoms."),
  read("A lens made of voltage",
    "Bringing particles back together at one point is what a glass lens does with light, and a glass lens can make a picture. So could we make pictures with electrons? We'd need a lens for them: something that bends every electron toward the axis, the line down the middle.",
    "One way is to put two metal tubes in a row, with a gap between them, and give them different voltages. An electric field now runs from the wall of one tube to the wall of the other. It has to leave the metal at right angles, so it can't go straight across the gap. It sags in toward the axis and comes back out, like a rope hanging between two posts.",
    told(tubes),
    "In the drawing the tubes are cut open so you can see inside. The force on an electron follows these curved lines. (Its charge is negative, so it's pushed against the direction of the field, but along the same lines.) So an electron flying beside the axis is pushed inward in one half of the gap and outward in the other half."),
  read("Why the two pushes do not cancel",
    "You'd expect the inward push and the outward push to cancel. They almost do, but the electron doesn't have the same speed in both halves, and that matters, because the momentum it gets from a push is the force times the time it lasts.",
    "Say the electron is being sped up. The first push is forward and inward, and it comes while the electron is still slow, so it has more time to act. The second push is forward and outward, but by then the electron is moving faster and gets through sooner.",
    "Let's put in some numbers. If both pushes are equally strong over the same distance, and the speed is 10 in the first half and 12 in the second, the times go as 1/10 and 1/12, which is 0.100 and 0.083. Inward wins by the difference, 0.017."),
  read("And with the voltage turned around?",
    "Then the electron is slowed down, and every push reverses. Now it goes backward and outward first, and backward and inward second. So does the lens spread the beam instead?",
    told({ kind: "pair", names: ["Sped up", "Slowed down"], left: halves(true), right: halves(false) }),
    "No! The outward push now comes first, but that's when the electron is still fast. By the time it gets to the inward push it has slowed down, so once again the inward push has more time to act.",
    "Inward wins both times, so this kind of lens always focuses a beam and never spreads it. Keep that in mind, because it's going to cause the builders of microscopes decades of trouble."),
  ask("You swap the two voltages on such an electric lens. What does it do to a beam of electrons?", 1, [["It now spreads the beam", "That sounds natural, since every push reverses. But the order of the pushes reverses too, and the slow half always wins."], ["It still gathers the beam", "Right. Either way, the electron spends more time in the half that pushes it inward."], ["Nothing anymore, because the pushes cancel", "They'd cancel only if the speed were the same in both halves, and a voltage changes the speed."]]),
  read("A lens made of magnets",
    "You can also make a lens from a short coil wrapped around the beam. At first that doesn't look promising. The electrons fly along the axis of the coil, the field inside points along the axis as well, and along the field there's no force.",
    "But a coil has ends. Far in front of it the field lines are spread out, and they have to crowd together to get in, so at the mouth of the coil they lean in toward the axis. At the other end they spread out again and lean away from it.",
    told(shortCoil),
    "The coil in the drawing is cut open too, and the gold circles are its wires. At the left mouth I've split the field into a part along the axis and a small part that points straight at the axis. Let's call that one the leaning part. It's small, but it sets everything else in motion."),
  work("Three pushes, one after the other", ["Let's follow a particle that flies in parallel to the axis but a little to one side of it. The force is always at right angles to both the motion and the field, and that's enough to tell us where it goes.", told(threePushes), "In the drawing you're looking along the axis in the direction the particle flies, so the coil is the big ring. I've used a positive charge, because that's what the right-hand rule is made for. We'll get to the electron at the end."], [
    ["On the way in: a push around the axis", "The particle moves forward, and the leaning part of the field points at the axis. The only direction at right angles to both is sideways, around the axis. So the particle begins to turn around the axis.", point("left.leaning", "left.push")],
    ["Inside: a push toward the axis", "Now that it's moving around the axis, the strong field along the axis can act on that motion. The force has to be at right angles to both, so it points either in or out, and it turns out to be in.", "The particle moves around the axis, and the field points along it. Which directions are left for the push?", point("right.turning", "right.field", "+right.push")],
    ["Check it with your right hand", "The charge is to the right of the axis, and both its motion and the main field point away from you. At the mouth the leaning part points left. Curl your fingers from “away” to “left” and your thumb points up, so the charge moves up. Inside, curl them from “up” to “away” and your thumb points left, toward the axis.", point("left", "right")],
    ["For an electron, or with the current turned around", "The first push reverses, so the particle goes around the axis the other way. But then the second push reverses twice, once for the charge or the field and once for that motion, so it still points inward."],
    ["On the way out: the turning stops", "At the far end the field leans the other way, so it takes back the motion around the axis that the first end gave."],
  ], "All that's left in the end is the push inward, which is exactly what we wanted from a lens."),
  read("Why the strength goes as B²",
    "On the way through, all the electrons turn around the axis by the same angle. So the picture comes out rotated, which does no harm.",
    "How strong is this lens? If you double the field, the particle turns around the axis twice as fast. The inward force comes from the field acting on that motion, so it doubles once because of the motion and once more because of the field. That makes the strength go as B². It also explains why reversing the current changes nothing: B becomes −B, and the square is the same.",
    "The square is why the coil in a microscope sits in an iron shell with just one narrow slot. The iron squeezes the field into a few millimeters, where it's very strong. Suppose the same coil gives a field ten times as strong over a tenth of the length. The square makes that a hundred times stronger, and even over a tenth of the length, the lens ends up ten times as strong."),
  read("How strong it is",
    "We describe a glass lens by its focal length f, the distance behind the lens at which parallel rays meet. A strong lens has a short f, so a good measure of strength is 1/f. For a thin magnetic lens it turns out to be",
    "1/f = (q/(2 p))² × (sum of B² × length along the axis)",
    "To get the sum, you cut the axis into short pieces, multiply the square of the field in each piece by the length of the piece, and add them all up.",
    "Most of this you could have guessed. We've just seen where B² comes from, and a longer field has more time to act. The momentum p is on the bottom, and it's squared too, because it counts twice. A particle with more momentum gets through the field sooner, so the push inward has less time to work. And the same push changes its direction by less, because there's more forward momentum to turn."),
  work("Put in numbers", ["In a typical microscope the electrons have gone through 200,000 volts. That takes them to 0.7 of the speed of light, so we need the relativistic momentum, which is 2.64 × 10⁻²² kg·m/s. Say the field is half a tesla over 5 mm of the axis. What's the focal length?"], [
    ["q/(2 p) = 1.6 × 10⁻¹⁹ ÷ (5.28 × 10⁻²²) = 303", "First we need the charge divided by twice the momentum."],
    ["303² = 91,800", "The formula uses its square."],
    ["0.5² × 0.005 = 0.00125", "The field is the same over the whole 5 mm, so the sum has only one piece, B² times the length."],
    ["1/f = 91,800 × 0.00125 = 115", "Multiplying the two gives the strength, per meter."],
    ["f = 1/115 = 0.0087 m", "Flip it over, and the focal length is about 9 mm."],
  ], "So a coil and some iron can take electrons moving at 0.7 of the speed of light and bring them together within the width of your finger."),
  read("Where that formula comes from",
    "So where do q/(2 p) and its square come from? We already know the story, so we only have to put numbers on it. An electron flies in at a distance r from the axis, and we follow it through the three pushes.",
    "First we'll ask how fast it goes around the axis once it's inside. Then we'll find how hard the strong field pushes it inward, and finally how far behind the lens it meets the axis.",
    "To keep things short we'll assume the lens is thin. Then the electron gets through so quickly that its distance r hardly changes inside, and only its direction does."),
  work("How fast does it go around?", ["At the mouth of the coil, the leaning part of the field pushes the electron around the axis. We want its speed u around the axis once it's inside. To find it we need to know how much leaning field there is, and there's a neat way to get that.", told(fluxTube)], [
    ["Flux through a circle of radius r inside: B π r²", "Draw a circle of radius r around the axis, inside the coil. The field B goes straight through it, so the flux is field times area.", point("circle", "lines")],
    ["All of it came in through the side", "Now slide the circle back along the axis until it's far outside, where there's no field. As it moves it sweeps out a tube. Magnetic field lines have no ends, so every line that goes through the circle inside must have entered through the side of the tube.", point("tube", "lines")],
    ["Leaning field, added up along the way = B π r² ÷ (2π r) = B r/2", "The flux through the side is the leaning field times the area of the side, which is 2π r around times the length. So if we divide the flux by 2π r, we get the leaning field added up along the whole length.", point("leaning part", "tube")],
    ["Push × time on one meter: q v × leaning field × 1/v", "At each place the force is q v times the leaning field, and the electron spends a time 1/v on each meter. So the speed cancels: a faster electron is pushed harder, but for less time.", "The push grows with the speed v, and the time on each meter is 1/v. What is left of v?"],
    ["Momentum around the axis = q B r/2", "Force times time is momentum. Added up along the way, that's q times the total leaning field we just found."],
    ["u = q B r/(2 m)", "Dividing by the mass gives the speed around the axis."],
  ], "Notice that u grows with r. An electron that's twice as far out goes around twice as fast, on a circle that's twice as big, and that's why they all turn by the same angle. It also means the outer electrons will get a stronger push inward, which is just what a lens needs."),
  work("Half of the push is left over", ["Now the strong field acts on this speed u and pushes the electron inward. But not all of that push brings it closer to the axis, because some of it is needed just to keep the electron going around.", told(halfLeft), "We're looking along the axis again, and the electron is the dot on the circle."], [
    ["Push inward: q u B", "The force is the charge times the speed around the axis times the field.", point("push", "u")],
    ["= q² B² r/(2 m)", "Here we've put in u = q B r/(2 m)."],
    ["Used up: m u²/r", "It takes this much force to hold the electron on a circle of radius r. Without it, the electron would fly off outward.", point("path", "u")],
    ["= q² B² r/(4 m)", "Put in u again, and this comes out to exactly half of the push.", "Put in u. Is it as much as the push, or less?", point("push", "+used up")],
    ["Left over: q² B² r/(2 m) − q² B² r/(4 m) = q² B² r/(4 m)", "So the other half is left over, and that's the part that moves the electron toward the axis.", point("push", "used up", "+left over")],
  ], "What's left is proportional to r, like the pull of a spring: twice as far out, twice the force. Now let's see where that sends the electron."),
  work("From the push to the focus", ["To find where the electron meets the axis, we need to know how steeply its path leans, meaning how far it moves inward for each meter it goes forward.", told(toTheFocus)], [
    ["Time in the field: length/v", "The push acts for as long as the electron is in the field."],
    ["Momentum inward: q² B² r/(4 m) × length/v = q² B² r × length/(4 p)", "Force times time gives the momentum inward. The m and the v on the bottom combine into p."],
    ["Lean = q² B² r × length/(4 p²)", "The lean is the inward momentum divided by the forward momentum p. If a tenth of the momentum points inward, the electron moves in by 1 cm for every 10 cm it goes forward.", point("lean", "path", "ahead")],
    ["Lean = r × (q/(2 p))² × B² × length", "This is the same thing written more neatly, since q²/(4 p²) is the square of q/(2 p)."],
    ["Lean needed: r/f", "An electron that starts at a distance r has to move in by r over the distance f if it's going to reach the axis there.", point("r", "f", "path", "lean")],
    ["1/f = (q/(2 p))² × B² × length", "Set the two leans equal, and r cancels.", "Set the two equal. What happens to r?", point("path", "second", "f")],
  ], "It matters that r cancels, because it means electrons at every distance from the axis meet at the same place, like the orange path and the blue one. That's what makes this a lens. If B changes along the axis, you add up B² × length piece by piece. And since m and v appear only as the product p, the formula holds for fast electrons too, if you use their true momentum."),
  number("A magnetic lens in an electron microscope has a focal length of 8 mm. You double its field everywhere. What is the focal length now, in mm?", 2, "mm", "The strength 1/f goes as the square of the field.", "Twice the field makes the lens four times as strong, so the focal length is 8 ÷ 4 = 2 mm."),
  read("Seeing atoms",
    "Why go to all this trouble when we have glass lenses? Because light is too coarse. A water wave passes a thin reed as if it weren't there, and in the same way a light wave can't show you things much smaller than its own wavelength. For light that's about half a thousandth of a millimeter, thousands of times the size of an atom.",
    "Electrons are waves too, with a wavelength λ = h/p, where h is Planck's constant. For our electrons after 200,000 volts that comes to 6.63 × 10⁻³⁴ ÷ (2.64 × 10⁻²²) = 2.5 × 10⁻¹² m, or 0.0025 nanometers. An atom is about 0.25 nanometers across, so these waves are a hundred times smaller than an atom."),
  read("Why the lens spoils it",
    "With waves that small, seeing atoms should be easy. But for many years nobody could do it, and the trouble was the lens. Rays far from the axis get bent too strongly, so they cross it too early, and a point in the object turns into a small disc in the picture.",
    told(outerRays),
    "Glass lenses have the same fault, but there you can fix it by adding a second lens that spreads the light and has the opposite error. And we've just seen that these electron lenses never spread! So people had to block the outer rays and use only the thin middle of the beam, less than a hundredth of a radian to each side of the axis, or about half a degree.",
    "That brings back another problem, because a wave that goes through a narrow opening fans out, as we saw with slits. So you get one blur if you open the lens wide, and a different one if you close it down."),
  work("Two blurs that pull apart", ["Let's put numbers on these two blurs. Take electrons from 200,000 volts and a lens whose error is 1 mm, which is typical. (The error is given as a length, and you'll see in a moment how it's used.) We'll measure the opening as an angle, from the axis to the edge of the beam, in thousandths of a radian."], [
    ["Opening 5: waves 0.31 nm", "The blur from the waves is 0.61 λ divided by the opening, or 0.61 × 0.0025 ÷ 0.005. The 0.61 comes from the opening being round."],
    ["Opening 5: lens 0.03 nm", "The blur from the lens is a quarter of its error times the cube of the opening, ¼ × 1 mm × 0.005³. The quarter is there because we focus at the place where the spot is smallest, a little in front of the focus. The deeper steps later on show where the cube comes from."],
    ["Opening 10: waves 0.15 nm", "Doubling the opening cuts the wave blur in half.", "Now open the lens twice as wide. What happens to each of the two?"],
    ["Opening 10: lens 0.25 nm", "But it makes the lens blur eight times as large, because 2 × 2 × 2 = 8."],
  ], "At 5 the waves are the problem, and at 10 the lens is. The best opening has to be somewhere in between."),
  graph("The best opening", "Now look for the opening that gives the smallest blur, then reduce the lens error and see how much you gain.", "lensblur", "If the opening is too narrow the waves spread, and if it's too wide the lens spoils the picture. With an error of 1 mm, the best you can do is about 0.23 nm, which is the size of an atom. More voltage helps a little. But cut the lens error to 0.01 mm and the blur drops to 0.07 nm."),
  read("How the lens was cured",
    "The way out took sixty years to build. In 1936 Otto Scherzer proved that these lenses always make the same kind of error, but his proof holds only if the lens is round, if its fields are steady, and if there are no charges sitting in the beam. He also pointed out what that means: to get rid of the error, you have to give up one of the three.",
    "In the late 1990s people finally made it work by giving up roundness. They built correctors out of many magnets that aren't round, controlled by a computer, and these add an error of the opposite kind, just as the spreading glass lens does for light. The best microscopes today show details smaller than 0.05 nanometers, and you can see the single atoms in a crystal."),
  read("Going deeper: why round lenses always err the same way",
    "(The steps marked “Going deeper” work out in full what the other steps only use. You can skip them and still follow the rest.) Let's see for ourselves that a round magnetic lens always bends the outer rays too much, however you build it.",
    "Earlier we assumed that the field along the axis is just as strong at a distance r as it is on the axis itself. That's nearly true, but not quite, and the small difference is where the error comes from.",
    "Let B be the field on the axis. It's weak in front of the lens, strong inside, and weak again behind it. B′ is its slope, how much B grows for each small step forward. B″ is the slope of that slope. At the peak of the field the slope goes from up to down, so B″ is negative there.",
    "The calculation is long, but each piece is something we've done before. First we find the field beside the axis. Then we repeat the old steps with it. Then we add everything up along the axis, and that's where the surprise comes."),
  work("Going deeper: the field beside the axis", ["How strong is the field at a distance r from the axis, compared with B on the axis itself?", told(tinySquare)], [
    ["Outward part = −½ r B′", "Where B falls along the axis, field lines have to leave through the side, so they lean outward. We found from the flux that this leaning part is r/2 times the rate at which B falls, and that rate is −B′."],
    ["No current flows in the tube, so B has no curl", "That means if you walk around a tiny square like the one in the drawing and add up the field along your way, you get zero. The two long sides differ because the straight part changes as you go outward. The two outward sides differ because the leaning part changes along the axis. For the total to be zero, those two changes must be equal.", point("square", "long sides", "outward sides")],
    ["Slope of the straight part, on the way out = −½ r B″", "That means we only need to know how the leaning part −½ r B′ changes along the axis. There r stays the same, and the slope of B′ is B″."],
    ["The whole change on the way out: −¼ r² B″", "Now add up these slopes from the axis out to r. The sum of r is ½ r², and ½ times ½ is ¼."],
    ["Field along the axis, at the distance r: B − ¼ r² B″", "So this is the value on the axis plus the change. At the peak B″ is negative, which makes the field a bit stronger beside the axis than on it. That makes sense, since you're closer to the wires of the coil.", point("long sides", "r")],
  ], "The extra piece grows as the square of r. That's where the error begins."),
  work("Going deeper: how fast it turns now", ["Now we repeat the old steps with this better field. We start with the flux through the circle of radius r, and from that we get the speed u around the axis."], [
    ["One thin ring: 2π r dr × (B − ¼ r² B″)", "The field isn't the same everywhere in the circle anymore, so we cut the circle into thin rings of width dr. Each ring is 2π r around, and the field is the same all along it."],
    ["First part: 2π B × ½ r² = π r² B", "Adding up the rings for the first part gives the flux we had before, because the sum of r is ½ r²."],
    ["Second part: −2π × ¼ B″ × ¼ r⁴ = −(π/8) r⁴ B″", "In the second part we have r three times, once from the ring and twice from the field, and the sum of r³ is ¼ r⁴."],
    ["Flux = π r² B − (π/8) r⁴ B″", "Together they give the full flux."],
    ["u = q × flux/(2π r m)", "From here it's the same as before. Dividing the flux by 2π r gives the leaning field along the way, multiplying by q gives the momentum, and dividing by m gives the speed."],
    ["u = (q/(2 m)) (r B − (1/8) r³ B″)", "Put in the flux and simplify. Without the second part, this is our old q B r/(2 m)."],
  ], "At the peak B″ is negative, so the second part adds to the first, and the electron goes around a little faster than we thought."),
  work("Going deeper: the push that is left over now", ["The inward push that's left over is q u × (field along the axis) − m u²/r. When we put everything in, each bracket has a large part and a small correction. We'll keep the first correction and drop anything with higher powers of r."], [
    ["(r B − (1/8) r³ B″) × (B − ¼ r² B″)", "This is q u times the field, leaving out the factor q²/(2 m) in front."],
    ["= r B² − ¼ r³ B B″ − (1/8) r³ B B″ + …", "Multiply it out. If r is a tenth of the length of the lens, the r³ terms are about a hundredth of the first one. The last term has r⁵ and is only about a ten-thousandth, so we drop it."],
    ["The push is (q²/(2 m)) (r B² − (3/8) r³ B B″)", "The two r³ terms add up, because ¼ is 2/8."],
    ["Going around uses up (q²/(4 m)) (r B² − ¼ r³ B B″) of it", "This is m u²/r. We square the bracket in u, drop the tiniest term again, and divide by r."],
    ["The push again, with the same factor: (q²/(4 m)) (2 r B² − ¾ r³ B B″)", "Before we can subtract, both need the same factor in front. So we halve the factor and double the bracket."],
    ["push left over = (q²/(4 m)) (r B² − ½ r³ B B″)", "Now subtract one bracket from the other: 2 − 1 = 1, and ¾ − ¼ = ½.", "Take one bracket from the other. What is left of the two parts?"],
  ], "The first part is the lens we already know. The second is its error, and it goes as r³, which is where the cube in the blur comes from."),
  work("Going deeper: can a clever coil help?", ["B B″ is positive in some places and negative in others, so the error pushes inward here and outward there. Couldn't a clever coil make the two balance, or even make the error help us? To find out, we add it up along the axis."], [
    ["The product B B′ has the slope B′² + B B″", "This is the product rule: the slope of the first times the second, plus the first times the slope of the second."],
    ["In front of the lens and behind it, B B′ = 0", "Out there the field itself is zero."],
    ["Sum of (B′² + B B″) along the axis = 0", "If you add up all the slopes along a path, you get the total change from start to finish. B B′ starts at zero and ends at zero, so its slopes have to add up to zero.", "A path starts at sea level and ends at sea level. What do all its climbs and falls add up to?"],
    ["Sum of −B B″ = sum of B′²", "Move one of them to the other side. We never had to say what the coil looks like, so this holds for all of them."],
    ["lean = (q/(2 p))² × (r × sum of B² + ½ r³ × sum of B′²)", "Now we turn the push into a lean as before, multiplying by the time and dividing by p. In the second part we've replaced the sum of −B B″ by the sum of B′²."],
  ], "Both sums are sums of squares, and a square is never negative. So the second part always adds to the first. The outer rays are always bent too much, no matter how you wind the coil or shape the iron."),
  read("Going deeper: no way around it, and three ways out",
    "To get rid of the error, the sum of B′² would have to be zero, so B′ would have to be zero everywhere. But then the field never rises from zero in the first place, and you have no lens at all.",
    "We did this for a thin lens, where r hardly changes on the way through. Scherzer did it for any round lens, including electric ones. He had more terms to deal with, but in the end he too was left with nothing but squares.",
    "You can also see from our derivation what it would take to escape. We assumed that nothing in the tube carries current, so putting charge or current into the beam breaks the argument. We also used circles around the axis and fields that don't change in time. Give up either one, and the argument no longer holds."),
  ask("The waves of the electrons are a hundred times smaller than an atom. Why did microscopes still fail to show atoms for so long?", 2, [["Electrons are too big to show something as small as an atom", "What limits them is their wavelength, and that's far smaller than an atom."], ["The electrons get lost on their way down the empty tube", "There's almost no air in the tube, so hardly anything gets in their way."], ["The lens blurs a wide beam, and waves blur a narrow one", "Right. There's a best opening in between, but with round lenses the blur there is still about as large as an atom."]]),
  read("A ring that keeps its beam",
    "Now let's go from the smallest things to the biggest machines. In a uniform field R = p/(q B), so a particle with a thousand times the momentum needs a circle a thousand times as big. If you did that with a spiral, as in the cyclotron, the magnet would have to fill the whole disc from the center out to the last circle, and it would be gigantic.",
    told(twoMachines),
    "There's a cheaper way. Keep the particles on one circle, in a narrow tube, and raise the field as their momentum grows. If p doubles and B doubles too, p/(q B) stays the same, so the circle does too. Now you need magnets only along the tube, as on the right in the drawing, where gold marks the field.",
    "The pushes forward come from an electric field at one or a few places on the ring, timed so that it helps each time the particles come by. A machine like this is called a synchrotron."),
  work("How large must the circle be?", ["How much energy can a ring hold? Let's find the energy that goes with a field B and a radius R."], [
    ["energy = p c", "In the lesson on mass and energy we had energy² = (p c)² + (m c²)². These particles have energies many times their m c², so the second square hardly matters. Even at ten times m c², it's only a hundredth of the total."],
    ["p = q B R", "This is our formula R = p/(q B), solved for the momentum."],
    ["energy = q c B R", "Putting p into the first line gives the energy in joules."],
    ["energy in electron volts = c B R", "One electron volt is the charge of one electron times 1 volt. So for particles with that much charge, we divide by q to get electron volts, and the q cancels.", "How do you turn joules into electron volts?"],
    ["energy in electron volts = 3 × 10⁸ × B × R", "Here 3 × 10⁸ is the speed of light, B is in tesla and R is in meters."],
    ["R = 10⁹ ÷ (3 × 10⁸ × 1) = 3.3 m", "For example, electrons with 1 billion electron volts need this radius in a field of 1 tesla."],
  ], "Twice the energy takes either twice the field or twice the circle. And the field has a limit, about 2 tesla with iron and about 8 in the strongest magnets of today's rings. After that, all you can do is build a bigger ring."),
  number("In a ring that makes X-rays, electrons have an energy of 3 billion electron volts. The bending magnets have 1.2 tesla. What is the radius of the bend, in meters?", 8.33, "m", "Energy = 3 × 10⁸ × B × R. Solve for R.", "3 × 10⁹ ÷ (3 × 10⁸ × 1.2) = 8.33 m. The whole ring is much bigger than that, because there are long straight sections between the magnets."),
  read("Bringing strays back",
    "In a ring the particles go around millions of times, and none of them starts out perfectly. Without some help, even a tiny error in direction would sooner or later send a particle into the wall. So the field itself has to bring the strays back.",
    "The simplest way to do that is to let the field change a little across the tube. Say it gets weaker toward the outside, and let n tell us how fast: if you go out by 1% of the radius, the field drops by n percent. With n = 0 the field is uniform, and with n = 0.6 it drops by 0.6%.",
    "A particle can stray in or out, and it can stray up or down. We'll look at in and out first."),
  work("In and out", ["Suppose a particle has drifted a little too far out, onto a circle that's 1% too big. We'll compare the force it needs there with the force it gets.", neededAndGiven, "In the drawing, farther out is to the right. The orange line is the force a circle of that size needs, and the other two are what the field provides for two values of n. All three agree on the true circle, and our particle is at the dotted line."], [
    ["Needed: 1% less force", "Staying on a circle takes m v²/R. The speed is the same and R is 1% bigger, so the bigger circle needs 1% less force.", point("needed")],
    ["Provided: n percent less force", "The force is q v B, and out there B is weaker by n percent.", point("n = 0.6", "n = 1.5")],
    ["n = 0.6: needs 1% less, gets 0.6% less", "The particle gets more force than it needs, by 0.4%. The force points inward, so the particle is pulled back in.", "It gets more than it needs. Which way does that send it?", point("needed", "n = 0.6")],
    ["n = 1.5: needs 1% less, gets 1.5% less", "Now the force is too weak to hold it. The particle drifts farther out, where the field is even weaker, and it's lost.", point("needed", "n = 1.5")],
    ["Push back in proportion to 1 − n", "The 1 is how much the force may drop, and n is how much it does drop. The difference is what brings the particle back."],
  ], "So we need n to be smaller than 1. A particle that's too far in works the same way in reverse: it needs 1% more force but gets only n percent more, so it swings back out."),
  work("Now up and down: the lines lean", ["If the field gets weaker toward the outside, its lines can't be straight. They have to bulge outward, and we can see why from the curl. No current flows in the gap between the poles, so the curl of B is zero there. That means if you walk around any small loop and add up the field along your way, you get zero.", told(uprightLoop)], [
    ["Take a small upright loop, 1 cm by 1 cm", "Its bottom side lies in the middle plane, halfway between the poles. The field points up, and let's say it's 1.00 at the inner side of the loop and 0.99 at the outer side.", point("loop", "middle plane", "lines")],
    ["Up at the inner side: +1.00", "Here you walk with the field for 1 cm, where it's strong.", point("inner")],
    ["Down at the outer side: −0.99", "Here you walk against the field, where it's a little weaker.", point("outer")],
    ["Along the bottom: 0", "The upper and lower poles are mirror images, so in the middle plane the field stands exactly upright and has no part along the bottom.", point("bottom", "middle plane")],
    ["So the top must give −0.01", "The first three sides add up to +0.01, and the total has to be zero.", "So far we have 1.00 − 0.99. What must the fourth side give, so that nothing is left?", point("top", "+share")],
    ["Up there the lines lean inward, by 1 part in 100", "You walk outward along the top, and the field along your way is negative, so it must lean a little inward. Halfway up it leans half as much.", point("top", "share", "lines")],
  ], "Below the middle plane everything is mirrored, so there the lines lean outward as they go up. A line that starts at the lower pole goes up and out, stands upright in the middle, and comes back in above. The faster the field drops toward the outside, the more the lines bulge."),
  read("The leaning lines push strays back",
    "That bulge is exactly what helps us up and down, because the force is always at right angles to the field.",
    told(tilted),
    "In the drawing a positive particle is flying toward you. In the middle plane the field is upright and the force points straight in. Above the middle the lines lean inward, so the force tilts with them and points in and a little down. Below the middle it points in and a little up. Either way, the particle is pushed back toward the middle.",
    "How strong is that push? The more the field drops, the more its lines lean, so the push goes as n, and it helps only if n is greater than 0. If the field got stronger toward the outside, the lines would lean the other way and the force would drive strays into the poles."),
  graph("Two wishes at once", "Read off both pushes for different values of n. If a push is below zero, it drives the particle away.", "guidefield", "Only between 0 and 1 are both of them above zero. And whatever you add to one, you take away from the other, so neither can be strong. The beam makes less than one full swing on each trip around, and it wanders far from its circle, so the tube has to be wide and the magnets around it huge. At n = ½ the two pushes are equal. That's useful for sorting particles, because such a magnet focuses a beam sideways and up and down at the same place."),
  work("Going deeper: how often does it swing?", ["The readout also gave the number of swings a stray makes on each trip, and it was always less than one. Let's see where that comes from. Take a particle that's too far out by a small distance x."], [
    ["Too far out by the share x/R", "On a ring with a radius of 10 m, being 1 cm too far out is a share of 0.001."],
    ["Push back = (1 − n) × (x/R) × m v²/R", "The full force that holds the particle on its circle is m v²/R. We saw with the 1% example that the push back is (1 − n) times the share it's off by."],
    ["Push back = stiffness × x", "That's proportional to x, just like the pull of a spring. The stiffness of this spring is (1 − n) m v²/R²."],
    ["Swing: √(stiffness/m) = √(1 − n) × v/R", "A mass on a spring swings at √(stiffness/m) radians per second, and here the mass cancels.", "What do you know about a mass on a spring?"],
    ["Turn: v/R", "Meanwhile the particle goes around the ring at v/R radians per second."],
    ["Swings per turn: √(1 − n), and √n up and down", "Divide one by the other. Up and down it's the same argument with n in place of 1 − n. For n = 0.6 you get 0.63 and 0.77."],
  ], "Both 1 − n and n are below 1, so their roots are too, and a stray never finishes a full swing in one trip. In a ring 200 meters around, it flies more than 200 meters before one swing is over, and that gives it plenty of time to wander."),
  ask("The magnets of a ring are shaped so that the field drops by 2% if you go out by 1% of the radius. What happens to the beam?", 1, [["It is held tightly in all directions, since the field changes so much", "Up and down it's held tightly. But 1% farther out a particle needs only 1% less force, and here it gets 2% less, so it drifts out more and more."], ["It is held up and down, but particles are lost sideways", "Right. With n = 2 the push in and out is 1 − 2 = −1, so it drives strays away. What one direction gains, the other loses."], ["It is held sideways, but particles are lost up and down", "That would happen if the field got stronger toward the outside, with n below 0, because then the lines would lean the other way."]]),
  read("A magnet with four poles",
    "To hold a beam tightly we need something stronger, a real lens. Take a magnet with four poles arranged like the corners of a square around the tube, north and south alternating. In the center the four cancel and the field is zero. From there it grows steadily in every direction, so 2 cm out it's twice as strong as 1 cm out. That's just what you want in a lens: a particle in the center feels nothing, and the farther one has strayed, the harder it's pushed.",
    fourPoles("A magnet with four poles, seen along the beam. North poles are at the upper right and the lower left, south poles at the other two corners. The field lines run from north to south: down on the right side, up on the left side, to the left above the middle and to the right below it. A positive particle that has strayed to the right is pushed left, one that has strayed to the left is pushed right", [...strayed([1.02, 0], 0.18, "orange", "push", "right"), ...strayed([-1.02, 0], 0.18, "orange", "push", "left")]),
    "Which way is it pushed? In the drawing you're looking along the beam, and a positive particle flies away from you. The field runs from north to south, so on the right side it points down. Curl the fingers of your right hand from “away” to “down” and your thumb points left, toward the center.",
    "On the left side the field points up, so the push reverses and points right, which is toward the center again. A particle that strays to either side gets pushed back."),
  read("What one side gains, the other loses",
    "Now try a particle that has strayed upward. Above the center the field points left. Curl your fingers from “away” to “left” and your thumb points up, away from the center. Below the center everything reverses and the push is down, which is away from the center too.",
    fourPoles("The same magnet with four poles. The particles that have strayed left or right are pushed toward the middle, those that have strayed up or down are pushed farther out", [...strayed([1.02, 0], 0.18, "orange", "in", "sideways"), ...strayed([-1.02, 0], 0.18, "orange", "in", "sideways"), ...strayed([0, 0.8], 2.05, "purple", "", "upright"), ...strayed([0, -0.8], 2.05, "purple", "", "upright"), { text: "out", at: [0, 2.1], tone: "purple", name: "upright" }, { text: "out", at: [0, -2.1], tone: "purple", name: "upright" }]),
    "So the magnet that squeezes the beam sideways spreads it up and down. It's like a saddle. Put a marble on it, and along the horse it rolls back to the middle, but across the horse it rolls off.",
    "You can't fix this with a better design, because it's the same rule we met in the ring: where no current flows, what one direction gains, the other loses. In the ring the two pushes were 1 − n and n, which always add up to 1, and that 1 was there only because the path is curved. On a straight path they add up to 0. So if one of them pushes strays back, the other pushes them out, equally hard. It looks hopeless."),
  work("How strong is such a lens?", ["Before we give up, let's find the focal length of one of these magnets. Say the field grows by G tesla for each meter from the center, and the magnet has length L. A particle with charge q, speed v and momentum p flies through at a distance x from the center."], [
    ["Field: G x", "At a distance x the field has grown to G times x."],
    ["Push: q v G x", "The force is charge times speed times field."],
    ["Time: L/v", "That's how long the particle takes to cross a magnet of length L."],
    ["Sideways momentum: q G L x", "Force times time gives the momentum, and the speed cancels."],
    ["Lean of the path: q G L x/p", "Dividing by the forward momentum p tells us how far it moves sideways for each meter forward.", "How do you get from the sideways momentum to the lean of the path?"],
    ["A lens of focal length f: x/f", "To reach the center after a distance f, a particle that starts at x has to lean by x/f."],
    ["1/f = q G L/p", "Comparing the two, x cancels, so particles at every distance meet at the same place."],
  ], "A long magnet whose field grows quickly makes a strong lens, and a large momentum makes it weaker."),
  read("Strong, then strong the other way",
    "So one of these magnets squeezes in one direction and spreads in the other. What if we put a second one behind it, turned by 90°? Its north poles are now where the first one had its south poles, so every push is reversed.",
    "Whatever the first magnet squeezed, the second one spreads, and whatever the first one spread, the second one squeezes. They're equally strong, so you'd expect them to cancel and leave us with nothing. But they don't. Let's follow a particle through both and see why."),
  work("Follow one particle through both", ["The particle comes in level, a distance x from the center. The first magnet squeezes and the second one spreads, both with focal length f, and they're a distance d apart. We'll use letters, but keep some numbers beside them: x = 1 cm, f = 4 m and d = 2 m.", told(throughBoth)], [
    ["First magnet: inward by x/f", "The path is turned toward the center. With our numbers that's 0.01 ÷ 4 = 0.0025, or a quarter of a centimeter for each meter forward.", point("first", "path", "x")],
    ["At the second magnet: x − d × x/f = x (1 − d/f)", "Over the distance d the particle has moved in by d times x/f. With our numbers it's now only 0.5 cm from the center.", "How far from the middle is it when it gets to the second magnet?", point("path", "d", "+half")],
    ["Second magnet: outward by x (1 − d/f)/f", "The second magnet turns the path outward, but the particle is now closer to the center, where the magnet is weaker. With numbers we get 0.005 ÷ 4 = 0.00125, only half of the first turn. The dotted line shows where the particle would go without this magnet.", point("second", "alone", "+out")],
    ["x/f − x (1 − d/f)/f = x d/f²", "Subtract the outward turn from the inward one. With numbers, 0.0025 − 0.00125 = 0.00125."],
    ["What is left points inward", "This is greater than zero, so the path still leans toward the center.", point("out")],
    ["The other direction: f becomes −f, and f² stays", "Up and down, the first magnet spreads and the second one squeezes. For a spreading lens f counts as negative, but our result has only f², and (−4)² is the same as 4². So the pair squeezes in both directions."],
    ["Focal length F of the pair: x/F = x d/f², so F = f²/d", "A lens of focal length F turns the path by x/F, and we just compare. With our numbers it's 16 ÷ 2 = 8 m."],
  ], "The distance between the magnets is what makes it work. If you put them right on top of each other, d is zero and they really do cancel."),
  graph("Follow two particles", "Here are two particles that both start 1 cm from the center. One has strayed sideways and the other upward. Follow each of them through the pair.", "lenspair", "Behind the pair both paths lean toward the center, and equally steeply. The first particle has already been squeezed when it reaches the spreading magnet, so it goes through close to the center, where that magnet is weak. The second one gets spread first, so it reaches the squeezing magnet far out, where that one is strong."),
  number("Take the X-ray ring once more. For its electrons p/q is 1.2 tesla × 8.33 m = 10 tesla meters. A four-pole magnet there is 0.25 m long, and its field grows by 20 tesla for each meter from the middle. What is its focal length, in meters?", 2, "m", "1/f = q G L/p, so f is p/q divided by G L.", "20 × 0.25 = 5 tesla, and 10 ÷ 5 = 2 m. If you put an equal one, turned by 90°, 1 m behind it, the pair squeezes both ways with a focal length of 2²/1 = 4 m."),
  ask("A squeezing magnet and an equally strong spreading magnet, one behind the other, squeeze the beam in total. Why?", 0, [["The particles pass closer to the center in the spreading magnet, so it pushes less", "Right. And it's true whichever magnet comes first, because the squeezing and spreading themselves put the particles there."], ["The spreading magnet is always a little weaker than the squeezing one, even if they look alike", "They're equally strong. What's different is where the particle passes through them."], ["The particles lose energy inside the magnets, so the beam gets narrower", "A magnetic force does no work, so the speed stays the same."]]),
  read("What it was good for",
    "Nicholas Christofilos, an engineer in Athens, came up with this around 1950, but hardly anyone noticed. Ernest Courant, Stanley Livingston and Hartland Snyder found it again in 1952, and then it changed everything. If the beam is held tightly, particles stray only a little, so the tube can be narrow and the magnets around it small.",
    "You can see the difference in two machines built almost at the same time. The biggest one of the old kind started up in Dubna in 1957. Its magnet weighed 36,000 tonnes, and it reached 10 billion electron volts. Two years later, the new ring at CERN near Geneva reached 28 billion with about a tenth of the iron. Nearly every large accelerator since then has used magnets that squeeze and spread in turn."),
  read("Even here you can overdo it",
    "If strong lenses are good, are stronger ones even better? Only up to a point. In a long row of these magnets, the focal length has to be more than half the distance from one magnet to the next.",
    "If the lenses are stronger than that, each one turns the path so sharply that the particle shoots across the center and reaches the next lens on the other side, farther out than before. Being farther out, it gets turned even more sharply there. It swings wider and wider until it hits the wall."),
  read("Going deeper: when a row of lenses fails",
    "Where does that limit come from? We'll follow a particle from lens to lens and find the rule that connects one position to the next. Then we'll ask when that rule makes it swing back and forth, and when it makes it run away.",
    told(fiveLenses),
    "Put squeezing and spreading lenses in turn along a line, each a distance d from the next. In the drawing, numbers 1, 3 and 5 squeeze (gold), and 2 and 4 spread (blue). We'll call the particle's distance from the center at each lens x₁ to x₅, counting it as positive above the center line and negative below. Between lenses it flies straight."),
  work("Going deeper: from one lens to the next", ["Let's look at lens 3, which squeezes. We'll describe the path by its slope, meaning how much x grows for each meter forward, and ask what the lens does to it.", told(oneKink)], [
    ["Slope before lens 3: (x₃ − x₂)/d", "From lens 2 to lens 3 the particle goes straight from x₂ to x₃ over a distance d.", point("before", "x₂", "x₃", "d")],
    ["Slope after it: (x₄ − x₃)/d", "The next piece works the same way.", point("after", "x₃", "x₄", "d")],
    ["(x₄ − x₃)/d = (x₃ − x₂)/d − x₃/f", "The lens turns the path toward the center by x₃/f, so the slope goes down by that much.", "What does a lens do to the slope of a path at the distance x₃?", point("lens 3", "before", "straight on", "after")],
    ["x₄ − x₃ = x₃ − x₂ − (d/f) x₃", "Multiply everything by d. The last term is how far below the dotted line the particle arrives at lens 4.", point("straight on", "after", "+taken")],
    ["x₂ + x₄ = (2 − d/f) x₃", "Collect the terms: x₂ goes to the left and x₃ to the right, where there are now two of them."],
  ], "So if you know the position at two lenses, you know it at the next one. With f = 4 m and d = 2 m, for example, x₂ + x₄ is 1.5 times x₃."),
  work("Going deeper: only the squeezing lenses", ["It's awkward to follow two kinds of lenses at once. So let's get rid of the positions at the spreading lenses, x₂ and x₄, and keep only x₁, x₃ and x₅."], [
    ["x₁ + x₃ = (2 + d/f) x₂ and x₃ + x₅ = (2 + d/f) x₄", "This is the same rule at lens 2 and at lens 4. They spread, so f counts as −f and the minus turns into a plus."],
    ["x₁ + 2 x₃ + x₅ = (2 + d/f) (x₂ + x₄)", "If we add the two, x₂ and x₄ appear only as a sum, and we already know that sum.", "We know something about x₂ + x₄. What was it?"],
    ["Right side = (2 + d/f)(2 − d/f) x₃", "It was (2 − d/f) x₃, from the last step."],
    ["(2 + d/f)(2 − d/f) x₃ = (4 − d²/f²) x₃", "Multiply it out, and the two middle terms cancel."],
    ["x₁ + x₅ = (2 − d²/f²) x₃", "Finally, subtract 2 x₃ from both sides."],
  ], "Now only the squeezing lenses are left, and this one line tells us everything we need."),
  work("Going deeper: where the limit comes from", ["If the particle just swings back and forth about the center, its positions should follow a cosine, with an angle that grows by the same amount μ (mu) from each squeezing lens to the next. Let's see what our rule has to look like for that to work."], [
    ["x₁ = A cos(θ − μ), x₃ = A cos θ, x₅ = A cos(θ + μ)", "A is the size of the swing and θ (theta) is the angle at lens 3. One squeezing lens earlier the angle was smaller by μ, and one later it's larger by μ."],
    ["cos(θ − μ) + cos(θ + μ) = 2 cos μ × cos θ", "The two cosines are cos θ cos μ + sin θ sin μ and cos θ cos μ − sin θ sin μ. When you add them, the sines cancel."],
    ["x₁ + x₅ = 2 cos μ × x₃", "Multiply both sides by A."],
    ["2 cos μ = 2 − d²/f²", "Our rule said x₁ + x₅ = (2 − d²/f²) x₃, so for a swing the two numbers in front of x₃ have to be equal."],
    ["2 − d²/f² must be above −2", "A cosine can't go below −1, so the left side can't go below −2.", "The right side gets smaller and smaller if the lenses get stronger. How far down can 2 cos μ go?"],
    ["d²/f² less than 4, f more than d/2", "Then d/f has to be less than 2, and that's the limit we wanted."],
  ], "Up and down, the two kinds of lenses trade places, and you end up with the same rule."),
  work("Going deeper: beyond the limit", ["And what does the particle do if the lenses are too strong? Let's take f = 0.4 d and see."], [
    ["d²/f² = 1 ÷ 0.4² = 6.25", "This is well above the limit of 4."],
    ["x₁ + x₅ = −4.25 x₃", "Our rule gives 2 − 6.25 = −4.25. No swing can do that, because 2 cos μ is never below −2."],
    ["Try a particle whose x is multiplied by the same number at each step", "Call the number s. Then x₅ is s times x₃, and x₁ is x₃ divided by s, so we need 1/s + s = −4.25."],
    ["s = −4: −¼ − 4 = −4.25", "The number −4 does it."],
    ["4 × 4 × 4 × 4 × 4 = 1,024", "At each squeezing lens the particle is on the other side of the center, which is what the minus sign means, and four times as far out. After five of them it's a thousand times as far.", "Each squeezing lens makes it four times as far. How far is it after five of them?"],
  ], "A particle that was off by a hundredth of a millimeter is off by a centimeter after just five squeezing lenses, and it hits the wall."),
  number("In a row of magnets that squeeze and spread in turn, the focal length f is just as large as the distance d from one to the next. A stray particle swings about the middle. After how many squeezing magnets has it made one full swing? Use 2 cos μ = 2 − d²/f².", 6, "magnets", "With f = d the right side is 1. Which angle has a cosine of ½?", "cos μ = ½, so μ = 60°, and 360 ÷ 60 = 6. In a large ring the beam makes dozens of swings like this on each trip around, while in the old rings it made less than one."),
  read("A stick that stands by itself",
    "You can see the same trick on a table, with one push that helps, one that hurts, and a small difference between them that decides. Stand a stick on its end and it falls over, of course. But if you shake its foot up and down fast enough, it stays upright all by itself, with nobody balancing it.",
    "For half of each shake the stick is pushed away from upright, and for the other half it's pushed back. The push back comes when the stick is leaning a little more, so it's a little stronger, and it wins. It's the same with the two magnets, where the squeezing push catches the particle farther out.",
    "How fast do you have to shake? Take a light stick of length L with a weight on top. It stands if the greatest speed of the foot is more than √(2 g L), where g = 9.8 m/s². That's the speed a stone reaches when it falls the length of the stick. The deeper steps show where this comes from."),
  work("Why the push back wins", ["Let's take a stick 20 cm long and shake its foot 1 cm up and 1 cm down, 40 times each second. At some moment the stick leans by 0.100 radians, or about 6°. We'll compare two instants of the shake, one with the foot at the top and one with the foot at the bottom.", told(shakenStick)], [
    ["Foot at the top: gravity is 9.8 − 632 = −622 m/s²", "The foot moves so quickly that its acceleration reaches 632 m/s². At the top it's being slowed down, like an elevator stopping on its way up, and in an elevator like that you feel lighter. This one stops so hard that you'd fly up to the ceiling.", point("+left.pull", "left.foot")],
    ["Foot at the bottom: gravity is 9.8 + 632 = 642 m/s²", "Now the foot is being thrown back upward, and everything riding on it feels heavier.", "At the bottom the foot starts to go up. Do you feel lighter or heavier?", point("right.foot", "+right.pull")],
    ["At the top the stick leans by 0.105, at the bottom by 0.095", "A light stick can push its weight only along itself. So when the foot goes up 1 cm, the weight moves 1 cm along the slant, and that carries it 0.1 cm outward. On a 20 cm stick that adds 0.005 to the lean. At the bottom the lean is smaller by the same amount.", point("+left.lean", "left.stick", "+right.lean", "right.stick")],
    ["Top: 0.105 × 622 = 65 back", "The part of the pull across the stick is the lean times the pull. At the top gravity is upside down, so it pulls the weight back over the foot, like a balloon on a string.", point("left.pull", "+left.across")],
    ["Bottom: 0.095 × 642 = 61 away", "At the bottom gravity tips the stick over as usual. It's even a bit stronger than at the top, but the lean is smaller.", "Which of the two is larger now, the push back or the push away?", point("right.pull", "+right.across")],
    ["65 − 61 = 4", "So the push back wins, by a little."],
  ], "The two pushes are nearly equal, and the difference in lean decides between them. At other moments of the shake that difference is smaller, while ordinary gravity keeps pulling the whole time. That's why you have to shake fast enough."),
  read("A single atom, held in empty space",
    "Could you use a steady electric field to hold a charge in empty space? No, because in the lesson on Gauss's law we saw that there's always a way out. If the field pushes the charge back in two directions, it pushes it out in a third.",
    "But now we know what to do about it. Make the field switch back and forth quickly, so that the way out keeps turning into the way in. Then the push back wins in every direction, just as it does for the stick, and you can hold a single charged atom, an ion, in the middle of nothing. Some of the best clocks in the world are ions held in traps like this."),
  read("Going deeper: the shaken stick, averaged",
    "Let's find the rule with √(2 g L) ourselves. The stick has length L and weighs almost nothing, and all the mass is in the weight on top.",
    "The trick is to ride along on the foot of the stick. From there the foot is standing still, and the shaking looks like gravity that keeps getting stronger and weaker. We'll find out how the stick leans in that kind of gravity, and then average over one shake."),
  work("Going deeper: gravity on the shaking foot", ["What does the stick feel if you ride along on its foot?"], [
    ["Height of the foot: y = A cos ω t", "The foot goes A up and A down, at ω radians per second. It's the same swing we know from the spring."],
    ["Acceleration of the foot: −ω² y", "That's the acceleration of any swing like this. It always points back to the middle, down when the foot is high and up when it's low."],
    ["Gravity on the foot: g − ω² y", "In an elevator that's speeding up you feel heavier, by exactly the amount it accelerates. So on the foot, gravity is g plus the acceleration of the foot.", "You ride in an elevator that speeds up on its way up. Do you feel heavier or lighter?"],
    ["Pull across the stick: θ × (g − ω² y)", "Let the stick lean by a small angle θ (theta), in radians. The part of the pull across the stick is the sine of θ times the pull, and for small angles the sine is nearly θ itself. (For 0.1 it's 0.0998.) This part pulls the stick away from upright."],
    ["acceleration of θ = (g/L) θ − (ω²/L) y θ", "When θ changes, the weight at the end of the stick moves L times as far. So we divide by L to get the acceleration of the angle."],
  ], "The first part tips the stick over, as it always does. The second part changes sign with y, so it pushes the stick back while the foot is up and away while the foot is down."),
  work("Going deeper: the lean and its tremble", ["The shaking is fast, so we can think of θ as a lean that changes slowly with a small, quick tremble on top of it. How big is the tremble?"], [
    ["Acceleration of the tremble = −(ω²/L) y × lean", "The tremble comes from the last term, the one with the fast y in it. The other term is tiny by comparison. At 32 shakes a second by 1 cm, ω² y reaches 400 m/s², while g is only 9.8."],
    ["The acceleration of y is −ω² y", "We need something with this kind of acceleration, and y itself already has it."],
    ["tremble = y × lean/L", "The lean hardly changes during one shake, so lean/L is just a number. If we multiply y by it, the acceleration gets multiplied by it too, and we get exactly the first line.", "What must you multiply y by to get the acceleration in the first line?"],
    ["A = 1 cm, L = 20 cm: tremble = lean/20 at most", "So it really is small, a twentieth of the lean in each direction."],
  ], "This says the stick leans a bit more while the foot is up. And that's just when g − ω² y is negative, so the push is back toward upright. That's why the push back wins."),
  work("Going deeper: how much does it win?", ["Now we average over one whole shake. We had acceleration of θ = (g/L) θ − (ω²/L) y θ, and θ is lean + tremble = lean + y × lean/L."], [
    ["Average of (g/L) θ = (g/L) × lean", "In the first term the tremble averages to zero, because y is above zero as much as it's below."],
    ["y θ = y × lean + y² × lean/L", "The second term contains y times θ, so we multiply y by both parts of θ."],
    ["Average of y × lean = 0", "The part with y averages to zero again, for the same reason."],
    ["Average of y² × lean/L = ½ A² × lean/L", "The part with y² doesn't, because a square is never negative. The average of cos² is ½, so y² averages to ½ A².", "Does y² average to nothing as well?"],
    ["Average acceleration = (g/L) × lean − (ω²/L) × ½ A² × lean/L", "Put both averages back into the equation."],
    ["average acceleration of the lean = (lean/L) × (g − ω² A²/(2 L))", "Both parts contain lean/L, so we can pull it out in front."],
    ["It stands if ω² A² is more than 2 g L", "If the bracket is positive, the lean grows and the stick falls. If it's negative, the stick is always pushed back and swings gently about upright."],
    ["ω A more than √(2 g L)", "Take the square root. And ω A is the greatest speed of the foot, as in any swing."],
  ], "That's the rule we started with."),
  read("Going deeper: test it",
    "Along the way we threw out some small things: the g in the tremble, the difference between θ and its sine, and the way the lean changes during one shake. So we ought to check that we didn't throw out too much.",
    "A computer can follow the full equation in tiny steps, without any of these shortcuts. This was done for a 20 cm stick shaken by 1 cm, and at 30.5 shakes a second the stick fell, while at 32.5 it stood. Now you can work out what our rule says."),
  number("A light stick 20 cm long has a weight on top. You shake its foot up and down, 1 cm above and 1 cm below the middle. How many shakes per second does it take, at least? The greatest speed of the foot is 2π × (shakes per second) × (1 cm).", 31.5, "per second", "First find √(2 g L) in meters per second, with L = 0.2 m.", "√(2 × 9.8 × 0.2) = 1.98 m/s, and dividing by 2π × 0.01 gives 31.5 shakes per second. An electric saw can do that, but your hand can't. When you balance a broom on your hand you're doing something else, watching it and moving your hand sideways."),
  read("Both fields at once",
    "We've used the electric field and the magnetic field one at a time. What happens if a charge feels both, with E and B at right angles to each other?",
    told(arches),
    "In the drawing E points up and B points straight at you, and a positive charge starts at rest. At first the magnetic field does nothing, because the charge isn't moving, so E pulls it upward. As soon as it moves, B starts to bend its path, and the faster it goes, the stronger the bending force gets. Soon it's moving sideways, and then back down against E, which slows it to a stop. Then the whole thing starts over.",
    "So it hops along in arches, just like a point on the rim of a rolling wheel. Watch the valve on a bicycle tire: it comes down, stops for an instant at the ground, and climbs again. And the strange part is where the charge ends up going. E pulls it upward, but on average it moves sideways."),
  work("The speed at which nothing pushes", ["Why sideways? There's an easy way to see it. Suppose the charge doesn't start at rest but is already moving sideways, at right angles to both fields. Is there a speed at which the two forces cancel?", told(inPeace), "As before, E points up and B points straight at you."], [
    ["Electric force: q E", "This one points along E, however the charge is moving.", point("q E", "E")],
    ["Magnetic force: q v B", "This one is at right angles to the motion and to B, so it has to point either along E or against it. We pick the direction of motion that makes it point against E.", point("v", "field", "+q v B")],
    ["q v B = q E", "At just the right speed, the two forces cancel.", point("q E", "q v B")],
    ["v = E/B", "The charge q cancels too, so the speed is the same for every charge.", "Which letter stands on both sides?"],
    ["500 ÷ 0.002 = 250,000 m/s = 250 km/s", "For example, this is the speed for 500 volts per meter and 2 thousandths of a tesla."],
  ], "At this speed there's no force on the charge at all, so it goes straight ahead."),
  read("Ride along, and only circles are left",
    "What about a charge that starts at some other speed? Imagine riding along sideways at the speed E/B. In the lesson on fields seen while moving, we found that the fields you measure depend on how you're moving. We just saw that a charge moving along with you feels no force. But from where you sit, that charge is at rest, and a charge at rest feels only an electric field. So for you there can't be any electric field. There's only a magnetic one, and in a magnetic field charges go in circles.",
    "Now step off and look from the ground again. The circle gets carried along at the speed E/B. So however the charge starts, its motion is a circle plus a steady drift at E/B, at right angles to both fields."),
  read("The arches once more",
    "Now we can explain the arches. A charge that starts at rest on the ground is moving backward at E/B as you see it from your ride, so it goes around its circle at that speed. When the circle carries it backward, that cancels the ride, and on the ground the charge stands still. At the top of the arch the two add up, and it moves at twice the drift speed. A point on the rim of a rolling wheel does exactly that.",
    { kind: "rolling", labels: { top: "2 E/B", middle: "E/B", bottom: "at rest" } },
    "All this assumes that E/B is less than the speed of light. If the electric field is stronger than that, nobody can ride along, and the charge just keeps speeding up and runs away with the field."),
  graph("Loops and drift", "Here an electron moves in crossed fields. Try different speeds at the start and compare its path with the steady drift.", "crossdrift", "On average the electron always follows the straight line, whatever its starting speed. If it starts at rest, it stops for an instant at the end of each arch. If it starts at exactly E/B, it goes straight. And if it starts much faster, it even runs backward for part of each loop. The magnetron in a microwave oven, which we met in the lesson on cavities, runs on this drift. There B points along the tube, and E runs between the rod in the middle and the copper around it, so the electrons drift around in a ring, past the openings of the little cavities, and make them ring."),
  ask("Electrons and protons are in the same crossed fields. Which way do they drift?", 1, [["In opposite directions, since their charges are opposite", "They do circle in opposite directions. But the charge cancels out of the drift, because both forces change sign together."], ["In the same direction and equally fast", "Right. The drift is E/B for every charge and every mass. That's how whole clouds of hot gas in space can move along together."], ["The electrons do not drift, they are too light", "The mass affects how big the loops are and how long they take, but not the drift."]]),
  number("A beam passes through crossed fields of 20,000 volts per meter and 0.05 tesla. Only particles of one speed go straight through a small hole at the end. What speed, in km/s?", 400, "km/s", "They feel no force if v = E/B.", "20,000 ÷ 0.05 = 400,000 m/s = 400 km/s. A setup like this picks out particles of a single speed. In 1897 J. J. Thomson used the same balance of forces to measure the speed of the rays in his glass tube, and it helped him show that they were made of particles much lighter than atoms."),
  ask("Why are the biggest accelerators kilometers around?", 0, [["Even the strongest magnets bend very energetic particles only gently", "Right. For 7,000 billion electron volts and 8.3 tesla the radius is 2.8 km. The only other choice is a stronger magnet, and there's a limit to those."], ["The beam is dangerous, so people have to be kept far away from it", "Distance does help with safety, but it's not the reason for the size."], ["The particles need time to rest between one push and the next", "Particles don't get tired. And at nearly the speed of light, they're around the ring in less than a ten-thousandth of a second."]]),
], [
  "In a magnetic field a charge goes in a circle of radius p/(q B), at any speed. As long as it's slow, the time for one trip doesn't depend on its speed.",
  "Half a circle sorts particles by momentum, or atoms by mass, and it focuses the beam at the same time.",
  "Round electric and magnetic lenses always focus a beam and never spread it. Their error held back electron microscopes until the 1990s.",
  "In a ring, a field that gets weaker toward the outside holds the beam in both directions, but only gently: 0 < n < 1.",
  "A squeezing magnet and a spreading magnet together squeeze both ways, with focal length f²/d. Nearly all large accelerators use this.",
  "In crossed fields every charge drifts at E/B, at right angles to both fields.",
  "What comes next: electrons and X-rays showed us where the atoms sit in a crystal. And in quantum mechanics you'll sort a beam of atoms by its spin, again with a magnet.",
]);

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
  left: { kind: "free", shows: "A plus charge that is shot to the right in a field that points down. The push points down everywhere, always equally strong, and the path is a parabola", parts: [
    ...[0.5, 1.7, 2.9].map((x): Part => ({ arrow: [[x, 0.7], [x, -3.3]], tone: "quiet", weight: "thin", name: "field" })), { line: count(9).map((i): Place => [i * 0.44, -0.17 * (i * 0.44) ** 2]), smooth: true, dash: true, tone: "blue", name: "path" }, { arrow: [[3.3, -0.17 * 3.3 ** 2], [3.6, -0.17 * 3.6 ** 2]], tone: "blue", weight: "thin", name: "path" },
    ...[0, 1.2, 2.3].flatMap((x): Part[] => [{ arrow: [[x, -0.17 * x * x], [x, -0.17 * x * x - 0.95]], tone: "orange", label: x ? "" : "push", side: "left", name: "push" }, { dot: [x, -0.17 * x * x], sign: "+", size: 0.85, name: "charge" }]),
  ] },
  right: { kind: "free", shows: "The same charge in a magnetic field that points into the picture. The push points to the middle everywhere, always equally strong, and the path is a circle, against the clock", parts: [
    ...through([-1.8, -0.6, 0.6, 1.8], [-1.8, -0.6, 0.6, 1.8], "into"), { circle: [0, 0], r: 1.6, dash: true, tone: "blue", name: "path" }, { arc: [0, 0], r: 1.6, from: 98, to: 118, tip: true, tone: "blue", name: "path" },
    ...[-90, 0, 180].flatMap((a): Part[] => [{ arrow: [polar(1.6, a), polar(0.65, a)], tone: "orange", name: "push" }, { dot: polar(1.6, a), sign: "+", size: 0.85, name: "charge" }]),
  ] },
};

/** The momentum at eight places of the circle, and the same eight arrows drawn from one point. */
const turningArrow: Sketch = {
  kind: "pair", names: ["The way it goes", "Its arrow p"],
  left: { kind: "free", shows: "A circle with eight equal arrows along it, one at each eighth of the way", parts: [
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
  return { kind: "free", shows: "Two hollow half discs with a gap between them, seen from above. A plus charge starts near the middle and spirals outward through half circles that get larger. Each time it crosses the gap it is pushed the way it flies", parts };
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
const arches: Of<"free"> = { kind: "free", shows: "A plus charge starts at rest. The field E points up, and B points toward you. It rises, bends to the right, comes down and stands still, again and again, in arches along a level line", parts: [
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

export const LESSON = lesson("charges-in-fields", "Steering charges", "How do you bend a beam of particles?", "Learn how electric and magnetic fields bend, sort, focus and guide charged particles, from mass spectrometers and electron microscopes to accelerators kilometers around.", 159, [
  read("Round and round",
    "An electric field pushes a charge along the field, just as gravity pulls a stone. So a charge that is shot across an even electric field, one that is equally strong everywhere, flies in a parabola, like a thrown ball. It keeps its speed across the field, and along the field it gets faster and faster. We have done that before, with the electron between two plates.",
    "Now shoot it across a magnetic field B. The push of a magnetic field is q v × B. It needs a charge q that moves with a velocity v, and it is always sideways: at a right angle to the motion, and at a right angle to the field as well.",
    told(twoPaths),
    "What does a sideways push do? Think of a ball that rolls over a table. A push from behind makes it faster. A push from the front makes it slower. A push exactly from the side does neither. It bends the path. So the magnetic force never speeds the charge up or slows it down, it only turns it.",
    "And it turns it by the same amount at every step. For across the field the push is q times v times B, and none of the three changes on the way. Now try it on foot: walk at a steady pace, and after every step turn a little to the left, always by the same angle. You come back to where you began. The path is a circle, as on the right of the sketch. (Both charges there are plus. The small crosses are arrows seen from behind: B points straight into the picture.)"),
  work("How large is the circle?", ["A charge q with the mass m and the speed v flies across the field B. We want the radius R of its circle. The idea is to say the same force twice: once as what the circle needs, once as what the field gives. In the sketch it is the orange arrow.", { kind: "bend", field: "into", charge: "+", labels: { push: "force", radius: "R" }, show: ["field", "velocity", "push", "path", "radius"] }], [
    ["Needed: m v²/R", "A thing that goes around must be pushed toward the middle all the time, like a stone on a string. In the lesson on gravity we found its acceleration, v²/R. Times the mass, that is the force.", point("push", "radius")],
    ["Given: q v B", "This is the magnetic push on a charge that flies at a right angle to the field.", "Which force is there to do this job?", point("push", "field", "velocity")],
    ["m v²/R = q v B", "Nothing else pushes. So the one must be equal to the other."],
    ["m v/R = q B", "Divide both sides by v. On the left there was v², which is v times v, and one of them stays. On the right the only v is gone."],
    ["R = m v/(q B) = p/(q B)", "Multiply both sides by R and divide by q B. And m v is the momentum p."],
  ], "In words: a heavy or fast particle makes a large circle, a strong field makes a small one. The radius tells you the momentum. This little formula is behind the whole lesson."),
  work("Try it on a proton", ["A proton flies at 5 million meters per second across a field of 1 tesla. How large is its circle?"], [
    ["p = 1.67 × 10⁻²⁷ × 5 × 10⁶ = 8.35 × 10⁻²¹ kg·m/s", "Mass times speed. The proton weighs 1.67 × 10⁻²⁷ kg. And −27 + 6 = −21."],
    ["q B = 1.6 × 10⁻¹⁹ × 1", "The charge of a proton is 1.6 × 10⁻¹⁹ coulombs."],
    ["R = 8.35 × 10⁻²¹ ÷ (1.6 × 10⁻¹⁹) = 0.052 m", "8.35 ÷ 1.6 is 5.2, and −21 + 19 = −2. So the radius is 5.2 cm."],
  ], "At more than a hundredth of the speed of light, the proton turns around in a space as small as your hand."),
  read("The same formula at any speed",
    "In the calculation we used p = m v, and close to the speed of light that is not true any more. Yet with the relativistic momentum in it, R = p/(q B) holds at any speed. Why?",
    "Because we can get it without p = m v. Force is the change of momentum in each second. That is true at all speeds. Here the arrow p keeps its length and only turns.",
    told(turningArrow),
    "On the right the arrows from the path are drawn again, all from one point. When the particle has gone once around, the arrow has turned once around too, and its tip has run along the dotted circle there. That circle has the radius p and the length 2π p.",
    "That took the time 2π R/v. So in each second the momentum changes by 2π p ÷ (2π R/v) = p v/R. (The 2π cancels, and to divide by R/v is to multiply by v/R.) This must be the push q v B. The v drops out again, and R = p/(q B).",
    "We never asked what p is made of. So the radius always gives you the true momentum."),
  read("If it also moves along the field",
    "And if the charge also has some speed along the field? Then cut its velocity v into two parts, one across the field and one along it.",
    told(corkscrew),
    "The part across is turned in a circle, as before. For the part along the field there is no push, since q v × B is zero when v and B point the same way. And the push on the other part is at a right angle to the field, so it does not act along it either.",
    "No force acts that way, so it keeps that speed while it circles. The path is a corkscrew. (In the sketch the gray pieces run behind the field line.) In the formula for R, count only the part of the momentum that goes across the field."),
  graph("The size of the circle", "Change the speed of a proton, and follow the curve to stronger fields.", "cyclotron", "Twice the speed, twice the radius. Twice the field, half the radius. The readout says something odd: the time for one turn does not change at all."),
  work("A lucky fact", ["Can that be true? You would think that a faster particle is around sooner. Let us work out the time T for one turn."], [
    ["T = 2π R/v", "The time for one turn is the length of the circle divided by the speed."],
    ["T = (2π/v) × m v/(q B)", "Put in R, which we have just found.", "R has a v in it, and we divide by v. What happens to the speed?"],
    ["T = 2π m/(q B)", "The speed drops out. A particle that is twice as fast has twice as far to go."],
    ["T = 2π × 1.67 × 10⁻²⁷ ÷ (1.6 × 10⁻¹⁹) = 65.6 × 10⁻⁹ s", "For a proton in 1 tesla. That is the 65.6 billionths of a second in the graph."],
  ], "Faster particles run around larger circles in the same time."),
  read("The first round accelerators",
    "That made the first round accelerators possible, called cyclotrons. Ernest Lawrence built one around 1930 that fitted in a hand. Two hollow metal halves sit in a magnetic field, with a gap between them, and a voltage between them flips at a steady rhythm.",
    told(cyclotron),
    "Inside the hollow metal there is no electric field. There the particle feels only the magnet, and runs through half a circle. Then it comes to the gap. There the voltage makes a field, and if it points the right way, the particle gets a push and is faster.",
    "Half a turn later it comes to the gap again, on the other side, and now it flies the opposite way. The same voltage would slow it down. So the voltage has to be turned around in the meantime. And here is the luck: half a turn always takes the same time. So one steady rhythm fits the slow particle at the start and the fast one at the end.",
    "Each time the particle crosses the gap it gets a push, twice in every turn. Each push, an orange arrow in the sketch, gives it more speed, and so a larger circle. It spirals outward."),
  read("The luck does not last",
    "In the time T the speed dropped out only because p was m times v. Close to the speed of light the momentum grows faster than the speed. Then the circle grows more than the speed does, and a turn takes longer. The particles fall out of step with the rhythm.",
    "For protons this begins to hurt at some 10 to 20 million electron volts. (An electron volt, eV, is the energy an electron gets from 1 volt.) Where does that number come from?",
    "The time for a turn is 2π R/v, and R is p/(q B). So it goes as p/v, and in the lesson on mass and energy that was the whole energy divided by c². A proton at rest already has 938 million electron volts, its m c². Give it 20 million more. That is 2% more energy, so a turn takes 2% longer.",
    "It sounds harmless. But if every turn is late by 2%, then after 25 turns the particle is late by half a turn. Now it meets the voltage when it points the wrong way, and is slowed down."),
  ask("Two slow protons circle in the same field, one twice as fast. Which gets around first?", 2, [["The faster one", "It also has twice as far to go."], ["The slower one", "Its circle is smaller, but by just as much as it is slower."], ["Both together", "Right. It holds until they come close to the speed of light."]]),
  read("Sorting by momentum",
    "The radius tells the momentum. So a magnet can sort particles, and all we need is a way to see the radius.",
    told(halfCircles),
    "Take a flat plate with a narrow slit in it, and an even field behind it. (Here the field points straight at you. The dots are the tips of its arrows.) Let particles enter through the slit, straight ahead, at a right angle to the plate. Each goes through half a circle and then hits the same plate from behind. The way from the slit to that spot goes straight through the middle of the circle. So it is two radii long: the particle lands on the plate at a distance 2 R from the slit.",
    "More momentum, larger circle, farther away. So the plate shows how many particles there are of each momentum."),
  read("But the beam opens a little",
    "A real beam always opens a little. Some particles start a few degrees to the left, some to the right. Will that not smear out the picture?",
    told(twoRings),
    "Draw two equal circles through the slit, one turned a little against the other. You can do it with two equal rings: lay one on the other, hold them together at one point of the rim, and turn the upper one a little around that point. The point you hold is the slit. There the two rings cross.",
    "Now look for the other place where they cross, the orange dot. It is almost exactly on the far side, after half a turn. In between the rings are apart, but there they come together again. So particles that start in slightly different directions meet again near the plate.",
    "How near? That we can work out."),
  work("Where does a slanted start land?", ["All particles have the same circle, with the radius R. One of them starts at an angle α (alpha) away from straight ahead, here to the left. How far from the slit does it land?", told(slanted)], [
    ["The middle is at a right angle to the start, R away", "The middle is M. The push is at a right angle to the motion, and it points to the middle of the circle. For a start straight ahead this direction lies along the plate. So the middle sits on the plate, at the distance R, and the particle lands at 2 R.", point("start", "R", "M", "square")],
    ["Turn the start by α, and this line turns by α too", "The two are always at a right angle, so they turn together. Now the middle lies a little beside the plate, but still R away from the slit.", point("α", "R", "start", "ahead")],
    ["Along the plate the middle is at R cos α", "The line from the slit to the middle has the length R and makes the angle α with the plate. Its share along the plate is R times the cosine. That is how the cosine was made.", "How far along the plate do you get, if you go R at the angle α to it?", point("R", "+R cos α")],
    ["It lands at 2 R cos α", "The slit and the landing place are both on the circle, equally far from its middle. So the middle is halfway between them, and the whole way is twice as long.", point("+landing", "path", "R cos α")],
    ["R = 50 cm, α = 5°: 100 × 0.9962 = 99.62 cm", "Try it. The cosine of 5° is 0.9962. Straight ahead would be 100 cm. The slanted start lands less than half a centimeter short of that."],
    ["α = −5°: 99.62 cm too", "The cosine is the same for 5° to the left and 5° to the right."],
  ], "The straight line from the slit to its landing place does not pass through the middle of its circle, so it is shorter than the full width 2 R, by the factor cos α. For small angles the cosine is very nearly 1. The field has focused the beam for us, for free."),
  graph("Half a turn", "Particles circle with a radius of 50 cm. The second kind has a little more momentum. Open the beam and see how large each spot gets.", "halfturn", "The curves are flat on top, so a beam opened by 5° to each side makes a spot less than half a centimeter wide. A difference in momentum of 2% moves the spot by 2 cm, so the two are easy to tell apart. Open the beam wider and you catch more particles, but the spots grow and in the end they overlap."),
  work("Weighing atoms", ["The same half circle can weigh atoms. Take atoms that each lack one electron. A whole atom has as much minus as plus, and no field would steer it. But an atom that lacks one electron has the charge q of one proton. Send them all through the same voltage. How does the radius depend on the mass m?"], [
    ["energy = q × voltage", "A voltage says how much energy each coulomb gets. All our atoms have the same charge and go through the same voltage. Then all have the same energy, light or heavy."],
    ["energy = ½ m v²", "They start almost at rest, so all of it is energy of motion."],
    ["½ m v² = m² v²/(2 m) = p²/(2 m)", "The radius depends on the momentum, so we want p instead of v. Multiply above and below by m. Then m² v² is the square of m v, and that is p²."],
    ["p = √(2 m × energy)", "Multiply energy = p²/(2 m) by 2 m, and take the square root."],
    ["R = √(2 m × energy)/(q B)", "Put p into R = p/(q B). Energy, charge and field are the same for all. Only the m under the root can differ.", "What is the only thing here that is not the same for all atoms?"],
    ["4 times the mass: √4 = 2 times the radius", "So heavier atoms have more momentum and make larger circles, in proportion to the square root of the mass."],
  ], "This is a mass spectrometer. It can tell one kind of atom from another of the same element, say how old a rock is, or find out what is in a drop of blood. For the rock, you count atoms that slowly turn into others, and the others they have become."),
  work("Work one through: two kinds of neon", ["Take neon atoms that each lack one electron. Send them through 1,000 volts, and then into a field of 0.05 tesla. Where do they land?", "A neon atom with 20 units of mass weighs 3.32 × 10⁻²⁶ kg. (One unit is very nearly the mass of one proton.) Its charge is 1.6 × 10⁻¹⁹ coulombs."], [
    ["energy = 1.6 × 10⁻¹⁹ × 1,000 = 1.6 × 10⁻¹⁶ joules", "Its energy is charge times voltage. A thousand is 10³, and −19 + 3 = −16."],
    ["2 × 3.32 × 10⁻²⁶ × 1.6 × 10⁻¹⁶ = 10.6 × 10⁻⁴²", "First the momentum, because the radius depends on it. This is 2 m × energy, which goes under the root: 2 × 3.32 × 1.6 = 10.6, and −26 − 16 = −42."],
    ["p = √(2 × 3.32 × 10⁻²⁶ × 1.6 × 10⁻¹⁶) = 3.26 × 10⁻²¹ kg·m/s", "The root of 10.6 is 3.26. And the root of 10⁻⁴² is 10⁻²¹, because 10⁻²¹ times itself is 10⁻⁴²."],
    ["R = p/(q B) = 3.26 × 10⁻²¹ ÷ (1.6 × 10⁻¹⁹ × 0.05) = 0.41 m", "Then the radius. Below the line you have 8 × 10⁻²¹. So 10⁻²¹ cancels, and 3.26 ÷ 8 = 0.41."],
    ["√(22/20) = 1.049", "Some neon atoms have 22 units of mass. We need not start again. Energy, charge and field are the same as before, so only the square root of the mass counts. And 22/20 is 1.1.", "The heavier atoms have 22 units instead of 20. By what factor is their circle larger?"],
    ["0.41 × 1.049 = 0.43 m", "This is the radius for the heavier kind."],
    ["2 × 0.43 − 2 × 0.41 = 0.04 m", "The atoms land at 2 R from the slit. So the two spots are 4 cm apart."],
  ], "In 1912 J. J. Thomson saw neon split in two in a machine of a similar kind. It was the first sign that the atoms of an ordinary element can differ in weight."),
  number("In a mass spectrometer, carbon-12 atoms make a circle of radius 50 cm. Carbon-14 atoms, with 14 units of mass instead of 12, enter with the same energy and charge. How much farther from the slit do they land, in cm?", 8, "cm", "The radius goes as the square root of the mass. Do not forget that the landing place is 2 R from the slit.", "50 × √(14/12) = 54.0 cm. That is 4.0 cm more radius, so they land 8.0 cm farther away. Machines of this kind count carbon-14 atoms to find the age of old wood."),
  read("Catch more of them",
    "In that machine most particles never get in. A source sends them out to all sides. The half circle brings together only those that start a little to the left or right.",
    "What about a particle that leaves upward? Up is the direction of the field, and along the field nothing pushes. So it keeps climbing on a corkscrew until it hits a wall. The rest leave the source upward or downward, or at large angles, and are lost. What we catch is a thin flat sheet out of all of them. Can we do better?"),
  read("A whole cone in one spot",
    "Use the corkscrew. Put the source inside a long coil, with the field along its axis. A particle that leaves at some angle spirals around and moves forward at the same time.",
    told(cone),
    "Look at it from behind, along the axis. You do not see the forward motion. You see only a circle that starts on the axis, like the four on the left of the sketch. And a circle comes back to its start. So after one full turn the particle is back on the axis.",
    "How far forward is it by then? As far as its speed along the axis takes it in the time of one turn. The time is the same for all of them, as we know. The speed along the axis is the same for all that have the same momentum and the same angle to the axis. So every particle with the same momentum and the same angle to the axis comes back at the same point, whichever side it started toward. On the right you see the same four paths from the side. (Halfway along, two of them only seem to cross the axis. One runs in front of it, the other behind.)",
    "So a whole cone of particles is collected in one spot, not only a thin sheet. A ring-shaped opening lets just that cone through. Machines of this kind were used to study the electrons that come out of radioactive atoms."),
  read("A lens made of voltage",
    "Glass bends light and makes a picture. Can we bend electrons to make one? A lens must turn every electron toward the axis, the line down the middle.",
    "Put two metal tubes in line, with a gap between them, at different voltages. The electric field runs from the wall of one tube to the wall of the other. It leaves a metal wall at a right angle to it, so it cannot go straight across. On its way it sags in toward the axis and comes out again, like a rope that hangs between two posts.",
    told(tubes),
    "The sketch shows both tubes cut open, so that you can look inside. An electron is pushed along these lines. (Its charge is negative, so it goes against the arrows of the field. But the lines are the same.) So an electron that flies beside the axis is pushed toward it in one half of the gap, the orange arrow, and away from it in the other half, the purple one."),
  read("Why the two pushes do not cancel",
    "Do the two cancel? Almost. But the electron has different speeds in the two halves. And what a push gives you, the momentum, is the push times the time it lasts.",
    "Say the electron is being sped up. Then the push follows the sag: first forward and inward, then forward and outward. The inward push comes first, while the electron is slow and the push has more time to work. The outward push comes later, when it is fast.",
    "Put in numbers. Both pushes are equally strong, and each lasts for the same length. Let the speed be 10 in the first half and 12 in the second. Then the times go as 1/10 and 1/12, which is 0.100 and 0.083. Inward wins by the difference, 0.017."),
  read("And with the voltage turned around?",
    "Now turn the voltage around, so that it is slowed down. Every push is reversed: first backward and outward, then backward and inward. In both sketches the electron flies to the right.",
    told({ kind: "pair", names: ["Sped up", "Slowed down"], left: halves(true), right: halves(false) }),
    "The outward push comes first, but then the electron is still fast. The inward push comes when it is slow, and so it has more time to work. Inward wins again! Such a lens always gathers a beam, never spreads it. Remember this. It will cost the builders of microscopes many years."),
  ask("You swap the two voltages on such an electric lens. What does it do to a beam of electrons?", 1, [["It now spreads the beam", "It sounds natural, since every push turns around. But their order turns around too, and the slow half decides."], ["It still gathers the beam", "Right. In either case the electron spends more time in the half that pushes inward."], ["Nothing any more, the pushes cancel", "They would only if the speed were the same in both halves. A voltage changes the speed."]]),
  read("A lens made of magnets",
    "A short coil around the beam does it too. The electrons fly along its axis, and inside the coil the field points along the axis as well. If that were all, nothing would happen, for along the field there is no push.",
    "But a coil has ends. Far in front of it the field lines are spread out wide. They crowd together to get into the coil, so at its mouth they lean in toward the axis. At the other end they spread out again and lean away from it. So off the axis, near the ends of the coil, the field has a small part that points straight at the axis, or straight away from it, like the orange arrows. Let us call it the leaning part.",
    told(shortCoil),
    "The coil is cut open too. The gold circles are its wires: above the axis the current comes toward you, below it goes away from you. At the left mouth the field, the thick blue arrow, is split into its two parts. The purple arrow points along the axis, the orange one at it.",
    "It is this small orange part that sets everything going."),
  work("Three pushes, one after the other", ["Follow one electron that flies in beside the axis, parallel to it. The push is always at a right angle to the motion and to the field. That tells us which way it goes.", told(threePushes), "The sketch looks along the axis, the way the particle flies. The large ring is the coil. It shows a positive charge, because our rule for the right hand is made for one. What is different for an electron comes at the end."], [
    ["On the way in: a push around the axis", "The motion is forward, and the leaning part points at the axis. At a right angle to both, only one direction is left: sideways, around the axis. So the electron begins to turn.", point("left.leaning", "left.push")],
    ["Inside: a push toward the axis", "Now it has a speed around the axis, and the strong field along the axis acts on that. At a right angle to “around” and to “along” is only in or out. It is in.", "The electron moves around the axis, and the field points along it. Which directions are left for the push?", point("right.turning", "right.field", "+right.push")],
    ["Check it with your right hand", "Take a positive charge to the right of the axis. It flies away from you, and the field points away from you too. At the mouth the leaning part points left, to the axis. Turn your fingers from “away” to “left”, and your thumb points up. So it is sent upward. Inside turn them from “up” to “away”: the thumb points left, to the axis.", point("left", "right")],
    ["For an electron, or with the current turned around", "Then the first push turns around, and the charge goes around the other way. But the second push turns around as well, for the same reason. Two changes of sign, and the push is still inward."],
    ["On the way out: the turning stops", "The leaning field at the other end leans the other way. It takes away the speed around the axis that the first end gave."],
  ], "What stays is the push inward."),
  read("Why the strength goes as B²",
    "While the electrons go through, all of them turn around the axis by the same angle. So the picture comes out turned by some angle, which does no harm.",
    "How strong is the lens? The turning is in proportion to B: twice the field at the mouth gives twice the turning. And the inward push is in proportion to the turning times B, for it is the field that acts on the turning. So B counts twice, and the strength goes as B². Double the field, and the lens is four times as strong. Turn the current around, and B becomes −B, but the square is the same: it still gathers the beam.",
    "The square is also why the coil of a microscope sits in an iron shell with one narrow slot: the iron crowds the field into a few millimeters, and there it is strong. Say the same coil makes its field on a tenth of the length, and there it is ten times stronger. The square makes that a hundred times, on a tenth of the length. So the lens is ten times as strong."),
  read("How strong it is",
    "Glass lenses are described by the focal length f, the distance at which parallel paths meet. A short f means a strong lens, so the strength is 1/f. For a thin lens made of magnets we get",
    "1/f = (q/(2 p))² × (sum of B² × length along the axis)",
    "The sum means: cut the axis into short pieces. For each piece take the square of the field there, times the length of the piece. Then add them all up.",
    "You can read the formula like a sentence. The square of B we know already. A longer field works longer. And the momentum p stands below the line, also as a square, because a fast particle is hard to bend and is through quickly."),
  work("Put in numbers", ["A microscope speeds its electrons up with 200,000 volts. Then they fly at 0.7 of the speed of light, so we need the relativistic momentum. It is 2.64 × 10⁻²² kg·m/s. The field is half a tesla, on 5 mm of the axis. What is the focal length?"], [
    ["q/(2 p) = 1.6 × 10⁻¹⁹ ÷ (5.28 × 10⁻²²) = 303", "Charge divided by twice the momentum."],
    ["303² = 91,800", "The formula wants the square."],
    ["0.5² × 0.005 = 0.00125", "Now the sum of B² × length. The field is the same on all of the 5 mm, so there is only one piece."],
    ["1/f = 91,800 × 0.00125 = 115", "That is per meter."],
    ["f = 1/115 = 0.0087 m", "Turn it over. The lens has a focal length of about 9 mm."],
  ], "A coil and some iron, and electrons at 0.7 of light speed meet in a point within the width of your finger."),
  read("Where that formula comes from",
    "Why q/(2 p), and why squared? This takes only circles and patience. An electron flies in at a distance r from the axis, and we follow it through the three pushes.",
    "There are three questions, one after the other. How fast does it go around, once it is inside? How hard does the strong field then push it inward? And how far behind the lens does it meet the axis?",
    "One thing makes it short: we take a thin lens. Then the electron is through so quickly that its distance r hardly changes inside. Only the direction of its path does."),
  work("How fast does it go around?", ["The electron comes in beside the axis, at the distance r. At the mouth of the coil the leaning part of the field pushes it around the axis. We want its speed u around the axis, once it is inside.", told(fluxTube)], [
    ["Flux through a circle of radius r inside: B π r²", "Draw a circle of that radius around the axis. Inside the coil the field B passes straight through it. The flux is field times area.", point("circle", "lines")],
    ["All of it came in through the side", "Slide the circle back along the axis, far out to where there is no field. On its way it sweeps out a tube. Field lines have no ends. So the flux that goes through the circle inside, but not through the one far outside, must have entered through the side of the tube that the circle sweeps out.", point("tube", "lines")],
    ["Leaning field, added up along the way = B π r² ÷ (2π r) = B r/2", "The tube is 2π r around. The flux through its side is the leaning field, times 2π r, times the length, added up along the way. So divide the flux by 2π r.", point("leaning part", "tube")],
    ["Push × time on one meter: q v × leaning field × 1/v", "At each place its push is q v times the leaning field, and the electron spends the time 1/v on each meter. So v drops out: a faster electron is pushed harder, but for less time.", "The push grows with the speed v, and the time on each meter is 1/v. What is left of v?"],
    ["Momentum around the axis = q B r/2", "Push times time is momentum. Added up along the way, that is q times the sum of the leaning field, which is B r/2."],
    ["u = q B r/(2 m)", "Divide by the mass. That is the speed u at which it goes around the axis inside the coil."],
  ], "Notice that u grows with r. An electron twice as far out has a circle twice as large around the axis, and goes around it twice as fast. That is why all of them turn by the same angle. And the faster one will be pushed harder. That is just what a lens needs."),
  work("Half of the push is left over", ["Now the strong field acts on this speed u, and pushes the electron inward. But not all of this push brings it closer to the axis.", told(halfLeft), "We look along the axis once more. The electron is the dot on the circle."], [
    ["Push inward: q u B", "Charge times speed around the axis times field.", point("push", "u")],
    ["= q² B² r/(2 m)", "Put in u = q B r/(2 m)."],
    ["Used up: m u²/r", "The electron now goes around the axis. To hold it on a circle of the radius r takes the force m u²/r. This much of the push only keeps it from flying outward.", point("path", "u")],
    ["= q² B² r/(4 m)", "The square of u is q² B² r²/(4 m²). Times m, divided by r.", "Put in u. Is it as much as the push, or less?", point("push", "+used up")],
    ["Left over: q² B² r/(2 m) − q² B² r/(4 m) = q² B² r/(4 m)", "A half less a quarter is a quarter. So going around uses up just half of the push. The other half is left over and brings the electron closer to the axis.", point("push", "used up", "+left over")],
  ], "What is left over grows evenly with r, like the pull of a spring: twice as far out, twice the push. Now we can ask where it sends the electron."),
  work("From the push to the focus", ["Now we want to know where the electron meets the axis. For that we need its lean: how far it moves inward for each meter it goes forward.", told(toTheFocus)], [
    ["Time in the field: length/v", "The push acts as long as the electron is in the field."],
    ["Momentum inward: q² B² r/(4 m) × length/v = q² B² r × length/(4 p)", "Push times time. Below the line stands m times v, and that is p."],
    ["Lean = q² B² r × length/(4 p²)", "The lean is the momentum inward divided by the forward momentum p. One part in ten of the momentum points inward, so one step in ten goes inward.", point("lean", "path", "ahead")],
    ["Lean = r × (q/(2 p))² × B² × length", "The same, only sorted. The 4 is 2², so q²/(4 p²) is the square of q/(2 p)."],
    ["Lean needed: r/f", "To reach the axis after the distance f, a path that starts at r must come in by r on the length f.", point("r", "f", "path", "lean")],
    ["1/f = (q/(2 p))² × B² × length", "Both are the same lean. The r stands on both sides and drops out.", "Set the two equal. What happens to r?", point("path", "second", "f")],
  ], "So 1/f is what stands beside r. And it is good that r drops out: electrons at every distance from the axis meet it at the same place, the orange path and the blue one. That is what makes a lens. If B changes along the axis, add it up piece by piece. This gives the sum of B² × length. And of m and v only their product p is left. So the formula also holds for fast electrons, with their true momentum."),
  number("A magnetic lens in an electron microscope has a focal length of 8 mm. You double its field everywhere. What is the focal length now, in mm?", 2, "mm", "The strength 1/f goes as the square of the field.", "Twice the field means four times the strength, so 8 ÷ 4 = 2 mm. To get a feeling for the size: half a tesla along 5 mm gives electrons from 200,000 volts a focal length of about 9 mm."),
  read("Seeing atoms",
    "Why take all this trouble, when we have glass lenses? Because light is coarse. A water wave runs around a thin reed and behind it looks as if the reed were not there. In the same way you cannot see things much smaller than a wave, and for light that is about half a thousandth of a millimeter.",
    "Electrons are waves too, with the wavelength λ = h/p, where h is Planck's constant. For our electrons after 200,000 volts that is 6.63 × 10⁻³⁴ ÷ (2.64 × 10⁻²²) = 2.5 × 10⁻¹² m, or 0.0025 nanometers. An atom is about 0.25 nanometers wide. So the wave is a hundred times smaller than an atom."),
  read("Why the lens spoils it",
    "So we should see atoms easily. For many years nobody could. The trouble is in the lens. Rays far from the axis, the orange ones, are always bent too strongly and meet too early. So a point does not become a point in the picture, but a small disc.",
    told(outerRays),
    "With glass you can cure this by adding a lens that spreads. It has the opposite error. But we have just learned that these lenses never spread! So people had to use only the thin middle of the beam, less than a hundredth of a radian to each side of the axis. That is about half a degree.",
    "And a narrow opening makes waves fan out, as we saw with slits. That blurs the picture again. So one blur gets worse if you open the lens, and the other if you close it."),
  work("Two blurs that pull apart", ["Let us put numbers to it. Take electrons from 200,000 volts and a lens whose error is 1 mm, a usual size. The error is given as a length, and you will see how it is used. We count the opening from the axis to the edge of the beam, in thousandths of a radian."], [
    ["Opening 5: waves 0.31 nm", "The blur from the waves is 0.61 λ divided by the opening. That is 0.61 × 0.0025 ÷ 0.005 = 0.31. (The 0.61 belongs to a round opening.)"],
    ["Opening 5: lens 0.03 nm", "The blur from the lens is a quarter of its error, times the cube of the opening: ¼ × 1 mm × 0.005³. That is 3 × 10⁻⁸ mm, or 0.03 nm. (The quarter is there because we look a little in front of the focus, where the spot is smallest.) Why the cube? The deeper steps a little farther on show it."],
    ["Opening 10: waves 0.15 nm", "Twice the opening halves the first blur.", "Now open the lens twice as wide. What happens to each of the two?"],
    ["Opening 10: lens 0.25 nm", "And it makes the second eight times as large, because 2 × 2 × 2 = 8."],
  ], "At 5 the waves are the problem, at 10 the lens is. The best opening must lie in between."),
  graph("The best opening", "Look for the opening with the smallest blur. Then reduce the error of the lens.", "lensblur", "Too narrow, and the waves spread. Too wide, and the lens spoils the picture. With an error of 1 mm the best you can do is about 0.23 nm, the size of an atom. More voltage helps a little. Cut the lens error to 0.01 mm and the blur drops to 0.07 nm."),
  read("How the lens was cured",
    "There is a way out, but it took sixty years. The proof that such lenses always err the same way holds only for lenses that are round and steady, with no charges placed in the beam. Otto Scherzer, who proved it in 1936, saw that too.",
    "So give up one of the three. Late in the 1990s correctors made of many magnets that are not round began to work, steered by computers. They add an error of the opposite kind, as the spreading glass lens did. Today the best microscopes show details smaller than 0.05 nanometers, and single atoms in a crystal stand out clearly."),
  read("Going deeper: why round lenses always err the same way",
    "(Steps called “Going deeper” work out in full what the others only use. You can pass them by.) We want to see that a round magnetic lens bends the outer rays too much, always, however you build it.",
    "Our calculation took the straight field to be the same everywhere in the tube. That is nearly true, but not quite. Take the magnetic lens again, and now be more careful.",
    "We need three letters. Let B be the field on the axis. It is weak in front of the lens, strong inside, and weak behind it. B′ is its slope along the axis: how much B grows for a small step forward. And B″ is the slope of that slope: how much B′ grows for a small step forward. Where B has its hump, the slope goes from up to down, so there B″ is negative.",
    "The way is long, but there is nothing new in it. First we find the field beside the axis. Then we go through the old steps with it. Then we add up along the axis, and there comes the surprise."),
  work("Going deeper: the field beside the axis", ["We stand at the distance r from the axis. How large is the field there, compared with B on the axis?", told(tinySquare)], [
    ["Outward part = −½ r B′", "We found the leaning field from the flux: at a distance r from the axis it is r/2 times the rate at which B falls. If B falls, lines must leave through the side, so they lean outward. The rate at which it falls is −B′."],
    ["No current flows in the tube, so B has no curl", "Walk around a tiny square, with two sides along the axis and two sides pointing outward, and add up the field along your way. You get nothing. The sketch shows such a square in the hump of the field. The two outward sides differ by as much as the leaning part changes along the axis. The two long sides differ by as much as the straight part changes on the way out. So these two changes must be equally large.", point("square", "long sides", "outward sides")],
    ["Slope of the straight part, on the way out = −½ r B″", "So look how −½ r B′ changes along the axis. The r stays the same there, and the slope of B′ is B″."],
    ["The whole change on the way out: −¼ r² B″", "Add up these slopes from the axis out to r. The sum of r is ½ r², the area under a straight line. And ½ times ½ is ¼."],
    ["Field along the axis, at the distance r: B − ¼ r² B″", "The value on the axis and the change. In the hump B″ is negative, so there the field is a bit stronger beside the axis than on it. You are closer to the wire of the coil.", point("long sides", "r")],
  ], "The extra piece grows with the square of r. That is the seed of the error."),
  work("Going deeper: how fast it turns now", ["Now go through the old steps with this field. First the flux through the circle of radius r, then the speed u around the axis."], [
    ["One thin ring: 2π r dr × (B − ¼ r² B″)", "The field is not the same everywhere in the circle any more. So cut it into thin rings with the width dr. Each is 2π r around, and in each the field is even."],
    ["First part: 2π B × ½ r² = π r² B", "Add up thin rings to get the flux. Out to r, the sum of r is ½ r²."],
    ["Second part: −2π × ¼ B″ × ¼ r⁴ = −(π/8) r⁴ B″", "Here r stands three times, once from the ring and twice from the field. The sum of r³ is ¼ r⁴. And 2 × ¼ × ¼ = 1/8."],
    ["Flux = π r² B − (π/8) r⁴ B″", "Both parts together."],
    ["u = q × flux/(2π r m)", "As before: divide the flux by 2π r to get the leaning field along the way, times q for the momentum, divided by m for the speed."],
    ["u = (q/(2 m)) (r B − (1/8) r³ B″)", "Put in the flux and divide by π r. Without the second part this is our old q B r/(2 m)."],
  ], "In the hump B″ is negative, so the second part adds to the first. There the electron goes around a little faster than we thought."),
  work("Going deeper: the push that is left over now", ["The push inward that is left over is q u × (field along the axis) − m u²/r. Put everything in. Each bracket has a large part and a small correction. We keep the first correction, and leave out what goes with higher powers of r."], [
    ["(r B − (1/8) r³ B″) × (B − ¼ r² B″)", "This is q u times the field, without the factor q²/(2 m) in front."],
    ["= r B² − ¼ r³ B B″ − (1/8) r³ B B″ + …", "Multiply out. The last piece, small times small, has r⁵. If r is a tenth of the length of the lens, the r³ pieces are about a hundredth of the first, and the r⁵ piece a ten-thousandth. So we leave it out."],
    ["The push is (q²/(2 m)) (r B² − (3/8) r³ B B″)", "¼ is 2/8, and one more is 3/8."],
    ["Going around uses up (q²/(4 m)) (r B² − ¼ r³ B B″) of it", "This is m u²/r. The square of (r B − (1/8) r³ B″) is r² B² − 2 × (1/8) r⁴ B B″ and a tiny rest. Divide by r. In front, m × q²/(4 m²) is q²/(4 m)."],
    ["The push again, with the same factor: (q²/(4 m)) (2 r B² − ¾ r³ B B″)", "To take one from the other, both need the same factor in front. Half as much in front, so twice as much in the bracket."],
    ["push left over = (q²/(4 m)) (r B² − ½ r³ B B″)", "Take one from the other: 2 − 1 = 1, and ¾ − ¼ = ½.", "Take one bracket from the other. What is left of the two parts?"],
  ], "The first part is the lens we know. The second is its error. It goes with r³, the cube of the distance from the axis."),
  work("Going deeper: can a clever coil help?", ["B B″ is positive in some places and negative in others. So the error pushes inward here and outward there. Could a clever coil make it help us? Add it up along the axis and see."], [
    ["The product B B′ has the slope B′² + B B″", "This is the rule for products: the slope of the first times the second, which is B′ × B′, plus the first times the slope of the second, which is B × B″."],
    ["In front of the lens and behind it, B B′ = 0", "There is no field out there, so B is zero."],
    ["Sum of (B′² + B B″) along the axis = 0", "If you add up all the slopes along a way, you get the whole change from start to end. B B′ starts at zero and ends at zero, so its slopes add up to nothing.", "A path starts at sea level and ends at sea level. What do all its climbs and falls add up to?"],
    ["Sum of −B B″ = sum of B′²", "Bring one of them to the other side. We never asked what the coil looks like."],
    ["lean = (q/(2 p))² × (r × sum of B² + ½ r³ × sum of B′²)", "Now turn the push into a lean, as before: times the time, divided by p. In the second part put the sum of B′² in the place of the sum of −B B″."],
  ], "Both sums are sums of squares, and a square is never negative. So the second part always adds to the first. The outer rays are always bent too much, however you wind the coil and shape the iron."),
  read("Going deeper: no way around it, and three ways out",
    "Can the sum of B′² be zero? To get rid of the error, B′ would have to be zero everywhere. Then the field never rises from zero, and there is no lens at all.",
    "We took a thin lens, in which r hardly changes on the way through. Scherzer did it for any round lens, electric ones too. He had more terms to sort, but again only squares were left.",
    "And you can see the ways out. We used that no current flows in the tube. Put charge or current into the beam, and the rule we used for the field fails. We used circles around the axis. Give up roundness, or let the field change in time, and it fails too."),
  ask("The waves of the electrons are a hundred times smaller than an atom. Why did microscopes still fail to show atoms for so long?", 2, [["Electrons are too large to show something as small as an atom", "What sets the limit for them is their wavelength, and that is far smaller than an atom."], ["The electrons lose their way in the empty tube", "There is almost no air in the tube, so nearly nothing is in their way."], ["The lenses spoil a wide beam, and a narrow beam fans out as a wave", "Right. Between the two errors there is a best opening, and with round lenses its blur is still about as large as an atom."]]),
  read("A ring that keeps its beam",
    "Now to the big machines. In an even field R = p/(q B), so a particle with a thousand times the momentum needs a circle a thousand times as large. If the particles are to be sped up a thousandfold, a spiral would need a gigantic magnet, for the whole disc from the middle to the last circle must be filled with field, as on the left. (Gold is where the field has to be.)",
    told(twoMachines),
    "It is cheaper to keep them on one circle in a narrow tube, and to raise the field in step with the momentum. If p doubles and B doubles too, then p/(q B) stays the same. So you need a magnet only around the tube. The pushes forward come from an electric field at one or a few places on the ring, each time the particles come by. That is a synchrotron."),
  work("How large must the circle be?", ["The size of the ring decides how much energy it can hold. Let us find the energy that belongs to the field B and the radius R."], [
    ["energy = p c", "In the lesson on mass and energy we had energy² = (p c)² + (m c²)². Close to the speed of light the energy is many times m c². If it is ten times as large, the second square is only a hundredth of the whole. So leave it out, and the energy of a particle is p c."],
    ["p = q B R", "This is our rule R = p/(q B), multiplied by q B."],
    ["energy = q c B R", "Put p into the first line. This is in joules."],
    ["energy in electron volts = c B R", "One electron volt is the charge q of one electron times 1 volt. So take particles with one electron charge, and divide by that charge to get electron volts. The q drops out.", "How do you turn joules into electron volts?"],
    ["energy in electron volts = 3 × 10⁸ × B × R", "Here 3 × 10⁸ is the speed of light, B is in tesla and R in meters."],
    ["R = 10⁹ ÷ (3 × 10⁸ × 1) = 3.3 m", "For example, take electrons with 1 billion electron volts in a field of 1 tesla."],
  ], "Twice the energy needs twice the field or twice the circle. And fields have a limit: about 2 tesla with iron, about 8 in the strongest magnets of today's rings. After that only the circle can grow."),
  number("In a ring that makes X-rays, electrons have an energy of 3 billion electron volts. The bending magnets have 1.2 tesla. What is the radius of the bend, in meters?", 8.33, "m", "Energy = 3 × 10⁸ × B × R. Solve for R.", "3 × 10⁹ ÷ (3 × 10⁸ × 1.2) = 8.33 m. Such a ring is still far larger around, since there are long straight pieces between the magnets."),
  read("Bringing strays back",
    "The particles go around millions of times. No particle starts exactly right. Without help, the smallest error would send it into the wall. So the field itself must bring stray particles back.",
    "A particle can stray in two ways: in or out, and up or down. We take one at a time. First in and out.",
    "Let the field get weaker toward the outside, and call n the rate: if you go out by 1% of the radius, the field drops by n percent. With n = 0 the field is even. With n = 0.6 it drops by 0.6%."),
  work("In and out", ["A particle runs a little too far out, on a circle that is 1% too large. What does it need, and what does it get?", neededAndGiven, "To the right in the sketch is farther out. The orange line is the force that a circle needs. The other two are what the field gives, for two values of n. On the true circle, in the middle, all three are equal. Our particle is at the dotted line."], [
    ["Needed: 1% less force", "To stay on a circle takes m v²/R. The speed is the same and R is 1% larger, so it needs 1% less force to go around on its larger circle.", point("needed")],
    ["Given: n percent less force", "The push is q v B, and out there B is weaker by n percent.", point("n = 0.6", "n = 1.5")],
    ["n = 0.6: needs 1% less, gets 0.6% less", "So there is some force left over, 0.4% of the whole. Force points inward. So it is pulled back in.", "It gets more than it needs. Which way does that send it?", point("needed", "n = 0.6")],
    ["n = 1.5: needs 1% less, gets 1.5% less", "Now it gets too little to hold it on its circle. It drifts farther out, where the field is weaker still, and is lost.", point("needed", "n = 1.5")],
    ["Push back in proportion to 1 − n", "The 1 is the drop that it can afford, and n is the drop that it finds. If the field has dropped by less than 1%, it comes back."],
  ], "So we need n smaller than 1. (If it is too far in, everything turns around: it needs 1% more, gets only n percent more, and swings out again.)"),
  work("Now up and down: the lines lean", ["If the field gets weaker outward, its lines bulge outward. They have to, and here is why. Between the poles there is only empty space, and no current flows in the gap. So the curl of B is zero there: walk around any small loop, add up the field along your way, and you get nothing.", told(uprightLoop)], [
    ["Take a small upright loop, 1 cm by 1 cm", "Its bottom side lies in the middle plane of the gap, halfway between the poles. Let the field point up, and let it be 1.00 at the inner side of the loop and 0.99 at the outer side.", point("loop", "middle plane", "lines")],
    ["Up at the inner side: +1.00", "Go up where the field is strong. You walk with the field, over 1 cm.", point("inner")],
    ["Down at the outer side: −0.99", "Come down where it is weak. You walk against the field.", point("outer")],
    ["Along the bottom: 0", "The upper and the lower pole are alike. So in the middle plane the field stands exactly upright, and along the bottom it has no part.", point("bottom", "middle plane")],
    ["So the top must give −0.01", "Something would be left over, +0.01, unless the field also leans. All four sides together must be zero.", "So far we have 1.00 − 0.99. What must the fourth side give, so that nothing is left?", point("top", "+share")],
    ["Up there the lines lean inward, by 1 part in 100", "On the top side you walk outward, and the field along your way is −0.01. So it points inward a little. At half the height it is half as much. The field leans at the same rate at which it changes sideways.", point("top", "share", "lines")],
  ], "Below the middle it is the mirror image: there the lines lean outward as they go up. So a line starts at the lower pole, goes up and out, stands upright in the middle, and comes in again above. It bulges outward."),
  read("The leaning lines push strays back",
    "The force is always at right angles to the field. (In the sketch a positive particle flies toward you.) In the middle the field stands upright, and the force points straight in.",
    told(tilted),
    "Above the middle the lines lean inward. The force stays at a right angle to them. So it tilts with the lines, and points in and a little down. Below the middle it points in and a little up.",
    "So strays are brought back to the middle, whether they are above it or below. How strongly? The more the field changes, the more it leans, so this push goes as n. That works only if n is larger than 0. If the field got stronger outward, the lines would lean the other way, and the force would push strays into the poles."),
  graph("Two wishes at once", "Read off both pushes for different n. A push below zero drives the particle away.", "guidefield", "Only between 0 and 1 are both above zero. And whatever you add to one, you take from the other. So neither can be strong. The beam swings less than once in a whole turn, and it wanders far from its circle. The tube must be wide, and the magnets around it huge. At n = ½ the two are equal. That is handy for sorting particles: a magnet built this way focuses a beam sideways and up and down at the same place."),
  work("Going deeper: how often does it swing?", ["The graph also told you how many swings a stray makes in one turn, and it was always less than one. Where does that come from? Take a particle that is too far out by a small distance x."], [
    ["Too far out by the share x/R", "On a ring with a radius of 10 m, 1 cm too far is a share of 0.001."],
    ["Push back = (1 − n) × (x/R) × m v²/R", "The whole force that holds it on the circle is m v²/R. It gets back the share (1 − n) x/R of that, as we have seen with 1%."],
    ["Push back = stiffness × x", "It grows evenly with x, like the pull of a spring. The stiffness is (1 − n) m v²/R²."],
    ["Swing: √(stiffness/m) = √(1 − n) × v/R", "A mass on a spring swings with √(stiffness/m) radians in each second. The mass drops out, and the root of v²/R² is v/R.", "What do you know about a mass on a spring?"],
    ["Turn: v/R", "The particle itself goes around the ring with v/R radians in each second."],
    ["Swings per turn: √(1 − n), and √n up and down", "Divide the one by the other. Up and down the push goes with n in the place of 1 − n. For n = 0.6 you get 0.63 and 0.77."],
  ], "Both 1 − n and n are below 1, and so are their roots. So a stray never makes a full swing in one turn. In a ring 200 meters around it flies more than 200 meters before it is back where it was. That is time enough to wander far."),
  ask("The magnets of a ring are shaped so that the field drops by 2% if you go out by 1% of the radius. What happens to the beam?", 1, [["It is held tightly in all directions, since the field changes so much", "Up and down it is held tightly. But 1% farther out a particle needs only 1% less force, and here it gets 2% less. It drifts out more and more."], ["It is held up and down, but particles are lost sideways", "Right. With n = 2 the push in and out is 1 − 2 = −1, so it drives strays away. What one direction gains, the other loses."], ["It is held sideways, but particles are lost up and down", "That would happen in a field that gets stronger outward, with n below 0. Then the lines lean the other way."]]),
  read("A magnet with four poles",
    "To hold a beam tightly you need real lenses. Take a magnet with four poles, north and south in turn, like the four corners of a square around the tube. In the middle the four cancel, and its field is zero. From there it grows evenly to all sides: 2 cm out it is twice as strong as 1 cm out. So a particle in the middle feels nothing, and a stray feels more the farther it has strayed.",
    fourPoles("A magnet with four poles, seen along the beam. North poles are at the upper right and the lower left, south poles at the other two corners. The field lines run from north to south: down on the right side, up on the left side, to the left above the middle and to the right below it. A positive particle that has strayed to the right is pushed left, one that has strayed to the left is pushed right", [...strayed([1.02, 0], 0.18, "orange", "push", "right"), ...strayed([-1.02, 0], 0.18, "orange", "push", "left")]),
    "Which way is it pushed? Look along the beam, so that a positive particle flies away from you. Let the north poles sit at the upper right and the lower left, and the south poles at the other two corners. The field runs from north to south. So on the right side it points down, and on the left side up.",
    "Try the right side with your right hand: turn your fingers from “away” to “down”, and your thumb points left, toward the middle. On the left side the field is turned around, and so is the push. It points right, toward the middle again. So the magnet pushes a particle back if it has strayed left or right."),
  read("What one side gains, the other loses",
    "Now above and below. The field still runs from north to south. So above the middle it points left, and below the middle it points right. Turn your fingers from “away” to “left”, and your thumb points up. That is away from the middle, and below the middle the push goes down, away as well.",
    fourPoles("The same magnet with four poles. The particles that have strayed left or right are pushed toward the middle, those that have strayed up or down are pushed farther out", [...strayed([1.02, 0], 0.18, "orange", "in", "sideways"), ...strayed([-1.02, 0], 0.18, "orange", "in", "sideways"), ...strayed([0, 0.8], 2.05, "purple", "", "upright"), ...strayed([0, -0.8], 2.05, "purple", "", "upright"), { text: "out", at: [0, 2.1], tone: "purple", name: "upright" }, { text: "out", at: [0, -2.1], tone: "purple", name: "upright" }]),
    "So if the particle has strayed up or down, the same magnet pushes it farther out. Think of a saddle: along the horse it is a hollow, and a marble rolls back to the middle. Across the horse it is a hill, and the marble rolls off.",
    "No magnet of this kind can do better. It is the same rule as in the ring: where no current flows, what one direction gains the other loses. In the ring the two pushes were 1 − n and n. Together they make 1, whatever n is, and this 1 came from the bend of the path. In a straight piece there is no bend, and the two make 0. So if one is a push back, the other is a push out, equally strong. It seems hopeless."),
  work("How strong is such a lens?", ["Say the field grows by G tesla for each meter from the middle. The magnet has the length L, and a particle with the charge q, the speed v and the momentum p flies through at the distance x from the middle. By how much is its path turned?"], [
    ["Field: G x", "G tesla for each meter, at the distance x."],
    ["Push: q v G x", "Charge times speed times field."],
    ["Time: L/v", "The particle needs the time L/v to cross a magnet of length L."],
    ["Sideways momentum: q G L x", "Push times time. The speed v drops out."],
    ["Turn of the path: q G L x/p", "Divide by its forward momentum p. That is how far it now goes sideways for each meter forward.", "How do you get from the sideways momentum to the lean of the path?"],
    ["A lens of focal length f: x/f", "It turns a path at the distance x by x/f, so that it meets the middle after the distance f."],
    ["1/f = q G L/p", "Compare the two. The x drops out: particles at every distance meet at the same place."],
  ], "In words: a field that grows fast, and a long magnet, make a strong lens. A large momentum makes it weak."),
  read("Strong, then strong the other way",
    "One such magnet squeezes one way and spreads the other. Put a second one behind it, turned by a quarter. Then its north poles are where the first had its south poles, and every push is reversed.",
    "What was squeezed is now spread, and what was spread is squeezed. The two are equally strong. You expect them to cancel.",
    "They do not!"),
  work("Follow one particle through both", ["The particle comes in level, at a distance x from the middle. The first magnet squeezes, the second one spreads. Both have the focal length f, and between them lies the distance d. We do it with letters, and beside them with numbers: x = 1 cm, f = 4 m and d = 2 m.", told(throughBoth)], [
    ["First magnet: inward by x/f", "The path is turned toward the middle. With numbers 0.01 ÷ 4 = 0.0025: for each meter forward it comes in by a quarter of a centimeter.", point("first", "path", "x")],
    ["At the second magnet: x − d × x/f = x (1 − d/f)", "Over the distance d it has come in by d times x/f. Take that away from x. With numbers: 1 − 0.5 = 0.5 cm.", "How far from the middle is it when it gets to the second magnet?", point("path", "d", "+half")],
    ["Second magnet: outward by x (1 − d/f)/f", "There the second magnet turns it outward, but only by that smaller distance over f. With numbers 0.005 ÷ 4 = 0.00125. That is half of the first turn. The dotted line is the way without the second magnet.", point("second", "alone", "+out")],
    ["x/f − x (1 − d/f)/f = x d/f²", "Take one from the other. Multiply out the bracket: x/f − x/f + x d/f². The first two cancel. With numbers 0.0025 − 0.00125 = 0.00125."],
    ["What is left points inward", "Something is left over, because x d/f² is more than zero.", point("out")],
    ["The other direction: f becomes −f, and f² stays", "In the other direction the first magnet spreads and the second squeezes. For a spreading lens f counts as negative. But the square does not notice: (−4)² is 16, as 4² is. So the pair squeezes both ways."],
    ["Focal length F of the pair: x/F = x d/f², so F = f²/d", "A lens of focal length F turns the path by x/F. With numbers 16 ÷ 2 = 8 m."],
  ], "So the focal length of the pair is f²/d. Bring the two so close together that d is zero, and nothing is left: then they do cancel. It is the way between them that does it."),
  graph("Follow two particles", "Both start 1 cm from the middle. One has strayed sideways, one upward.", "lenspair", "Behind the pair both paths lean toward the middle, equally steeply. Look at the first one: when it reaches the spreading magnet it is already close to the middle, where that magnet is weak. The second one is spread first, so it comes to the squeezing magnet far out, where that magnet is strong."),
  number("Take the X-ray ring once more. For its electrons p/q is 1.2 tesla × 8.33 m = 10 tesla meters. A four-pole magnet there is 0.25 m long, and its field grows by 20 tesla for each meter from the middle. What is its focal length, in meters?", 2, "m", "1/f = q G L/p. So f is p/q, divided by G L.", "20 × 0.25 = 5 tesla, and 10 ÷ 5 = 2 m. Put an equal one, turned by a quarter, 1 m behind it. The pair squeezes both ways, with a focal length of 2²/1 = 4 m."),
  ask("A squeezing magnet and an equally strong spreading magnet, one behind the other, squeeze the beam in total. Why?", 0, [["In the spreading magnet the particles are closer to the middle than in the squeezing one, so they get a weaker push there", "Right. It holds whichever magnet comes first. The path itself sees to it."], ["The spreading magnet is secretly weaker", "They are equally strong. What differs is where the particle passes through them."], ["Particles in a magnet lose energy", "A magnetic force does no work. The speed stays the same."]]),
  read("What it was good for",
    "Nicholas Christofilos, an engineer in Athens, thought of this around 1950. Ernest Courant, Stanley Livingston and Hartland Snyder found it again in 1952. It changed everything. For a beam that is held tightly strays only a little. Then the tube can be narrow, and the magnet around it small.",
    "The heaviest machine of the old kind, in Dubna, started in 1957. It had a magnet of 36,000 tonnes for 10 billion electron volts. Two years later the new ring at CERN near Geneva reached 28 billion with about a tenth of the iron. Nearly every large accelerator since then has been built with magnets that squeeze and spread in turn."),
  read("Even here you can overdo it",
    "If strong lenses are good, are stronger ones better? Only up to a point.",
    "In a long row of such magnets the focal length must be more than half the distance from one to the next. With stronger lenses the particles shoot past the middle, a little farther each time, and are lost. The lens turns their path so steeply that they come to the next one on the other side, farther out than before. And farther out it turns them more steeply still."),
  read("Going deeper: when a row of lenses fails",
    "Where does this limit come from? We follow a particle from lens to lens and look for the law that ties one place to the next. Then we ask when such a law makes it swing, and when it makes it run away.",
    told(fiveLenses),
    "Put squeezing and spreading lenses in turn along a line, each a distance d from the next. Take five in a row. Numbers 1, 3 and 5 squeeze (gold), 2 and 4 spread (blue). Let x₁ to x₅ be the distance of the particle from the middle at each of them. Above the middle it counts as plus, below as minus. In between it flies straight."),
  work("Going deeper: from one lens to the next", ["Look at lens number 3, which squeezes. What does it do to the path? We use the slope: how much x grows for each meter forward.", told(oneKink)], [
    ["Slope before lens 3: (x₃ − x₂)/d", "From lens 2 to lens 3 the particle goes from x₂ to x₃, straight, on the length d.", point("before", "x₂", "x₃", "d")],
    ["Slope after it: (x₄ − x₃)/d", "The same for the next piece.", point("after", "x₃", "x₄", "d")],
    ["(x₄ − x₃)/d = (x₃ − x₂)/d − x₃/f", "The lens turns the path toward the middle by x₃/f. So it takes x₃/f away from the slope.", "What does a lens do to the slope of a path at the distance x₃?", point("lens 3", "before", "straight on", "after")],
    ["x₄ − x₃ = x₃ − x₂ − (d/f) x₃", "Multiply everything by d. At lens 4 the particle is lower by (d/f) x₃ than on the dotted line.", point("straight on", "after", "+taken")],
    ["x₂ + x₄ = (2 − d/f) x₃", "Sort: bring x₂ to the left and the lonely x₃ to the right. There are two of them now."],
  ], "So if you know two places, you know the next. With f = 4 m and d = 2 m, for example, x₂ + x₄ is 1.5 times x₃."),
  work("Going deeper: only the squeezing lenses", ["Lenses of two kinds are hard to follow. So we throw out the places at the spreading ones, x₂ and x₄, and keep x₁, x₃ and x₅."], [
    ["x₁ + x₃ = (2 + d/f) x₂ and x₃ + x₅ = (2 + d/f) x₄", "The same law at lens 2 and at lens 4. For the two spreading lenses f counts as −f, so the minus turns into a plus."],
    ["x₁ + 2 x₃ + x₅ = (2 + d/f) (x₂ + x₄)", "Add these two. Now x₂ and x₄ appear only as a sum.", "We know something about x₂ + x₄. What was it?"],
    ["Right side = (2 + d/f)(2 − d/f) x₃", "On the right you have (2 + d/f) times x₂ + x₄, and that we know from the last step."],
    ["(2 + d/f)(2 − d/f) x₃ = (4 − d²/f²) x₃", "Multiply out: 4 − 2 d/f + 2 d/f − d²/f². The two in the middle cancel."],
    ["x₁ + x₅ = (2 − d²/f²) x₃", "On the left there is x₁ + 2 x₃ + x₅. Take 2 x₃ away from both sides: 4 − 2 = 2."],
  ], "Now only squeezing lenses are left. This one line tells us everything."),
  work("Going deeper: where the limit comes from", ["When does the particle just swing about the middle? Then x goes up and down like a cosine, whose angle grows by the same amount μ (mu) from one squeezing lens to the next. Let us see what that asks of our law."], [
    ["x₁ = A cos(θ − μ), x₃ = A cos θ, x₅ = A cos(θ + μ)", "A is the size of the swing. θ (theta) is the angle at lens 3. One squeezing lens earlier the angle was smaller by μ, one later it is larger by μ."],
    ["cos(θ − μ) + cos(θ + μ) = 2 cos μ × cos θ", "The rules for a sum and a difference are cos θ cos μ − sin θ sin μ and cos θ cos μ + sin θ sin μ. Add them, and the sines cancel. The cosine of an angle a little ahead plus that of an angle as much behind is 2 cos μ times the one in between."],
    ["x₁ + x₅ = 2 cos μ × x₃", "Multiply by A."],
    ["2 cos μ = 2 − d²/f²", "Compare this with our law, x₁ + x₅ = (2 − d²/f²) x₃. For a swing the two numbers beside x₃ must be the same."],
    ["2 − d²/f² must be above −2", "A cosine cannot go below −1.", "The right side gets smaller and smaller if the lenses get stronger. How far down can 2 cos μ go?"],
    ["d²/f² less than 4, f more than d/2", "So d²/f² must be less than 4. The root of that says that d/f is less than 2. There is the limit."],
  ], "(Up and down the two kinds of lenses trade places, and the same law comes out.)"),
  work("Going deeper: beyond the limit", ["And beyond it? Take lenses that are too strong, with f = 0.4 d."], [
    ["d²/f² = 1 ÷ 0.4² = 6.25", "The square of 0.4 is 0.16, and 1 ÷ 0.16 = 6.25."],
    ["x₁ + x₅ = −4.25 x₃", "2 − 6.25 = −4.25. No cosine can do that, since 2 cos μ is never below −2."],
    ["Try a particle whose x is multiplied by the same number at each step", "Call the number s. Then x₅ is s times x₃, and x₁ is x₃ divided by s. So we need 1/s + s = −4.25."],
    ["s = −4: −¼ − 4 = −4.25", "The number −4 does it."],
    ["4 × 4 × 4 × 4 × 4 = 1,024", "At each squeezing lens the particle is on the other side of the middle, which is the minus sign, and four times as far out. After five of them it is a thousand times as far.", "Each squeezing lens makes it four times as far. How far is it after five of them?"],
  ], "A stray that was off by a hundredth of a millimeter is off by a centimeter after five squeezing lenses, and hits the wall."),
  number("In a row of magnets that squeeze and spread in turn, the focal length f is just as large as the distance d from one to the next. A stray particle swings about the middle. After how many squeezing magnets has it made one full swing? Use 2 cos μ = 2 − d²/f².", 6, "magnets", "With f = d the right side is 1. Which angle has the cosine ½?", "cos μ = ½, so μ = 60°, and 360 ÷ 60 = 6. The beam in a large ring swings like this dozens of times on each trip around. In the old rings it was less than once."),
  read("A stick that stands by itself",
    "You can see the same trick on a table: two pushes, one good and one bad, that do not cancel. A stick standing on its end falls over. But shake its foot quickly up and down, and it stays upright, all by itself!",
    "Half of the time the shaking pushes it away from upright, and half of the time back. The push back comes when the lean is a little larger, so it wins. It is the same as with the two magnets: the good push meets the particle farther out.",
    "How quickly must you shake? For a light stick of length L with a weight on top it works if the greatest speed of the shaking is more than √(2 g L), where g = 9.8 m/s². That is the speed a stone gets by falling the length of the stick. (The next steps show why.)"),
  work("Why the push back wins", ["Take a stick of 20 cm, with a weight on top. Its foot goes 1 cm up and 1 cm down, 40 times each second. The stick leans by 0.100 radians, about 6°. We look at two moments of a shake: the foot at the top, and the foot at the bottom.", told(shakenStick)], [
    ["Foot at the top: gravity is 9.8 − 632 = −622 m/s²", "The foot moves so quickly that its acceleration goes up to 632 m/s². At the top it is slowed down, like a lift that stops on its way up. In such a lift you feel lighter. In this one you would fly to the ceiling.", point("+left.pull", "left.foot")],
    ["Foot at the bottom: gravity is 9.8 + 632 = 642 m/s²", "Here the foot is thrown upward again, and everything on it feels heavier.", "At the bottom the foot starts to go up. Do you feel lighter or heavier?", point("right.foot", "+right.pull")],
    ["At the top the stick leans by 0.105, at the bottom by 0.095", "A light stick can push its weight only along itself. So when the foot goes up by 1 cm, the weight goes up too, but along the slant, and so also 0.1 cm outward. On a length of 20 cm that is 0.005 more lean. At the bottom it is 0.005 less.", point("+left.lean", "left.stick", "+right.lean", "right.stick")],
    ["Top: 0.105 × 622 = 65 back", "The part of the pull across the stick is the lean times the pull. And at the top gravity is upside down. It pulls the weight up, and so back over the foot, like a balloon on a string.", point("left.pull", "+left.across")],
    ["Bottom: 0.095 × 642 = 61 away", "At the bottom it tips the stick over, as gravity does. It is even a bit stronger here. But the lean is smaller.", "Which of the two is larger now, the push back or the push away?", point("right.pull", "+right.across")],
    ["65 − 61 = 4", "The push back wins."],
  ], "The two pushes are nearly as strong as each other, and the lean decides. At other moments of the shake the difference is smaller, and there is always the pull of the true gravity to beat. That is why the shaking must be fast enough."),
  read("A single atom, held in empty space",
    "Can an electric field that stands still hold a charge in empty space? No. In the lesson on Gauss's law we saw that there is always a way out. If the charge is pushed back from two sides, it is pushed out toward a third.",
    "But now we know what helps. Let the field flip quickly, so that the way in becomes the way out and back again, many times each second. With electric fields that flip quickly you can hold a single charged atom, an ion, in empty space in the same way as the stick. The push back wins, in all directions. Some of the best clocks in the world are ions held in such traps."),
  read("Going deeper: the shaken stick, averaged",
    "Now we want to find the rule with the √(2 g L) ourselves. The stick is light, all its mass sits in the weight on top, and it is a stick of length L.",
    "The trick is to ride on the foot of the stick. There the foot stands still, and the shaking looks like gravity that gets stronger and weaker in turn. Then we ask how the stick leans in such a gravity, and at the end we take the average over one shake."),
  work("Going deeper: gravity on the shaking foot", ["What does the stick feel, if you ride on its foot?"], [
    ["Height of the foot: y = A cos ω t", "It shakes A up and A down, with ω radians per second. That is the swing we know from the spring."],
    ["Acceleration of the foot: −ω² y", "The acceleration of such a swing is −ω² y. At the top it points down, at the bottom it points up, always back to the middle."],
    ["Gravity on the foot: g − ω² y", "In a lift that speeds up you feel heavier, by just as much as it accelerates. So on the foot gravity is not g but g plus the acceleration, g − ω² y.", "You ride in a lift that speeds up. Do you feel heavier or lighter?"],
    ["Pull across the stick: θ × (g − ω² y)", "Let the stick lean by a small angle θ (theta), in radians. The part of the pull across the stick is the sine of θ times the whole pull. For small angles the sine is nearly θ itself: for 0.1 it is 0.0998. It pulls away from upright, as it does with every stick that falls."],
    ["acceleration of θ = (g/L) θ − (ω²/L) y θ", "It moves the weight at the end of the length L. If θ grows by a bit, the weight moves L times as far. So divide by L."],
  ], "The first part tips the stick over, as always. The second part changes its sign with y: it pushes back while the foot is up, and away while the foot is down."),
  work("Going deeper: the lean and its tremble", ["The shaking is fast. So think of θ as two things: a lean that changes slowly, and a small quick tremble on top of it. How large is the tremble?"], [
    ["Acceleration of the tremble = −(ω²/L) y × lean", "The tremble comes from the last term, the one with the quick y in it. The first term is small beside it. For 32 shakes a second by 1 cm, ω² y goes up to 400 m/s², and g is only 9.8."],
    ["The acceleration of y is −ω² y", "We need something that has just this kind of acceleration. And y itself is such a thing."],
    ["tremble = y × lean/L", "Multiply y by the number lean/L, which hardly changes during one shake. Then its acceleration is multiplied by the same number: −ω² y × lean/L. That is what the first line asks for.", "What must you multiply y with, to get the acceleration in the first line?"],
    ["A = 1 cm, L = 20 cm: tremble = lean/20 at most", "So it is small indeed: a twentieth of the lean, up and down."],
  ], "In words: the stick leans a bit more while the foot is up. And just then g − ω² y is negative, so the push goes back toward upright. That is why the push back wins."),
  work("Going deeper: how much does it win?", ["Average over one whole shake. The law was: acceleration of θ = (g/L) θ − (ω²/L) y θ. And θ is lean + tremble = lean + y × lean/L."], [
    ["Average of (g/L) θ = (g/L) × lean", "In the first term the tremble averages to nothing, because y is as much above zero as below."],
    ["y θ = y × lean + y² × lean/L", "In the second term we have y times θ. Multiply y by both parts of θ."],
    ["Average of y × lean = 0", "The part with y averages to nothing, for the same reason."],
    ["Average of y² × lean/L = ½ A² × lean/L", "The part with y² does not, since a square is never negative. The average of cos² is ½, so y² is ½ A² on average.", "Does y² average to nothing as well?"],
    ["Average acceleration = (g/L) × lean − (ω²/L) × ½ A² × lean/L", "Put the two averages into the law."],
    ["average acceleration of the lean = (lean/L) × (g − ω² A²/(2 L))", "Take lean/L out of both parts."],
    ["It stands if ω² A² is more than 2 g L", "If the bracket is positive, the lean grows, and the stick falls. If it is negative, the stick is always pushed back and swings gently about upright. It is negative if ω² A²/(2 L) is more than g."],
    ["ω A more than √(2 g L)", "Take the root. And ω A is the greatest speed of the foot, as with every swing: once around the circle, 2π A, in the time 2π/ω."],
  ], "That is our rule."),
  read("Going deeper: test it",
    "We threw away small things on the way: the g in the tremble, the sine of θ, and how the lean changes during one shake. So here is a test.",
    "A computer followed the full law in tiny steps, for a stick of 20 cm shaken by 1 cm. At 30.5 shakes a second it fell, and at 32.5 it stood. You can now work out what the rule says."),
  number("A light stick 20 cm long has a weight on top. You shake its foot up and down, 1 cm above and 1 cm below the middle. How many shakes per second does it take, at least? The greatest speed of the foot is 2π × (shakes per second) × (1 cm).", 31.5, "per second", "First find √(2 g L) in meters per second, with L = 0.2 m.", "√(2 × 9.8 × 0.2) = 1.98 m/s. Divide by 2π × 0.01: 31.5 shakes per second. An electric saw can do it, a hand cannot. When you balance a broom on your hand, you use your eyes and move sideways."),
  read("Both fields at once",
    "Last question. What does a charge do if there is an electric field E and, at a right angle to it, a magnetic field B?",
    told(arches),
    "In the sketch E points up, and B points straight at you. Let a positive charge start at rest. The magnetic field does nothing to it yet, because it does not move. E pulls it along. As soon as it moves, B bends its path, and the faster it gets, the more. Soon it is moving across. The bending goes on, and it moves back against E, which slows it to a stop. Then everything starts again.",
    "It hops along in arches, like a point on the rim of a rolling wheel. Watch the valve of a bicycle: it climbs, runs over the top, comes down, stands still for a moment at the ground, and climbs again. And our charge moves on not along E, but sideways!"),
  work("The speed at which nothing pushes", ["Here is the easy way to see it. Suppose the charge does not start at rest, but already moves sideways, at a right angle to both fields. Is there a speed at which it is left in peace?", told(inPeace), "As before, E points up and B straight at you."], [
    ["Electric force: q E", "It points along E, however the charge moves.", point("q E", "E")],
    ["Magnetic force: q v B", "It is at a right angle to the motion and to B. The motion is sideways, so it points along E or against it. Choose the way in which it points against it.", point("v", "field", "+q v B")],
    ["q v B = q E", "At just the right speed the magnetic force cancels the electric force.", point("q E", "q v B")],
    ["v = E/B", "The charge q drops out. Divide by B.", "Which letter stands on both sides?"],
    ["500 ÷ 0.002 = 250,000 m/s = 250 km/s", "Try it with 500 volts per meter and 2 thousandths of a tesla."],
  ], "At this speed there is no force at all, so it goes straight on."),
  read("Ride along, and only circles are left",
    "And a charge that starts with any other speed? Ride along at the speed E/B. In the lesson on fields seen while moving you found that fields change with the one who looks. A charge that moves with you feels nothing, as we have just seen. But for you it is at rest, and a charge at rest feels only an electric field. So for you there is no electric field, only a magnetic one, and in a magnetic field charges go in circles.",
    "Now step off again. For the people outside, that circle is carried along at the speed E/B. So for every start, the motion is a circle plus a steady drift at E/B, at right angles to both fields."),
  read("The arches once more",
    "The charge that starts at rest fits in. For you, who ride along, it starts backward at the speed E/B and goes around at that speed. When it runs backward, the ride and the circle cancel, and it stands still for the people outside. At the top of the arch the two add up, and it is twice as fast as the drift. That is the point on the rim of the wheel.",
    { kind: "rolling", labels: { top: "2 E/B", middle: "E/B", bottom: "at rest" } },
    "This needs E/B below the speed of light. If the electric field is stronger than that, nobody can ride along, and the charge just runs away with it."),
  graph("Loops and drift", "An electron moves in crossed fields. Change its speed at the start.", "crossdrift", "On average it always follows the straight line, whatever its first speed. From rest it stops for a moment at the end of each arch. Start it at exactly E/B and it goes straight. Much faster, and it runs backward for part of each loop. The magnetron in a microwave oven, which we met with the cavities, uses this drift. There B runs along the tube, and E between the middle and the copper around it. So the electrons drift around in a ring, past the mouths of the little cavities, and make them ring."),
  ask("Electrons and protons are in the same crossed fields. Which way do they drift?", 1, [["In opposite directions, since their charges are opposite", "They circle in opposite senses. But in the drift the charge drops out: both forces change sign together."], ["In the same direction and equally fast", "Right. The drift is E/B for every charge and every mass. In hot gases in space, whole clouds move along together like this."], ["The electrons do not drift, they are too light", "Mass sets the size and time of the loops, not the drift."]]),
  number("A beam passes through crossed fields of 20,000 volts per meter and 0.05 tesla. Only particles of one speed go straight through a small hole at the end. What speed, in km/s?", 400, "km/s", "They feel no force if v = E/B.", "20,000 ÷ 0.05 = 400,000 m/s = 400 km/s. This is a speed filter. J. J. Thomson used the balance of the two forces in 1897 to find the speed of the rays in his glass tube, and showed that they were made of particles much lighter than atoms."),
  ask("Why are the biggest accelerators kilometers around?", 0, [["Very energetic particles need huge circles, even in the strongest magnets", "Right. For 7,000 billion electron volts and 8.3 tesla the radius is 2.8 km. The alternative is a stronger magnet, and there is a limit to those."], ["To keep people away", "Distance does help, but it is not why."], ["To give the particles time to rest between pushes", "They do not get tired, and at nearly light speed they are around in less than a ten thousandth of a second."]]),
], [
  "In a magnetic field a charge goes in a circle of radius p/(q B), at any speed. The time for a turn stays the same for slow particles.",
  "Half a circle sorts particles by momentum, or atoms by mass, and focuses them too.",
  "Round electric and magnetic lenses always gather a beam. Their error limited electron microscopes until the 1990s.",
  "A ring with a field that gets weaker outward holds a beam, but only gently: 0 < n < 1.",
  "A squeezing and a spreading magnet together squeeze both ways, with focal length f²/d. All large accelerators use this.",
  "In crossed fields every charge drifts at E/B, at right angles to both.",
  "What comes next: electrons and X-rays showed us where the atoms sit in a crystal. In quantum mechanics you will sort a beam of atoms by its spin, again with a magnet.",
]);

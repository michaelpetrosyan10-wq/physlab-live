import type { Of, Part, Sketch, Tone } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

// The drawings of this lesson, computed from the numbers of its text. x runs to the right and y up.
type Place = [number, number];
type Space = [number, number, number];
type Free = Of<"free">;
const RAD = Math.PI / 180;
const count = (n: number) => Array.from({ length: n }, (_, i) => i);
const steps = (from: number, to: number, n: number) => count(n + 1).map((i) => from + ((to - from) * i) / n);
const polar = (r: number, degrees: number): Place => [r * Math.cos(degrees * RAD), r * Math.sin(degrees * RAD)];
const box = (x0: number, y0: number, x1: number, y1: number): Place[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Drawings of many equal parts are described by their sentence alone, not part by part. */
const told = (sketch: Sketch): Sketch => {
  const halves = sketch.kind === "pair" ? [sketch.left, sketch.right].map((half, i) => (half.kind === "free" ? `${sketch.names?.[i]}: ${half.shows}.` : "")) : sketch.kind === "free" ? [`${sketch.shows}.`] : [];
  return { ...sketch, alt: [...halves, ...(sketch.rough ? [`(${sketch.rough})`] : [])].join(" ") };
};

/** Nine dots in a jelly before and after a push, with the arrow u of each. */
const jelly = (stretched: boolean): Free => {
  const go = ([x, y]: Place): Place => (stretched ? [x + 0.12 + 0.3 * x, y + 0.42 - 0.1 * y] : [x + 0.45, y + 0.3]), edge = box(-0.35, -0.35, 2.35, 2.35);
  return { kind: "free", shows: stretched ? "Nine dots in a square piece of jelly. The farther right a dot is, the farther it has moved to the right, so the piece has become longer" : "Nine dots in a square piece of jelly. All have moved by the same arrow, so the piece looks as before, only in another place", parts: [
    { line: edge.map(go), closed: true, fill: true, tone: "gold", weight: "thin", name: "now" }, { line: edge, closed: true, dash: true, tone: "quiet", name: "before" },
    ...count(9).map((i): Place => [i % 3, Math.floor(i / 3)]).flatMap((dot, i): Part[] => [{ dot, tone: "quiet", size: 0.8, name: "before" }, { arrow: [dot, go(dot)], tone: "orange", name: "u", ...(i === 4 && { label: "u", side: "above" }) }]),
  ] };
};

/** Six by six boxes, a row for each stress and a column for each strain. A box without a color is zero. */
const ENTRIES = ["xx", "yy", "zz", "yz", "xz", "xy"];
const table = (color: (row: number, column: number) => Tone | undefined): Part[] => [
  ...ENTRIES.flatMap((text, i): Part[] => [{ text, at: [i + 0.5, 0.45] }, { text, at: [-0.5, -i - 0.5] }]),
  ...count(36).map((i): Part => {
    const [row, column] = [Math.floor(i / 6), i % 6], tone = color(row, column);
    return tone ? { line: box(column + 0.06, -row - 0.94, column + 0.94, -row - 0.06), closed: true, fill: true, tone, weight: "thin", name: tone } : { dot: [column + 0.5, -row - 0.5], tone: "quiet", size: 0.5, name: "zeros" };
  }),
];

/** A block that gets longer by e to the right and by f upward, one after the other. */
const inTurn = (first: "x" | "y"): Free => {
  const [e, f, middle, end] = [0.5, 0.38, 2.05, 4.65], along = first === "x";
  const block = (x: number, wide: number, high: number, name: string): Part => ({ line: box(x, 0, x + wide, high), closed: true, fill: true, tone: "gold", weight: "thin", name });
  const wider = (x: number, high: number, name: string): Part => ({ line: box(x + 1, 0, x + 1 + e, high), closed: true, fill: true, tone: "orange", weight: "thin", label: "e", name });
  const taller = (x: number, wide: number, name: string): Part => ({ line: box(x, 1, x + wide, 1 + f), closed: true, fill: true, tone: "blue", weight: "thin", label: "f", name });
  return { kind: "free", shows: along ? "A block is first made longer by e to the right. Now it already pulls upward with C yyxx times e. Then it is made taller by f" : "A block is first made taller by f. Now it already pulls to the right with C xxyy times f. Then it is made longer by e to the right", parts: [
    block(0, 1, 1, "start"), ...[1.25, middle + 1.65].map((x): Part => ({ arrow: [[x, 0.5], [x + 0.6, 0.5]], tone: "quiet", name: "then" })), block(middle, 1, 1, "first"),
    ...(along ? [wider(middle, 1, "first"), block(end, 1 + e, 1, "end"), taller(end, 1 + e, "end, second")] : [taller(middle, 1, "first"), block(end, 1, 1 + f, "end"), wider(end, 1 + f, "end, second")]),
    along ? { arrow: [[middle + 0.71, 1], [middle + 0.71, 1.75]], tone: "purple", label: "C_yyxx e", side: "right", name: "there" } : { arrow: [[middle + 1, 1], [middle + 1.75, 1]], tone: "purple", name: "there" }, ...(along ? [] : [{ text: "C_xxyy f", at: [middle + 1.68, 1.36], tone: "purple", name: "there" } satisfies Part]),
  ] };
};

/** One side of an upright mirror: nine atoms that are pulled left and right, and a line that leans. */
const besideMirror = (side: 1 | -1, name: string, lean: string): Part[] => [
  ...count(9).map((i): Part => ({ dot: [side * (2 + (i % 3)), Math.floor(i / 3)], tone: "gold", size: 2, name })),
  ...[[1.35, 0.6], [4.65, 5.4]].map(([from, to]): Part => ({ arrow: [[side * from, 1], [side * to, 1]], tone: "blue", name: "stretch" })),
  { line: [[side * 3.42, -0.65], [side * 2.58, 2.65]], tone: "orange", weight: "thick", name: lean },
];

/** A net on a solid while a wave runs through it: two wavelengths long. */
const waveNet = (squeeze: boolean): Free => {
  const go = (x: number, y: number): Place => { const u = 0.62 * Math.sin((x * Math.PI) / 6); return squeeze ? [x + u, y] : [x, y + u]; };
  return { kind: "free", shows: squeeze ? "A net on a solid while a wave runs through it to the right. Its upright lines crowd together in some places and stand far apart in others" : "The same net in a wave that shakes it up and down. Whole columns have moved up or down, so its squares lean, but each has kept its size", parts: [
    ...count(25).map((x): Part => ({ line: [go(x, 0), go(x, 3)], tone: "blue", weight: "thin", name: "net" })), ...count(4).map((y): Part => ({ line: steps(0, 24, squeeze ? 1 : 48).map((x) => go(x, y)), tone: "blue", weight: "thin", name: "net" })),
    ...[5.5, 11.5].map((x): Part => ({ line: [go(x, 1), go(x + 1, 1), go(x + 1, 2), go(x, 2)], closed: true, fill: true, tone: "orange", name: "marked" })),
    { arrow: [[9, 4.6], [15, 4.6]], tone: "ink", weight: "thin", label: "the wave", side: "right", name: "way" }, squeeze ? { arrow: [[1, 4.6], [5, 4.6]], both: true, tone: "orange", name: "shaking" } : { arrow: [[-1.4, 0], [-1.4, 3]], both: true, tone: "orange", name: "shaking" },
  ] };
};

/** Ground under a wave along its surface, for σ = 1/4. Places and the depth z are counted in wavelengths. */
const surfaceWave: Free = (() => {
  const k = 2 * Math.PI, high = 0.17, fast = (z: number) => Math.exp(-0.8475 * k * z), slow = (z: number) => Math.exp(-0.3933 * k * z);
  /** Where a bit of ground is that rests at (x, −z), some degrees of the shaking from now. */
  const go = (x: number, z: number, later = 0): Place => { const a = later * RAD - k * x; return [x + high * (fast(z) - 0.5774 * slow(z)) * Math.sin(a), -z - high * (1.4679 * slow(z) - 0.8475 * fast(z)) * Math.cos(a)]; };
  const layer = (z: number) => steps(0, 2, 60).map((x) => go(x, z));
  return { kind: "free", shows: "A cut through the ground while a wave runs along its surface to the right. The surface goes up and down, and the layers below move less, the deeper they lie. Each marked bit of ground goes around in an upright ellipse", rough: "The movement is drawn much too large.", parts: [
    { line: [...layer(0), [2, -0.95], [0, -0.95]], closed: true, fill: true, tone: "gold", weight: "none", name: "ground" }, ...[0, 0.3, 0.6].map((z): Part => ({ line: layer(z), tone: "gold", weight: z ? "thin" : "thick", name: "ground" })),
    ...[0.2, 0.55, 0.9, 1.25, 1.6].flatMap((x) => [0, 0.3, 0.6].flatMap((z): Part[] => [z ? { line: steps(0, 360, 30).map((a) => go(x, z, a)), closed: true, tone: "blue", weight: "thin", name: "ellipses" } : { arrow: steps(25, 330, 26).map((a) => go(x, z, a)), tone: "blue", weight: "thin", name: "ellipses" }, { dot: go(x, z), tone: "orange", size: 1.3, name: "bits" }])),
    { arrow: [[0.75, 0.33], [1.35, 0.33]], label: "the wave", side: "above", name: "way" },
  ] };
})();

/** Rows that march on a piece of a circle. Their speed grows with the depth, and equal times lie between them. */
const marching: Free = (() => {
  const [R, half, middle] = [5, 0.8, 2.82], at = (r: number, a: number): Place => [r * Math.sin(a), middle - r * Math.cos(a)], turned = (t: number) => Math.atan(Math.sinh(t));
  return { kind: "free", shows: "A slanted row that marches down into the ground from the left. Its lower end walks faster than its upper end, so the row swings around. At the deepest place it stands upright, and then it comes up again on the right", parts: [
    { ground: [[-4.6, 0], [4.6, 0]], name: "ground" }, { line: steps(-0.9, 0.9, 40).map((t) => at(R, turned(t))), dash: true, tone: "quiet", name: "way" },
    ...steps(-0.9, 0.9, 6).map(turned).flatMap((a): Part[] => [{ line: [at(R - half, a), at(R + half, a)], tone: "gold", weight: "thick", name: "rows" }, ...[-1, -0.33, 0.33, 1].map((k): Part => ({ dot: at(R + half * k, a), tone: "gold", size: 1.3, name: "rows" }))]),
    ...([[R - half, "blue", "slower", "above"], [R + half, "orange", "faster", "below"]] as const).map(([r, tone, label, side]): Part => ({ arrow: [at(r, 0), [r * 0.2, middle - r]], tone, label, side })),
  ] };
})();

/** The Earth in steps of 1,000 km, with the ways of the shakes from an earthquake at the top. */
const shadow: Free = (() => {
  const [R, core, reach] = [6.371, 3.471, 11.5], last = reach / R / RAD, place = (r: number, a: number): Place => polar(r, 90 - a);
  // Where the speed falls evenly with r², every way is a piece of a circle, and (distance of its middle)² − (its radius)² is one number K for all.
  // K is chosen so that the way that comes up 11,500 km farther on just touches the core.
  const m = (R * R - core * core) / (2 * (place(R, last / 2)[1] - core)), K = m * m - (m - core) ** 2;
  const way = (p: Place, q: Place, side: number): Place[] => {
    const [a, b] = [p, q].map(([x, y]) => (x * x + y * y + K) / 2), d = p[0] * q[1] - p[1] * q[0], [x, y] = [(a * q[1] - b * p[1]) / d, (p[0] * b - q[0] * a) / d];
    const from = Math.atan2(p[1] - y, p[0] - x), to = Math.atan2(q[1] - y, q[0] - x), turn = Math.atan2(Math.sin(to - from), Math.cos(to - from)), r = Math.hypot(p[0] - x, p[1] - y);
    return steps(0, 1, 16).map((t) => [side * (x + r * Math.cos(from + turn * t)), y + r * Math.sin(from + turn * t)]);
  };
  return { kind: "free", shows: "The Earth, cut through the middle, with an earthquake at the top. Its shakes run on bent ways through the rock and come up on both sides. Those that meet the liquid core end there. So no shakes come up on the far side, more than 11,500 km from the earthquake. The core begins 2,900 km down", parts: [
    { circle: [0, 0], r: R, fill: true, tone: "gold", name: "rock" }, { circle: [0, 0], r: core, fill: true, tone: "blue", name: "core" }, { text: "liquid\ncore", at: [0, 0], tone: "blue", name: "core" },
    ...[1, -1].flatMap((side): Part[] => [...[32, 66, last].map((a): Part => ({ arrow: way([0, R], place(R, a), side), tone: "orange", weight: "thin", name: "ways" })), { arrow: way([0, R], place(core, 24), side), tone: "quiet", weight: "thin", name: "stopped" }]),
    { arc: [0, 0], r: R, from: 90 + last - 360, to: 90 - last, weight: "thick", name: "shadow" }, { text: "no direct\nshakes", at: [7.4, -4.9], name: "shadow" }, { dot: [0, R], tone: "orange", size: 2, label: "earthquake", side: "left", name: "earthquake" },
    { span: [[0, -core], [0, -R]], tone: "ink", name: "depth" }, { text: "2,900 km", at: [2.1, -4], small: true, name: "depth" }, { arc: [0, 0], r: R + 0.6, from: 90 - last, to: 86, tone: "quiet", weight: "thin", name: "reach" }, { text: "11,500 km", at: [8.1, 4.4], name: "reach" },
  ] };
})();

/** One of the heaps on the board: what is done with each card stands above them. */
const heap = (x: number, tone: Tone, head: string, cards: string[]): Part[] => [
  { text: head, at: [x + 0.55, 1.95], tone, name: tone }, ...cards.map((label, i): Part => ({ line: box(x, 1.14 - 0.42 * i, x + 1.1, 1.5 - 0.42 * i), closed: true, fill: true, tone, weight: "thin", label, name: tone })),
];

/** Light runs through a filter, a clear sheet and a second filter turned by 90 degrees. The stress pulls at 45 degrees and holds one part back by a quarter of a wave. */
const twoFilters = (stressed: boolean): Free => {
  const swing = (x: number, side: number, up: number, name: string): Part => ({ arrow: [[x, -side, -up], [x, side, up]], both: true, tone: "orange", name });
  const filter = (x: number, level: boolean): Part[] => [{ circle: [x, 0, 0], r: 1, around: [1, 0, 0], fill: true, tone: "blue", name: "filters" }, ...[-0.6, -0.3, 0, 0.3, 0.6].map((k): Part => { const half = 0.92 * Math.sqrt(1 - k * k); return { line: level ? [[x, -half, k], [x, half, k]] : [[x, k, -half], [x, k, half]], tone: "blue", weight: "thin", name: "filters" }; })];
  return { kind: "free", shows: `Light runs to the right through a filter with upright lines, a piece of clear plastic and a filter with level lines. ${stressed ? "The plastic is pulled on a slant. Behind it the light no longer shakes up and down but goes around in a circle, and its level part gets through the second filter" : "The light shakes up and down in front of the plastic and behind it, and the second filter stops all of it"}`, view: { turn: 34, lift: 8 }, parts: [
    { line: [[-0.9, 0, 0], [stressed ? 9 : 6.7, 0, 0]], tone: "quiet", weight: "thin", name: "beam" }, ...filter(0, false), swing(1.7, 0, 0.95, "light"),
    { line: box(-0.95, -0.95, 0.95, 0.95).map(([side, up]): Space => [3.3, side, up]), closed: true, fill: true, tone: "gold", name: "plastic" }, ...(stressed ? [] : [{ text: "plastic", at: [3.3, 0, -1.35], tone: "gold", name: "plastic" } satisfies Part]), ...(stressed ? [1, -1].map((s): Part => ({ arrow: [[3.3, 0.35 * s, 0.35 * s], [3.3, 1.05 * s, 1.05 * s]], tone: "purple", name: "stress" })) : []),
    stressed ? { circle: [5, 0, 0], r: 0.67, around: [1, 0, 0], tone: "orange", weight: "thick", name: "light" } : swing(5, 0, 0.95, "light"), ...filter(6.7, true), ...(stressed ? [swing(8.4, 0.67, 0, "rest")] : []), { text: stressed ? "light" : "dark", at: [8.4, 0, -0.75], name: "rest" },
  ] };
};

/** How a stretched plate with a round hole carries the pull. Between two lines the force is always the same, so they are crowded where the stress is high. */
const holeInPlate: Free = (() => {
  // The stress in a plate with a hole of radius 1 follows from this function, and its slope along y is the force carried below a place.
  const phi = (x: number, y: number) => { const r2 = x * x + y * y; return (r2 - Math.log(r2) - ((r2 - 2 + 1 / r2) * (x * x - y * y)) / r2) / 4; }, carried = (x: number, y: number) => (phi(x, y + 1e-4) - phi(x, y - 1e-4)) / 2e-4;
  const line = (force: number, side: number): Place[] => steps(-4, 4, 64).map((x) => {
    let [low, high] = [Math.sqrt(Math.max(0, 1 - x * x)) + 1e-6, force + 1.5];
    for (let i = 0; i < 40; i++) { const y = (low + high) / 2; if (carried(x, y) < force) low = y; else high = y; }
    return [x, side * low];
  });
  return { kind: "free", shows: "A plate with a round hole that is pulled to the left and to the right. Lines show how the pull runs through it. They go around the hole and are crowded just above and below it", parts: [
    { line: box(-4, -2.6, 4, 2.6), closed: true, fill: true, tone: "gold", weight: "thin", name: "plate" }, { circle: [0, 0], r: 1, tone: "ink", name: "hole" }, { text: "hole", at: [0, 0], name: "hole" },
    ...[0.2, 0.6, 1, 1.4, 1.8, 2.2].flatMap((force) => [1, -1].map((side): Part => ({ line: line(force, side), tone: "blue", weight: "thin", name: "lines" }))), ...[1, -1].map((side): Part => ({ arrow: [[4 * side, 0], [5.2 * side, 0]], tone: "orange", name: "pull" })),
  ] };
})();

/** A bar with layers at 45 degrees. Each has slipped by the same bit over the one below. */
const slippedBar = (slip: number): Free => {
  const cuts = [0.55, 0.95, 1.35, 1.75, 2.15], top = 3.2, by = (i: number) => (i - 2.5) * slip;
  const layers = count(6).map((i): Place[] => {
    const below: Place[] = i ? [[-0.5, cuts[i - 1] - 0.5], [0.5, cuts[i - 1] + 0.5]] : [[-0.5, 0], [0.5, 0]], above: Place[] = i < 5 ? [[0.5, cuts[i] + 0.5], [-0.5, cuts[i] - 0.5]] : [[0.5, top], [-0.5, top]];
    return [...below, ...above].map(([x, y]) => [x + by(i), y + by(i)]);
  });
  return { kind: "free", shows: slip ? "The same bar, pulled too far. Its slanted layers have slipped over each other, so it is longer and has steps on its sides" : "A bar that is pulled up and down. Its slanted layers lie at 45 degrees to the pull", parts: [
    ...layers.map((line): Part => ({ line, closed: true, fill: true, tone: "gold", weight: "thin", name: "layers" })), ...([[5, top, 0.75], [0, 0, -0.75]] as const).map(([i, y, long]): Part => ({ arrow: [[by(i), y + by(i)], [by(i), y + by(i) + long]], tone: "orange", name: "pull" })),
    ...(slip ? [] : ([{ line: [[-0.5, 1.1], [0.5, 2.1]], tone: "purple", name: "slant" }, { line: [[0, 1.6], [0, 2.6]], tone: "purple", dash: true, name: "slant" }, { angle: [[0.5, 2.1], [0, 1.6], [0, 2.6]], tone: "purple", name: "slant" }, { text: "45°", at: [0.86, 2.2], tone: "purple", name: "slant" }] satisfies Part[])),
  ] };
};

/** Four rows of atoms. The upper two have moved to the right by a part of a step, or by a whole one. */
const movedRows = (by: number): Free => ({ kind: "free", shows: by < 1 ? "Four rows of atoms. The upper two have moved a little to the right. The lines to their old partners lean and pull them back" : "The upper two rows have moved by one whole step. Each atom sits straight above another one again, just as before", parts: [
  ...count(by < 1 ? 4 : 3).map((x): Part => ({ line: by < 1 ? [[x, 1], [x + by, 2]] : [[x + 1, 1], [x + 1, 2]], tone: "quiet", weight: "thin", name: "bonds" })),
  ...count(16).map((i): Part => { const [x, y] = [i % 4, Math.floor(i / 4)], marked = x === 1 && (y === 1 || y === 2); return { dot: [x + (y > 1 ? by : 0), y], tone: marked ? "orange" : "gold", size: 2.6, name: marked ? "partners" : "atoms" }; }),
  by < 1 ? { arrow: [[2.1, 3.65], [1, 3.65]], tone: "blue", label: "pulled back", side: "above", name: "back" } : { arrow: [[0, 3.65], [1, 3.65]], tone: "blue", label: "one step", side: "above", name: "step" },
] });

/** Glass with a crack from its surface, half of an ellipse. The lines are those of a flow that goes around under it. */
const crack: Free = (() => {
  const [a, wide, edge] = [1.7, 0.55, 3.3], r = (wide * wide) / a, R = (a + wide) / 2, k = (wide * wide - a * a) / 4;
  const line = (depth: number): Place[] => steps(-1, 1, 72).map((t): Place => {
    const u = (t * Math.abs(t) * edge * 1.1) / depth, long = Math.sqrt(1 + u * u), q = depth * long, out = (q + Math.sqrt(q * q + 4 * R * R)) / 2;
    return [((out + k / out) * u) / long, -(out - k / out) / long];
  }).filter(([x]) => Math.abs(x) <= edge);
  return { kind: "free", shows: "A cut through a piece of glass that is pulled to the left and to the right. A crack goes down from its surface to the depth a. A small circle with the radius r fits into its tip. Lines that show how the pull runs through the glass go around under the crack and are crowded at its tip", rough: "A real crack is far narrower.", parts: [
    { line: [[-edge, 0], ...steps(180, 360, 30).map((d): Place => [wide * polar(1, d)[0], a * polar(1, d)[1]]), [edge, 0], [edge, -3.1], [-edge, -3.1]], closed: true, fill: true, tone: "gold", name: "glass" }, ...[0.12, 0.4, 0.75, 1.15, 1.6, 2.1].map((depth): Part => ({ line: line(depth), tone: "blue", weight: "thin", name: "lines" })),
    { circle: [0, r - a], r, tone: "orange", name: "r" }, { text: "r", at: [0.1, -1.05], tone: "orange", name: "r" }, { span: [[0, 0], [0, -a]], away: 46, label: "a", side: "right", tone: "ink", name: "a" },
    ...[1, -1].map((side): Part => ({ arrow: [[edge * side, -1.5], [(edge + 0.9) * side, -1.5]], tone: "orange", name: "pull" })),
  ] };
})();

/** A crack from the upper edge of a piece of glass, and the slack triangle beside it. */
const slackBeside = (long: 1 | 2): Free => ({ kind: "free", shows: long > 1 ? "A crack twice as long. Its slack triangle is twice as wide and twice as deep, and four of the small triangles fit into it" : "A piece of glass with a crack from its upper edge. The slack glass beside it is a triangle that ends at the tip of the crack", parts: [
  { line: box(-2.4, -2.7, 2.4, 0), closed: true, fill: true, tone: "gold", weight: "thin", name: "glass" }, { line: [[-long, 0], [long, 0], [0, -long]], closed: true, fill: true, tone: "blue", name: "slack" },
  ...(long > 1 ? [{ line: [[-1, -1], [1, -1], [0, 0]], closed: true, tone: "blue", weight: "thin", name: "slack" } satisfies Part] : []), { line: [[0, 0], [0, -long]], weight: "thick", name: "crack" },
] });

const ion = (at: Place, sign: "+" | "−", name = "ions", size = 1.5): Part => ({ dot: at, sign, size, name });
/** The 26 ions around one, in steps of a. x runs to the right, y up and z toward you. */
const aroundOne: Free = (() => {
  const at = ([x, y, z]: Space): Space => [x, -z, y], ends = [-1, 1], places = [-1, 0, 1];
  const kinds = ["middle", "six", "", "eight"], ionAt = (p: Space): Part => { const steps = p.filter(Boolean).length, name = steps === 2 ? (p[2] ? "others" : "four") : kinds[steps]; return { dot: at(p), name, tone: name === "four" ? "orange" : name === "eight" ? "blue" : name === "middle" ? "ink" : "quiet", size: name === "six" || name === "others" ? 1.3 : 2.6 }; };
  const layer = (z: number) => places.flatMap((y) => places.map((x) => ionAt([x, y, z])));
  return { kind: "free", shows: "A cube of ions, three along each edge, around the one in the middle. Its six nearest ions lie in the middles of the faces. Four ions lie at the corners of an upright square through the middle, in the plane of x and y. Eight ions lie at the corners of the cube", view: { turn: 24, lift: 18 }, parts: [
    // The square through the middle is like glass: what lies behind it is seen through it, and the three edges behind are dotted.
    { line: box(-1, -1, 1, 1).map(([x, y]) => at([x, y, 0])), closed: true, fill: true, tone: "orange", weight: "thin", name: "four" },
    ...ends.flatMap((u) => ends.flatMap((v): Space[][] => [[[-1, u, v], [1, u, v]], [[u, -1, v], [u, 1, v]], [[u, v, -1], [u, v, 1]]])).map((line): Part => ({ line: line.map(at), dash: line[0].every((k) => k < 0), tone: "quiet", weight: "thin", name: "cube" })),
    ...layer(-1), ...layer(0), ...layer(1),
    { arrow: [[-3, 0, -0.6], [-2.1, 0, -0.6]], weight: "thin", label: "x", side: "below", name: "axes" }, { arrow: [[-3, 0, -0.6], [-3, 0, 0.3]], weight: "thin", label: "y", side: "above", name: "axes" },
  ] };
})();

/** One drawing for each screen that has one, in their order. */
const board = {
  carried: told({ kind: "pair", names: ["Only carried", "Stretched"], rough: "Dotted: before.", left: jelly(false), right: jelly(true) }),
  gap: { kind: "free", shows: "Two dots in a jelly, 10 mm apart, and the same dots after the push. The left one has moved by 1 mm and the right one by 1.2 mm, so the gap has grown by 0.2 mm", rough: "The movements are drawn four times too large.", parts: [
      { line: [[0, 2.7], [10, 2.7]], tone: "gold", weight: "thick", name: "before" }, { span: [[0, 2.7], [10, 2.7]], away: 16, label: "10 mm", side: "above", name: "before" }, { dot: [0, 2.7], size: 1.1, name: "before, left" }, { dot: [10, 2.7], size: 1.1, name: "before, right" },
      { line: [[0, 2.7], [0, 0.95]], dash: true, tone: "quiet" }, { line: [[10, 2.7], [10, 0.95]], dash: true, tone: "quiet" }, { arrow: [[0, 1.2], [4, 1.2]], tone: "blue", label: "1 mm", side: "above", name: "left" }, { arrow: [[10, 1.2], [14.8, 1.2]], tone: "blue", label: "1.2 mm", side: "above", name: "right" },
      { line: [[4, 0], [14, 0]], tone: "gold", weight: "thick", name: "after" }, { dot: [4, 0], size: 1.1, name: "after" }, { span: [[4, 0], [14.8, 0]], away: -38, label: "10.2 mm", side: "below", name: "after" },
      { line: [[14, 0], [14.8, 0]], tone: "orange", weight: "thick", name: "more" }, { dot: [14.8, 0], size: 1.1, name: "after" }, { text: "0.2 mm", at: [13.9, -0.8], tone: "orange", name: "more" },
    ] },
  corner: { kind: "free", shows: "A square corner of the grid, dotted, and the same corner after the push. The upright line now leans to the right, and the level line is tilted up toward it, so the corner between them has closed a little", rough: "Both slants are drawn much too large. Dotted: before.", points: { O: [0, 0], U: [0, 10], R: [10, 0], U2: [2.2, 10], R2: [10, 1.5] }, parts: [
      { line: ["O", "R2", [12.2, 11.5], "U2"], closed: true, fill: true, tone: "gold", weight: "none", name: "after" }, { line: ["U", "O", "R"], dash: true, tone: "ink", name: "before" }, { line: [[0, 10], [10, 10], [10, 0]], dash: true, tone: "quiet" },
      { line: "O U2", tone: "orange", weight: "thick", name: "upright" }, { line: "O R2", tone: "blue", weight: "thick", name: "level" }, { arrow: "U U2", tone: "orange", label: "0.3 mm", side: "above", name: "upright" }, { arrow: "R R2", tone: "blue", name: "level" }, { span: "O U", away: 12, label: "10 mm", side: "left" },
      { angle: "U O U2", tone: "orange", out: 1.4, name: "upright" }, { angle: "R O R2", tone: "blue", out: 1.4, name: "level" }, { text: "∂u_x/∂y", at: [3.15, 6.6], tone: "orange", name: "upright" }, { text: "∂u_y/∂x", at: [7.4, 2.35], tone: "blue", name: "level" },
    ] },
  turned: { kind: "free", shows: "Two lines from the middle of a circle with the radius 1, one to the right and one up, dotted. After a small turn against the clock the end of the first has gone up by θ, and the end of the second to the left by θ", rough: "The turn is drawn much too large. Dotted: before.", points: { O: [0, 0], R: [1, 0], U: [0, 1], R2: polar(1, 17), U2: polar(1, 107) }, parts: [
      { circle: "O", r: 1, tone: "quiet", weight: "thin", name: "circle" }, { line: "O R", dash: true, tone: "ink", name: "right" }, { line: "O U", dash: true, tone: "ink", name: "before" }, { dot: "O", size: 1.4, name: "middle" },
      { line: "O R2", tone: "blue", weight: "thick", label: "1", side: "above", name: "right" }, { arc: "O", r: 1, from: 0, to: 17, tip: true, tone: "blue", weight: "normal", label: "θ", side: "right", name: "right" }, { dot: "R2", tone: "blue", size: 1.6, name: "right" },
      { line: "O U2", tone: "orange", weight: "thick", label: "1", side: "left", name: "top" }, { arc: "O", r: 1, from: 90, to: 107, tip: true, tone: "orange", weight: "normal", label: "θ", side: "above", name: "top" }, { dot: "U2", tone: "orange", size: 1.6, name: "top" },
    ] },
  threeThings: told({ kind: "free", shows: "Three small squares, dotted before. The first has only been carried to another place. The second has turned about its lowest corner and kept its shape. The third has been strained: its corners are square no longer", rough: "Dotted: before.", parts: [
      ...([["shift", "blue", ([x, y]) => [x + 0.32, y + 0.3]], ["turn", "gold", ([x, y]) => [x * Math.cos(16 * RAD) - y * Math.sin(16 * RAD), x * Math.sin(16 * RAD) + y * Math.cos(16 * RAD)]], ["strain", "orange", ([x, y]) => [x + 0.24 * y, y + 0.24 * x]]] as [string, Tone, (p: Place) => Place][]).flatMap(([name, tone, go], i): Part[] => {
        const over = ([x, y]: Place): Place => [x + 1.9 * i, y];
        return [{ line: box(0, 0, 1, 1).map((p) => over(go(p))), closed: true, fill: true, tone, name }, { line: box(0, 0, 1, 1).map(over), closed: true, dash: true, tone: "ink", name }, { text: name, at: over([0.55, -0.3]), tone, name }];
      }),
    ] }),
  insideSquare: { kind: "free", shows: "A block that has become longer along x and lower along y, dotted before. The square inside that stands on one corner has become wider and lower too, and its lowest corner has opened", rough: "The strain is drawn much too large. Dotted: before.", points: { O: [0, 0], P: [1.22, 0.78], T: [0, 1.56], Q: [-1.22, 0.78] }, parts: [
      { line: box(-1.22, 0, 1.22, 1.56), closed: true, fill: true, tone: "gold", weight: "thin", name: "block" }, { line: box(-1, 0, 1, 2), closed: true, dash: true, tone: "quiet", name: "block" }, { line: [[0, 0], [1, 1], [0, 2], [-1, 1]], closed: true, dash: true, tone: "ink", name: "square" },
      ...[1, -1].map((side): Part => ({ arrow: [[1.22 * side, 0.78], [1.8 * side, 0.78]], tone: "orange", label: "e", side: "above", name: "block" })), { arrow: [[0, 2.15], [0, 1.6]], tone: "purple", label: "−e", side: "right", name: "block" }, { line: "O P T Q", closed: true, tone: "blue", weight: "thick", name: "square" }, { angle: "P O Q", tone: "blue", label: "opens", name: "corner" },
    ] },
  egg: { kind: "free", shows: "A tiny ball, dotted, that has become an egg: longer along one slanted line, and shorter along the line at right angles to it", rough: "Dotted: the ball before.", points: { O: [0, 0] }, parts: [
      { circle: "O", r: [1.4, 0.68], turn: 28, fill: true, tone: "gold", name: "egg" }, { circle: "O", r: 1, dash: true, tone: "ink", name: "ball" }, ...[[1.6, 28], [1.2, 118]].map(([r, a]): Part => ({ line: [polar(r, a), polar(-r, a)], tone: "quiet", weight: "thin" })), { angle: [polar(1, 28), "O", polar(1, 118)], tone: "quiet" },
      ...[1, -1].flatMap((side): Part[] => [{ arrow: [polar(side, 28), polar(1.4 * side, 28)], tone: "orange", name: "longer" }, { arrow: [polar(side, 118), polar(0.68 * side, 118)], tone: "blue", name: "shorter" }]), { text: "longer", at: [1.72, 1.02], tone: "orange", name: "longer" }, { text: "shorter", at: [-0.78, 1.28], tone: "blue", name: "shorter" }, { dot: "O", sign: "out", name: "third" },
    ] },
  onTopFace: { kind: "free", shows: "A small cube with x to the right, y up and z toward you. On its top, which faces y, three arrows show the parts of the force on it: S_xy to the right, S_yy straight up and S_zy toward you", view: { turn: 24, lift: 20 }, parts: [
      ...([[[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]], [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]] as Space[][]).map((line): Part => ({ line, closed: true, fill: true, tone: "gold", weight: "thin", name: "cube" })),
      { arrow: [[0, 0, 1], [0, -1.5, 1]], tone: "blue", name: "S_zy" }, { text: "S_zy", at: [-0.45, -1.5, 1], tone: "blue", name: "S_zy" }, { arrow: [[0, 0, 1], [0, 0, 2.3]], tone: "blue", label: "S_yy", side: "right", name: "S_yy" }, { arrow: [[0, 0, 1], [1.7, 0, 1]], tone: "orange", weight: "thick", label: "S_xy", side: "right", name: "S_xy" },
      { arrow: [[-2.9, -1, -1], [-2.1, -1, -1]], weight: "thin", label: "x", side: "below", name: "axes" }, { arrow: [[-2.9, -1, -1], [-2.9, -1, -0.2]], weight: "thin", label: "y", side: "above", name: "axes" },
    ] },
  sixBySix: told({ kind: "free", shows: "A table of 6 by 6 boxes, a row for each stress and a column for each strain. The 6 boxes on the diagonal are orange, the other 30 are blue. Two arrows join boxes that are mirror images in the diagonal, such as row xx, column yy, and row yy, column xx", parts: [
      ...table((row, column) => (row === column ? "orange" : "blue")), ...([[[1.5, -0.5], [0.5, -1.5]], [[5.5, -2.5], [2.5, -5.5]]] as Place[][]).map((arrow): Part => ({ arrow, both: true, weight: "thin", name: "a pair" })), { text: "6 on the\ndiagonal", at: [7.35, -1.6], tone: "orange", name: "orange" }, { text: "15 pairs", at: [7.35, -3.4], tone: "blue", name: "blue" },
    ] }),
  twoOrders: told({ kind: "pair", stacked: true, names: ["First along x, then along y", "First along y, then along x"], rough: "The strains are drawn much too large.", left: inTurn("x"), right: inTurn("y") }),
  mirrored: told({ kind: "free", shows: "A crystal beside an upright mirror, and its image. Both are pulled to the left and to the right. In the crystal an upright line leans to the right, in the image it leans to the left", parts: [{ line: [[0, -0.7], [0, 2.8]], weight: "thick", label: "mirror", side: "above" }, ...besideMirror(-1, "crystal", "lean"), ...besideMirror(1, "image", "other lean")] }),
  threeNumbers: told({ kind: "free", shows: "The table of 6 by 6 boxes for a crystal with three mirrors. Only twelve boxes are not zero. The three stretches fill a square of 3 by 3 boxes, three orange ones on the diagonal and three pairs of blue ones beside it. Each of the three shears has one purple box on the diagonal", parts: [
      ...table((row, column) => (row === column ? (row < 3 ? "orange" : "purple") : row < 3 && column < 3 ? "blue" : undefined)), { text: "C_xxxx", at: [7.25, -0.8], tone: "orange", name: "orange" }, { text: "C_xxyy", at: [7.25, -2.1], tone: "blue", name: "blue" }, { text: "C_xyxy", at: [7.25, -4.5], tone: "purple", name: "purple" },
    ] }),
  stretchAndShear: { kind: "pair", names: ["Stretch, sides held", "Shear"], rough: "Dotted: before.",
      left: { kind: "free", shows: "A block between two walls that hold its upper and lower side. It is pulled longer to the left and to the right, and its held sides pull the walls inward", parts: [
        { ground: [[-0.6, 0], [2.6, 0]] }, { ground: [[2.6, 2], [-0.6, 2]] }, { line: box(-0.2, 0, 2.2, 2), closed: true, fill: true, tone: "gold", weight: "thin" }, ...[0, 2].map((x): Part => ({ line: [[x, 0], [x, 2]], dash: true, tone: "ink", name: "before" })),
        ...[[2.2, 2.95], [-0.2, -0.95]].map(([from, to]): Part => ({ arrow: [[from, 1], [to, 1]], tone: "orange", name: "stretch" })), { text: "C_xxxx", at: [1, 1], tone: "orange", name: "stretch" }, { arrow: [[0.4, 2], [0.4, 1.35]], tone: "blue", name: "sides" }, { arrow: [[0.4, 0], [0.4, 0.65]], tone: "blue", name: "sides" }, { text: "C_xxyy", at: [1.16, 1.62], tone: "blue", name: "sides" },
      ] },
      right: { kind: "free", shows: "A square block whose top is pushed to the right and whose bottom is pushed to the left, so that it leans", parts: [
        { line: [[0, 0], [2, 0], [2.5, 2], [0.5, 2]], closed: true, fill: true, tone: "gold", weight: "thin" }, { line: box(0, 0, 2, 2), closed: true, dash: true, tone: "ink", name: "before" }, { arrow: [[0.75, 2.2], [2.25, 2.2]], tone: "purple", name: "shear" }, { arrow: [[1.75, -0.2], [0.25, -0.2]], tone: "purple", name: "shear" }, { text: "C_xyxy", at: [1.25, 1], tone: "purple", name: "shear" },
      ] } },
  seenTwice: { kind: "pair", names: ["Along the edges", "On the slant"], rough: "The strain is drawn much too large.",
      left: { kind: "free", shows: "A block that is pulled to the left and to the right with S and pressed from above and below with S", parts: [
        { line: box(-1.2, 0.2, 1.2, 1.8), closed: true, fill: true, tone: "gold", weight: "thin", name: "block" }, ...[1, -1].flatMap((side): Part[] => [{ arrow: [[1.2 * side, 1], [1.8 * side, 1]], tone: "orange", label: "S", side: "above", name: "S" }, { arrow: [[0, 1 + 1.4 * side], [0, 1 + 0.8 * side]], tone: "blue", label: "S", side: "right", name: "S" }]),
      ] },
      right: { kind: "free", shows: "The same block with the square inside that stood on one corner. Its lowest corner has opened by 2 e, and along each of its sides runs a sliding push S", parts: [
        { line: box(-1.2, 0.2, 1.2, 1.8), closed: true, fill: true, tone: "gold", weight: "none", name: "block" }, { line: [[0, 0.2], [1.2, 1], [0, 1.8], [-1.2, 1]], closed: true, name: "square" }, { angle: [[1.2, 1], [0, 0.2], [-1.2, 1]], tone: "blue", label: "+ 2 e", name: "corner" },
        ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, y]): Part => ({ arrow: [[x * 0.42, 1 + y * 0.86], [x * 1.12, 1 + y * 0.393]], tone: "purple", name: "slide", ...(x > 0 && y > 0 && { label: "S", side: "right" }) })),
      ] } },
  tinyCube: { kind: "free", shows: "A tiny square piece of a solid with the forces on it that point along x. What is outside pulls its right side to the right and, a little less, its left side to the left. It slides its top to the right and, a little less, its bottom to the left. What is left over points to the right", parts: [
      { line: box(0, 0, 2, 2), closed: true, fill: true, tone: "gold", name: "cube" }, { arrow: [[2, 1], [3.6, 1]], tone: "orange", label: "S_xx", side: "above", name: "x faces" }, { arrow: [[0, 1], [-1.1, 1]], tone: "orange", label: "S_xx", side: "above", name: "x faces" },
      { arrow: [[0.2, 2.18], [1.8, 2.18]], tone: "blue", name: "y faces" }, { text: "S_xy", at: [1, 2.45], tone: "blue", name: "y faces" }, { arrow: [[1.55, -0.18], [0.45, -0.18]], tone: "blue", label: "S_xy", side: "below", name: "y faces" }, { arrow: [[0.5, 1], [1.5, 1]], tone: "purple", weight: "thick", label: "left over", side: "above", name: "left over" },
    ] },
  heaps: told({ kind: "free", shows: "Two heaps of cards and one more card. The first heap holds the three curvatures of u_x, along x, y and z, each times μ. Together they are μ ∇²u_x. The second heap holds the three stretches, whose slope along x is taken times μ. The card beside it holds the growth of the volume, whose slope along x is taken times λ. These two together are λ + μ times the slope of the growth along x", parts: [
      ...heap(0, "blue", "μ ×", ["∂²u_x/∂x²", "∂²u_x/∂y²", "∂²u_x/∂z²"]), ...heap(1.25, "gold", "μ × slope\nalong x of", ["∂u_x/∂x", "∂u_y/∂y", "∂u_z/∂z"]), ...heap(2.5, "purple", "λ × slope\nalong x of", ["∇ · u"]),
      { text: "μ ∇²u_x", at: [0.55, -0.12], tone: "blue", name: "blue" }, { line: [[1.3, 0.16], [1.3, 0.08], [3.55, 0.08], [3.55, 0.16]], weight: "thin", name: "together" }, { text: "(λ + μ) ∂(∇ · u)/∂x", at: [2.42, -0.12], name: "together" },
    ] }),
  spreadOrCurl: { kind: "pair", names: ["Spreads, no curl", "Curls, no spread"],
      left: { kind: "free", shows: "Arrows that point away from one spot on all sides", parts: [{ dot: [0, 0], size: 1.6, name: "middle" }, ...count(8).map((i): Part => ({ arrow: [polar(0.28, 45 * i), polar(1.15, 45 * i)], tone: "orange", name: "spreads" }))] },
      right: { kind: "free", shows: "Arrows that run around one spot in circles", parts: [{ dot: [0, 0], size: 1.6, name: "middle" }, ...[[0.55, 3], [1.05, 4]].flatMap(([r, n]) => count(n).map((i): Part => ({ arc: [0, 0], r, from: (360 / n) * i + 8, to: (360 / n) * (i + 1) - 8, tip: true, tone: "blue", name: "curls" })))] } },
  twoWaves: told({ kind: "pair", stacked: true, names: ["Squeeze", "Shake"], rough: "The movements are drawn much too large.", left: waveNet(true), right: waveNet(false) }),
  alongTheGround: told(surfaceWave),
  threeCircles: { kind: "free", shows: "A map with three stations A, B and C, each with a circle around it. The circle of A has a radius of 210 km. All three circles cross in one single place, and there the earthquake was", parts: [
      ...([["A", 2.1, 216, "orange", "below"], ["B", 1.45, 330, "blue", "above"], ["C", 1.75, 95, "gold", "above"]] as const).flatMap(([name, r, a, tone, side]): Part[] => [{ circle: polar(r, a), r, tone, name }, { dot: polar(r, a), tone, size: 1.5, label: name, side, name }]),
      { line: [polar(2.1, 216), [polar(2.1, 216)[0] - 2.1, polar(2.1, 216)[1]]], dash: true, tone: "orange", name: "A" }, { text: "210 km", at: [polar(2.1, 216)[0] - 1.12, polar(2.1, 216)[1] - 0.34], tone: "orange", name: "A" }, { dot: [0, 0], size: 2, name: "earthquake" }, { text: "earthquake", at: [-1.36, -0.42], name: "earthquake" },
    ] },
  rowsThatTurn: told(marching),
  farSide: told(shadow),
  stripes: told({ kind: "pair", stacked: true, names: ["No stress", "Stress"], left: twoFilters(false), right: twoFilters(true) }),
  aroundHole: told(holeInPlate),
  slantedLayers: { kind: "pair", names: ["Before", "Pulled too far"], left: slippedBar(0), right: slippedBar(0.13) },
  wholeRow: told({ kind: "pair", names: ["A little", "By a whole row"], left: movedRows(0.33), right: movedRows(1) }),
  pulledBar: { kind: "curves", x: [0, 0.74], y: [0, 330], names: ["stretch", "pull"], curves: [{ of: "2000 x", to: 0.125, name: "first line", tone: "orange" }, { of: "250 + 100 (x - 0.125)", from: 0.125, to: 0.6, name: "slipping", tone: "orange" }, { of: "297.5 - 2000 (0.6 - x)", from: 0.45125, to: 0.6, name: "way back", tone: "blue" }],
      marks: [{ x: 0.125, label: "250", name: "bend", drop: ["0.125%", ""] }, { x: 0.6, on: 1, label: "297.5", name: "top", drop: ["0.6%", ""] }], also: [{ span: [[0, 45], [0.45125, 45]], label: "0.451% stays", side: "above", tone: "purple", name: "stays" }, { span: [[0.45125, 45], [0.6, 45]], label: "0.149%", side: "right", tone: "blue", name: "comes back" }] },
  crackTip: told(crack),
  slack: told({ kind: "pair", names: ["A crack", "Twice as long"], left: slackBeside(1), right: slackBeside(2) }),
  springInHoney: { kind: "free", shows: "A spring and a pot of honey side by side, between a wall and a bar. In the honey sits a paddle that hangs on the bar. The stress pulls the bar away, stretches the spring and drags the paddle through the honey", parts: [
      { ground: [[0, 1.9], [0, -1.5]], name: "wall" }, { spring: [[0, 1], [5, 1]], tone: "blue", label: "spring: μ × shear", name: "spring" }, { line: box(1.4, -1.25, 3.6, -0.15), closed: true, fill: true, tone: "gold", weight: "none", name: "honey" }, { line: [[3.6, -0.15], [1.4, -0.15], [1.4, -1.25], [3.6, -1.25]], name: "honey" },
      { line: [[0, -0.7], [1.4, -0.7]], name: "honey" }, { line: [[2.5, -0.7], [5, -0.7]], name: "honey" }, { line: [[2.5, -0.35], [2.5, -1.05]], weight: "thick", name: "honey" }, { text: "honey: η × speed of the shear", at: [2.9, -1.65], tone: "gold", name: "honey" }, { line: [[5, 1.4], [5, -1.1]], weight: "thick", name: "bar" }, { arrow: [[5, 0.15], [6.7, 0.15]], tone: "orange", weight: "thick", label: "stress", side: "above", name: "stress" },
    ] },
  settles: { kind: "curves", x: [0, 17], y: [0, 0.125], names: ["time", "shear"], curves: [{ of: "0.1 (1 - exp(-x / 5))", name: "shear" }, { of: "0.02 x", to: 5, dash: true, tone: "blue", name: "first speed" }], levels: [{ y: 0.1, label: "0.1", name: "end", tone: "purple" }], marks: [{ x: 5, label: "63%", name: "after 5 s", drop: ["5 s", ""] }, { x: 15, label: "95%", name: "after 15 s", drop: ["15 s", ""] }], also: [{ dot: [5, 0.1], tone: "blue", name: "arrives" }] },
  salt: told({ kind: "free", shows: "Four ions at the corners of a square with the side a, plus and minus in turn. Springs k₁ run along its four edges, and springs k₂ along its two diagonals", parts: [
      ...([[[0, 0], [1, 1]], [[1, 0], [0, 1]]] as Place[][]).map((spring): Part => ({ spring, tone: "orange", turns: 11, name: "k₂" })), ...([[[0, 0], [1, 0]], [[0, 1], [1, 1]], [[0, 0], [0, 1]], [[1, 0], [1, 1]]] as Place[][]).map((spring): Part => ({ spring, tone: "blue", name: "k₁" })),
      ion([0, 0], "+", "ions", 2), ion([1, 0], "−", "ions", 2), ion([1, 1], "+", "ions", 2), ion([0, 1], "−", "ions", 2), { text: "k₁", at: [1.13, 0.5], tone: "blue", name: "k₁" }, { text: "k₂", at: [0.5, 0.71], tone: "orange", name: "k₂" }, { span: [[0, 0], [1, 0]], away: -26, label: "a", side: "below", tone: "ink", name: "a" },
    ] }),
  stretchedSalt: { kind: "free", shows: "One ion on the left of an upright cut, and three on its right, joined to it by springs: one straight ahead and two on a slant. The three have moved to the right by a e. Only a part of this way lies along the slanted spring, a e/√2", rough: "The stretch is drawn much too large. Small dots: before.", points: { O: [0, 0] }, parts: [
      { line: [[0.5, 1.25], [0.5, -1.25]], dash: true, tone: "ink", label: "cut", side: "below", name: "cut" }, { spring: ["O", [1.4, 0]], tone: "blue", name: "edge" }, { spring: ["O", [1.4, 1]], tone: "orange", turns: 11, name: "diagonals, upper" }, { spring: ["O", [1.4, -1]], tone: "orange", turns: 11, name: "diagonals" },
      ...[1, 0, -1].map((y): Part => ({ dot: [1, y], tone: "quiet", size: 1.6, name: "before" })), ion([0, 0], "+"), ion([1.4, 0], "−"), ion([1.4, 1], "+"), ion([1.4, -1], "+"), { arrow: [[1, 1], [1.33, 1]], tone: "purple", name: "moved" }, { text: "a e", at: [1.75, 0.98], tone: "purple", name: "moved" },
      { line: ["O", [1, 1]], tone: "quiet", dash: true, name: "part" }, { line: [[1, 1], [1.2, 1.2]], weight: "thick", name: "part" }, { line: [[1.2, 1.2], [1.4, 1]], tone: "quiet", dash: true, name: "part" }, { text: "a e/√2", at: [1.2, 1.38], name: "part" }, { arrow: [[0.17, -0.12], [0.6, -0.43]], name: "pull" },
      // The same pull once more, large and beside the springs, with its part along x.
      { arrow: [[-1.35, -0.4], [-0.51, -1]], name: "pull" }, { text: "its pull", at: [-1.32, -0.86], name: "pull" }, { line: [[-0.51, -0.4], [-0.51, -1]], tone: "quiet", dash: true, name: "along x" }, { arrow: [[-1.35, -0.4], [-0.51, -0.4]], tone: "green", name: "along x" }, { text: "along x", at: [-0.93, -0.22], tone: "green", name: "along x" },
    ] },
  leaningEdges: { kind: "free", shows: "A square of four springs, dotted before, whose upper side has slid to the right. The upright springs have turned and are hardly longer, and the level ones have not changed", rough: "The slide is drawn much too large. Dotted: before.", parts: [
      { line: box(0, 0, 1, 1), closed: true, dash: true, tone: "ink", name: "before" }, { text: "1", at: [-0.1, 0.5], name: "before" }, ...([[[0, 0], [1, 0]], [[0.28, 1], [1.28, 1]]] as Place[][]).map((spring): Part => ({ spring, tone: "quiet", name: "level" })), ...([[[0, 0], [0.28, 1]], [[1, 0], [1.28, 1]]] as Place[][]).map((spring): Part => ({ spring, tone: "blue", name: "upright" })),
      { text: "1.00005", at: [1.43, 0.45], tone: "blue", name: "upright" }, ion([0, 0], "+"), ion([1, 0], "−"), ion([1.28, 1], "+"), ion([0.28, 1], "−"), { arrow: [[0, 1.22], [0.28, 1.22]], tone: "orange", label: "0.01", side: "above", name: "slide" },
    ] },
  slidLayer: { kind: "free", shows: "One ion below a level cut and three above it, joined to it by springs. The upper ones have slid to the right by a θ. The spring that leans forward has become longer and pulls its upper ion back. The one that leans backward has become shorter and pushes its upper ion back. The upright one has only turned", rough: "The slide is drawn much too large. Small dots: before.", points: { O: [0, 0] }, parts: [
      { line: [[-1.5, 0.45], [2, 0.45]], dash: true, tone: "ink", label: "cut", side: "right", name: "cut" }, { spring: ["O", [0.3, 1]], tone: "quiet", name: "upright" }, { spring: ["O", [1.3, 1]], tone: "orange", turns: 10, name: "forward" }, { spring: ["O", [-0.7, 1]], tone: "blue", turns: 10, name: "backward" },
      ...[-1, 0, 1].map((x): Part => ({ dot: [x, 1], tone: "quiet", size: 1.6, name: "before" })), ion([0, 0], "+"), ion([1.3, 1], "+"), ion([-0.7, 1], "+"), ion([0.3, 1], "−"), { arrow: [[1, 1.3], [1.3, 1.3]], tone: "purple", label: "a θ", side: "above", name: "slide" },
      { arrow: [[1.14, 0.877], [0.75, 0.577]], name: "pulls" }, { text: "pulls", at: [1.42, 0.62], name: "pulls" }, { arrow: [[-0.81, 1.16], [-1.05, 1.5]], name: "pushes" }, { text: "pushes", at: [-1.5, 1.36], name: "pushes" },
    ] },
  pairOfIons: { kind: "free", shows: "Two ions, one x to the right of the other and y higher. The straight line between them is r. The shear slides the higher one to the right by θ y", rough: "The slide is drawn much too large.", points: { O: [0, 0], X: [2, 0], P: [2, 1.5], Q: [2.6, 1.5] }, parts: [
      { line: "O X", tone: "blue", label: "x", side: "below" }, { line: "X P", tone: "gold", label: "y", side: "right" }, { angle: "O X P", tone: "quiet" }, { line: "O P", weight: "thick", label: "r", side: "above" }, { line: "O Q", tone: "orange", dash: true, name: "slide" }, { arrow: [[2.12, 1.5], [2.5, 1.5]], tone: "orange", name: "slide" }, { text: "θ y", at: [2.35, 1.72], tone: "orange", name: "slide" }, { dot: "Q", tone: "orange", size: 1.8, name: "slide" }, ion([0, 0], "+"), ion([2, 1.5], "−"),
    ] },
  nextStep: { kind: "bars", values: [1, 3, 5, 7, 9, 11, 13, 15, 17], names: ["1", "2", "3", "4", "5", "6", "7", "8", "9"], labels: ["1", "3", "5", "7", "", "11", "13", "15", "17"], axis: "which mm of the crack", level: { at: 10, label: "costs 10" }, also: [{ text: "9", at: [5, 2.3], name: "bar4" }] },
  sidePull: { kind: "free", shows: "One ion below a level cut and three above it, joined to it by springs. The crystal has been stretched to both sides, so the two slanted springs have become longer, and the upright one has not changed. Each slanted spring pulls the lower ion along its own line. Together the two pull it straight up", rough: "The stretch is drawn much too large. Small dots: before.", points: { O: [0, 0] }, parts: [
      { line: [[-1.75, 0.62], [1.75, 0.62]], dash: true, tone: "ink", label: "cut", side: "right", name: "cut" }, { spring: ["O", [0, 1]], tone: "quiet", name: "upright" }, ...[1, -1].map((side): Part => ({ spring: ["O", [1.3 * side, 1]], tone: "orange", turns: 10, name: "slanted" })), ...[1, -1].map((side): Part => ({ dot: [side, 1], tone: "quiet", size: 1.6, name: "before" })),
      ion([0, 0], "+"), ion([0, 1], "−"), ion([1.3, 1], "+"), ion([-1.3, 1], "+"), ...[1, -1].map((side): Part => ({ arrow: [[0.17 * side, 0.13], [0.6 * side, 0.46]], name: "pulls" })),
    ] },
  cubeOfIons: told(aroundOne),
} satisfies Record<string, Sketch>;

export const LESSON = lesson("elastic-materials", "Why solids are stiff", "How strong are the springs between atoms?", "Learn how to describe any small change of shape, how waves run through the Earth, what happens when a solid gives way, and how to work out the stiffness of salt from its atoms.", 182, [
  read("A map of a jelly",
    "Paint a grid of small dots on a jelly and push it with your finger. Every dot moves a little. How can we write down what the jelly does?",
    "For each dot, note how far it has moved, and which way. That arrow is called u. In the sketch it is orange. Its parts are u_x, how far the dot has moved along x, and in the same way u_y and u_z. The arrow is different from place to place, so u is a field, like the wind on a weather map.",
    board.carried,
    "But moving is not the same as stretching. If all dots move by the same amount, as on the left, you have only carried the jelly across the table. What counts is how u changes from one dot to the next, as on the right."),
  work("How much is it stretched here?", ["Take two dots a little apart along x, say 10 mm. We push the jelly and look at the gap between them.", board.gap], [
    ["Left dot moves 1 mm, right dot 1.2 mm: the gap is 10.2 mm", "If the right one moves farther to the right than the left one, the jelly between them is stretched. The gap has grown by the difference of the two movements, 0.2 mm: the orange piece.", point("left", "right", "+after", "+more")],
    ["0.2/10 = 0.02", "What counts is the share, as with the rods of the last lesson. Every millimeter of jelly here has become longer by 2 parts in 100.", "The gap grew by 0.2 mm. How can we say this so that it does not depend on the gap we chose?", point("more", "before")],
    ["share = change of u_x ÷ distance along x", "The same in words, for any two dots."],
    ["e_xx = ∂u_x/∂x", "Put the dots closer and closer together, and you have the stretch at one point. It is a slope. The curly ∂ says that we walk along x only, and leave y and z as they are."],
  ], "In words: how fast the x part of the movement grows as you go along x. This is the strain of the last lesson, now at one point. There is an e_yy and an e_zz as well."),
  read("Lines that lean",
    "Then there is shear. Look at an upright line of dots, the orange one. Say that a dot 10 mm higher up has moved 0.3 mm farther to the right. Then the line leans by 0.3 in 10, or 0.03. So if dots farther up have moved more to the right, upright lines in the grid lean over by ∂u_x/∂y: how much the movement to the right grows for each step up.",
    board.corner,
    "Now a level line of dots, the blue one. If dots farther right have moved up, level lines tilt by ∂u_y/∂x: how much the movement upward grows for each step to the right.",
    "The two lines used to meet in a square corner. Now the upright one leans to the right, and the level one is tilted up toward it. So the corner has closed a little. Corners that were square are square no longer. (For small slants, 0.03 is also the angle, in radians.)"),
  work("Take away the turning", ["You might want to call those two slants the shear. But be careful. Turn the whole jelly on its plate by a small angle θ, against the clock, without changing its shape. What do the two slants say?", board.turned], [
    ["A dot 1 step to the right of the middle moves up by θ", "It goes around the middle on a circle of radius 1. An angle in radians is the length of the arc on such a circle. And a tiny arc that starts at the right runs straight up. So level lines tilt by ∂u_y/∂x = +θ.", point("right")],
    ["A dot 1 step above the middle moves to the left by θ", "It goes just as far, but a tiny arc that starts at the top runs to the left. u_x counts movement to the right, so upright lines lean by ∂u_x/∂y = −θ.", "And the dot at the top of the circle? Which way does it go?", point("+top")],
    ["Sum of the two: −θ + θ = 0", "Nothing is strained, yet the two slants are not zero! They are −θ and +θ. Their sum is zero.", point("right", "top")],
  ], "So the sum, not each one alone, tells you about the change of shape. It says how far the two lines have leaned toward each other, and that is how much the corner has closed."),
  read("The shear strain",
    "So we use the sum of the two slants. We take half of it:",
    "e_xy = ½ (∂u_x/∂y + ∂u_y/∂x)",
    "Why half? So that the table of strains follows the same rule for turned axes as every other tensor. You only have to remember that the corner itself opens or closes by the full sum, 2 e_xy. In the last lesson we called this angle of the corner θ, and the shear modulus μ was the sliding stress divided by it.",
    "Half of the difference of the two slants is the turning, and it costs no force. So any small movement of a tiny piece of a solid is made of three things: a shift, a turn, and a strain.",
    board.threeThings),
  work("Going deeper: why the half", ["We need a case where we know the answer. Stretch a block by the share e along x and squeeze it by the same share along y. In the last lesson we looked at the smaller square inside it that stands on one corner, at 45 degrees. Its corners gave way by the angle 2 e. What does the table say?", board.insideSquare], [
    ["Along the edges: e_xx = e, e_yy = −e, e_xy = 0", "That is the stretch and the squeeze that we put in. No edge of the block leans.", point("block")],
    ["In axes turned by θ, the entry beside the diagonal is (b − a) sin θ cos θ", "This is the rule for turned tables. We found it with crystals. Here a is e and b is −e, the two numbers on the diagonal."],
    ["At 45°: −2 e × ½ = −e", "b − a is −2 e, and sin 45° × cos 45° is 0.707 × 0.707, one half. (The minus says that this corner opens and does not close.)", "What does the rule give at 45 degrees? Compare it with 2 e, the angle at the corner.", point("square", "+corner")],
  ], "The corner gave way by 2 e, and a proper table must hold e, half of it. That is where the ½ comes from. Without it, the shears would not fit together with the stretches when we turn our axes."),
  read("Six numbers at every point",
    "Now put the strain at one point into a table. On its diagonal stand the stretches e_xx, e_yy and e_zz, beside it the shears. The strain has nine entries, and e_xy = e_yx, so six are different.",
    "It is a tensor, a table like those we met with crystals. We saw there that every such table has three directions, at right angles to each other, in which nothing is crooked. So at every point there are three directions, at right angles to each other, in which the solid is purely stretched or squeezed, with no shear.",
    board.egg,
    "Draw a tiny ball there, and it becomes an egg: longer along one of the three directions, shorter along another. The third direction points straight out of the board."),
  number("In a solid, u_x = 0.002 y and u_y = 0.004 x. What is the shear strain e_xy?", 0.003, "", "Half the sum of the two slants, ∂u_x/∂y and ∂u_y/∂x.", "½ (0.002 + 0.004) = 0.003. The two slants are not equal, so this piece has also turned a little, by ½ (0.004 − 0.002) = 0.001 radians."),
  read("The long table",
    "Now Hooke's law for everything. The stress at a point is a table too, S. We know it from the lesson on tensors. Its entry S_xy is the x part of the force on each square meter of a cut that faces y, such as the top of the cube in the sketch. It is the orange arrow. For small strains each of its nine entries may depend on each of the nine strains, always in proportion:",
    board.onTopFace,
    "S_ij = the sum over k and l of C_ijkl e_kl",
    "Here i, j, k and l each stand for x, y or z. The letters i and j say which stress you ask for, k and l which strain you are looking at. C_ijkl is the stiffness that joins the two.",
    "A sum over letters is hard to picture, so write one out. Take the straight pull along x. First come the three stretches, each with a stiffness of its own:",
    "S_xx = C_xxxx e_xx + C_xxyy e_yy + C_xxzz e_zz + …",
    "and then six more pieces for the shears, C_xxxy e_xy and so on. So this one stress needs 9 numbers. There are nine stresses, and C has 3 × 3 × 3 × 3 = 81 numbers. It looks hopeless."),
  read("From 81 to 21",
    "But S and e are symmetrical. S_xy is the same as S_yx, or tiny cubes would start to spin all by themselves, as we saw with tensors. And e_xy is the same as e_yx, by the way we made it. That leaves 6 stresses, each joined to 6 strains, and 6 × 6 = 36.",
    "Then energy helps, as it did for crystals in an electric field. Straining a cubic meter stores the energy ½ times the sum of all stress entries times their strain entries. It may depend only on the final shape, not on what you did first. Or else you could stretch the block in one order, let go in another, and win energy in every round. That makes C_xxyy equal to C_yyxx, and so on for every other pair.",
    board.sixBySix,
    "Count again. In the table of 6 by 6, with a row for each stress and a column for each strain, 6 numbers stand on the diagonal, in the orange boxes. The other 30, in the blue ones, are 15 pairs of equals. Arrows join two of these pairs. Now 6 + 15 = 21 are left, and a crystal with no symmetry at all really needs all 21."),
  work("Going deeper: two ways to the same shape", ["Why does energy make C_xxyy equal to C_yyxx? Take a cube of 1 cubic meter. Its faces are 1 square meter, so the stress is just the force on a face, and the strain is how far the face moves. Stretch it by e along x and by f along y, in two different orders, and add up the work.", board.twoOrders], [
    ["First along x: ½ C_xxxx e × e", "Work is force times way. The way is e. The pull grows evenly from nothing to C_xxxx e, so on average it is half of that.", point("left.first")],
    ["Then along y: ½ C_yyyy f × f", "The same, for the pull along y that the stretch f itself calls up.", point("left.second")],
    ["… and C_yyxx e × f more", "The stretch along x has called up a pull along y too, C_yyxx e. It is there at full strength all the while the face moves by f. So here is no half. (The pull along x changes meanwhile, but its faces stand still, so it does no work.)", "Before we even began with f there was already a pull along y. What does it cost to work against it?", point("left.second", "+left.there")],
    ["In the other order: the same, but C_xxyy f × e", "First f, then e. Now the pull that is there already is the one along x, called up by f.", point("right.first", "right.second", "+right.there")],
    ["C_yyxx = C_xxyy", "The final shape is the same, so the energy must be the same.", point("left.end", "right.end")],
  ]),
  work("What a mirror forbids", ["In a cube crystal, symmetry removes nearly all of them. Look at the crystal in a mirror that swaps left and right, with x to the right and y up. What has changed?", board.mirrored], [
    ["The crystal, and a stretch along x: nothing", "The rows and layers look the same in the mirror. That is what we mean by symmetry. And of a stretch, the pull to the right and the pull to the left have only changed places.", point("crystal", "image", "stretch")],
    ["The shear e_xy: it has changed its sign", "An upright line that leaned to the right leans to the left in the mirror.", "An upright line, the orange one, leans to the right. What does it do in the mirror?", point("lean", "+other lean")],
    ["Suppose that a stretch made our crystal lean to the right", "Then in the mirror we see the same crystal with the same stretch, and it leans to the left. One crystal cannot do both.", point("stretch", "lean", "other lean")],
    ["So C_xyxx is zero", "This is the number that would call up a shear when you stretch along x. A plain stretch cannot cause a shear, or the mirror would give a different answer for the same crystal."],
  ], "In the same way one shear cannot cause another. A mirror that swaps up and down turns e_xy around, but not e_xz, which has no y in it."),
  read("Nine, and then three",
    "Mirrors in all three directions leave 9 numbers. Each stretch calls up its own pull: that is 3, such as C_xxxx, the orange boxes. Each pair of directions shares one: 3 more, such as C_xxyy. They are blue, and each stands in the table twice. And each shear has one for itself: another 3, such as C_xyxy, the purple ones. A crystal built like a stack of bricks needs them all. (A crystal with only one mirror keeps 13. One built on squares or triangles needs 6 or 7, and ice, built on hexagons, needs 5.)",
    board.threeNumbers,
    "But in a cube the x, y and z edges are also alike. So each group of three, each color, is one and the same number. So only three are left."),
  read("The three numbers of a cube",
    "C_xxxx says how hard it is to stretch along an edge while the sides are held, as between the two walls on the left. They must be held, for in our line for S_xx all strains but e_xx are zero then.",
    board.stretchAndShear,
    "C_xxyy says how hard the sides then pull inward, because the block wants to get thinner: the blue arrows. (Squeeze it along x, and they push outward.)",
    "C_xyxy is the stiffness against shear, the sliding stress divided by the angle that the corners give way. It is the whole angle, 2 e_xy, because the sum over k and l meets the shear twice, once as xy and once as yx."),
  read("When all directions are equal",
    "In glass no direction is special. In a lump of steel each grain is a crystal, but there are millions, pointing in all directions, so on the whole it is the same. Then the three cube numbers cannot all be free.",
    "Here is why. We strain one block in one way, and look at it twice. Seen along its edges, C_xxxx and C_xxyy decide. Seen on the slant, C_xyxy does. In a crystal the slant is a different direction, and anything may come out. But if all directions are equal, the two views must agree. That ties the three numbers together."),
  work("One block, seen twice", ["Stretch a piece by e along x, and squeeze it by the same e along y. On the right you see the small square inside it, the one that stood on its corner.", board.seenTwice], [
    ["S = C_xxxx e − C_xxyy e", "Our line for S_xx, with e_xx = e and e_yy = −e. So the table gives a pull along x of S = (C_xxxx − C_xxyy) e, and in the same way an equal push along y.", point("left")],
    ["Seen at 45 degrees: the sliding stress is S, and corners give way by the angle 2 e", "In the last lesson we saw what a pull with an equal push across it is, seen at 45 degrees: a pure shear, with just these numbers.", point("right.slide", "right.corner", "right.square")],
    ["S = C_xyxy × 2 e", "This holds if the solid is just as stiff on the slant as along the edges.", "Sliding stress divided by the angle is one of our three numbers. Which one?"],
    ["(C_xxxx − C_xxyy) e = 2 C_xyxy e", "Compare the two. It is one block, so it is the same S.", point("left.S", "right.slide")],
    ["C_xxxx − C_xxyy = 2 C_xyxy", "Divide by e. The size of the strain does not matter."],
  ], "Three numbers and one condition leave two."),
  read("Two numbers, one short law",
    "We write μ for C_xyxy and λ (lambda) for C_xxyy. (This λ is not a wavelength.) The condition says that C_xxxx less λ is 2μ. So C_xxxx must be λ + 2μ, and the whole table fits into one short law:",
    "S_ij = 2 μ e_ij + λ (e_xx + e_yy + e_zz) δ_ij",
    "The sign δ_ij is 1 if i and j are the same and 0 if not. So the second piece turns up only in the straight pulls S_xx, S_yy and S_zz. The sum in the bracket is the share by which the volume grows, for small shares add up: 1.001 × 1.001 × 1.001 is 1.003.",
    "In words: a change of shape is answered with 2μ, and a change of volume adds λ times that change, equally in all directions.",
    "Does it say the same as the table? For a pure shear the law gives S_xy = μ × 2 e_xy, which is μ times the angle. So μ is the shear modulus we know. For a plain stretch e_xx it gives a pull of (λ + 2μ) e_xx along x and λ e_xx to the sides, as it should."),
  number("A copper crystal has C_xxxx = 168, C_xxyy = 121 and C_xyxy = 75, all in GPa. If it were equally stiff in all directions, what would C_xyxy have to be, in GPa?", 23.5, "GPa", "C_xxxx − C_xxyy must be 2 C_xyxy.", "(168 − 121) ÷ 2 = 23.5. The real value is 75, more than three times as much. So a copper crystal is far from equal in all directions. Soon you can see it in a graph."),
  work("Work one through: the old numbers come back", ["Where are Y and σ now? Y was the stiffness of a free rod, and σ told how much thinner it gets. They must be hidden in the short law. Let us dig them out with the simplest case, a free rod that is pulled along x by the strain e. First σ."], [
    ["The volume grows by the share e − 2 σ e", "By Poisson's rule the width shrinks by the share σ e, and so does the height. So e_yy and e_zz are both −σ e, and we add the three."],
    ["S_yy = −2 μ σ e + λ (e − 2 σ e)", "The short law for the sides: 2μ times the stretch along y, and λ times the growth of the volume."],
    ["0 = −2 μ σ + λ (1 − 2 σ)", "The sides are free, so there is no stress on them: S_yy = 0. And e stands in every piece, so it drops out.", "Nothing touches the sides of the rod. How large is the stress there?"],
    ["2 (λ + μ) σ = λ", "Multiply the bracket out, and bring everything with σ to one side."],
    ["σ = λ / (2 (λ + μ))", "Divide by 2 (λ + μ)."],
  ], "Test it with steel, which has λ = 115 and μ = 77 GPa: 115/(2 × 192) = 0.30. That is the σ of steel."),
  number("In many rocks λ and μ are about equal. What is Poisson's ratio of such a rock?", 0.25, "", "Put λ = μ into σ = λ/(2 (λ + μ)).", "μ ÷ (2 × 2μ) = 1/4. Keep this in mind. It will tell us how fast earthquake waves run."),
  work("Now the pull", ["Next Y. It is the pull S_xx of the free rod, divided by its strain e."], [
    ["S_xx = λ (1 − 2 σ) e + 2 μ e", "The short law along x. The volume grows by (1 − 2 σ) e, as before."],
    ["S_xx = 2 μ σ e + 2 μ e = 2 (1 + σ) μ e", "We just found that λ (1 − 2 σ) is the same as 2 μ σ. It is the line that began with 0."],
    ["Y = 2 (1 + σ) μ", "The pull must be Y e. That is just the rule μ = Y/(2 (1 + σ)) of the last lesson, found in another way."],
    ["1 + σ = (3 λ + 2 μ) / (2 (λ + μ))", "Put in our σ. Write the 1 as (2 λ + 2 μ)/(2 (λ + μ)) and add λ on top."],
    ["Y = μ (3 λ + 2 μ) / (λ + μ)", "Multiply by 2 μ. The 2 cancels."],
  ], "For steel: 77 × (345 + 154)/192 = 200 GPa, as in the last lesson."),
  read("Two more stiffnesses",
    "The other two are quicker. Hold the sides, so that only e_xx is not zero. That is the plain stretch from above, and the stiffness is λ + 2μ. For steel that makes 269 GPa. It is 1.35 times 200, just what we found for held sides.",
    "Squeeze equally from all sides, so that every edge gets shorter by the share e. By the short law the pressure is 2 μ e + 3 λ e. The volume lost is 3 e. Divide the one by the other, and you get K = λ + 2μ/3.",
    "So λ and μ say all that Y and σ said, in other words."),
  work("Going deeper: copper, pulled along an edge", ["A crystal is not equally stiff in all directions, so it has no single Y. But for each direction we can work one out. Take a copper rod cut along an edge of the crystal, with C_xxxx = 168 and C_xxyy = 121 GPa. Pull it by the strain e. Its sides are free and change by an unknown share w."], [
    ["To the sides: 121 e + 168 w + 121 w = 0", "The line for S_yy. The stretch along x gives 121 e, this side itself 168 w, and the other side 121 w. The sides are free, so together it is zero."],
    ["w = −121/289 × e = −0.419 e", "168 + 121 = 289. So the rod gets thinner by 0.419 of its stretch."],
    ["Along x: 168 e + 242 w = 66.7 e", "The line for S_xx, with 121 w from each of the two sides. 242 × 0.419 is 101.3.", "Put w into the line for the pull. How stiff is copper along the edge?"],
  ], "So along the edge Y is 67 GPa. The third number, 75, has not come in, because no corner was pushed out of square. Pull along the diagonal of a face instead, and the little squares of the crystal are pulled out of shape. Against such a shear copper is stiff, 75 in place of 23.5. So there we expect a larger Y."),
  graph("A crystal that knows directions", "Pull a cube crystal in different directions, from one edge at 0° over the diagonal of a face at 45° to the next edge. It starts as copper. For tungsten set 250, 0.39 and 77 (about half of its real values, but the same shape). For salt set 50, 0.25 and 13.", "cubestiff", "Copper is twice as stiff along the diagonal of a face as along the edge. Salt is the other way around. In tungsten the line is almost flat: it happens to meet the condition for equal directions, though it is a crystal. In an ordinary copper wire the grains point all ways, and you get something in between, about 120."),
  read("How a solid moves",
    "Now let the solid move. We want Newton's law for its inside: what force does a small piece feel, and how does it speed up?",
    "Cut out a tiny cube. If the stress on its right side equals the stress on its left, they balance. Only if the stress changes from place to place is there a force left over.",
    board.tinyCube,
    "Take the force along x. Two faces of the cube look along x: there the orange arrows pull. Two look along y: there the blue arrows slide. Two look along z, in front and behind, and are not drawn. Each pair leaves over the change of its own stress from one face to the other. How much is that? From face to face the stress grows by slope × side. Times the area of a face, that is slope × volume. So the force left over, for each cubic meter, is just the slope of the stress:",
    "force along x = ∂S_xx/∂x + ∂S_xy/∂y + ∂S_xz/∂z",
    "The first letter is always x, because all three are forces along x. The second letter tells which pair of faces is meant, and the slope is taken from the one face to the other."),
  read("Only the movement is left",
    "Stress comes from strain, and strain from the movement u. So the whole force can be written with u alone. Put in the short law, with slopes of u in place of the strains:",
    "S_xx = 2 μ ∂u_x/∂x + λ ∇ · u",
    "S_xy = μ (∂u_x/∂y + ∂u_y/∂x)",
    "In the second line the 2 of the law and the ½ in e_xy have canceled, and λ is missing, for it stands only in the straight pulls. S_xz is like S_xy, with z in place of y.",
    "And ∇ · u is the sum e_xx + e_yy + e_zz, the share by which the volume grows. It is the divergence of u. That fits: where the arrows spread apart, the same stuff takes up more room."),
  work("Three slopes to take", ["We need the slope of S_xx along x, of S_xy along y, and of S_xz along z. We take them one by one, and write each piece so that we can sort them afterwards."], [
    ["∂S_xy/∂y = μ ∂²u_x/∂y² + μ ∂/∂y (∂u_y/∂x)", "Begin in the middle, with S_xy. The first piece is the slope of a slope of u_x, in short its curvature along y."],
    ["∂/∂y (∂u_y/∂x) = ∂/∂x (∂u_y/∂y)", "Along x first, 3 x y has the slope 3 y, and that has the slope 3 along y. The other way around you get 3 x, and then 3 again. It is always so, for both ways compare the same four corners of a tiny square. So we may write it with the stretch ∂u_y/∂y inside, and that is something we know.", "Now the second piece. Does it matter which of the two slopes you take first? Try it with 3 x y."],
    ["∂S_xz/∂z = μ ∂²u_x/∂z² + μ ∂/∂x (∂u_z/∂z)", "S_xz does the same with z. Again a curvature of u_x, and a slope along x."],
    ["∂S_xx/∂x = μ ∂²u_x/∂x² + μ ∂/∂x (∂u_x/∂x) + λ ∂(∇ · u)/∂x", "In S_xx there is 2 μ. We write it as μ and μ, because soon they will go into two different heaps. ∂²u_x/∂x² and ∂/∂x (∂u_x/∂x) are the same thing, written in two ways."],
  ], "Seven pieces lie on the table: three curvatures of u_x, three slopes along x, and one piece with λ."),
  read("Sort the pieces into two heaps",
    "The first heap, the blue one, holds the three curvatures of u_x, one for each direction. The sign ∇² is short for all three together:",
    "μ (∂²u_x/∂x² + ∂²u_x/∂y² + ∂²u_x/∂z²) = μ ∇²u_x",
    board.heaps,
    "The second heap, the golden one, holds the three slopes along x. Behind the slope stand the three stretches, and their sum is ∇ · u, the growth of the volume:",
    "μ ∂/∂x (∂u_x/∂x + ∂u_y/∂y + ∂u_z/∂z) = μ ∂(∇ · u)/∂x",
    "The piece with λ is left, the purple card. It holds the same slope as the second heap. So this slope is there once with λ and once with μ, and all seven pieces together make",
    "force along x = (λ + μ) ∂(∇ · u)/∂x + μ ∇²u_x"),
  read("Newton's law inside a solid",
    "The y and z parts look the same, so write all three as one arrow. The slopes of ∇ · u along x, y and z make its gradient, ∇(∇ · u), the arrow toward the side where the volume grows most.",
    "By Newton's law the force is mass times acceleration, and the mass of a cubic meter is its density ρ. The acceleration is ∂²u/∂t², how fast the speed of the movement changes. So all three together say",
    "ρ ∂²u/∂t² = (λ + μ) ∇(∇ · u) + μ ∇²u",
    "This is Newton's law for the inside of any plain solid, one that is alike in all directions. (The weight is left out. It is a steady pull, and only moves the places around which everything shakes.)",
    "In words: ∇² compares a bit of solid with its neighbors, and the bit is pulled after them. And the first piece pulls it toward the side that is stretched out, away from the side that is crowded."),
  read("Splitting the equation",
    "The equation looks bad, because two different things are mixed in it. But remember what we did with electric fields. The field of charges at rest spreads out and does not curl. The field made by a changing magnet curls and does not spread out. Any field can be split into a part that spreads out but does not curl, and a part that curls but does not spread out. The sketch shows a simple field of each kind.",
    board.spreadOrCurl,
    "Let us try each alone. We may, because every piece of our equation holds u just once. So if two movements each obey it, their sum obeys it too.",
    "Take first a movement that changes no volume, ∇ · u = 0. If that number is zero everywhere, it has no slope either. The first term is gone:",
    "ρ ∂²u/∂t² = μ ∇²u",
    "Divide by ρ, and compare with sound and light. There the acceleration was the square of the speed times ∇². So that is a wave equation, with speed √(μ/ρ)."),
  work("A movement that does not turn", ["Now take one without any curl: no tiny piece of the solid turns. This time it is the first term, ∇(∇ · u), that changes its looks. Follow its x part."], [
    ["∂u_y/∂x is the same as ∂u_x/∂y", "The curl around z is the difference of these two. No curl means that they are equal, and so on for the others."],
    ["∂/∂x (∂u_x/∂x) + ∂/∂x (∂u_y/∂y) + ∂/∂x (∂u_z/∂z)", "This is the x part of ∇(∇ · u): the slope along x of the three stretches."],
    ["∂/∂x (∂u_y/∂y) = ∂/∂y (∂u_y/∂x) = ∂/∂y (∂u_x/∂y)", "Take the middle piece. First change the order of the two slopes. Then swap ∂u_y/∂x for ∂u_x/∂y, as we may without curl. So it is the curvature of u_x along y.", "First change the order of the slopes. Then use that there is no curl. What does the middle piece become?"],
    ["∇(∇ · u) = ∇²u", "The first piece is a curvature of u_x already, and the last one goes the same way as the middle one, with z. So all three are curvatures of u_x. And it is the same for the y and z parts."],
    ["ρ ∂²u/∂t² = (λ + 2μ) ∇²u", "Both terms join: (λ + μ) and one more μ."],
  ], "A wave again, but now with speed √((λ + 2μ)/ρ)."),
  read("Two kinds of wave",
    "So inside every plain solid there are exactly two kinds of wave. In one the solid is squeezed and stretched along the way it goes, like sound in air. In the other it shakes sideways, like a rope, and its volume does not change. In the sketch, follow the orange boxes. In the squeeze they get narrower or wider, in the shake they only lean. Air has only the first, since it does not resist shear.",
    board.twoWaves,
    "speed of the squeeze = √((λ + 2μ)/ρ)",
    "speed of the shake = √(μ/ρ)",
    "The squeeze is always faster, since λ + 2μ is always more than μ. (It is K + 4μ/3, and K, the stiffness against squeezing, is never below zero.) If λ = μ, the ratio is √3, about 1.7. For steel, with 269 and 77 GPa and 7,850 kg in a cubic meter, the speeds are 5,900 and 3,100 meters a second. These are the two we met in the last lesson, for a big block and for a twist."),
  work("Going deeper: is there no third kind?", ["We tried two special movements. Could a solid carry yet another wave, with a speed of its own? Put two questions to the whole equation, without splitting anything."], [
    ["Take the divergence of both sides: how does the volume change?", "∇ · u is the growth of the volume. So we ask what law it follows by itself."],
    ["ρ ∂²(∇ · u)/∂t² = (λ + 2μ) ∇²(∇ · u)", "The divergence of a gradient is ∇², so the first term gives (λ + μ) ∇²(∇ · u). The second gives μ ∇²(∇ · u), for the order of slopes does not matter. They add."],
    ["Take the curl of both sides: how do the pieces turn?", "Now we ask for the law of ∇ × u, the turning."],
    ["ρ ∂²(∇ × u)/∂t² = μ ∇²(∇ × u)", "The curl of a gradient is always zero, so this time the first term is gone.", "What is the curl of a gradient?"],
    ["Neither of the two: no force, and no wave", "If nothing spreads, the first term is zero. If nothing turns either, ∇²u is the same as ∇(∇ · u), so it is zero as well. Then nothing speeds up."],
  ], "So whatever you do to a solid, each change of volume runs at the one speed and each turning at the other. There is no third."),
  read("At borders and at the surface",
    "In a crystal there are three waves, and their speeds depend on the direction. The two ways to shake across are not alike any more. And where one rock ends and another begins, each kind gives rise to some of the other. A squeeze that strikes the border at a slant pushes it sideways too, so shakes set out from there.",
    "At a free surface there is one more. It runs along the ground and dies out below, like the waves on water, and each bit of ground goes around in an ellipse, a blue one in the sketch. It is made of both kinds, a squeeze and a shake that run together. Each alone would leave a stress on the free surface, where nothing can hold against it. Together they leave none. Lord Rayleigh worked it out in 1885. It is a little slower than the shake, by about 8% in most rock.",
    board.alongTheGround,
    "And because it spreads only along the surface and not into the depth, it fades more slowly. Ten times as far away, the energy of a wave in the depth is spread over 100 times the area. That of a wave on the surface is spread along a circle only 10 times as long. So far from an earthquake it often shakes the ground the most."),
  ask("Why can sideways waves run through rock but not through water?", 1, [
    ["Water is not dense enough", "Water carries squeezes very well, at 1,500 meters a second. And mercury, denser than any rock, carries no sideways waves either."],
    ["Water does not spring back when it is sheared", "Right. For water μ is zero, so √(μ/ρ) is zero. When one layer moves sideways, nothing pulls the next one along, apart from a little rubbing."],
    ["Water waves only exist at the surface", "Those are waves of another kind, made by gravity. Inside the water there is sound, which is a squeeze."],
  ]),
  read("Listening to the Earth",
    "An earthquake sends out both kinds. Geologists call the squeezes P, for primary, since they come first, and the shakes S, for secondary. (This S has nothing to do with stress.)",
    "The two start together, and the farther they run, the more the slow one falls behind. So from the delay between them you know how far away it was. If squeezes go 6 km/s and shakes 3.5 km/s, each kilometer adds 1/3.5 − 1/6 = 0.12 seconds. A delay of 25 seconds then means 210 km.",
    board.threeCircles,
    "That gives a circle around your station, such as the orange one around A. With three stations you know where, because the three circles cross in only one place. And as the P wave does little damage, the delay can even give a warning."),
  graph("When will it shake?", "Set how fast the squeeze travels, and the ratio σ of the rock. Then read off a distance.", "quakeclock", "The gap between the two lines grows evenly with distance. For σ = 0.25 the shake is 1.7 times slower, and each second of delay means about 8 km. Raise σ, and the shake gets slower: rock that is partly melted or full of water gives itself away like this. (For distances far beyond 500 km you must allow for the curved paths.)"),
  number("In some rock, squeeze waves go 6 km/s and shakes 3 km/s. The earthquake was 90 km away. How many seconds pass between the two arrivals?", 15, "s", "How long does each kind of wave need for the 90 km? The question asks how much later the slow one comes.", "The shakes need 90/3 = 30 s and the squeeze waves 90/6 = 15 s. So 30 − 15 = 15 s pass between them."),
  read("Waves that bend",
    "Deep down the waves run faster. The speeds grow with depth, because rock under pressure gets stiffer faster than it gets denser. (The speed is the root of stiffness divided by density.)",
    "So the waves bend, as light does in hot air, and come up again far away. Think of a slanted row of people marching, a golden one in the sketch, where the lower end walks faster. The row swings around, bit by bit, until it marches upward.",
    board.rowsThatTurn,
    "From their arrival times all around the globe you can work out the speeds at every depth. It is like a doctor's scan, with earthquakes for lamps."),
  read("A shadow in the middle",
    "Now, farther than about 11,500 km from the earthquake, the direct S waves no longer arrive: along the thick line in the sketch. Something in the middle does not let them through. Liquids cannot carry them. So we learned that the Earth has a liquid core. The edge of the shadow belongs to the waves that just miss it, and so it tells how large the core is: it begins 2,900 km down.",
    board.farSide,
    "In 1936 Inge Lehmann noticed weak P waves where there should be none. They must have bounced off something still deeper: an inner core. Is it liquid too?",
    "After a very great earthquake the whole Earth rings like a bell for weeks. The tones of a bell depend on what it is made of, all the way through, and so do those of the Earth. Its slow tones, measured around 1970, only fit if the inner core is solid. Nobody will ever go there, and yet we know."),
  ask("How do we know that part of the Earth's core is liquid?", 2, [["Volcanoes bring it up", "Lava comes from much nearer the surface."], ["Someone drilled down", "The deepest hole is 12 km. The core begins at 2,900."], ["Sideways waves do not pass through it", "Right. A liquid does not spring back when sheared."]]),
  read("Seeing the stress",
    "And if nothing moves? Then mass times acceleration is zero, and on every tiny cube the forces must balance. So the same equation, without the left side, tells you the stress inside any loaded body, a hook, a dam, a gear wheel.",
    "It is easy to write down and very hard to solve, because one answer must fit the whole outline of the body at once. Only a few simple shapes can be done on paper. Today a computer cuts the body into a million small pieces."),
  work("Stripes in clear plastic", ["Before computers there was a pretty trick. Many clear plastics, when stressed, slow down light by different amounts for its two directions of polarization. So cut a flat model of your part out of clear plastic, load it, and put it between two polarizing filters. Turn the second one so that it stops all that the first lets through. The orange arrows show how the light shakes. What do you see?", board.stripes], [
    ["Where there is no stress: dark", "The light goes through the plastic as it came, and the second filter stops it.", point("left", "+left.rest")],
    ["Where there is stress: light", "The purple arrows show the pull. One part of the light, along the pull or across it, falls behind the other. So the light comes out shaking in another way than before, around in a loop in the sketch, and some of it gets through the second filter. (If the pull runs just along or across the first filter, there is only one part, and the place stays dark. Turn both filters, and it lights up.)", point("+right")],
    ["One whole wave behind: dark again", "Then both parts are in step once more, as if nothing had happened. That takes just the right stress, or to be exact, the right difference between the pull one way and the pull across it.", "More stress, more delay. What if one part has fallen behind by exactly one wave?", point("left")],
    ["White light: colored stripes", "Each color has its own wavelength, so each goes dark at another stress. Where red is missing you see the rest, and next to it blue is missing."],
  ], "Where there is stress, colored stripes appear, and from one to the next the delay has grown by one more wave. So crowded stripes mean that the stress changes quickly there."),
  read("Where stress crowds",
    "You can do this at home, with a clear plastic ruler, the light of a computer screen and a pair of polarizing sunglasses. (The light of most screens is polarized already, so the screen is the first filter.)",
    "The models show something important: stress crowds around holes and sharp inner corners. A hole cannot carry any pull. What would have gone through it must go around, through the material just beside it. Follow the blue lines, which show how the pull runs.",
    board.aroundHole,
    "At the edge of a small round hole in a stretched plate it is three times as high as elsewhere. (This is one of the few cases that can be done on paper.) That is why airplane windows have round corners."),
  read("Going too far",
    "So far everything came back. Pull harder, and at some point it does not. What happens then depends on the material.",
    "In a metal, layers of atoms begin to slip, with the help of the dislocations we met in crystals, those faults that run like a wrinkle through a carpet. You pull straight, but slipping needs shear. We saw that a pull hides a shear, and it is greatest on planes slanted by 45 degrees. So those slip first, as on the right.",
    board.slantedLayers),
  read("What stays and what comes back",
    "The metal flows and gets longer. When you let go, the elastic part comes back and the rest stays. For a layer that has slipped by a whole row, as on the right, fits its neighbors just as well as before, so nothing pulls it home. (The two orange atoms sat above each other.) That is how a car body is pressed from a flat sheet.",
    board.wholeRow,
    "On the way the dislocations tangle, and the metal hardens: next time it holds until you reach the greatest stress it has seen. A single crystal shows the slipping plainly, as fine steps on its surface.",
    "Much later, a neck forms at some thin place. The same force has less area there, so the stress there grows. At first the hardening made up for that. Now it no longer can, and the bar breaks."),
  graph("Pull and let go", "Follow a steel bar as it is pulled, and then as it is let go. Begin with a tiny greatest stretch, and raise it.", "pullcurve", "Below about 0.1% the way back is the way there, and nothing stays. Beyond the bend it goes back along a new line. This line is just as steep, for the springs between the atoms are still the same, but it ends to the right of zero. That is the stretch that stays. Pull it again, and it follows the second line up to where you left off. It has become stronger."),
  work("Going deeper: read the curve with numbers", ["Take the settings as they were at the start: a greatest stretch of 0.6%, slipping from 250 N on each square mm, and 100 N more for each percent beyond. How much of the stretch stays?", board.pulledBar], [
    ["250/2,000 = 0.125%", "The first line climbs 2,000 N for each percent. That is the Y of steel, 200 GPa, in other units. So at this stretch it reaches 250 N, and the bend begins.", point("first line", "+bend")],
    ["250 + 100 × 0.475 = 297.5 N", "From there to 0.6% are 0.475% more, at 100 N for each percent. This is the greatest pull.", point("+slipping", "+top")],
    ["297.5/2,000 = 0.149% comes back", "The way back is as steep as the first line.", "Letting go, the line falls as steeply as it first rose. How far does it go back before the pull is zero?", point("+way back", "+comes back")],
    ["0.6 − 0.149 = 0.451% stays", "The rest is slip.", point("+stays")],
  ], "If you pull it once more, it now holds up to 297.5 N and not only to 250."),
  read("Glass and cracks",
    "In glass the atoms have no neat layers that can slip. It is elastic to the end, and then it breaks all at once. By the strength of its bonds, glass should hold about 7 billion newtons per square meter, a tenth of its Y, because a bond lets go when it is stretched by something like a tenth. A window pane breaks at about a hundredth of that. Why?",
    "Because of scratches. A crack cannot carry any force across it, so all the force it no longer carries must go around, and crowds at its tip, just as beside a hole: see the blue lines. If the crack has the depth a and its tip the radius r, the stress there is higher by a factor of about",
    "2 √(a/r)",
    board.crackTip,
    "This comes from the balance equation above, solved for a hole shaped like an ellipse. That can be done on paper. The sum is long, but its result is short: 1 + 2 √(a/r), with a for half the length of the hole. (A crack that begins at the surface is like half of such a hole.) Test it with a round hole. There the tip is as round as the whole, a and r are equal, and it gives 1 + 2 = 3, the 3 we just met. For a sharp crack the root is large, and the 1 hardly matters."),
  number("A scratch in a glass pane is 1.6 micrometers deep, and its tip has a radius of 1 nanometer. How many times higher is the stress at the tip? Use 2 √(a/r).", 80, "times", "1.6 micrometers are 1,600 nanometers.", "2 × √1,600 = 2 × 40 = 80. A scratch that you cannot even see makes the pane 80 times weaker. This is also why you scratch glass before you break it. And if you squeeze the surface of glass by cooling it quickly, cracks are held shut. That is safety glass."),
  read("Threads of glass",
    "Alan Griffith explained it this way around 1920, and he tested it. He drew fresh, very thin fibers of glass, with no room for deep cracks. The thinnest held some 20 times as much on each square millimeter as a thick rod of the same glass.",
    "A crack also has to pay, for the new surface it makes, because there bonds must be torn. The pay comes from the strain: beside an open crack the glass is slack, the blue triangle, and gives back what was stored in it. Twice as long a crack costs twice as much. But the slack region is then twice as long and twice as wide. Four of the small triangles fit into it, so it sets free four times as much.",
    board.slack,
    "So a short one cannot afford to grow. Beyond a certain length the strain it sets free pays for more, and it runs, at more than a kilometer a second."),
  work("Going deeper: when does a crack run?", ["Take easy numbers. Each mm of crack costs 10. A crack of 1 mm has set free 1, and in general the length times itself. In the sketch each bar shows what one more mm sets free, and the line what it costs.", board.nextStep], [
    ["3 mm: cost 30, set free 3 × 3 = 9", "The cost grows as the length, the energy set free as its square. (The first three bars, 1 + 3 + 5, make 9 too.)", point("bar0", "bar1", "bar2")],
    ["From 3 to 4 mm: pays 10, gets 16 − 9 = 7", "Too little: the fourth bar does not reach the line. The crack stays as it is.", point("bar3", "level")],
    ["From 5 to 6 mm: pays 10, gets 36 − 25 = 11", "Now the step brings in more than it costs.", "And a crack of 5 mm? What does one more mm bring in?", point("+bar5", "level")],
    ["The next steps get 13, 15, 17, …", "Each still costs 10. So nothing stops it any more.", point("+bar6", "+bar7", "+bar8", "level")],
  ], "Pull harder, and more is set free by the same crack. So an even shorter one will run."),
  read("Dents and tired metal",
    "In a metal the tip of the crack gives way and becomes blunt. Then r is large, and the stress at the tip falls. That is why a dented can does not shatter.",
    "But metals are not safe either. Load one a little, a million times over, and a crack can creep forward by a hair with each load. This is fatigue. It has broken axles, bridges and airplanes that were strong enough for any single load."),
  read("Solids that take their time",
    "Roll silicone putty into a ball, and it bounces. Leave the ball on the table, and an hour later it is a puddle. Is it solid or liquid? It depends on how long you wait. Its molecules are long tangled chains. In a quick bounce they have no time to slide past each other. In an hour they have.",
    "Many materials are like that in some way. When you load a plastic, part of the stretch comes at once. Another part creeps in slowly, and creeps out again when you let go, as if the plastic remembered. A third part is true flow and never comes back.",
    board.springInHoney,
    "The slow part has a simple recipe. Think of a spring that sits in honey. In the sketch the two are drawn side by side, and the stress must move both at once. Say that the shear stress is a sum: μ times the shear, like a spring, plus η times how fast the shear is changing, like honey. The number η (eta) is the viscosity, the stickiness. Honey does not care how far you have stirred, only how fast."),
  work("How long does it take?", ["Put a steady stress of 100 Pa on such a material, with μ = 1,000 Pa and η = 5,000 Pa·s. How does the shear grow?", board.settles], [
    ["At the start: 100/5,000 = 0.02 each second", "Nothing is sheared yet, so the spring does not push back. The honey carries the whole stress, and that sets the speed.", point("first speed")],
    ["In the end: 100/1,000 = 0.1", "When nothing changes any more, the honey does not push back. The spring carries it all, and that sets how far it goes.", point("+end")],
    ["0.1/0.02 = 5 s", "At its first speed it would arrive after 5 seconds. (It slows down on the way, so after 5 s it has gone 63% of the way, and after 15 s 95%, like a current that settles.)", "It starts at 0.02 each second and has to reach 0.1. How long would that take?", point("first speed", "+arrives", "+after 5 s", "+after 15 s")],
    ["(S/μ) ÷ (S/η) = η/μ", "The same with letters, for any stress S. It drops out."],
  ], "The spring decides how far it goes in the end, and the honey decides how long that takes, about η/μ seconds."),
  graph("Pull for twenty seconds", "A piece of soft plastic is pulled with a steady force for 20 seconds and then let go. Choose how much of it is spring, slow spring and flow.", "puttycreep", "The quick spring jumps up and down with the force. The slow spring rounds off the curve and brings it back later. Only the flow leaves something behind for ever. With flow alone it is honey, with the quick spring alone it is steel. Real plastics have a whole range of delays, from millionths of a second to years, not just one."),
  ask("You press a dent into a foam mattress and take your hand away. The dent fills up over half a minute. What did you see?", 0, [
    ["A spring with a delay", "Right. It all comes back, so it is elastic, but the material resists quick changes, like honey."],
    ["Flow, as in a liquid", "What has flowed does not come back. The dent would stay."],
    ["Slipping layers, as in a bent spoon", "A bent spoon stays bent, however long you wait."],
  ]),
  read("Heat makes it all go faster",
    "Heat makes it all go faster, since molecules that shake harder slip past each other more often. Hot glass can be blown like a bubble. Cold glass is so stiff that old church windows have not flowed at all, whatever you may have heard. Their panes are thicker at one edge because they were made that way.",
    "Even hot metals creep, and the blades in a jet engine are made as single crystals to slow that down. For much of the creeping goes on where grains meet, and a single crystal has no such borders."),
  read("Atoms on springs",
    "Now the deepest question. Can we work out the stiffness from the atoms? Take salt. Its sodium and chlorine ions stand in turn at the corners of small cubes with side a, 0.28 nanometers.",
    "Imagine a tiny spring with stiffness k₁ between nearest neighbors, along the edges, the blue ones. Stiffness means: so many newtons of pull for each meter of stretch. Imagine another, with stiffness k₂, between next neighbors, along the diagonals of the faces, the orange ones. The sketch shows one such face.",
    board.salt,
    "The plan is this. Strain the crystal a little. Work out how much longer each spring gets, and how hard it pulls. Then count the springs that go through each square meter of a cut. Their pull, added up, is the stress."),
  work("Stretch it along an edge", ["First stretch the crystal along x by the strain e, with the sides held. We cut it, in our mind, across x. Which springs go through the cut? The sketch shows one ion on the left of it, and those on the right that hold on to it.", board.stretchedSalt], [
    ["Edge spring: k₁ a e on each area a², so the stress is k₁ e/a", "An edge spring along x has the length a, so it gets longer by a e. Each ion behind the cut has the area a² to itself and sends one edge spring through.", point("edge")],
    ["Diagonal spring: longer by only a e/√2", "Its far end also moves by a e along x. But the spring lies at 45 degrees, and only the part of the movement along the spring makes it longer. That is cos 45°, or 1/√2.", point("upper", "moved", "+part")],
    ["Its pull along x: k₂ × a e/√2 × 1/√2 = ½ k₂ a e", "It pulls along its own line, and only 1/√2 of its pull is along x. In the sketch its pull is drawn once more on the left, large, with this part in green. Both together make one half.", "The spring pulls along its own slanted line. How much of that is along x?", point("diagonals", "+pull", "+along x")],
    ["Four of them: 2 k₂ a e, so the stress is 2 k₂ e/a", "Each ion also has four diagonal springs that lean through the cut: up, down, to the front and to the back. (The last two lean out of the board and into it.)", point("diagonals")],
    ["C_xxxx = (k₁ + 2 k₂)/a", "Add the two stresses, and divide by the strain e.", point("edge", "diagonals")],
  ]),
  read("Now shear it",
    "Next, let every layer slide along x by θ times its height. What do the edge springs do now? The upright ones, blue in the sketch, just turn, and to first order they do not get longer. With θ = 0.01 the length goes from 1 to √(1 + 0.0001) = 1.00005. The slide is one part in 100, the stretch only one in 20,000. The other edges do not change at all.",
    board.leaningEdges,
    "So k₁ does not help at all. Only the diagonals resist."),
  ask("Imagine a crystal with springs along the cube edges only, and no diagonals. You push its top face gently sideways. What happens?", 1, [
    ["It resists as well as before, since the edge springs are the strongest", "They are strong against stretching. But when the cubes lean over a little, the edges only turn. Their length does not change, so they do not pull back."],
    ["It leans over with no resistance at all", "Right. It is like a square frame with loose joints. Put in a diagonal bar and the frame stands firm. That is why builders put diagonals into scaffolds and cranes."],
    ["It breaks at the top layer", "Nothing is stretched, so nothing breaks. All the layers lean over together."],
  ]),
  work("Only the diagonals resist", ["Make a level cut, and look at the springs between the layer below it and the layer above, when the upper layer has slid by a θ.", board.slidLayer], [
    ["The diagonal that leans forward: longer by a θ/√2", "As before, only 1/√2 of the slide lies along the spring. It pulls the upper layer back.", point("forward", "+pulls")],
    ["The one that leans backward: shorter by a θ/√2", "Its upper end comes closer. It pushes the upper layer back, just as hard.", "And the diagonal that leans the other way? Does it work against the first one or with it?", point("backward", "+pushes")],
    ["Along x each gives ½ k₂ a θ, together k₂ a θ", "Again 1/√2 twice. (The diagonals to the front and to the back only turn, like the edges.)", point("pulls", "pushes")],
    ["C_xyxy = k₂/a", "Divide by the area a² and by the angle θ."],
  ]),
  read("The same springs, twice",
    "One stiffness is missing: how hard do the sides pull when you stretch the crystal along x? Look at the level cut once more. The upright edges have kept their length and do nothing. The two slanting diagonals, one leaning to the right and one to the left, both get longer by a e/√2. And at 45 degrees each pulls as hard along y as along x, with ½ k₂ a e. In the sketch the two pull the lower ion upward, as the arrows show, and their pulls to the right and to the left cancel. Two of them on each a² make the stress k₂ e/a.",
    board.sidePull,
    "So the same diagonal springs also pull sideways when you stretch the crystal. Both come out the same:",
    "C_xyxy = C_xxyy = k₂/a",
    "So here is a prediction without any number put in: for salt, two of the three stiffnesses must be equal."),
  read("Does it come out right?",
    "Here are measured values, in billions of newtons per square meter. For salt, NaCl: C_xxxx = 49, C_xxyy = 12.6, C_xyxy = 12.7. For its cousin KCl: 40, 6.6 and 6.3. The two really are almost equal!",
    "So the springs are a good picture for salt. Turn the formulas around, and you can find out how strong they are. C_xxyy = k₂/a gives k₂ = a C_xxyy. Put that into C_xxxx = (k₁ + 2 k₂)/a, and you have k₁ as well."),
  number("How stiff is one atomic spring? From the two formulas, k₁ = a (C_xxxx − 2 C_xxyy). For salt take a = 2.8 × 10⁻¹⁰ m, C_xxxx = 4.9 × 10¹⁰ and C_xxyy = 1.25 × 10¹⁰ N/m². Find k₁ in newtons per meter.", 6.72, "N/m", "First the bracket: 4.9 − 2 × 1.25 = 2.4, times 10¹⁰.", "2.8 × 10⁻¹⁰ × 2.4 × 10¹⁰ = 6.7 N/m. That is a soft spring, much weaker than the one in a ballpoint pen. A solid is stiff not because its springs are strong but because there are so many. In each square meter more than ten million million million of them pull side by side."),
  read("Add up the whole crystal",
    "Can we do without any measurement of stiffness? What holds salt together is the electric force between its charged ions, and that we know. It reaches far, so we must add up not just the neighbors but every pair of ions in the crystal. It is a long sum, but each step is small.",
    "This time we look for energy, not for force. Shear the crystal by a small angle θ. In a cube of 1 meter the top moves by θ, while the stress grows evenly from 0 to C_xyxy θ. On average it is half of that, so a sheared cubic meter stores ½ C_xyxy θ². If we can find that energy from the charges, then whatever stands with θ² tells us the stiffness."),
  work("One pair of ions", ["Take two ions that are x, y and z apart (z points straight out of the board). Their distance is r, with r² = x² + y² + z². Each pair has the energy e²/r, with a plus for like charges and a minus for unlike ones. (Here e is not a strain. e² stands for the charge of the electron squared, with the electric constant 1/(4πε₀) already in it.) What does the shear do to 1/r?", board.pairOfIons], [
    ["r² grows by s = 2 θ x y + θ² y²", "The shear slides an ion at height y sideways by θ y. So the higher one of the pair gets ahead: x becomes x + θ y, and its square is x² + 2 θ x y + θ² y².", point("x", "y", "+slide")],
    ["1/√(1 + s) ≈ 1 − s/2 + 3 s²/8", "Take r = 1 first. We need s² as well, because the energy we look for goes as θ². Is the line right? Square it, and up to s² you get 1 − s + s². Times 1 + s that is 1 again, but for an s³. So it is right up to s². With s = 0.01 it gives 0.9950375, and 1/√1.01 is 0.9950372."],
    ["1/r changes by −s/(2 r³) + 3 s²/(8 r⁵)", "Now any r. Take r² out of the root: r² + s is r² × (1 + s/r²). So put s/r² in place of s, and 1/r in front of it all."],
    ["−s/(2 r³) = −θ x y/r³ − θ² y²/(2 r³)", "Put in our s. The first part has two pieces."],
    ["3 s²/(8 r⁵) = 3 θ² x² y²/(2 r⁵)", "s² is 4 θ² x² y², and more with θ³ and θ⁴. We keep everything up to θ², since the rest is far smaller.", "Now square s. Which part of it do we need, if we keep everything up to θ²?"],
  ], "There are three pieces: −θ x y/r³, then −θ² y²/(2 r³), and then 3 θ² x² y²/(2 r⁵). Each is multiplied by e², with its plus or minus."),
  read("Two of them cancel",
    "Now add up over all the ions around one. The first cancels, because for every ion at x there is another one at −x, with the same charge and just as far away.",
    "The second is cancelled by something else, which we have not counted yet. Ions that touch push each other apart, or the crystal would fall in on itself. When the upright edges lean over they do get a tiny bit longer, by the share θ²/2. (That was the 0.00005 for θ = 0.01.) So the push has moved these ions a tiny bit apart, and that sets energy free. In a crystal at rest this push just balances the electric pull, and therefore what one of them gains here, the other loses.",
    "Only the third piece is left."),
  work("Going deeper: why it cancels exactly", ["Let M be the sum of ± e²/r over all ions around one. It is a minus number, for the nearest ones are unlike. And let F be the push between two ions that touch, a apart. Compare the second piece with the energy that the push gives back."], [
    ["The sum of ± e² y²/r³ is M/3", "In a cube x, y and z are alike, so the same sum with x² or z² gives as much. All three together have r² on top, and r²/r³ is 1/r. So each is a third of M."],
    ["Second piece: −θ²/2 × M/3 = −θ² M/6", "Put it in. As M is a minus number, this energy goes up."],
    ["Widen the whole crystal by a tiny share δ: −M δ − 6 F a δ = 0", "M shrinks by the share δ, since all distances grow by it. Each of the 6 touching neighbors moves away by a δ, and the push does the work F a δ. At rest a tiny change costs nothing, so the two make zero."],
    ["F a = −M/6", "Divide by 6 δ. This says how strong the push must be."],
    ["The push gives back 2 × F × a θ²/2 = −θ² M/6", "In the shear two upright edges, one up and one down, get longer by a θ²/2 each. Force times way, and then put in F a.", "Two edges get longer by a θ²/2 each, and the push F drives them. How much energy does that set free?"],
  ], "The charges take −θ² M/6, and the push gives back just as much. Nothing is left of the second piece, however strong the charges are."),
  work("Count the energy", ["What is left is ± 3 e² θ² x² y²/(2 r⁵) for each pair. Now count."], [
    ["For each ion: ½ × the sum of ± 3 e² θ² x² y²/(2 r⁵)", "Add up over all the ions around it. Each pair may count only once, but it turns up with both of its ions. That is why there is a ½."],
    ["x² y²/r⁵ = n₁² n₂²/n⁵ × 1/a", "Measure x, y and r in steps of a, so that x = n₁ a, y = n₂ a and r = n a. Then all the a's come out in front: four of them on top, five below."],
    ["For each cubic meter: divide by a³", "Each ion has a small cube a³ to itself. With the 1/a from before that makes 1/a⁴."],
    ["½ C_xyxy θ² = ½ (e²/a⁴) θ² × (3/2) × the sum of ± n₁² n₂²/n⁵", "On the left stands what we said at the beginning: the energy of a sheared cubic meter.", "This must be the energy that a sheared cubic meter stores. What was that?"],
    ["C_xyxy = (e²/a⁴) × (3/2) × the sum of ± n₁² n₂²/n⁵ over all ions around one", "½ and θ² stand on both sides and drop out."],
  ], "The charge and the spacing stand in front. What is left is a sum of plain numbers, pure geometry."),
  read("Do the sum",
    "The six nearest ions sit at places like (1, 0, 0). They give nothing, because for them n₁ or n₂ is zero. Their edges only turn. In the sketch they are the small dots in the middles of the six faces.",
    board.cubeOfIons,
    "Of the twelve like ions across the faces, only the four in the plane of x and y count, at (1, 1, 0) and so on, the orange ones. (The other eight are drawn small.) There n₁² n₂² is 1 and n is √2. (√2)⁵ is 5.66, so they give 3/2 × 4/(√2)⁵ = 1.06.",
    "The eight unlike ions across the inside of the cubes, at places like (1, 1, 1), the blue ones at the corners, have n = √3, and (√3)⁵ is 15.6. They give 3/2 × 8/(√3)⁵ = 0.77, with a minus.",
    "So it goes on, plus and minus, farther and farther out, until it settles down. (It does so if you add in the right order, in cubes that hold as much plus as minus.) A computer does it in a moment:",
    "C_xyxy = 0.348 e²/a⁴"),
  work("Going deeper: does it settle down?", ["Why must one add in cubes? Let us watch the sum grow, first in balls and then in cubes."], [
    ["By distance: 1.06, then 0.29, −0.57, 0.66, …", "Shell after shell the sum jumps about. A ball of ions nearly always has some charge left over, and that reaches far."],
    ["Go outward in cubes, and count the ions on the rim in part", "The surface of the cube cuts through its outer ions. So an ion on a face counts as ½, on an edge as ¼, at a corner as ⅛. Then every cube is neutral, and what lies outside hardly matters."],
    ["First cube: 1.06/4 − 0.77/8 = 0.169", "The four like ions sit on edges of this cube, the eight unlike ones at its corners.", "Take the first cube, one step in each direction. With which share do the four and the eight count?"],
    ["The next cubes: 0.358, 0.3476, 0.3476, 0.3478, 0.3477", "Now it settles very fast."],
  ]),
  number("Now put in the numbers for salt: e² = 2.31 × 10⁻²⁸ J·m and a = 2.82 × 10⁻¹⁰ m. What is C_xyxy = 0.348 e²/a⁴, in GPa (10⁹ N/m²)?", 12.7, "GPa", "Square a, and square the result once more. That gives a⁴ = 6.32 × 10⁻³⁹.", "0.348 × 2.31 × 10⁻²⁸ ÷ (6.32 × 10⁻³⁹) = 1.27 × 10¹⁰, or 12.7 GPa. That is just what is measured. Nothing was fitted. The charge of the electron, the distance between ions and geometry tell you how hard it is to shear a grain of salt! That it agrees so exactly is partly luck, though. For KCl, with a = 3.15 × 10⁻¹⁰ m, the same formula gives 8.2, and the measured value is 6.3. The weaker forces that we left out count for more there."),
  read("Where it fails",
    "For metals it does not work at all. In copper C_xxyy is 121 and C_xyxy only 75. The proof of equality needs forces that act straight from ion to ion, and a crystal that looks the same from each ion in opposite directions. Copper has the second but not the first.",
    "In a metal the free electrons are a glue shared by all. They resist a change of volume, but do not care much about shear. Stretch the metal along x, and its volume grows. The glue answers equally in all directions, so it adds the same amount to C_xxxx and to C_xxyy. Now shear it. The volume stays, and nothing is added to C_xyxy. That is why C_xxyy is the larger of the two.",
    "For metals one needs quantum mechanics and a large computer. In a real piece of steel the grains and foreign atoms come on top. So for steel we still measure."),
  ask("You measure a new cube crystal and find C_xxyy = 100 and C_xyxy = 40. What does that tell you?", 2, [
    ["Your measurement is wrong, since the two must be equal", "They must be equal only if every atom acts on every other along the line between them, as for salt. Many crystals do not work like that."],
    ["It has no springs between its atoms", "It is stiff, so something holds the atoms in place. But it is not simple pairs."],
    ["Its atoms are not held by simple forces between pairs, so it may be a metal", "Right. In metals the shared electrons hold the volume but hardly resist shear. So C_xxyy is usually larger."],
  ]),
], [
  "Strain is how the movement of a solid changes from place to place, with the turning taken away.",
  "Stress and strain are tables, joined by up to 21 numbers. A cube crystal needs 3, glass and ordinary steel 2.",
  "Solids carry squeezes at √((λ + 2μ)/ρ) and slower sideways shakes at √(μ/ρ).",
  "Earthquake waves show a liquid core, with a solid one inside.",
  "Beyond its limit metal slips and stays bent. Glass cracks, because force crowds at the tip of a scratch.",
  "Some solids spring back late, and some flow. It depends on how long you wait.",
  "Stiffness comes from forces between atoms. For salt it can be worked out, for metals it is hard.",
  "Take away the stiffness against shear, μ = 0, and a solid becomes a liquid. That is where the next lesson begins.",
]);

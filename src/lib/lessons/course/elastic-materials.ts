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
  return { kind: "free", shows: squeeze ? "A net on a solid while a wave runs through it to the right. Its vertical lines crowd together in some places and stand far apart in others" : "The same net in a wave that shakes it up and down. Whole columns have moved up or down, so its squares lean, but each has kept its size", parts: [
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
  return { kind: "free", shows: "The Earth, cut through the middle, with an earthquake at the top. Its shakes follow curved paths through the rock and come up on both sides. Those that meet the liquid core end there. So no shakes come up on the far side, more than 11,500 km from the earthquake. The core begins 2,900 km down", parts: [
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
  return { kind: "free", shows: `Light runs to the right through a filter with vertical lines, a piece of clear plastic and a filter with horizontal lines. ${stressed ? "The plastic is pulled on a slant. Behind it the light no longer shakes up and down but goes around in a circle, and its level part gets through the second filter" : "The light shakes up and down in front of the plastic and behind it, and the second filter stops all of it"}`, view: { turn: 34, lift: 8 }, parts: [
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
  corner: { kind: "free", shows: "A square corner of the grid, dotted, and the same corner after the push. The vertical line now leans to the right, and the horizontal line is tilted up toward it, so the corner between them has closed a little", rough: "Both slants are drawn much too large. Dotted: before.", points: { O: [0, 0], U: [0, 10], R: [10, 0], U2: [2.2, 10], R2: [10, 1.5] }, parts: [
      { line: ["O", "R2", [12.2, 11.5], "U2"], closed: true, fill: true, tone: "gold", weight: "none", name: "after" }, { line: ["U", "O", "R"], dash: true, tone: "ink", name: "before" }, { line: [[0, 10], [10, 10], [10, 0]], dash: true, tone: "quiet" },
      { line: "O U2", tone: "orange", weight: "thick", name: "upright" }, { line: "O R2", tone: "blue", weight: "thick", name: "level" }, { arrow: "U U2", tone: "orange", label: "0.3 mm", side: "above", name: "upright" }, { arrow: "R R2", tone: "blue", name: "level" }, { span: "O U", away: 12, label: "10 mm", side: "left" },
      { angle: "U O U2", tone: "orange", out: 1.4, name: "upright" }, { angle: "R O R2", tone: "blue", out: 1.4, name: "level" }, { text: "∂u_x/∂y", at: [3.15, 6.6], tone: "orange", name: "upright" }, { text: "∂u_y/∂x", at: [7.4, 2.35], tone: "blue", name: "level" },
    ] },
  turned: { kind: "free", shows: "Two lines from the middle of a circle with the radius 1, one to the right and one up, dotted. After a small counterclockwise turn the end of the first has gone up by θ, and the end of the second to the left by θ", rough: "The turn is drawn much too large. Dotted: before.", points: { O: [0, 0], R: [1, 0], U: [0, 1], R2: polar(1, 17), U2: polar(1, 107) }, parts: [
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
  mirrored: told({ kind: "free", shows: "A crystal beside an upright mirror, and its image. Both are pulled to the left and to the right. In the crystal a vertical line leans to the right, in the image it leans to the left", parts: [{ line: [[0, -0.7], [0, 2.8]], weight: "thick", label: "mirror", side: "above" }, ...besideMirror(-1, "crystal", "lean"), ...besideMirror(1, "image", "other lean")] }),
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
  stretchedSalt: { kind: "free", shows: "One ion on the left of an upright cut, and three on its right, joined to it by springs: one straight ahead and two on a slant. The three have moved to the right by a e. Only a part of this motion lies along the slanted spring, a e/√2", rough: "The stretch is drawn much too large. Small dots: before.", points: { O: [0, 0] }, parts: [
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

export const LESSON = lesson("elastic-materials", "Why solids are stiff", "How strong are the springs between atoms?", "Learn how to describe any small change of shape, how waves run through the Earth, what happens when a solid gives way, and how to work out the stiffness of salt from its atoms.", 194, [
  read("A map of a jelly",
    "Hang a weight on a steel hook and nothing seems to happen. But the hook has bent a little, and by a different amount at every point, because some places inside it are being stretched hard and others hardly at all. In the last lesson we pulled on rods and blocks, where one number for the stretch was enough. For a hook we need a way to say what's happening at each point.",
    "To find one, let's switch to something softer. Paint a grid of dots on a block of jelly and push it with your finger, so that every dot moves a little. Draw an arrow from where each dot was to where it ended up, and call that arrow the displacement u. Its parts u_x, u_y and u_z tell you how far the dot moved along x, y and z. There's a different arrow at every place, so u is a field, like the wind on a weather map.",
    board.carried,
    "But moving isn't the same as stretching. On the left in the drawing, every dot has the same arrow, and all you've done is carry the jelly across the table. On the right the arrows get longer as you go from left to right, and there the jelly really is stretched. So what matters is how u changes from place to place.",
    "We'll start with that, and it will take us a long way. Toward the end we'll work out how hard it is to shear a grain of salt, starting from nothing but the charge of the electron and the distance between the atoms."),
  work("How much is it stretched here?", ["Pick two dots that sit 10 mm apart along x, push the jelly, and see what happens to the gap between them.", board.gap], [
    ["Left dot moves 1 mm, right dot 1.2 mm: the gap is 10.2 mm", "The right dot moved farther than the left one, so the gap grew by the difference, 0.2 mm. That's the orange piece.", point("left", "right", "+after", "+more")],
    ["0.2/10 = 0.02", "We divide by the gap we started with. Dots 20 mm apart would have separated by twice as much, but the ratio would come out the same. The jelly here is 2 percent longer than it was.", "The gap grew by 0.2 mm. How can we say this so that it doesn't depend on the gap we chose?", point("more", "before")],
    ["strain = change of u_x ÷ distance along x", "This is the same thing in words, and it works for any two dots."],
    ["e_xx = ∂u_x/∂x", "If we let the dots get closer and closer together, the ratio becomes a slope, and it tells us the stretch at a single point. The curly ∂ means that we move along x only and keep y and z fixed."],
  ], "So e_xx is the strain from the last lesson, except that now it can be different at every point. Stretching along y and z gives us e_yy and e_zz in the same way."),
  read("Lines that lean",
    "Stretching isn't the only thing that can happen. The jelly can also be sheared, like the pages of a book when you push its cover sideways. To see how that shows up in u, look at one corner of the grid.",
    board.corner,
    "Start with the orange line, which used to point straight up. Suppose a dot 10 mm higher up has moved 0.3 mm farther to the right. Then the line leans by 0.3/10 = 0.03, and for such a small slope that's also the angle in radians. In general, vertical lines lean by ∂u_x/∂y, the rate at which the motion to the right grows as you go up.",
    "The blue line used to be level. If dots farther to the right have moved farther up, it tilts by ∂u_y/∂x. One line leans to the right and the other tilts up toward it, so the corner between them has closed a little, and it isn't a right angle anymore."),
  work("Take away the turning", ["It's tempting to call each of those two slopes a shear. But there's a catch. Turn the whole jelly on its plate by a small angle θ, counterclockwise, without deforming it at all. What do the two slopes say now?", board.turned], [
    ["A dot 1 step to the right of the middle moves up by θ", "The dot moves along a circle of radius 1, and on that circle the length of an arc is just the angle in radians. A tiny arc that starts at the right goes straight up. So horizontal lines tilt by ∂u_y/∂x = +θ.", point("right")],
    ["A dot 1 step above the middle moves to the left by θ", "It moves just as far, but an arc that starts at the top heads to the left. We count u_x as positive to the right, so here ∂u_x/∂y = −θ.", "What about the dot at the top of the circle? Which way does it go?", point("+top")],
    ["Sum of the two: −θ + θ = 0", "Nothing has been deformed, yet neither slope is zero. Their sum is, though, because the two lines turned together and the corner between them is still a right angle.", point("right", "top")],
  ], "So neither slope tells you about shear by itself, but their sum does. It's the angle by which the corner has closed."),
  read("The shear strain",
    "So we measure shear by the sum of the two slopes, and by convention we take half of it:",
    "e_xy = ½ (∂u_x/∂y + ∂u_y/∂x)",
    "Why half? We'd like the strains to form a proper tensor, a table whose entries follow the usual rule when you turn your axes, and that only works with the ½. You just have to remember that the corner itself closes by the full sum, 2 e_xy. That's the angle we called θ in the last lesson, when we defined the shear modulus μ as the sliding stress divided by θ.",
    "And the turning? It's half the difference of the two slopes, and since it doesn't deform anything, it takes no force. So whatever happens to a tiny piece of a solid, you can break it down into a shift, a turn and a strain, and only the strain makes the solid push back.",
    board.threeThings),
  work("Going deeper: why the half", ["To test the ½ we need a case where we already know the answer, and the last lesson gave us one. Stretch a block by the fraction e along x and shorten it by the same fraction along y. A square drawn inside it, standing on one corner, then has its right angles changed by 2 e. What does the strain table say about that corner?", board.insideSquare], [
    ["Along the edges: e_xx = e, e_yy = −e, e_xy = 0", "These are the stretch and the squeeze we put in. The block's own corners stay square, so there's no shear along its edges.", point("block")],
    ["In axes turned by θ, the off-diagonal entry is (b − a) sin θ cos θ", "This is the rule for turned axes that we found in the lesson on tensors. The two numbers on the diagonal are a = e and b = −e."],
    ["At 45°: −2 e × ½ = −e", "Here b − a is −2 e, and sin 45° cos 45° is ½. The minus sign means that this corner opens instead of closing.", "What does the rule give at 45 degrees? Compare it with the angle 2 e at the corner.", point("square", "+corner")],
  ], "The corner changed by 2 e, but the table has to hold only e, or it wouldn't turn the way tensors do. That's where the ½ comes from."),
  read("Six numbers at every point",
    "Now we can put everything about the strain at one point into a table, with the stretches e_xx, e_yy and e_zz on the diagonal and the shears off it. There are nine entries, but e_xy = e_yx, so only six of them are different.",
    "This is a symmetric tensor, and we know something remarkable about those: you can always find three directions, at right angles to each other, in which the off-diagonal entries vanish. So however complicated a deformation looks, along those three directions the solid is simply being stretched or squeezed, with no shear at all.",
    board.egg,
    "That means a tiny ball marked inside the solid turns into an egg. The one in the drawing gets longer along one of the special directions and shorter along another. The third direction points straight out of the board."),
  number("In a solid, u_x = 0.002 y and u_y = 0.004 x. What is the shear strain e_xy?", 0.003, "", "It's half the sum of the two slopes, ∂u_x/∂y and ∂u_y/∂x.", "½ (0.002 + 0.004) = 0.003. The two slopes aren't equal, so this piece has also turned a little, by ½ (0.004 − 0.002) = 0.001 radians."),
  read("The long table",
    "So we can describe any small deformation. How hard does the solid push back? For a rod the answer was Hooke's law, which says that stress is proportional to strain, and now we want the version that covers everything.",
    "The stress S is a table too. Its entry S_xy is the x part of the force on each square meter of a cut that faces y, such as the top of the cube in the drawing, and the orange arrow shows it. As long as the strains are small, each of the nine stresses can depend on each of the nine strains, always in proportion:",
    board.onTopFace,
    "S_ij = the sum over k and l of C_ijkl e_kl",
    "Each of the letters i, j, k and l stands for x, y or z. The first two say which stress you're asking about, the last two say which strain is contributing to it, and C_ijkl is the stiffness that connects them. It's easier to see when we write out one case, the pull along x:",
    "S_xx = C_xxxx e_xx + C_xxyy e_yy + C_xxzz e_zz + …",
    "After these three come six more terms for the shears, C_xxxy e_xy and so on. That's 9 stiffnesses for one stress, and there are nine stresses, so C has 3 × 3 × 3 × 3 = 81 numbers. It looks hopeless."),
  read("From 81 to 21",
    "Luckily, most of those numbers aren't independent. S_xy equals S_yx, because otherwise a tiny cube inside the solid would start spinning all by itself, and e_xy equals e_yx because that's how we defined it. So there are really only 6 stresses and 6 strains, with 6 × 6 = 36 numbers connecting them.",
    "Energy cuts that down further. When you strain a cubic meter, the work you do is stored in it, and it comes to ½ times the sum of every stress entry times its strain entry. That energy can depend only on the final shape and not on the order in which you made the changes. Otherwise you could stretch the block in one order, let go in another, and come out with free energy every time around. It follows that C_xxyy = C_yyxx, and the same goes for every other pair.",
    board.sixBySix,
    "In the drawing, each row is a stress and each column is a strain. The 6 orange boxes on the diagonal stand alone, and the 30 blue ones form 15 equal pairs, two of which are joined by arrows. That leaves 6 + 15 = 21 numbers, and a crystal with no symmetry at all really does need all 21."),
  work("Going deeper: two ways to the same shape", ["How does energy force C_xxyy to equal C_yyxx? Take a cube of 1 cubic meter, so that the stress is just the force on a face and the strain is the distance the face moves. We'll stretch it by e along x and by f along y, in both orders, and add up the work.", board.twoOrders], [
    ["First along x: ½ C_xxxx e × e", "Work is force times distance. The face moves a distance e while the pull grows steadily from zero to C_xxxx e, so the average pull is half of that.", point("left.first")],
    ["Then along y: ½ C_yyyy f × f", "The same thing happens along y, with the pull that the stretch f itself creates.", point("left.second")],
    ["… and C_yyxx e × f more", "Stretching along x already created a pull along y, C_yyxx e. It's there at full strength the whole time, so this term has no ½. The pull along x changes too, but the faces it acts on aren't moving, so it does no work.", "The block was already pulling along y before we started on f. How much work does it take to move against that pull?", point("left.second", "+left.there")],
    ["In the other order: the same, but C_xxyy f × e", "Now f comes first, so the pull that's already there is the one along x, created by f.", point("right.first", "right.second", "+right.there")],
    ["C_yyxx = C_xxyy", "Both orders end in the same shape, so they must have taken the same energy. Everything else in the two sums matches, so these two numbers have to match as well.", point("left.end", "right.end")],
  ]),
  work("What a mirror forbids", ["If the crystal is symmetrical, most of the remaining numbers go away too, and a mirror shows why. Take a cubic crystal, with x to the right and y up, and look at it in a mirror that swaps left and right. What changes?", board.mirrored], [
    ["The crystal, and a stretch along x: nothing", "The rows of atoms look the same in the mirror, which is what we mean when we call the crystal symmetrical. A stretch looks the same too, since the pull to the left and the pull to the right have only traded places.", point("crystal", "image", "stretch")],
    ["The shear e_xy: its sign has flipped", "A line that leans to the right in the crystal leans to the left in the mirror.", "The orange line leans to the right. What does it do in the mirror?", point("lean", "+other lean")],
    ["Suppose that a stretch made our crystal lean to the right", "In the mirror we'd see exactly the same crystal with exactly the same stretch, but it would lean to the left. The same crystal can't do both.", point("stretch", "lean", "other lean")],
    ["So C_xyxx is zero", "This is the number that connects a stretch along x to a shear. If it weren't zero, the mirror would give a different answer for the same crystal."],
  ], "Mirrors also keep one shear from causing another. A mirror that swaps up and down flips the sign of e_xy but leaves e_xz alone, because e_xz has no y in it."),
  read("Nine, and then three",
    "With mirrors in all three directions, only the numbers in the drawing survive. Each stretch has a stiffness of its own, such as C_xxxx, and that makes 3, in orange. Each pair of stretches shares one, such as C_xxyy, which makes 3 more, in blue. And each shear has its own, such as C_xyxy, for the last 3, in purple. That's 9 in all, and a crystal built like a stack of bricks needs every one of them.",
    board.threeNumbers,
    "In a cube, though, the x, y and z edges are all alike, so the three numbers of each color must be equal. A cubic crystal needs only three stiffnesses. Other crystals lie somewhere between 3 and 21. Ice, which is built on hexagons, needs 5, crystals built on squares or triangles need 6 or 7, and one with a single mirror needs 13."),
  read("The three numbers of a cube",
    "The first of the three, C_xxxx, says how hard it is to stretch the crystal along an edge while its sides are held, as between the two walls on the left. The sides have to be held, because otherwise e_yy and e_zz wouldn't be zero, and they'd change the stress along x too.",
    board.stretchAndShear,
    "C_xxyy says how hard those held sides pull inward. The block would like to get thinner as it gets longer, and since the walls won't let it, it pulls on them.",
    "C_xyxy is the stiffness against shear, the sliding stress divided by the angle at the corners. It goes with the full angle 2 e_xy, because when you sum over k and l the shear shows up twice, once as xy and once as yx."),
  read("When all directions are equal",
    "In glass, no direction is special. Ordinary steel behaves the same way, because it's made of millions of tiny crystals that point in every direction. A material like that can't have three independent stiffnesses, and the reason is that stretching and shearing are really the same thing seen from different angles.",
    "We met an example in the last lesson. A block that's stretched along x and squeezed along y has no shear along its edges, but turn your head by 45 degrees and you find a small square inside it whose corners have changed. Along the edges, the stress depends on C_xxxx and C_xxyy. Along the slant it depends on the stiffness against shear.",
    "In a crystal the slanted direction really is different from the edges, so nothing links those numbers. But in glass a slanted square is just as stiff as a straight one, so both views have to give the same stress. That ties the three numbers together."),
  work("One block, seen twice", ["Let's find out how. Stretch the block by e along x, squeeze it by e along y, and work out the stress both ways. The small square standing on its corner is on the right in the drawing.", board.seenTwice], [
    ["S = C_xxxx e − C_xxyy e", "This is our line for S_xx with e_xx = e and e_yy = −e. So there's a pull along x of S = (C_xxxx − C_xxyy) e, and in the same way an equal push along y.", point("left")],
    ["Seen at 45 degrees: the sliding stress is S, and the corners change by the angle 2 e", "In the last lesson we found that a pull with an equal push across it is a pure shear when you look at it at 45 degrees, with exactly these numbers.", point("right.slide", "right.corner", "right.square")],
    ["S = C_xyxy × 2 e", "It's C_xyxy. Strictly, that number describes a shear along the edges, but if the solid is equally stiff in every direction, it works on the slant too.", "Sliding stress divided by the angle is one of our three numbers. Which one?"],
    ["(C_xxxx − C_xxyy) e = 2 C_xyxy e", "It's one block under one stress, so the two results for S have to be equal.", point("left.S", "right.slide")],
    ["C_xxxx − C_xxyy = 2 C_xyxy", "The strain cancels, and what's left is a relation between the stiffnesses themselves."],
  ], "With three numbers and one relation between them, only two are left to choose."),
  read("Two numbers, one short law",
    "The usual names for the two numbers are μ for C_xyxy and λ (lambda) for C_xxyy. This λ has nothing to do with wavelength. Our relation then makes C_xxxx equal to λ + 2μ, and the whole table of 81 numbers shrinks to one line:",
    "S_ij = 2 μ e_ij + λ (e_xx + e_yy + e_zz) δ_ij",
    "The symbol δ_ij is 1 when i and j are the same and 0 when they aren't, so the second term only appears in S_xx, S_yy and S_zz. The sum in the parentheses is the fraction by which the volume grows, because small fractions simply add up. If every edge becomes 1.001 times as long, the volume becomes 1.001 × 1.001 × 1.001 = 1.003 times as large.",
    "So the solid answers every strain with a stress of 2μ times that strain, and if the volume changes as well, it adds λ times that change, equally in all directions.",
    "Let's check this against what we know. For a pure shear the law gives S_xy = 2 μ e_xy, which is μ times the angle at the corner, so μ is the shear modulus from the last lesson. For a stretch along x alone it gives (λ + 2μ) e_xx along x and λ e_xx to the sides, just as the table did."),
  number("A copper crystal has C_xxxx = 168, C_xxyy = 121 and C_xyxy = 75, all in GPa. If it were equally stiff in all directions, what would C_xyxy have to be, in GPa?", 23.5, "GPa", "C_xxxx − C_xxyy would have to be 2 C_xyxy.", "(168 − 121) ÷ 2 = 23.5. The real value is 75, more than three times as much, so a copper crystal is far from equally stiff in all directions. In a few minutes you'll see that in a graph."),
  work("Work one through: the old numbers come back", ["In the last lesson two numbers were enough as well: Y, the stiffness of a free rod, and σ, which told us how much thinner it gets. They must be hiding in λ and μ somewhere. To find them, pull a free rod along x with the strain e. We'll get σ first."], [
    ["The volume grows by the fraction e − 2 σ e", "When the rod gets longer by the fraction e, its width and its height each shrink by σ e. So e_yy and e_zz are both −σ e, and we add up the three strains."],
    ["S_yy = −2 μ σ e + λ (e − 2 σ e)", "This is the short law for the sides: 2μ times the strain along y, plus λ times the growth of the volume."],
    ["0 = −2 μ σ + λ (1 − 2 σ)", "The sides are free, so S_yy has to be zero. Every term contains e, so we can divide it out.", "Nothing touches the sides of the rod. How large is the stress there?"],
    ["2 (λ + μ) σ = λ", "We multiply out the parentheses and collect everything with σ on one side."],
    ["σ = λ / (2 (λ + μ))", "Now we divide, and we have σ in terms of λ and μ."],
  ], "Steel has λ = 115 and μ = 77 GPa, which gives 115/(2 × 192) = 0.30. That's the σ we've been using for steel all along."),
  number("In many rocks λ and μ are about equal. What is Poisson's ratio of such a rock?", 0.25, "", "Put λ = μ into σ = λ/(2 (λ + μ)).", "μ ÷ (2 × 2μ) = 1/4. Rocks like these will come up again soon, when we ask how fast earthquake waves travel."),
  work("Now the pull", ["Y is the pull S_xx on the free rod divided by its strain e. So we go back to the same rod, and this time we look along its length."], [
    ["S_xx = λ (1 − 2 σ) e + 2 μ e", "This is the short law along x, and the volume grows by (1 − 2 σ) e, as before."],
    ["S_xx = 2 μ σ e + 2 μ e = 2 (1 + σ) μ e", "The free sides just told us that λ (1 − 2 σ) equals 2 μ σ. Putting that in gets rid of λ."],
    ["Y = 2 (1 + σ) μ", "The pull has to be Y e, so this is Y. It's the relation μ = Y/(2 (1 + σ)) from the last lesson, and we've reached it by a completely different route."],
    ["1 + σ = (3 λ + 2 μ) / (2 (λ + μ))", "To get Y from λ and μ alone, we put in our σ and write the 1 over the same denominator."],
    ["Y = μ (3 λ + 2 μ) / (λ + μ)", "We multiply by 2 μ, and the 2 cancels."],
  ], "For steel that's 77 × (345 + 154)/192 = 200 GPa, as it should be."),
  read("Two more stiffnesses",
    "The other two stiffnesses from the last lesson are quick now. If you hold the sides of a block, only e_xx isn't zero, and the stiffness is λ + 2μ. For steel that's 269 GPa, which is 1.35 times 200, the same factor we found before.",
    "For K, the stiffness against squeezing, press on the solid equally from all sides so that every edge gets shorter by the fraction e. The pressure is 2 μ e + 3 λ e, and the volume shrinks by 3 e. Divide one by the other and you get K = λ + 2μ/3.",
    "So λ and μ carry exactly the same information as Y and σ. We're switching to them because they make the law so short, and that will help when the solid starts to move."),
  work("Going deeper: copper, pulled along an edge", ["A crystal isn't equally stiff in all directions, so it doesn't have a single Y. But we can still work one out for any direction we like. Take a copper rod cut along an edge of the crystal, with C_xxxx = 168 and C_xxyy = 121 GPa, and pull it by the strain e. Its sides are free, so they'll change by some fraction w that we don't know yet."], [
    ["To the sides: 121 e + 168 w + 121 w = 0", "This is the line for S_yy. The stretch along x contributes 121 e, the strain along y itself 168 w, and the strain along z 121 w. The sides are free, so it all has to add up to zero."],
    ["w = −121/289 × e = −0.419 e", "We add 168 and 121 to get 289, and solve for w. So for a pull in this direction, Poisson's ratio is 0.419."],
    ["Along x: 168 e + 242 w = 66.7 e", "This is the line for S_xx, with 121 w from each of the two sides. The sides get thinner, and that takes 101.3 off the 168.", "Put w into the line for the pull. How stiff is copper along the edge?"],
  ], "So along the edge Y is 67 GPa. The third number, 75, never came in, because nothing was pushed out of square. If you pull along the diagonal of a face instead, the little cubes get sheared, and copper is unusually stiff against that, with 75 where equal directions would need 23.5. So along the diagonal we should expect a larger Y."),
  graph("A crystal that knows directions", "Pull a cubic crystal in different directions, from one edge at 0°, through the diagonal of a face at 45°, to the next edge at 90°. It starts out as copper. For salt, set the sliders to 50, 0.25 and 13. For tungsten, set them to 250, 0.39 and 77, which is only about half its real stiffness but gives the right shape.", "cubestiff", "Copper is twice as stiff along the diagonal of a face as along the edge, while salt is stiffer along the edge. For tungsten the line is almost flat. It's a crystal, but its three numbers happen to satisfy the relation for equal directions. In an ordinary copper wire the grains point every which way, and you get something in between, about 120 GPa."),
  read("How a solid moves",
    "So far our solid has been sitting still. Now hit it with a hammer. The blow travels through it as a wave, and we'd like to know how fast. For that we need Newton's law for a small piece of the inside.",
    "Imagine cutting out a tiny cube. If the stress on its right side equals the stress on its left, the two forces cancel. There's a net force only if the stress changes from place to place.",
    board.tinyCube,
    "Let's collect all the forces along x. In the drawing, the orange arrows pull on the two faces that look along x, and the blue ones slide along the two that look along y. There are two more faces, in front and behind. For each pair, what's left over is the change in stress from one face to the other, which is its slope times the side of the cube. Multiply that by the area of a face and you get the slope times the volume. So the force on each cubic meter is just the slope of the stress, added up over the three pairs:",
    "force along x = ∂S_xx/∂x + ∂S_xy/∂y + ∂S_xz/∂z",
    "The first letter is always x, because these are all forces along x. The second one says which pair of faces we mean, and that's also the direction in which we take the slope."),
  read("Only the movement is left",
    "We'd like an equation with nothing in it but the displacement u. That's possible, because stress comes from strain and strain comes from u. So we take the short law and write the strains as slopes of u:",
    "S_xx = 2 μ ∂u_x/∂x + λ ∇ · u",
    "S_xy = μ (∂u_x/∂y + ∂u_y/∂x)",
    "In the second line, the 2 in the law has canceled the ½ in e_xy. There's no λ, because λ only appears in the straight pulls. S_xz looks the same, with z in place of y.",
    "The ∇ · u in the first line is short for e_xx + e_yy + e_zz, the growth of the volume. It's the divergence of u, and that makes sense, because where the arrows spread apart, the same material is taking up more room."),
  work("Three slopes to take", ["Now we need the slope of S_xx along x, of S_xy along y and of S_xz along z. We'll write each piece in a form that lets us sort them afterward."], [
    ["∂S_xy/∂y = μ ∂²u_x/∂y² + μ ∂/∂y (∂u_y/∂x)", "S_xy has two terms. The first one becomes the slope of a slope of u_x, which is its curvature along y."],
    ["∂/∂y (∂u_y/∂x) = ∂/∂x (∂u_y/∂y)", "The slope of 3 x y along x is 3 y, and the slope of that along y is 3. In the other order you get 3 x, and then 3 again. The order never matters, because either way you're comparing u_y at the same four corners of a tiny square. So we swap the slopes, and that puts the stretch ∂u_y/∂y inside, which is one piece of the volume growth.", "Now the second term. Does it matter which of the two slopes you take first? Try it with 3 x y."],
    ["∂S_xz/∂z = μ ∂²u_x/∂z² + μ ∂/∂x (∂u_z/∂z)", "S_xz does exactly the same thing with z in place of y."],
    ["∂S_xx/∂x = μ ∂²u_x/∂x² + μ ∂/∂x (∂u_x/∂x) + λ ∂(∇ · u)/∂x", "We've split the 2 μ into two terms with μ, since they're about to go to different places. ∂²u_x/∂x² and ∂/∂x (∂u_x/∂x) are the same thing written in two ways."],
  ], "That makes seven pieces: three curvatures of u_x, three slopes along x, and one piece with λ."),
  read("Sort the pieces into two heaps",
    "Put the three curvatures of u_x in one heap, the blue one. There's one for each direction, and ∇² is the usual shorthand for all three together:",
    "μ (∂²u_x/∂x² + ∂²u_x/∂y² + ∂²u_x/∂z²) = μ ∇²u_x",
    board.heaps,
    "The gold heap holds the three slopes along x. Each one is the slope of a stretch, and the three stretches add up to ∇ · u:",
    "μ ∂/∂x (∂u_x/∂x + ∂u_y/∂y + ∂u_z/∂z) = μ ∂(∇ · u)/∂x",
    "That leaves the purple card, the piece with λ, and it's the slope of ∇ · u along x as well. So this slope appears once with μ and once with λ, and all seven pieces together make",
    "force along x = (λ + μ) ∂(∇ · u)/∂x + μ ∇²u_x"),
  read("Newton's law inside a solid",
    "The forces along y and z look just the same, so we can write all three as one vector equation. The slopes of ∇ · u along x, y and z together are its gradient, ∇(∇ · u), an arrow that points in the direction in which the volume growth increases fastest. Newton says that force is mass times acceleration. The mass of a cubic meter is its density ρ, and the acceleration is ∂²u/∂t², so we get",
    "ρ ∂²u/∂t² = (λ + μ) ∇(∇ · u) + μ ∇²u",
    "This holds inside any solid that's equally stiff in all directions. We've left out its weight, because gravity is a steady pull that only shifts the position around which everything vibrates.",
    "You can read the equation almost like a sentence. ∇²u compares a piece of the solid with its neighbors, and the last term pulls the piece along with them. The term before it pushes the piece away from where the material is crowded and toward where it's stretched out."),
  read("Splitting the equation",
    "Two different things are tangled together in that equation, and we can separate them with something we learned from electricity and magnetism. The electric field of charges at rest spreads out but doesn't curl. The one made by a changing magnet curls but doesn't spread out. The drawing shows a simple example of each. In fact, any field can be written as the sum of one field of each kind, and that includes our displacement u.",
    board.spreadOrCurl,
    "So let's try each kind by itself. That's allowed, because every term in the equation contains u exactly once, so if two motions obey it, their sum does too.",
    "First take a motion that doesn't change the volume anywhere, so ∇ · u = 0. Then the gradient of ∇ · u is zero as well, the first term disappears, and we're left with",
    "ρ ∂²u/∂t² = μ ∇²u",
    "Divide by ρ and compare this with sound and light, where the acceleration was the square of the speed times ∇². It's a wave equation, and the speed of the wave is √(μ/ρ)."),
  work("A movement that does not turn", ["Now take the other kind, with no curl, so that no little piece of the solid turns. This time the first term stays, but we can write it in a simpler form. We'll follow its x part."], [
    ["∂u_y/∂x is the same as ∂u_x/∂y", "The curl around z is the difference between these two slopes. If there's no curl they have to be equal, and the same goes for the other pairs."],
    ["∂/∂x (∂u_x/∂x) + ∂/∂x (∂u_y/∂y) + ∂/∂x (∂u_z/∂z)", "This is the x part of ∇(∇ · u), the slope along x of the three stretches."],
    ["∂/∂x (∂u_y/∂y) = ∂/∂y (∂u_y/∂x) = ∂/∂y (∂u_x/∂y)", "Swapping the order puts ∂u_y/∂x inside, and since there's no curl we can replace that with ∂u_x/∂y. What comes out is the curvature of u_x along y.", "Look at the middle term. First swap the order of the slopes, then use the fact that there's no curl. What does it become?"],
    ["∇(∇ · u) = ∇²u", "The first term already is a curvature of u_x, and the last one works like the middle one, with z in place of y. So all three curvatures of u_x are there, and together they're ∇²u_x. The y and z parts go the same way."],
    ["ρ ∂²u/∂t² = (λ + 2μ) ∇²u", "Now both terms of the equation have the same form, so their factors λ + μ and μ simply add."],
  ], "That's a wave equation again, but this wave travels at √((λ + 2μ)/ρ)."),
  read("Two kinds of wave",
    "So a solid that's alike in all directions carries exactly two kinds of wave. In the first, the material is squeezed and stretched along the direction the wave travels, like sound in air. In the second it shakes from side to side, like a rope, and its volume never changes. You can see it in the orange boxes: the squeeze makes them narrower and wider, while the shake only makes them lean. Air carries just the first kind, because it doesn't resist shear.",
    board.twoWaves,
    "speed of the squeeze = √((λ + 2μ)/ρ)",
    "speed of the shake = √(μ/ρ)",
    "The squeeze is always faster. Its stiffness λ + 2μ is the same as K + 4μ/3, and since K is never negative, that's always more than μ. When λ = μ, as in many rocks, the squeeze wins by a factor of √3, about 1.7. In steel, with 269 and 77 GPa and 7,850 kg in each cubic meter, the speeds are 5,900 and 3,100 m/s. We met both of them in the last lesson, one for a push through a big block and the other for a twist in a rod."),
  work("Going deeper: is there no third kind?", ["We tried two special kinds of motion. Could there be a third wave, with a speed of its own? This time, instead of splitting u, let's put two questions to the whole equation."], [
    ["Take the divergence of both sides: how does the volume change?", "∇ · u is the growth of the volume, so this gives us the law that changes of volume follow by themselves."],
    ["ρ ∂²(∇ · u)/∂t² = (λ + 2μ) ∇²(∇ · u)", "The divergence of a gradient is ∇², so the first term gives (λ + μ) ∇²(∇ · u). The second gives μ ∇²(∇ · u), because the order of the slopes doesn't matter, and the two add."],
    ["Take the curl of both sides: how do the pieces turn?", "Now we get the law for ∇ × u, which describes the turning."],
    ["ρ ∂²(∇ × u)/∂t² = μ ∇²(∇ × u)", "The curl of a gradient is always zero, so this time the first term is gone.", "What is the curl of a gradient?"],
    ["Neither of the two: no force, and no wave", "If the volume doesn't change anywhere, the first term is zero. If nothing turns either, ∇²u is the same as ∇(∇ · u), so the second term is zero too, and nothing accelerates."],
  ], "So whatever you do to a solid, every change of volume travels at one speed and every bit of turning at the other. There's no third wave."),
  read("At borders and at the surface",
    "All that was for the inside of a uniform solid. In a crystal there are three waves instead of two, because the two ways of shaking sideways aren't alike anymore, and all the speeds depend on direction. And when a wave crosses from one rock into another, the two kinds get mixed. A squeeze that hits the border at a slant also pushes it sideways, and that sends out shakes.",
    "At a free surface there's one more wave, which Lord Rayleigh worked out in 1885. It runs along the ground and dies out below it, and each bit of ground goes around in an ellipse, like the blue ones in the drawing. It's a squeeze and a shake traveling together. Either one alone would leave a stress on the surface, where there's nothing to push back, but together their stresses cancel. In most rock this wave is about 8 percent slower than the shake.",
    board.alongTheGround,
    "When an earthquake is far away, this is often the wave that shakes you the hardest. A wave that goes down into the Earth spreads out in all directions, so ten times farther away its energy is spread over 100 times the area. The surface wave only spreads out in a circle along the ground, and at ten times the distance that circle is just 10 times as long."),
  ask("Why can sideways waves run through rock but not through water?", 1, [
    ["Water isn't as dense as rock is", "Water carries squeezes perfectly well, at 1,500 m/s. And mercury is denser than any rock, yet it doesn't carry sideways waves either."],
    ["Water doesn't spring back when it's sheared", "Right. For water μ is zero, so √(μ/ρ) is zero too. When one layer moves sideways, nothing pulls the next one along except a little friction."],
    ["Waves in water only exist at the surface", "Those are a different kind of wave, made by gravity. Deep in the water there's still sound, and that's a squeeze."],
  ]),
  read("Listening to the Earth",
    "An earthquake is like a hammer blow to the whole planet, and it sends out both kinds of wave. Geologists call the squeezes P waves, for primary, because they arrive first, and the shakes S waves, for secondary.",
    "They start out together, but the S waves fall farther and farther behind, so the delay tells you how far away the earthquake was. If P waves travel at 6 km/s and S waves at 3.5 km/s, every kilometer adds 1/3.5 − 1/6 = 0.12 seconds. A delay of 25 seconds then means 210 km.",
    board.threeCircles,
    "A single station only learns the distance, which puts the earthquake somewhere on a circle, like the orange one around A. With three stations, there's only one place where all three circles meet. And since the P wave usually does little damage, the delay can even serve as a short warning."),
  graph("When will it shake?", "Choose how fast the squeeze travels and what Poisson's ratio the rock has. Then pick a distance and read off when each wave arrives.", "quakeclock", "The gap between the two lines grows steadily with distance. For σ = 0.25 the shake is 1.7 times slower, and each second of delay means about 8 km. Raise σ and the shake gets slower still, which is how rock that's partly melted or full of water gives itself away. For distances far beyond 500 km these straight lines won't do anymore, because the paths of the waves curve."),
  number("In some rock, squeeze waves go 6 km/s and shakes 3 km/s. The earthquake was 90 km away. How many seconds pass between the two arrivals?", 15, "s", "How long does each kind of wave take to cover the 90 km? The question asks how much later the slow one arrives.", "The shakes need 90/3 = 30 s and the squeeze waves 90/6 = 15 s, so the shakes arrive 30 − 15 = 15 s later."),
  read("Waves that bend",
    "Why do the paths curve? Rock under pressure gets stiffer faster than it gets denser, and the speed is the square root of stiffness over density. So the deeper a wave goes, the faster it travels.",
    "Think of a row of people marching side by side, like the gold rows in the drawing, where the people at the lower end walk faster. Bit by bit the row swings around until it's heading up again. In the same way, earthquake waves dive into the Earth, curve around, and come back up far away.",
    board.rowsThatTurn,
    "So if you time their arrival at stations all over the globe, you can work out the speed at every depth. It works like a medical scan, with earthquakes instead of X-rays."),
  read("A shadow in the middle",
    "The scan turns up something surprising. Farther than about 11,500 km from an earthquake, along the thick line in the drawing, the direct S waves never arrive. Something in the middle of the Earth stops them, and we know that sideways waves can't get through a liquid. So the Earth has a liquid core. We even know its size, because the waves that just miss it mark the edge of the shadow, and that puts the top of the core 2,900 km down.",
    board.farSide,
    "In 1936 Inge Lehmann noticed weak P waves arriving where there shouldn't have been any. They must have bounced off something even deeper, an inner core. Is that liquid too?",
    "The answer came from the largest earthquakes, which make the whole Earth ring like a bell for weeks. The notes of a bell depend on what it's made of all the way through, and so do the Earth's. Its slow notes, measured around 1970, only fit if the inner core is solid. So we know what's down there, even though nobody has ever gone to look."),
  ask("How do we know that part of the Earth's core is liquid?", 2, [["Volcanoes bring some of it up to us", "Lava comes from much closer to the surface."], ["Someone drilled a hole all the way down", "The deepest hole is 12 km, and the core begins at 2,900 km."], ["Sideways waves don't pass through it", "Right. A liquid doesn't spring back when it's sheared, so it can't carry them."]]),
  read("Seeing the stress",
    "Newton's law for a solid is just as useful when nothing moves. Then the acceleration is zero, and the forces on every tiny cube have to balance. So the same equation, with zero on the left, tells you the stress inside anything that carries a load, such as our hook, a dam or a gear.",
    "It's easy to write down and very hard to solve, because the answer has to fit the whole shape of the object at once. Only a few simple shapes can be done on paper. Today a computer cuts the object into a million small pieces and solves for all of them together. Before there were computers, people found a way to make the stress visible."),
  work("Stripes in clear plastic", ["Many clear plastics do something odd to light when they're under stress: they slow it down by different amounts, depending on whether it's polarized along the pull or across it. So you cut a flat model of your part out of clear plastic, load it, and put it between two polarizing filters, with the second one turned to block everything the first lets through. The orange arrows show the polarization of the light. What do you see?", board.stripes], [
    ["Where there is no stress: dark", "The light comes out of the plastic the way it went in, so the second filter blocks it.", point("left", "+left.rest")],
    ["Where there is stress: light", "We can think of the light as two parts, one polarized along the purple pull and one across it. One of them falls behind the other, so together they no longer make the original polarization, and some light gets through the second filter. The exception is a pull that lines up with one of the filters, because then there's only one part. If you turn both filters together, that spot lights up too.", point("+right")],
    ["One whole wave behind: dark again", "Now the two parts are back in step, as if nothing had happened, so the second filter blocks them again. The delay really depends on the difference between the pull in one direction and the pull across it.", "More stress means more delay. What if one part has fallen behind by exactly one wavelength?", point("left")],
    ["White light: colored stripes", "Each color has its own wavelength, so each one goes dark at a different stress, and you see the colors that are left."],
  ], "So the loaded model lights up in colored stripes, and from each stripe to the next the delay has grown by one more wavelength. Where the stripes are crowded, the stress is changing quickly."),
  read("Where stress crowds",
    "You can try this at home with a clear plastic ruler. The light from most computer screens is already polarized, so the screen is your first filter, and a pair of polarizing sunglasses is the second.",
    "The models show something that matters to anyone who builds things: stress crowds around holes and sharp inner corners. A hole can't carry any pull, so the pull that would have gone through it has to go around, through the material right beside it. You can follow it along the blue lines.",
    board.aroundHole,
    "A small round hole in a stretched plate is one of the few cases that can be solved on paper, and at its edge the stress is three times as high as elsewhere. Sharp corners are even worse, which is why airplane windows have round ones."),
  read("Going too far",
    "Up to now our solids have always sprung back. If you pull harder, at some point they don't, and what happens then depends on the material. Let's start with metals.",
    "In a metal, layers of atoms begin to slip over each other. They get help from dislocations, the faults we met in the lesson on crystals, which travel through the metal like a wrinkle through a carpet.",
    board.slantedLayers,
    "But slipping takes shear, and you're pulling straight. Where does the shear come from? We've seen that a straight pull always hides one, and that it's strongest on planes tilted at 45 degrees. So those are the planes that slip first, as on the right. If you stretch a single crystal, you can see it happen, because the slipping leaves fine steps on its surface."),
  read("What stays and what comes back",
    "Once the metal has slipped, it's longer for good. When you let go, the elastic part of the stretch comes back and the slipped part stays. The drawing shows why. A layer that has moved only a little gets pulled back by its old neighbors. But if it has slipped by a whole row, it fits its new neighbors just as well as it fit the old ones, so nothing pulls it home. That's how a flat sheet can be pressed into a car body.",
    board.wholeRow,
    "As the layers slip, the dislocations get tangled up, and that makes the metal harder. The next time you load it, it holds until you reach the greatest stress it has felt so far.",
    "If you keep on pulling, the bar eventually gets a narrow neck at some thin spot. The same force now acts on a smaller area there, so the stress goes up. At first the hardening makes up for that. When it no longer can, the neck gets thinner and thinner until the bar breaks."),
  graph("Pull and let go", "Pull a steel bar and then let it go. Start with a tiny greatest stretch, and raise it.", "pullcurve", "Below about 0.1% the bar comes back along the same line and nothing stays. Beyond the bend it comes back along a new line. The new line is just as steep, because the springs between the atoms haven't changed, but it ends to the right of zero, and that's the stretch that stays. If you pull again, the bar follows the second line up to where you left off, so it has become stronger."),
  work("Going deeper: read the curve with numbers", ["Let's use the settings the graph starts with: a greatest stretch of 0.6%, slipping from 250 N on each square mm, and 100 N more for each percent after that. How much of the stretch stays?", board.pulledBar], [
    ["250/2,000 = 0.125%", "The first line climbs 2,000 N for each percent, which is just steel's Y of 200 GPa in other units. So at this stretch the bar reaches 250 N and starts to slip.", point("first line", "+bend")],
    ["250 + 100 × 0.475 = 297.5 N", "There's another 0.475% to go, and each percent now takes only 100 N more. This is the greatest pull the bar feels.", point("+slipping", "+top")],
    ["297.5/2,000 = 0.149% comes back", "The springs between the atoms are the same as before, so we divide by the same 2,000 N for each percent.", "When you let go, the line falls as steeply as it first rose. How far does it go back before the pull is zero?", point("+way back", "+comes back")],
    ["0.6 − 0.149 = 0.451% stays", "The rest came from slipping, and nothing pulls that back.", point("+stays")],
  ], "If you pull it once more, it now holds up to 297.5 N instead of 250."),
  read("Glass and cracks",
    "Glass has no neat layers that could slip, so it stays elastic until it breaks, all at once. How strong should it be? A bond lets go when it's stretched by something like a tenth, so glass ought to hold about a tenth of its Y, or 7 billion newtons per square meter. A window pane breaks at about a hundredth of that. Why?",
    "Because of scratches. A crack can't carry any pull across it, so the pull has to go around it, just as it went around the hole, and it crowds together at the tip. If the crack has the depth a and its tip has the radius r, the stress there is higher by a factor of about",
    "2 √(a/r)",
    board.crackTip,
    "This comes from the balance equation, solved for a hole shaped like an ellipse, which is another case that can be done on paper. The full answer is 1 + 2 √(a/r), where a is half the length of the hole, and a crack that starts at the surface acts like half of such a hole. For a round hole a and r are equal, and you get the 3 we had before. For a sharp crack the root is so large that the 1 hardly matters."),
  number("A scratch in a glass pane is 1.6 micrometers deep, and its tip has a radius of 1 nanometer. How many times higher is the stress at the tip? Use 2 √(a/r).", 80, "times", "1.6 micrometers is 1,600 nanometers.", "2 × √1,600 = 2 × 40 = 80. So a scratch too small to see makes the pane 80 times weaker. That's also why you scratch glass where you want it to break. And in safety glass the surface has been cooled quickly, which leaves it squeezed and holds the cracks shut."),
  read("Threads of glass",
    "Around 1920 Alan Griffith put this explanation to the test. He drew fresh glass fibers so thin that they had no room for deep cracks, and the thinnest held about 20 times as much stress as a thick rod of the same glass.",
    "He also explained why a crack suddenly runs. To grow, it has to tear bonds, and that costs energy. The energy comes from the strain, because the glass beside an open crack goes slack, like the blue triangle in the drawing, and gives back what was stored in it. A crack twice as long costs twice as much. But its slack triangle is twice as wide and twice as deep, so four of the small ones fit into it, and it sets free four times as much.",
    board.slack,
    "So a short crack can't afford to grow, but a long one can. Once it passes a certain length, it pays for itself with energy to spare, and it races through the glass at more than a kilometer a second."),
  work("Going deeper: when does a crack run?", ["Let's try it with easy numbers. Say that every millimeter of crack costs 10 units of energy, and that a crack sets free the square of its length: 1 unit at 1 mm, 4 units at 2 mm, and so on. In the drawing, each bar shows what one more millimeter sets free, and the line shows what it costs.", board.nextStep], [
    ["3 mm: cost 30, set free 3 × 3 = 9", "The first three bars add up to 1 + 3 + 5 = 9, far less than the crack has cost.", point("bar0", "bar1", "bar2")],
    ["From 3 to 4 mm: costs 10, sets free 16 − 9 = 7", "The fourth bar doesn't reach the line. The crack would need extra energy to grow, so it stays as it is.", point("bar3", "level")],
    ["From 5 to 6 mm: costs 10, sets free 36 − 25 = 11", "Now the step sets free more than it costs.", "What about a crack of 5 mm? What does one more millimeter set free?", point("+bar5", "level")],
    ["The next steps set free 13, 15, 17, …", "Each of them still costs only 10, so nothing stops the crack anymore.", point("+bar6", "+bar7", "+bar8", "level")],
  ], "If you pull harder, the same crack sets free more energy, so an even shorter one will run."),
  read("Dents and tired metal",
    "Metals are much harder to crack. Where the stress crowds at the tip of a crack, the metal gives way and the tip becomes blunt. That makes r larger and brings the stress down, so a can gets a dent where a glass would shatter.",
    "But a metal can still fail slowly. Load it a little, a million times over, and a crack may creep forward by a hair each time. This is called fatigue, and it has broken axles, bridges and airplanes that were strong enough for any single load."),
  read("Solids that take their time",
    "Roll some silicone putty into a ball, and it bounces. Leave the ball on the table, and an hour later it's a puddle. So is it a solid or a liquid? It depends on how long you wait. Its molecules are long tangled chains, and during a quick bounce they don't have time to slide past each other. In an hour they do.",
    "Many materials are a bit like that. When you load a piece of plastic, part of the stretch comes right away. Another part creeps in slowly, and creeps back out after you let go. A third part is true flow and never comes back.",
    board.springInHoney,
    "The slow part behaves like a spring side by side with a pot of honey, where the stress has to move both at once. The spring resists with μ times the shear. The honey doesn't care how far you've stirred it, only how fast, so it resists with η times the rate at which the shear is changing. The stress is the sum of the two. The number η (eta) is called the viscosity, and it's large for thick, sticky liquids."),
  work("How long does it take?", ["Put a steady stress of 100 Pa on a material like that, with μ = 1,000 Pa and η = 5,000 Pa·s. How does the shear grow?", board.settles], [
    ["At the start: 100/5,000 = 0.02 each second", "Nothing is sheared yet, so the spring isn't pulling back. The honey takes the whole stress, and that sets the speed.", point("first speed")],
    ["In the end: 100/1,000 = 0.1", "Once nothing is changing anymore, the honey doesn't resist at all. The spring takes the whole stress, and that sets how far it goes.", point("+end")],
    ["0.1/0.02 = 5 s", "At its first speed it would get there in 5 seconds. Really it slows down as it goes, so after 5 s it has covered 63% of the distance, and after 15 s 95%.", "It starts at 0.02 each second and has to reach 0.1. How long would that take at a steady speed?", point("first speed", "+arrives", "+after 5 s", "+after 15 s")],
    ["(S/μ) ÷ (S/η) = η/μ", "This is the same division with letters. The stress S cancels, so it takes just as long whether you push hard or gently."],
  ], "So the spring decides how far the material goes, and the honey decides how long that takes, which is about η/μ seconds."),
  graph("Pull for twenty seconds", "Pull a piece of soft plastic with a steady force for 20 seconds, and then let go. You can choose how much of it is quick spring, slow spring and flow.", "puttycreep", "The quick spring jumps up and down with the force. The slow spring rounds off the curve and brings it back later. Only the flow leaves something behind for good. With nothing but flow you have honey, and with nothing but the quick spring you have steel. Real plastics don't have just one delay. They have a whole range of them, from millionths of a second to years."),
  ask("You press a dent into a foam mattress and take your hand away. The dent fills up over half a minute. What did you see?", 0, [
    ["A spring with a delay", "Right. All of it comes back, so it's elastic, but the material resists quick changes the way honey does."],
    ["Flow, as in a liquid", "If the foam had flowed, it wouldn't come back, and the dent would stay."],
    ["Slipping layers, as in a bent spoon", "A bent spoon stays bent, however long you wait."],
  ]),
  read("Heat makes it all go faster",
    "All of this speeds up when it gets hot, because molecules that shake harder slip past each other more often. That's why hot glass can be blown like a bubble. Cold glass is so stiff that the panes in old church windows haven't flowed at all, whatever you may have heard. They're thicker at one edge because they were made that way.",
    "Even metals creep when they're hot. Much of the creeping happens where grains meet, so the blades in a jet engine are often made as single crystals, which have no such borders."),
  read("Atoms on springs",
    "Now for the question we've been heading toward. So far we've used stiffnesses that somebody had to measure. Where do they come from? Can we work out how stiff a solid is from its atoms? Let's try it with salt, where sodium and chlorine ions take turns at the corners of small cubes with side a, 0.28 nanometers.",
    "Imagine tiny springs between the ions. The blue ones, with stiffness k₁, connect nearest neighbors along the edges. The orange ones, with stiffness k₂, run along the diagonals of the faces and connect the next nearest. The stiffness tells you how many newtons a spring pulls for each meter you stretch it.",
    board.salt,
    "Here's the plan. We strain the crystal a little, work out how much longer each spring gets and how hard it pulls, and then count the springs that go through each square meter of a cut. Their combined pull is the stress."),
  work("Stretch it along an edge", ["First stretch the crystal along x by the strain e, with the sides held, and imagine a cut across x. Which springs go through the cut? The drawing shows one ion on the left of it, and the ones on the right that hold on to it.", board.stretchedSalt], [
    ["Edge spring: k₁ a e on each area a², so the stress is k₁ e/a", "An edge spring along x has the length a, so it gets longer by a e. Each ion behind the cut has the area a² to itself and sends one edge spring through it.", point("edge")],
    ["Diagonal spring: longer by only a e/√2", "The far end of this spring moves by a e along x as well. But the spring lies at 45 degrees, and only the part of the motion along the spring makes it longer. That part is cos 45°, or 1/√2.", point("upper", "moved", "+part")],
    ["Its pull along x: k₂ × a e/√2 × 1/√2 = ½ k₂ a e", "The pull is slanted too, so again only 1/√2 of it counts, the green part of the large arrow on the left. Together the two factors make one half.", "The spring pulls along its own slanted line. How much of that is along x?", point("diagonals", "+pull", "+along x")],
    ["Four of them: 2 k₂ a e, so the stress is 2 k₂ e/a", "Each ion sends four diagonal springs through the cut. Two of them lean up and down in the drawing, and the other two lean out of the board and into it.", point("diagonals")],
    ["C_xxxx = (k₁ + 2 k₂)/a", "We add the two stresses and divide by the strain e.", point("edge", "diagonals")],
  ]),
  read("Now shear it",
    "Next we shear the crystal, by sliding every layer along x by θ times its height. What do the edge springs do now? The upright ones, blue in the drawing, lean over, but they hardly get any longer. With θ = 0.01, the length goes from 1 to √(1 + 0.0001) = 1.00005. So the slide is one part in 100, while the stretch is only one part in 20,000. The other edges don't change at all.",
    board.leaningEdges,
    "So k₁ doesn't help against shear. If anything in the crystal resists, it has to be the diagonals."),
  ask("Imagine a crystal with springs along the cube edges only, and no diagonals. You push its top face gently sideways. What happens?", 1, [
    ["It resists as well as before, since the edge springs are the strongest", "They're strong against stretching. But when the cubes lean over a little, the edges only turn. They don't get longer, so they don't pull back."],
    ["It leans over with no resistance at all", "Right. It's like a square frame with loose joints. Put in a diagonal bar and the frame holds firm, which is why scaffolds and cranes are full of diagonals."],
    ["It breaks at the top layer", "Nothing is stretched, so nothing breaks. All the layers lean over together."],
  ]),
  work("Only the diagonals resist", ["This time imagine a level cut, and look at the springs that connect the layer below it to the layer above, after the upper layer has slid by a θ.", board.slidLayer], [
    ["The diagonal that leans forward: longer by a θ/√2", "As before, only 1/√2 of the slide lies along the spring. The spring gets longer, so it pulls the upper layer back.", point("forward", "+pulls")],
    ["The one that leans backward: shorter by a θ/√2", "Its upper end has come closer, so it's squeezed, and it pushes the upper layer back just as hard.", "What about the diagonal that leans the other way? Does it work against the first one or with it?", point("backward", "+pushes")],
    ["Along x each gives ½ k₂ a θ, together k₂ a θ", "The factor 1/√2 comes in twice, just as it did for the stretch. The diagonals that lean to the front and to the back only turn, like the edges, so they don't count.", point("pulls", "pushes")],
    ["C_xyxy = k₂/a", "We divide by the area a² to get the stress, and then by the angle θ."],
  ]),
  read("The same springs, twice",
    "One stiffness is still missing. When you stretch the crystal along x, how hard do its sides pull inward? Look at the level cut again. The upright edges have kept their length, so they do nothing. But the two slanted diagonals have each gotten longer by a e/√2, and at 45 degrees they pull just as hard along y as along x, with ½ k₂ a e each. In the drawing, their pulls to the left and to the right cancel, and together they pull the lower ion straight up. Two of them on each area a² make the stress k₂ e/a.",
    board.sidePull,
    "So the springs that resist shear are the same ones that pull the sides in when you stretch the crystal, and the two stiffnesses come out equal:",
    "C_xyxy = C_xxyy = k₂/a",
    "That's a prediction, and we made it without putting in a single number. For salt, two of the three stiffnesses must be the same."),
  read("Does it come out right?",
    "Here are the measured values, in GPa. For salt, NaCl, C_xxxx = 49, C_xxyy = 12.6 and C_xyxy = 12.7. For its cousin KCl they're 40, 6.6 and 6.3. In both crystals the last two really are almost equal.",
    "So springs are a good picture of salt, and we can turn the formulas around to find out how strong they are. From C_xxyy = k₂/a we get k₂ = a C_xxyy. Put that into C_xxxx = (k₁ + 2 k₂)/a, and you have k₁ as well."),
  number("How stiff is one atomic spring? From the two formulas, k₁ = a (C_xxxx − 2 C_xxyy). For salt take a = 2.8 × 10⁻¹⁰ m, C_xxxx = 4.9 × 10¹⁰ and C_xxyy = 1.25 × 10¹⁰ N/m². Find k₁ in newtons per meter.", 6.72, "N/m", "Start with the parentheses: 4.9 − 2 × 1.25 = 2.4, times 10¹⁰.", "2.8 × 10⁻¹⁰ × 2.4 × 10¹⁰ = 6.7 N/m. That's a soft spring, much weaker than the one in a ballpoint pen. A solid isn't stiff because its springs are strong. It's stiff because there are so many of them, more than 10¹⁹ pulling side by side in each square meter."),
  read("Add up the whole crystal",
    "The springs were only a picture, and we still had to measure how strong they are. Can we do better? What really holds salt together is the electric force between its charged ions, and we know that force exactly. It reaches far, though, so it isn't enough to look at the neighbors. We have to add up every pair of ions in the crystal.",
    "That's easier to do with energy than with forces. Shear a cubic meter by a small angle θ. Its top moves by θ while the stress grows steadily from 0 to C_xyxy θ, so the energy stored in it is ½ C_xyxy θ². If we can find that energy from the charges, whatever stands in front of θ² will tell us the stiffness."),
  work("One pair of ions", ["Take two ions that are x, y and z apart, with z pointing straight out of the board. Their distance is r, with r² = x² + y² + z², and their energy is e²/r, with a plus sign if their charges are alike and a minus sign if they're opposite. From here on e isn't a strain anymore. We write e² for the square of the electron's charge, with the electric constant 1/(4πε₀) already in it. What does the shear do to 1/r?", board.pairOfIons], [
    ["r² grows by s = 2 θ x y + θ² y²", "The shear slides the higher ion sideways by θ y, so x becomes x + θ y. When we square that, we get x² plus these two new terms, and we'll call them s.", point("x", "y", "+slide")],
    ["1/√(1 + s) ≈ 1 − s/2 + 3 s²/8", "To keep it simple, start with r = 1. The energy we're looking for goes as θ², so we can't stop at the s term. To check the formula, square the right side, which gives 1 − s + s² if we drop s³ and beyond. Multiply that by 1 + s and you're back at 1, again up to s³, just as you should be. For s = 0.01 the formula gives 0.9950375, and 1/√1.01 is 0.9950372."],
    ["1/r changes by −s/(2 r³) + 3 s²/(8 r⁵)", "For any other r we take r² out of the root, because r² + s is r² × (1 + s/r²). That puts s/r² in place of s, and 1/r in front of everything."],
    ["−s/(2 r³) = −θ x y/r³ − θ² y²/(2 r³)", "Now we put in our s, which has two pieces."],
    ["3 s²/(8 r⁵) = 3 θ² x² y²/(2 r⁵)", "s² is 4 θ² x² y² plus terms with θ³ and θ⁴. Those are far smaller, so we can drop them.", "Now square s. Which part of it do we need, if we keep everything up to θ²?"],
  ], "So the shear changes 1/r in three pieces: −θ x y/r³, then −θ² y²/(2 r³), and then 3 θ² x² y²/(2 r⁵). Each one gets multiplied by e², with its plus or minus sign."),
  read("Two of them cancel",
    "Now add up those pieces for all the ions around one of them. The first piece cancels right away, because for every ion at x there's another one at −x, with the same charge and at the same distance.",
    "The second piece is canceled by something we haven't counted yet. Ions that touch push each other apart, or the crystal would collapse. When the upright edges lean over, they do get a tiny bit longer, by the fraction θ²/2, which is the 0.00005 we saw for θ = 0.01. So the push gets to move these ions apart, and that releases energy. In a crystal at rest the push exactly balances the electric pull, and because of that, the energy it releases is exactly what the second piece costs.",
    "That leaves only the third piece."),
  work("Going deeper: why it cancels exactly", ["Let M be the sum of ± e²/r over all the ions around one. It's negative, because the nearest ones have the opposite charge. And let F be the push between two ions that touch, a distance a apart. We want to compare the second piece with the energy that the push releases."], [
    ["The sum of ± e² y²/r³ is M/3", "In a cube x, y and z are alike, so the same sum with x² or z² comes out the same. All three together have r² on top, and r²/r³ is 1/r, which makes M. So each of them is a third of M."],
    ["Second piece: −θ²/2 × M/3 = −θ² M/6", "This is what the second piece adds up to. Since M is negative, the energy goes up."],
    ["Widen the whole crystal by a tiny fraction δ: −M δ − 6 F a δ = 0", "All distances grow by the fraction δ, so M gets smaller by that fraction. Each of the 6 touching neighbors moves away by a δ, and the push does the work F a δ on it. For a crystal at rest, a tiny change like this costs no energy, so the two make zero."],
    ["F a = −M/6", "We divide by 6 δ, and now we know how strong the push has to be."],
    ["The push gives back 2 × F × a θ²/2 = −θ² M/6", "In the shear two upright edges get longer, one above the ion and one below it. The energy is force times distance for each, and then we put in our F a.", "Two edges get longer by a θ²/2 each, and the push F drives them. How much energy does that set free?"],
  ], "The charges cost −θ² M/6, and the push gives back exactly as much. So nothing is left of the second piece, however strong the charges are."),
  work("Count the energy", ["Each pair now adds just ± 3 e² θ² x² y²/(2 r⁵) to the energy, and all that's left is to count the pairs."], [
    ["For each ion: ½ × the sum of ± 3 e² θ² x² y²/(2 r⁵)", "We add up over all the ions around it. The ½ is there because every pair would otherwise be counted twice, once for each of its ions."],
    ["x² y²/r⁵ = n₁² n₂²/n⁵ × 1/a", "We measure all distances in steps of a, so that x = n₁ a, y = n₂ a and r = n a. That gives four factors of a on top and five on the bottom."],
    ["For each cubic meter: divide by a³", "Each ion takes up a small cube a³, so a cubic meter holds 1/a³ of them. With the 1/a from before, that makes 1/a⁴."],
    ["½ C_xyxy θ² = ½ (e²/a⁴) θ² × (3/2) × the sum of ± n₁² n₂²/n⁵", "On the left is the energy we wrote down at the beginning, and on the right is what the charges give.", "This must be the energy that a sheared cubic meter stores. What was that?"],
    ["C_xyxy = (e²/a⁴) × (3/2) × the sum of ± n₁² n₂²/n⁵ over all ions around one", "The ½ and the θ² appear on both sides, so they cancel."],
  ], "The charge and the spacing stand in front, and that's all we need to know about salt. The rest is a sum of plain numbers, pure geometry."),
  read("Do the sum",
    "Let's work our way outward from one ion. The six nearest ones sit at places like (1, 0, 0), at the centers of the faces of the cube in the drawing. They give nothing, because for them n₁ or n₂ is zero. Those are the edges that only turn.",
    board.cubeOfIons,
    "Next come twelve ions with the same charge as ours. Only four of them count, the orange ones in the plane of x and y, at (1, 1, 0) and so on. For them n₁² n₂² is 1 and n is √2, and (√2)⁵ is 5.66, so they give 3/2 × 4/(√2)⁵ = 1.06.",
    "Then come the eight blue ones at the corners, at places like (1, 1, 1), with the opposite charge. They have n = √3, and (√3)⁵ is 15.6, so they give 3/2 × 8/(√3)⁵ = 0.77, with a minus sign.",
    "It goes on like that, plus and minus, farther and farther out. If you add the ions in the right order, in cubes that hold as much plus as minus, the sum settles down quickly. A computer does it in a moment, and the result is",
    "C_xyxy = 0.348 e²/a⁴"),
  work("Going deeper: does it settle down?", ["Why does the order matter? Let's watch the sum grow, first in balls and then in cubes."], [
    ["By distance: 1.06, then 0.29, −0.57, 0.66, …", "If we add the ions in order of their distance, the sum just jumps around. A ball of ions nearly always has some charge left over, and the effect of that charge reaches far."],
    ["Go outward in cubes, and count the ions on the rim in part", "The surface of the cube cuts through its outer ions, so an ion on a face counts as ½, one on an edge as ¼, and one at a corner as ⅛. That makes every cube neutral, and then what lies outside it hardly matters."],
    ["First cube: 1.06/4 − 0.77/8 = 0.169", "The four like ions sit on edges of this cube, and the eight unlike ones sit at its corners.", "Take the first cube, one step in each direction. What fraction of the four ions do we count, and what fraction of the eight?"],
    ["The next cubes: 0.358, 0.3476, 0.3476, 0.3478, 0.3477", "Now the sum settles down after a few steps."],
  ]),
  number("Now put in the numbers for salt: e² = 2.31 × 10⁻²⁸ J·m and a = 2.82 × 10⁻¹⁰ m. What is C_xyxy = 0.348 e²/a⁴, in GPa (10⁹ N/m²)?", 12.7, "GPa", "Square a, and then square the result. That gives a⁴ = 6.32 × 10⁻³⁹.", "0.348 × 2.31 × 10⁻²⁸ ÷ (6.32 × 10⁻³⁹) = 1.27 × 10¹⁰, or 12.7 GPa, and that's just what people measure. We didn't fit anything. The charge of the electron, the distance between the ions and some geometry tell you how hard it is to shear a grain of salt. That it agrees so perfectly is partly luck, though. For KCl, with a = 3.15 × 10⁻¹⁰ m, the same formula gives 8.2 and the measured value is 6.3, because the weaker forces we left out matter more there."),
  read("Where it fails",
    "Try the same thing with a metal, and it doesn't work at all. In copper C_xxyy is 121 and C_xyxy only 75, so even the prediction that they're equal is wrong. That prediction rests on two things: forces that act straight from ion to ion, and a crystal that looks the same from each ion in opposite directions. Copper has the second but not the first.",
    "In a metal, the free electrons act like a glue that all the ions share. The glue resists a change of volume, but it doesn't care much about shape. Stretch the metal along x, and its volume grows. The glue answers equally in all directions, so it adds the same amount to C_xxxx and to C_xxyy. Shear the metal, and its volume stays the same, so C_xyxy gets nothing extra. That's why C_xxyy is the larger of the two.",
    "To calculate the stiffness of a metal you need quantum mechanics and a large computer. A real piece of steel also has grains and foreign atoms in it, and those make it harder still. So for steel we still go to the lab and measure."),
  ask("You measure a new cubic crystal and find C_xxyy = 100 and C_xyxy = 40. What does that tell you?", 2, [
    ["Your measurement is wrong, since the two must be equal", "They only have to be equal if the atoms act on each other along the lines between them, as in salt. Many crystals don't work like that."],
    ["It has no springs between its atoms that could hold it together", "It's stiff, so something is holding the atoms in place. It just isn't a simple force between pairs."],
    ["It isn't held by simple forces between pairs, and may be a metal", "Right. In metals the shared electrons resist a change of volume but hardly resist shear, so C_xxyy is usually larger."],
  ]),
], [
  "Strain tells you how the displacement in a solid changes from place to place, with the turning taken out.",
  "Stress and strain are both tables, connected by up to 21 numbers. A cubic crystal needs 3, and glass or ordinary steel only 2.",
  "Solids carry squeezes at √((λ + 2μ)/ρ) and slower sideways shakes at √(μ/ρ).",
  "Earthquake waves show us that the Earth has a liquid core with a solid one inside it.",
  "Beyond its limit a metal slips and stays bent. Glass cracks instead, because stress crowds at the tip of a scratch.",
  "Some solids spring back late, and some slowly flow, so whether they seem solid depends on how long you wait.",
  "Stiffness comes from the forces between atoms. For salt you can work it out from the electron's charge, but for metals it's hard.",
  "If you take away the stiffness against shear, so that μ = 0, a solid becomes a liquid. That's where the next lesson begins.",
]);

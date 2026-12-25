import type { Of, Part, Sketch, Tone } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

// The drawings of this lesson, computed from steps, angles and layers.
type Place = [number, number];
type Space = [number, number, number];
const RAD = Math.PI / 180;
const count = (n: number) => Array.from({ length: n }, (_, i) => i);
const polar = (r: number, degrees: number, [x, y]: Place = [0, 0]): Place => [x + r * Math.cos(degrees * RAD), y + r * Math.sin(degrees * RAD)];
const mix = (parts: [number, Space][]): Space => [0, 1, 2].map((i) => parts.reduce((sum, [k, v]) => sum + k * v[i], 0)) as Space;
const atom = (at: Place | Space, tone: Tone, name: string, size = 1.9): Part => ({ dot: at, tone, size, name });

/** One sodium with its six chlorines, in a piece of salt with three atoms along each edge. */
const salt: Of<"free"> = ((): Of<"free"> => {
  const all = [1, 0, -1].flatMap((y) => [-1, 0, 1].flatMap((x) => [-1, 0, 1].map((z): Space => [x, y, z]))), far = ([x, y, z]: Space) => Math.abs(x) + Math.abs(y) + Math.abs(z);
  return { kind: "free", shows: "A block of salt, three atoms along each edge, sodium and chlorine in turn. The sodium in the middle has six chlorines around it, all equally near: left and right, in front and behind, above and below", view: { turn: 24, lift: 17 }, parts: [
    ...[-1, 0, 1].flatMap((a) => [-1, 0, 1].flatMap((b): Part[] => [[[-1, a, b], [1, a, b]], [[a, -1, b], [a, 1, b]], [[a, b, -1], [a, b, 1]]].map((ends): Part => ({ line: ends as Space[], tone: "quiet", weight: "thin", name: "rows" })))),
    ...all.filter((at) => far(at) > 1).map((at) => atom(at, far(at) % 2 ? "green" : "gold", "others", 1.5)),
    ...([[0, 1, 0], [-1, 0, 0], [1, 0, 0], [0, 0, -1], [0, 0, 1], [0, -1, 0]] as Space[]).flatMap((at): Part[] => [{ line: [[0, 0, 0], at], tone: "orange", weight: "thick", name: "neighbors" }, atom(at, "green", "chlorine", 3)]), atom([0, 0, 0], "gold", "sodium", 3),
    { text: "sodium", at: [2.15, 0, 0.75], tone: "gold", name: "sodium" }, { text: "chlorine", at: [2.15, 0, 1.2], tone: "green", name: "chlorine" },
  ] };
})();

/** Two atoms whose electrons lean to the same side at the same moment. */
const sloshing = (to: 1 | -1): Of<"free"> => ({ kind: "free", shows: `Two atoms side by side. In both the electrons are a little more on the ${to > 0 ? "right" : "left"}, so a plus side faces a minus side, and the atoms pull at each other`, parts: [0, 3].flatMap((x): Part[] => [
  { circle: [x, 0], r: 1, tone: "quiet", weight: "thin", name: "atoms" }, { circle: [x + 0.27 * to, 0], r: 0.73, fill: true, tone: "blue", weight: "none", name: "electrons" }, { dot: [x - 0.72 * to, 0], sign: "+", size: 0.8, name: "plus" }, { dot: [x + 0.5 * to, 0], sign: "−", size: 0.8, name: "minus" },
  { arrow: [[x ? 2.3 : 0.7, -1.4], [x ? 1.6 : 1.4, -1.4]], tone: "orange", name: "pull" },
]) });

/** A ring of six water molecules. Each lends one hydrogen to the next. */
const iceRing: Of<"free"> = ((): Of<"free"> => {
  const O = count(6).map((i) => polar(2.3, 90 - 60 * i)), next = (i: number) => O[(i + 1) % 6], along = (i: number, t: number): Place => [O[i][0] + (next(i)[0] - O[i][0]) * t, O[i][1] + (next(i)[1] - O[i][1]) * t];
  return { kind: "free", shows: "Six water molecules in a ring with six corners. Each points one of its hydrogens to the oxygen of the next, over a gap, and the other one outward", parts: [
    ...O.flatMap((at, i): Part[] => [{ line: [along(i, 0.38), next(i)], dash: true, tone: "purple", name: "hydrogen bonds" }]),
    ...O.flatMap((at, i): Part[] => [{ line: [at, along(i, 0.38)], weight: "thick", name: "molecules" }, { line: [at, polar(3.17, 90 - 60 * i)], weight: "thick", name: "molecules" }, atom(along(i, 0.38), "gold", "hydrogen", 1.8), atom(polar(3.17, 90 - 60 * i), "gold", "hydrogen", 1.8), atom(at, "blue", "oxygen", 3.2)]),
    { text: "oxygen −", at: [-3.75, 0], tone: "blue", name: "oxygen" }, { text: "hydrogen +", at: [3.1, 2.75], tone: "gold", name: "hydrogen" }, { text: "hydrogen\nbond", at: [0, 0], tone: "purple", name: "hydrogen bonds" },
  ] };
})();

/** Two sheets of a honeycomb. The distance between them is 2.36 bonds, as in graphite. */
const graphite: Of<"free"> = ((): Of<"free"> => {
  const s = Math.sqrt(3), sheet = (z: number, shift: number) => {
    const middles: Place[] = [[-s, 0], [0, 0], [s, 0], [-s / 2, 1.5], [s / 2, 1.5]];
    const corners = new Map(middles.flatMap((m) => count(6).map((i) => { const [x, y] = polar(1, 60 * i + 30, m); return [`${x.toFixed(2)},${y.toFixed(2)}`, [x, y + shift, z] as Space]; })));
    return [...corners.values()].sort((a, b) => b[1] - a[1]);
  };
  const low = sheet(0, 0), high = sheet(2.36, 1), bonds = (sheet: Space[]): Part[] => sheet.flatMap((a, i) => sheet.slice(i + 1).filter((b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1.01).map((b): Part => ({ line: [a, b], tone: "blue", weight: "thick", name: "in the sheet" })));
  return { kind: "free", shows: "Two flat sheets of carbon atoms, one above the other. In each the atoms are linked like a honeycomb. Between the sheets there are only a few dotted lines", view: { turn: 14, lift: 24 }, parts: [
    ...bonds(low), ...low.map((at) => atom(at, "ink", "atoms", 1.6)), ...low.filter((a) => high.some((b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.02)).map((a): Part => ({ line: [a, [a[0], a[1], 2.36]], dash: true, tone: "orange", name: "between" })),
    ...bonds(high), ...high.map((at) => atom(at, "ink", "atoms", 1.6)), { text: "strong", at: [2.9, 2.6, 2.75], tone: "blue", name: "in the sheet" }, { text: "weak", at: [3.3, 0, 1.25], tone: "orange", name: "between" },
  ] };
})();

/** A small cube in space, its three faces that one can see. */
const cube = ([x, y, z]: Space, tone: Tone, name: string): Part[] => [[[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]].map((face): Part => ({ line: face.map(([a, b, c]): Space => [x + a, y + b, z + c]), closed: true, fill: true, tone, weight: "thin", name }));
const notch: Of<"free"> = { kind: "free", shows: "A flat crystal face made of small blocks, each an atom. On it lies an unfinished layer, and its front row stops halfway. An atom sits in the notch, with neighbors below, behind and beside it. Another sits alone on the flat face and touches only what is below", view: { turn: 30, lift: 30 }, parts: [
  ...[3, 2, 1, 0, -1].flatMap((y) => count(6).filter((x) => y < 2 || x > 4).flatMap((x) => cube([x, y, -1], "quiet", "face"))), ...[3, 2].flatMap((y) => count(6).flatMap((x) => cube([x, y, 0], "blue", "layer"))), ...count(3).flatMap((x) => cube([x, 1, 0], "blue", "layer")), ...cube([3, 1, 0], "orange", "notch"), ...cube([1, -1, 0], "purple", "alone"),
  { text: "in the notch", at: [5.2, 4, 2.2], tone: "orange", name: "notch" }, { arrow: [[4.5, 3.1, 1.85], [3.6, 1.5, 1.1]], tone: "orange", weight: "thin", name: "notch" }, { text: "alone", at: [0.6, -2.2, -0.9], tone: "purple", name: "alone" },
] };

/** The points alone, and the same points with a rose growing out of each. */
const wallpaper = (roses: boolean): Of<"free"> => {
  const at = (i: number, j: number): Place => [i + 0.3 * j, 0.95 * j], head = count(20).map((k) => polar(k % 4 === 0 ? 0.1 : k % 4 === 2 ? 0.21 : 0.18, 18 * k + 54, [0.1, 0.5]));
  return { kind: "free", shows: roses ? "The same nine points. Out of each of them grows a rose, always the same one and always the same way around" : "Nine points in three rows, always the same step apart. Each row stands a little to the right of the one below", parts: count(3).flatMap((j) => count(3).flatMap((i): Part[] => {
    const on = ([x, y]: Place): Place => [at(i, j)[0] + x, at(i, j)[1] + y];
    return [...(roses ? [{ line: ([[0, 0], [0.02, 0.2], [0.1, 0.5]] as Place[]).map(on), smooth: true, tone: "green", weight: "thin", name: "motif" } as Part, { line: ([[0.03, 0.16], [0.2, 0.17], [0.27, 0.27], [0.11, 0.26]] as Place[]).map(on), closed: true, smooth: true, fill: true, tone: "green", weight: "thin", name: "motif" } as Part, { line: head.map(on), closed: true, smooth: true, fill: true, tone: "pink", weight: "thin", name: "motif" } as Part] : []), atom(at(i, j), "blue", "points", 1.3)];
  })) };
};

/** A lattice in space, with leaning steps, and the way l = 2, m = 1, n = 0. */
const threeSteps: Of<"free"> = ((): Of<"free"> => {
  const a: Space = [1.5, 0, 0], b: Space = [0.55, 1.35, 0], c: Space = [0.15, 0.1, 1.45], at = (l: number, m: number, n: number) => mix([[l, a], [m, b], [n, c]]);
  const cell = ([[1, 0, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1], [0, 0, 1], [1, 0, 1]] as Space[]).map((p) => at(...p));
  return { kind: "free", shows: "Lattice points in space. From one of them two steps a lead to the right and one step b leads back and to the right, to the point 2a + b. The step c leads up. A box with a, b and c as its edges is the unit cell", view: { turn: 16, lift: 24 }, parts: [
    { line: [at(0, 0, 0), at(1, 0, 0), at(1, 1, 0), at(0, 1, 0)], closed: true, fill: true, tone: "gold", weight: "thin", name: "cell" }, { line: [cell[0], cell[5]], tone: "gold", name: "cell" }, { line: [cell[4], cell[5], cell[2], cell[3]], closed: true, tone: "gold", name: "cell" }, { line: [cell[1], cell[2]], tone: "gold", name: "cell" }, { line: [at(0, 1, 0), cell[3]], tone: "gold", name: "cell" },
    ...count(3).flatMap((l) => count(2).flatMap((m) => count(2).map((n) => atom(at(l, m, n), "blue", "points", 1.7)))),
    { arrow: [at(0, 0, 0), a], tone: "orange", label: "a", side: "below" }, { arrow: [a, at(2, 0, 0)], tone: "orange", label: "a", side: "below" }, { arrow: [at(2, 0, 0), at(2, 1, 0)], tone: "orange", label: "b", side: "right" }, { arrow: [at(0, 0, 0), c], tone: "purple", label: "c", side: "left" },
    { text: "2a + b", at: mix([[1, at(2, 1, 0)], [0.36, c]]), tone: "orange", name: "end" }, { text: "unit cell", at: mix([[0.5, a], [0.9, b], [1.35, c]]), tone: "gold", name: "cell" },
  ] };
})();

/** Air around a net. Two nets side by side would look like one without it. */
const air = ([w, h]: Place): Part => ({ line: [[-0.55, 0], [w + 0.55, h]], weight: "none" });
/** The same net of squares, cut into cells in two ways. */
const squareNet = (b: Place): Of<"free"> => ({ kind: "free", shows: b[0] ? "A net of squares. The step a leads one point to the right, the step b along the diagonal. The cell between them leans, and is as large as a square" : "A net of squares. The step a leads one point to the right, the step b one point straight up. The cell between them is a square", parts: [
  air([3, 3]),
  { line: [[1, 1], [2, 1], [2 + b[0], 2], [1 + b[0], 2]], closed: true, fill: true, tone: "gold", weight: "thin", name: "cell" }, ...count(4).flatMap((x) => count(4).map((y) => atom([x, y], "blue", "points", 1.4))), { arrow: [[1, 1], [2, 1]], tone: "orange", name: "a" }, { text: "a", at: [1.5, 0.68], tone: "orange", name: "a" }, { arrow: [[1, 1], [1 + b[0], 2]], tone: "purple", name: "b" }, { text: "b", at: [0.72 + b[0] * 0.5, 1.55], tone: "purple", name: "b" },
] });

/** A net of points, two of them with arrows to their neighbors. In the second net every second point in every second row is missing. */
const lookAround = (rubbedOut: boolean): Of<"free"> => {
  const there = (x: number, y: number) => !rubbedOut || !(x % 2 && y % 2);
  const from = (x: number, y: number, tone: Tone): Part[] => [...([[1, 0], [-1, 0], [0, 1], [0, -1]] as Place[]).filter(([a, b]) => there(x + a, y + b)).map(([a, b]): Part => ({ arrow: [[x, y], [x + a * 0.86, y + b * 0.86]], tone, weight: "thin", name: tone })), atom([x, y], tone, tone, 1.6)];
  return { kind: "free", shows: rubbedOut ? "The same net with every second point in every second row rubbed out. One point still sees four neighbors. Another one sees only two, left and right, and a gap above and below" : "A square net of points. Two points are marked. Each sees four neighbors: right, left, above and below", parts: [
    air([5, 4]),
    ...count(6).flatMap((x) => count(5).map((y): Part => (there(x, y) ? atom([x, y], "blue", "points", 1.1) : { circle: [x, y], r: 0.1, dash: true, tone: "quiet", weight: "thin", name: "gaps" }))), ...from(1, 2, "orange"), ...from(4, 2, "purple"),
  ] };
};

/** Equal shapes with straight sides around one point. */
const corner = (sides: number, many: number, tone: Tone): Part[] => {
  const open = 180 - 360 / sides;
  return count(many).map((k): Part => { let at: Place = [0, 0], way = 90 - (many * open) / 2 + k * open; return { line: count(sides).map((): Place => { const here = at; at = polar(1, way, at); way += 360 / sides; return here; }), closed: true, fill: true, tone, name: "tiles" }; });
};
const aroundOnePoint: Sketch = { kind: "pair", names: ["Six triangles", "Three pentagons"], left: { kind: "free", shows: "Six equal triangles around one point. They fit together without a gap", parts: [...corner(3, 6, "blue"), atom([0, 0], "ink", "point", 1.4)] }, right: { kind: "free", shows: "Three regular pentagons around one point. A narrow gap is left between the first and the last, too narrow for a fourth", parts: [...corner(5, 3, "gold"), atom([0, 0], "ink", "point", 1.4), { text: "gap", at: [0, -1.15], tone: "orange", name: "gap" }] } };

/** The shortest step, turned to both sides by 50 degrees, which no lattice allows. */
const turnedStep: Of<"free"> = { kind: "free", shows: "A row of lattice points, a apart. From one of them the shortest step points to the right. The same step is drawn turned up by θ and turned down by θ. One after the other they lead back onto the row, to a place between two points", points: { O: [0, 0], A: [3, 0], B: [6, 0], up: polar(3, 50), down: polar(3, -50), S: [6 * Math.cos(50 * RAD), 0] }, parts: [
  { line: [[-0.7, 0], [6.7, 0]], dash: true, tone: "quiet", name: "row" }, { line: "up S down", dash: true, tone: "quiet", name: "ways" }, { arrow: "O A", tone: "blue", name: "first" }, { text: "a", at: [2, 0.42], tone: "blue", name: "first" }, { arrow: "O up", tone: "orange", label: "a", side: "left", name: "up" }, { arrow: "O down", tone: "orange", label: "a", side: "left", name: "down" },
  { angle: "A O up", label: "θ", name: "up" }, { angle: "down O A", label: "θ", name: "down" }, ...["O", "A", "B"].map((at): Part => ({ dot: at, tone: "blue", size: 1.8, name: "points" })), { dot: "S", tone: "purple", size: 1.6, name: "sum" }, { span: "O S", away: -118, label: "2 a cos θ", side: "below", tone: "purple", name: "sum" },
] };

/** The outline of a right foot, its toes up. */
const foot = ([x, y]: Place, flip: 1 | -1, tone: Tone, name: string): Part => ({ line: ([[0.02, -1], [0.27, -0.82], [0.24, -0.3], [0.36, 0.25], [0.33, 0.7], [0.02, 0.98], [-0.27, 0.78], [-0.2, 0.2], [-0.15, -0.3], [-0.25, -0.78]] as Place[]).map(([a, b]): Place => [x + flip * a, y + b]), closed: true, smooth: true, fill: true, tone, weight: "thin", name });
const footprints = (slide: number): Of<"free"> => ({ kind: "free", shows: slide ? "Footprints along a line. Left and right ones are mirror images, but the left ones stand half a step farther on" : "Footprints on both sides of a line, each left one straight across from its mirror image on the right", parts: [
  { line: [[0, -1.4], [0, 5.4]], dash: true, tone: "purple", name: "line" }, ...count(2).flatMap((i) => [foot([0.75, 3 * i], 1, "blue", "right"), foot([-0.75, 3 * i + slide], -1, "orange", "left")]),
  ...(slide ? [{ line: [[0.75, 0], [-1.6, 0]], dash: true, tone: "quiet", weight: "thin", name: "half" } as Part, { line: [[-0.75, slide], [-1.6, slide]], dash: true, tone: "quiet", weight: "thin", name: "half" } as Part, { span: [[-1.6, 0], [-1.6, slide]] as Place[], name: "half" } as Part, { text: "½ step", at: [-2.6, slide / 2], name: "half" } as Part] : []),
] });

/** A step with one half of w across the line and one half of u along it, and its mirror image. */
const mirrorBox: Of<"free"> = { kind: "free", shows: "An upright mirror line. One step slants to the right, its mirror image just as much to the left. One after the other they lead straight up along the line. The way from the tip of the image to the tip of the step leads straight across. These two ways are the sides of a box", points: { O: [0, 0], P: [1.7, 1.45], Q: [-1.7, 1.45], U: [0, 2.9], W: [3.4, 0], UW: [3.4, 2.9] }, parts: [
  { line: "O W UW U", closed: true, tone: "gold", name: "box" }, { line: [[0, -0.6], [0, 3.7]], dash: true, tone: "quiet", name: "line" }, { text: "mirror line", at: [-1.05, 3.55], tone: "quiet", name: "line" }, { line: "P U Q", dash: true, tone: "quiet", name: "sum" },
  { arrow: "O U", tone: "purple", name: "sum" }, { arrow: "Q P", tone: "green", name: "difference" }, { arrow: "O P", tone: "orange", label: "step", side: "below", name: "step" }, { arrow: "O Q", tone: "blue", label: "image", side: "below", name: "image" }, { dot: "P", size: 1.7, tone: "orange", name: "middle" },
  { span: "W UW", away: -10, label: "u", side: "right", name: "u, box" }, { span: "O W", away: -14, label: "w", side: "below", name: "w, box" },
] };

/** Flags on both sides of upright mirror lines, in the plain box and in the box with a point in its middle. */
const flags = (middle: boolean): Of<"free"> => {
  const w = 2.4, u = 1.9, flag = (x: number, y: number, way: number): Part[] => [{ line: [[x + way * 0.2, y - 0.45], [x + way * 0.2, y + 0.45], [x + way * 0.5, y + 0.24], [x + way * 0.2, y + 0.04]], tone: "blue", weight: "thin", name: "flags" }];
  const points = count(2).flatMap((i) => count(3).map((j): Place => [i * w, j * u])), more = middle ? count(2).map((j): Place => [w / 2, (j + 0.5) * u]) : [];
  const upright = (x: number, dash: boolean): Part => ({ line: [[x, -0.7], [x, 2 * u + 0.7]], tone: dash ? "purple" : "orange", ...(dash ? { dash } : {}), name: dash ? "glides" : "mirrors" });
  return { kind: "free", shows: middle ? "Boxes with an extra point in the middle, and a pair of flags at every point. Mirror lines run through the points, and halfway between them there are glides" : "Plain boxes with a pair of flags at every point. Mirror lines run through the points and halfway between them", parts: [
    { line: [[0, 0], [w, 0], [w, u], [0, u]], closed: true, fill: true, tone: "gold", weight: "thin", name: "box" }, upright(0, false), upright(w / 2, false), upright(w, false), ...(middle ? [upright(w / 4, true), upright((3 * w) / 4, true)] : []), ...[...points, ...more].flatMap(([x, y]): Part[] => [...flag(x, y, 1), ...flag(x, y, -1), atom([x, y], "ink", "points", 1.3)]),
  ] };
};

/** A flag, its image in an upright mirror, and that one after half a turn about the middle. */
const mirrorAndTurn: Of<"free"> = ((): Of<"free"> => {
  const flag = (x: 1 | -1, y: 1 | -1, name: string): Part[] => [{ line: ([[1.1, 0.45], [1.1, 1.75], [1.95, 1.42], [1.1, 1.1]] as Place[]).map(([a, b]): Place => [x * a, y * b]), tone: "blue", name }];
  return { kind: "free", shows: "An upright mirror line and a point on it. Flag 1 stands at the upper right. The mirror carries it to the upper left, flag 2. Half a turn about the point carries flag 2 to the lower right, flag 3. Flags 1 and 3 are mirror images of each other in a level line through the point", parts: [
    { line: [[0, -2.1], [0, 2.3]], tone: "orange", name: "mirror" }, { line: [[-2.6, 0], [2.8, 0]], tone: "purple", dash: true, name: "new line" }, ...flag(1, 1, "start"), ...flag(-1, 1, "image"), ...flag(1, -1, "turned"),
    { arrow: [[0.85, 1.42], [-0.85, 1.42]], tone: "orange", weight: "thin", name: "mirror" }, { arc: [0, 0], r: 1.75, from: 158, to: 304, tip: true, tone: "gold", name: "half turn" }, { text: "mirror", at: [0.62, 2.15], tone: "orange", name: "mirror" }, { text: "half turn", at: [-1.95, -1.55], tone: "gold", name: "half turn" },
    { text: "1", at: [2.3, 1.42], name: "start" }, { text: "2", at: [-2.3, 1.42], name: "image" }, { text: "3", at: [2.3, -1.42], name: "turned" }, { dot: [0, 0], size: 1.5, name: "half turn" },
  ] };
})();

/** A net of triangles and the two sorts of lines through one point. */
const triangleLines: Of<"free"> = { kind: "free", shows: "A net of triangles. Through the point in the middle run three lines along its shortest steps, and three more halfway between them", parts: [
  ...count(5).flatMap((j) => count(7).map((i): Place => [i - 3 + ((j % 2) ? 0.5 : 0), ((j - 2) * Math.sqrt(3)) / 2])).filter(([x]) => Math.abs(x) < 3.1).map((at) => atom(at, "blue", "points", 1.5)),
  ...[30, 90, 150].map((a): Part => ({ line: [polar(a === 90 ? 2.1 : 2.9, a), polar(a === 90 ? 2.1 : 2.9, a + 180)], tone: "purple", dash: true, name: "halfway" })), ...[0, 60, 120].map((a): Part => ({ line: [polar(a ? 2.45 : 3.3, a), polar(a ? 2.45 : 3.3, a + 180)], tone: "orange", name: "along" })), atom([0, 0], "ink", "point", 2),
] };

/** A cell in space, drawn with its left front corner of the floor at a place of the page. Extra points are given in parts of its edges. */
const cellAt = (place: Place, size: number, [a, b, c]: [Space, Space, Space], name: string, extra: Space[] = [], label = "", low = -0.55): Part[] => {
  const see = ([x, y, z]: Space): Place => { const [right, deep] = [x * Math.cos(20 * RAD) + y * Math.sin(20 * RAD), y * Math.cos(20 * RAD) - x * Math.sin(20 * RAD)]; return [place[0] + size * right, place[1] + size * (z * Math.cos(17 * RAD) + deep * Math.sin(17 * RAD))]; };
  const at = (l: number, m: number, n: number) => see(mix([[l, a], [m, b], [n, c]]));
  return [
    ...([[0, 0, 0], [1, 1, 0], [0, 1, 1]] as Space[]).map((to): Part => ({ line: [at(0, 1, 0), at(...to)], dash: true, tone: "quiet", weight: "thin", name })), atom(at(0, 1, 0), "blue", name, 1.1), ...extra.map((e): Part => atom(at(...e), "orange", name, 1.6)),
    { line: [at(0, 0, 0), at(1, 0, 0), at(1, 0, 1), at(0, 0, 1)], closed: true, name }, { line: [at(1, 0, 0), at(1, 1, 0), at(1, 1, 1), at(1, 0, 1)], name }, { line: [at(1, 1, 1), at(0, 1, 1), at(0, 0, 1)], name },
    ...([[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]] as Space[]).map((p) => atom(at(...p), "blue", name, 1.1)), ...(label ? [{ text: label, at: [place[0] + size * 0.67, place[1] + low], small: true, name } as Part] : []),
  ];
};
const box = (a: number, b: number, c: number): [Space, Space, Space] => [[a, 0, 0], [0, b, 0], [0, 0, c]];
const families: Of<"free"> = ((): Of<"free"> => {
  const six = (z: number) => count(6).map((i): Place => { const [x, y] = polar(0.78, 60 * i + 8); return [6.35 + x, 0.42 + z + y * 0.38]; });
  return { kind: "free", shows: "Six cells side by side. Cubic: a cube. Tetragonal: a taller box on a square floor. Orthorhombic: a box with three different edges. Monoclinic: a box that leans to one side. Triclinic: a box that leans in all directions. Hexagonal: a six-sided column", parts: [
    ...cellAt([0, 3.2], 1, box(1.15, 1.15, 1.15), "cubic", [], "cubic", -0.62), ...cellAt([2.7, 3.2], 1, box(1.15, 1.15, 1.75), "tetragonal", [], "tetragonal", -0.62), ...cellAt([5.3, 3.2], 1, box(1.6, 1.15, 1.75), "orthorhombic", [], "orthorhombic", -0.62),
    ...cellAt([-0.1, 0], 1, [[1.4, 0, 0], [0, 1.1, 0], [0.45, 0, 1.3]], "monoclinic", [], "monoclinic", -0.62), ...cellAt([2.6, 0], 1, [[1.2, 0, 0.12], [0.3, 1.1, 0.1], [0.3, 0.2, 1.3]], "triclinic", [], "triclinic", -0.62),
    ...[[2, 3], [3, 4]].map(([i, j]): Part => ({ line: [six(0)[i], six(0)[j]], dash: true, tone: "quiet", weight: "thin", name: "hexagonal" })), { line: [six(0)[1], six(0)[2]], dash: true, tone: "quiet", weight: "thin", name: "hexagonal" }, { line: [six(0)[3], six(0)[4], six(0)[5], six(0)[0]], name: "hexagonal" }, { line: six(1.35), closed: true, name: "hexagonal" },
    ...[0, 3, 4, 5].map((i): Part => ({ line: [six(0)[i], six(1.35)[i]], name: "hexagonal" })), ...[0, 1.35].flatMap((z) => six(z).map((at) => atom(at, "blue", "hexagonal", 1.1))), { text: "hexagonal", at: [6.35, -0.62], small: true, name: "hexagonal" },
  ] };
})();
const FACES: Space[] = [[0.5, 0.5, 0], [0.5, 1, 0.5], [0, 0.5, 0.5], [0.5, 0.5, 1], [1, 0.5, 0.5], [0.5, 0, 0.5]];
const threeCubes: Of<"free"> = { kind: "free", shows: "Three cubes with points at their corners. The second has one more point in the very middle, the third one in the middle of each of its six faces", parts: [
  ...cellAt([0, 0], 1.45, box(1, 1, 1), "corners", [], "corners", -0.75), ...cellAt([2.75, 0], 1.45, box(1, 1, 1), "middle", [[0.5, 0.5, 0.5]], "+ middle", -0.75), ...cellAt([5.5, 0], 1.45, box(1, 1, 1), "faces", FACES, "+ faces", -0.75),
] };

/** The front face of the cube. In salt each point stands for a pair: a sodium, and a chlorine half an edge to the right. */
const frontFace = (pairs: boolean): Of<"free"> => {
  const points: Place[] = [[0, 0], [2, 0], [0, 2], [2, 2], [1, 1]];
  return { kind: "free", shows: pairs ? "The same square of points. At each point there is a sodium, and always half an edge to the right of it a chlorine" : "The front face of a cube. There is a copper atom at each corner and one in the middle", parts: [
    { line: [[0, 0], [2, 0], [2, 2], [0, 2]], closed: true, tone: "quiet", weight: "thin", name: "face" }, ...(pairs ? points.flatMap(([x, y]): Part[] => [{ line: [[x, y], [x + 1, y]], tone: "orange", weight: "thick", name: "motif" }, atom([x + 1, y], "green", "chlorine", 2.4)]) : []), ...points.map((at) => atom(at, pairs ? "gold" : "blue", pairs ? "sodium" : "copper", 2.4)),
  ] };
};

/** A step, and the same step after half a turn about the first edge. */
const halfTurn: Of<"free"> = ((): Of<"free"> => {
  const [x, y, z] = [1.5, 1.05, 1.15], r = Math.hypot(y, z), from = Math.atan2(z, y) / RAD;
  return { kind: "free", shows: "A step (x, y, z) leads from a corner up and to the back. After half a turn about the first edge the same step leads down and to the front: (x, −y, −z). One after the other they end on the line of the first edge, at (2x, 0, 0)", view: { turn: 20, lift: 20 }, points: { O: [0, 0, 0], P: [x, y, z], Q: [x, -y, -z], S: [2 * x, 0, 0] }, parts: [
    { line: [[0, 0, 0], [4.1, 0, 0]], dash: true, tone: "quiet", name: "axis" }, { line: "P S Q", dash: true, tone: "quiet", name: "ways" }, { arc: [x, 0, 0], r, from, to: from + 180, around: [1, 0, 0], tip: true, tone: "gold", name: "turn" }, { text: "½ turn", at: [x + 0.9, y, z + 0.2], tone: "gold", name: "turn" },
    { arrow: "O P", tone: "orange", label: "(x, y, z)", side: "above", name: "step" }, { arrow: "O Q", tone: "blue", label: "(x, −y, −z)", side: "below", name: "turned" }, { arrow: "O S", tone: "purple", name: "sum" }, { text: "(2x, 0, 0)", at: [3.7, 0, 0.3], tone: "purple", name: "sum" }, { text: "first edge", at: [4.0, 0, -0.35], tone: "quiet", name: "axis" }, { dot: "O", size: 1.5, name: "axis" },
  ] };
})();

/** From a corner to the middle of the floor, and on by a step that would lead to the middle of the front: that ends in the middle of the side. */
const thirdFace: Of<"cell"> = { kind: "cell", type: "simple", points: { floor: [1.3, 1.3, 0], side: [2.6, 1.3, 1.3], front: [1.3, 0, 1.3] }, also: [
  { line: "O XY", dash: true, tone: "quiet", weight: "thin", name: "faces" }, { line: "X Y", dash: true, tone: "quiet", weight: "thin", name: "faces" }, { line: "X XYZ", dash: true, tone: "quiet", weight: "thin", name: "faces" }, { line: "XY XZ", dash: true, tone: "quiet", weight: "thin", name: "faces" },
  { arrow: "O floor", tone: "orange", name: "first" }, { arrow: "floor side", tone: "purple", name: "second" }, { dot: "floor", tone: "orange", size: 1.7, name: "first" }, { dot: "side", tone: "green", size: 2, name: "third" },
], alt: "A box. One step leads from the front left corner of its floor to the middle of the floor. A second step, half an edge to the right and half an edge up, goes on from there. It ends in the middle of the right side." };

/** A square floor from above with extra points in the middle of its squares, and the smaller square that all of them make. */
const smallerSquare: Of<"free"> = { kind: "free", shows: "A square net of points from above, with an extra point in the middle of each square. Corners and middles together make a net of smaller squares, turned by an eighth of a circle. One large square and one small one are colored. The middle of the edge of the large square is the middle of the small one", parts: [
  { line: [[2, 1], [3, 1], [3, 2], [2, 2]], closed: true, fill: true, tone: "gold", name: "large" }, { line: [[2, 1], [2.5, 0.5], [3, 1], [2.5, 1.5]], closed: true, fill: true, tone: "purple", name: "small" }, { line: [[2, 1], [3, 1]], tone: "gold", name: "large" },
  ...count(5).flatMap((x) => count(3).map((y) => atom([x, y], "blue", "corners", 1.7))), ...count(4).flatMap((x) => count(2).map((y) => atom([x + 0.5, y + 0.5], "orange", "middles", 1.7))), atom([2.5, 1], "green", "face", 1.7),
] };

/** A cell with a leaning floor, and its floor from above, cut in two ways. */
const leaningCells: Sketch = ((): Sketch => {
  const a: Space = [1.7, 0, 0], b: Space = [0.62, 1.35, 0], c: Space = [0, 0, 1.75], at = (l: number, m: number, n: number) => mix([[l, a], [m, b], [n, c]]);
  const A: Place = [1.25, 0], B: Place = [0.4, 1.05], flat = (l: number, m: number): Place => [l * A[0] + m * B[0], l * A[1] + m * B[1]];
  return { kind: "pair", names: ["The cell", "Floor from above"],
    left: { kind: "free", shows: "A cell whose floor leans and whose third edge stands upright. Three places are marked at half its height: the middle of the front face, the middle of the side face and the middle of the whole cell", view: { turn: 9, lift: 26 }, parts: [
      { line: [at(0, 0, 0), at(1, 0, 0), at(1, 1, 0), at(0, 1, 0)], closed: true, fill: true, tone: "gold", weight: "thin", name: "floor" }, ...([[0, 0, 0], [1, 1, 0], [0, 1, 1]] as Space[]).map((to): Part => ({ line: [at(0, 1, 0), at(...to)], dash: true, tone: "quiet", weight: "thin", name: "edges" })),
      { line: [at(0, 0, 0), at(1, 0, 0), at(1, 0, 1), at(0, 0, 1)], closed: true, name: "edges" }, { line: [at(1, 0, 0), at(1, 1, 0), at(1, 1, 1), at(1, 0, 1)], name: "edges" }, { line: [at(1, 1, 1), at(0, 1, 1), at(0, 0, 1)], name: "edges" }, { line: [at(0, 0, 0), at(0, 0, 1)], tone: "purple", weight: "thick", name: "upright" },
      ...([[[0, 0, 0], [1, 0, 1]], [[1, 0, 0], [0, 0, 1]], [[0, 0, 0], [0, 1, 1]], [[0, 1, 0], [0, 0, 1]]] as [Space, Space][]).map(([p, q]): Part => ({ line: [at(...p), at(...q)], dash: true, tone: "blue", weight: "thin", name: "places, face" })),
      atom(at(0.5, 0.5, 0.5), "orange", "places, middle", 1.9), atom(at(0.5, 0, 0.5), "blue", "places, face", 1.9), atom(at(0, 0.5, 0.5), "blue", "places, face", 1.9),
    ] },
    right: { kind: "free", shows: "The floor from above. One cell is drawn in gold, with the middle of the cell on it. A second cell, outlined in purple, has the diagonal of the first as an edge. The same place is now the middle of this edge", parts: [
      { line: [flat(0, 0), flat(1, 0), flat(1, 1), flat(0, 1)], closed: true, fill: true, tone: "gold", weight: "thin", name: "first" }, { line: [flat(0, 0), flat(1, 1), flat(1, 2), flat(0, 1)], closed: true, tone: "purple", name: "second" }, ...count(3).flatMap((l) => count(3).map((m) => atom(flat(l - (m > 1 ? 1 : 0), m), "ink", "points", 1.2))), atom(flat(0.5, 0.5), "orange", "same", 1.9),
    ] } };
})();

/** A cube with one axis of each kind, going through its middle. */
const axes: Of<"cell"> = { kind: "cell", type: "simple", points: { a: [1.3, 1.3, -0.75], A: [1.3, 1.3, 3.5], b: [-0.45, -0.45, -0.45], B: [3.05, 3.05, 3.05], c: [2.6, 0.15, 1.3], }, also: [
  { line: "a A", tone: "orange", weight: "thick", name: "from face to face" }, { dot: [1.3, 1.3, 0], tone: "orange", size: 1.4, name: "from face to face" }, { dot: [1.3, 1.3, 2.6], tone: "orange", size: 1.4, name: "from face to face" }, { line: "b B", tone: "purple", weight: "thick", name: "from corner to corner" },
  { line: [[-0.55, 1.3, 3.15], [3.15, 1.3, -0.55]], tone: "gold", weight: "thick", name: "from edge to edge" }, { dot: [0, 1.3, 2.6], tone: "gold", size: 1.4, name: "from edge to edge" }, { dot: [2.6, 1.3, 0], tone: "gold", size: 1.4, name: "from edge to edge" },
  { text: "faces", at: [1.3, 1.3, 3.75], tone: "orange", name: "from face to face" }, { text: "corners", at: [3.75, 3.05, 3.05], tone: "purple", name: "from corner to corner" }, { text: "edges", at: [3.7, 1.3, -0.65], tone: "gold", name: "from edge to edge" },
], alt: "A cube with three axes through its middle. One comes out at the middles of two opposite faces, one at two opposite corners, and one at the middles of two opposite edges." };

/** The poles of the cube's axes on a ball, those on the side toward us. */
const poles: Of<"free"> = ((): Of<"free"> => {
  const all = [-1, 0, 1].flatMap((x) => [-1, 0, 1].flatMap((y) => [-1, 0, 1].map((z): Space => [x, y, z]))).filter((v) => Math.hypot(...v) > 0);
  const [turn, lift, R] = [26, 17, 2];
  const front = ([x, y, z]: Space) => -(-x * Math.sin(turn * RAD) + y * Math.cos(turn * RAD)) * Math.cos(lift * RAD) + z * Math.sin(lift * RAD);
  const kinds: [Tone, string][] = [["orange", "order 4"], ["gold", "order 2"], ["purple", "order 3"]];
  return { kind: "free", shows: "A cube inside a ball. Where an axis of the cube comes out of the ball, a pole is marked. Those above the faces have the order 4, those above the edges the order 2, and those above the corners the order 3", view: { turn, lift }, parts: [
    { circle: [0, 0], r: R, fill: true, tone: "blue", weight: "thin", name: "ball" }, ...([[[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]], [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]] as Space[][]).map((face): Part => ({ line: face.map((v) => mix([[0.78, v]])), closed: true, tone: "quiet", weight: "thin", name: "cube" })),
    ...([[[0, 0, 1], "orange"], [[0, -1, 1], "gold"], [[-1, -1, 1], "purple"]] as [Space, Tone][]).map(([v, tone]): Part => ({ line: [[0, 0, 0], mix([[R / Math.hypot(...v), v]])], tone, dash: true, name: "axes" })), ...all.filter((v) => front(v) > 0.03).map((v): Part => { const kind = Math.abs(v[0]) + Math.abs(v[1]) + Math.abs(v[2]) - 1, [tone, name] = kinds[kind]; return atom(mix([[R / Math.hypot(...v), v]]), tone, name, 2.2); }),
    { text: "order 4", at: [-2.75, 1.7], tone: "orange", name: "order 4" }, { text: "order 3", at: [2.9, 1.5], tone: "purple", name: "order 3" }, { text: "order 2", at: [-3, -0.9], tone: "gold", name: "order 2" },
  ] };
})();

/** Squeezed from above and below: with a center both ends are alike, without one they are not. */
const squeezed = (center: boolean): Of<"free"> => ({ kind: "free", shows: center ? "A plus ion with four minus ions around it, squeezed from above and below. Above it and below it there is the same" : "A plus ion with three minus ions around it, squeezed from above and below. Above it there is a minus ion, below it there is none", parts: [
  ...(center ? [90, 180, 270, 0] : [90, 210, 330]).flatMap((a): Part[] => [{ line: [[0, 0], polar(1.15, a)], tone: "quiet", weight: "thick", name: "bonds" }, { dot: polar(1.15, a), sign: "−", size: 1.35, name: "minus" }]), { dot: [0, 0], sign: "+", size: 1.35, name: "plus" },
  { arrow: [[0, 2.75], [0, 1.75]], tone: "purple", weight: "thick", name: "squeeze" }, { arrow: [[0, -2.75], [0, -1.75]], tone: "purple", weight: "thick", name: "squeeze" },
] });

/** Three atoms to a turn, each a third of a cell higher. */
const stairs = (way: 1 | -1): Of<"free"> => {
  const at = (a: number): Space => { const [x, y] = polar(0.85, way > 0 ? a - 50 : 230 - a); return [x, y, (2.1 * a) / 360]; };
  const strip = (from: number): Part => ({ line: count(7).map((i) => at(from + 10 * i)), tone: at(from + 30)[1] > 0 ? "quiet" : "orange", name: "stair" });
  const steps = count(7).map((i) => at(120 * i));
  return { kind: "free", shows: `Atoms that climb around an axis like stairs, three to a turn. Going up they turn to the ${way > 0 ? "left, against the clock seen from above" : "right, with the clock seen from above"}. After three steps an atom lies straight above the first, one cell higher`, view: { turn: 0, lift: 20 }, parts: [
    ...count(12).map((i) => strip(60 * i)).filter((_, i) => at(60 * i + 30)[1] > 0), { line: [[0, 0, -0.5], [0, 0, 4.7]], dash: true, tone: "quiet", name: "axis" }, ...count(12).map((i) => strip(60 * i)).filter((_, i) => at(60 * i + 30)[1] <= 0),
    ...steps.map((p, i) => atom(p, i % 3 ? "blue" : "purple", i % 3 ? "atoms" : "same place", 2.2)), ...(way < 0 ? [{ span: [[-1.35, 0, steps[0][2]], [-1.35, 0, steps[3][2]]] as Space[], name: "cell" } as Part, { text: "1 cell", at: [-2.1, 0, (steps[0][2] + steps[3][2]) / 2], name: "cell" } as Part] : []),
  ] };
};

/** Half a turn about the upright, and then to the opposite side of the center. */
const floorMirror: Of<"free"> = ((): Of<"free"> => {
  const P: Space = [1.35, -0.55, 1.35], T: Space = [-1.35, 0.55, 1.35], M: Space = [1.35, -0.55, -1.35], r = Math.hypot(P[0], P[1]), from = Math.atan2(P[1], P[0]) / RAD;
  return { kind: "free", shows: "A level floor with an upright axis. A point above it goes half a turn around the axis to the other side, at the same height. The inversion takes it through the center to a place below the floor, straight under the start. That is the mirror image of the start in the floor", view: { turn: 16, lift: 22 }, parts: [
    { line: [[0, 0, -1.7], [0, 0, 0]], dash: true, tone: "quiet", name: "axis" }, { line: [[1.35, -0.55, 0], M], dash: true, tone: "quiet", name: "mirror" }, { line: [[-2.1, -1.5, 0], [2.1, -1.5, 0], [2.1, 1.5, 0], [-2.1, 1.5, 0]], closed: true, fill: true, tone: "gold", weight: "thin", name: "floor" }, { line: [[0, 0, 0], [0, 0, 2.1]], dash: true, tone: "quiet", name: "axis" }, { line: [P, [1.35, -0.55, 0]], dash: true, tone: "quiet", name: "mirror" },
    { arc: [0, 0, 1.35], r, from, to: from + 180, around: [0, 0, 1], tip: true, tone: "blue", name: "half turn" }, { arrow: [T, M], tone: "purple", name: "inversion" }, { dot: [0, 0, 0], size: 1.5, label: "center", side: "right", name: "center" },
    atom(P, "orange", "start", 2.2), atom(T, "blue", "turned", 2.2), atom(M, "purple", "image", 2.2), { text: "start", at: [1.95, -0.55, 1.5], tone: "orange", name: "start" }, { text: "half a turn", at: [-1.35, 0.55, 1.95], tone: "blue", name: "turned" }, { text: "image", at: [2.05, -0.55, -1.35], tone: "purple", name: "image" },
  ] };
})();

/** One layer from above with its two sorts of hollows, and the dense layers of the cube. */
const oranges: Sketch = ((): Sketch => {
  const h = Math.sqrt(3) / 2, balls: Place[] = [[0, 0], [1, 0], [2, 0], [-0.5, h], [0.5, h], [1.5, h], [2.5, h], [0, 2 * h], [1, 2 * h], [2, 2 * h], [0.5, 3 * h], [1.5, 3 * h]];
  const near = ([x, y]: Place) => balls.filter(([a, b]) => Math.hypot(a - x, b - y) < 0.6).length === 3;
  const up = balls.map(([x, y]): Place => [x + 0.5, y + h / 3]).filter(near), down = balls.map(([x, y]): Place => [x + 0.5, y - h / 3]).filter(near);
  return { kind: "pair", names: ["Seen from above", "The cube"], left: { kind: "free", shows: "A layer of equal balls, each touching six others. Between any three that touch there is a hollow. The hollows are of two sorts, in turn: orange and purple", parts: [
    ...balls.map((at): Part => ({ circle: at, r: 0.5, fill: true, tone: "blue", weight: "thin", name: "layer" })), ...up.map((at) => atom(at, "orange", "filled", 1.3)), ...down.map((at) => atom(at, "purple", "empty", 1.3)),
  ] }, right: { kind: "cell", type: "face", plane: "corners" } };
})();

/** The middle of an upper atom while it slides over the lower ones: one ball's width from the nearest. */
const slide: Of<"free"> = ((): Of<"free"> => {
  const h = Math.sqrt(3), top: Place[] = [[1, h], [2, 2], [3, h]];
  return { kind: "free", shows: "A row of atoms, and one atom of the next layer at three places. At x = 0 and at x = 1 it lies in a hollow. At x = ½ it is on top of a lower atom, higher up, and the hollows on both sides pull it equally", parts: [
    ...count(3).map((i): Part => ({ circle: [2 * i, 0], r: 0.97, fill: true, tone: "blue", weight: "thin", name: "lower layer" })), ...top.map((at, i): Part => ({ circle: at, r: 0.97, tone: i === 1 ? "purple" : "orange", ...(i === 2 ? { dash: true } : { fill: true }), weight: i === 2 ? "thin" : "normal", name: i === 1 ? "on top" : "in the hollows" })).sort((a, b) => (a.name === "on top" ? 1 : 0) - (b.name === "on top" ? 1 : 0)),
    { line: [...count(7).map((i) => polar(2, 120 - 5 * i, [0 + 2, 0])), ...count(7).map((i) => polar(2, 90 - 5 * i, [2, 0]))], dash: true, tone: "ink", name: "way" }, { arrow: [[1.75, 2.35], [0.85, 2.35]], tone: "gold", name: "pulls" }, { arrow: [[2.25, 2.35], [3.15, 2.35]], tone: "gold", name: "pulls" },
    { text: "x = 0", at: [-0.5, 1.95], tone: "orange", name: "in the hollows" }, { text: "x = ½", at: [2, 3.35], tone: "purple", name: "on top" }, { text: "x = 1", at: [4.5, 1.95], tone: "orange", name: "in the hollows" },
  ] };
})();

/** A carpet of the length 6 whose wrinkle takes in 0.44. What lies to the left of the wrinkle has moved by that much, what lies to the right has not. */
const carpet: Of<"free"> = ((): Of<"free"> => {
  const L = 6, high = 0.5, wide = 1.1, taken = 0.44, row = (k: number) => -1.45 * k;
  const bump = (from: number, y: number): Place[] => count(13).map((i): Place => [from + (wide * i) / 12, y + high * Math.sin((Math.PI * i) / 12) ** 2]);
  const lies = (from: number, to: number, y: number, moved: boolean): Part => ({ line: [[from, y], [to, y]], tone: moved ? "orange" : "blue", weight: "thick", name: moved ? "moved" : "not yet" });
  const wrinkle = (from: number, y: number): Part[] => [{ line: bump(from, y), smooth: true, tone: "purple", weight: "thick", name: "wrinkle" }, { arrow: [[from + wide / 2 - 0.35, y + 0.78], [from + wide / 2 + 0.45, y + 0.78]], tone: "purple", weight: "thin", name: "wrinkle" }];
  return { kind: "free", shows: "A carpet from the side, four times. First it lies flat. Then there is a wrinkle at its left end, and the left edge has come in a little. The wrinkle runs to the right. What it has passed has moved, what lies ahead of it has not. Last it is out at the right end, and the whole carpet lies a little farther to the right", parts: [
    ...[0, L].map((x): Part => ({ line: [[x, 0.45], [x, row(3) - 0.3]], dash: true, tone: "quiet", name: "old edges" })), ...count(4).map((k): Part => ({ text: String(k + 1), at: [-0.6, row(k) + 0.12], tone: "quiet", name: "rows" })),
    lies(0, L, row(0), false), lies(taken, 0.7, row(1), true), ...wrinkle(0.7, row(1)), lies(0.7 + wide, L, row(1), false),
    lies(taken, 3, row(2), true), ...wrinkle(3, row(2)), lies(3 + wide, L, row(2), false), lies(taken, L + taken, row(3), true),
    { text: "has moved", at: [1.7, row(2) + 0.36], tone: "orange", name: "moved" }, { text: "not yet", at: [5, row(2) + 0.36], tone: "blue", name: "not yet" },
  ] };
})();

/** Where the atoms sit around the end of an extra layer: the sideways shifts of an edge dislocation in an even solid. */
const extraLayer: Sketch = ((): Sketch => {
  const moved = (x: number, y: number): Place => { const r2 = x * x + y * y, n = 1 / 3; return [x + (Math.atan2(y, x) + (x * y) / (2 * (1 - n) * r2)) / (2 * Math.PI), y - (((1 - 2 * n) / (4 * (1 - n))) * Math.log(r2) + (x * x - y * y) / (4 * (1 - n) * r2)) / (2 * Math.PI)]; };
  const columns = [-3, -2, -1, 0, 1, 2, 3], rows = [0.5, 1.5, 2.5];
  const inside: Part[] = [
    ...columns.map((x): Part => ({ line: rows.map((y) => moved(x, y)), tone: x ? "blue" : "orange", weight: x ? "thin" : "thick", name: x ? "rows" : "extra layer" })), ...columns.map((x): Part => ({ line: rows.map((y) => moved(x, -y)), tone: "blue", weight: "thin", name: "rows" })),
    ...columns.filter((x) => x > 0 || (x < 0)).map((x): Part => ({ line: [moved(x, 0.5), moved(x < 0 ? x + 1 : x, -0.5)], tone: "blue", weight: "thin", name: "rows" })),
    ...columns.flatMap((x) => rows.flatMap((y): Part[] => [atom(moved(x, y), x ? "blue" : "orange", x ? "rows" : "extra layer", 1.35), atom(moved(x, -y), "blue", "rows", 1.35)])),
  ];
  const out: Part[] = columns.flatMap((x): Part[] => [{ line: rows.map((y): Place => [x + 1, y]), tone: "blue", weight: "thin", name: "rows" }, { line: rows.map((y): Place => [x, -y]), tone: "blue", weight: "thin", name: "rows" }, ...(x < 3 ? [{ line: [[x + 1, 0.5], [x + 1, -0.5]], tone: "blue", weight: "thin", name: "rows" } as Part] : []), ...rows.flatMap((y) => [atom([x + 1, y], x === 3 ? "orange" : "blue", x === 3 ? "one step" : "rows", 1.35), atom([x, -y], "blue", "rows", 1.35)])]);
  const push: Part = { arrow: [[-0.8, 3.4], [1.3, 3.4]], tone: "purple", name: "push" };
  return { kind: "pair", names: ["On its way", "It has come out"], left: { kind: "free", shows: "Rows of atoms from the side. In the upper half one upright layer ends in the middle and has no partner below. Around its end the rows are bent. On the left the lower half already stands out by one step. An arrow pushes the upper half to the right", parts: [push, ...inside, { line: [[-3.5, 0], [3.4, 0]], dash: true, tone: "quiet", name: "slip plane" }] },
    right: { kind: "free", shows: "The same rows, all straight again. The upper half stands out on the right by one step", parts: [push, ...out, { line: [[-3.4, 0], [4.3, 0]], dash: true, tone: "quiet", name: "slip plane" }] } };
})();

/** The top of a crystal where a screw comes out: once around the middle it is one sheet higher. */
const ramp: Of<"free"> = ((): Of<"free"> => {
  const n = 4, step = 0.62, turn = ([x, y]: Place, near: Place): number => { const own = (((Math.atan2(y, x) / RAD + 90) % 360) + 360) % 360, by = (((Math.atan2(near[1], near[0]) / RAD + 90) % 360) + 360) % 360; return Math.hypot(x, y) < 0.01 ? by : own < 0.01 && by > 180 ? 360 : own; };
  const at = (x: number, y: number, near: Place): Space => [x, y, (step * turn([x, y], near)) / 360];
  const tiles = count(2 * n).flatMap((j) => count(2 * n).map((i): Place => [(i - n + 0.5) / 2, (n - j - 0.5) / 2]));
  const side = (k: number): Part[] => [{ line: [...count(n + 1).map((i): Space => { const p = at(-2 + i / 2, -2, [-0.1, -2]); return [p[0], p[1], p[2] - k * step]; })], tone: "blue", weight: "thin", name: "sheets" }, { line: [...count(n + 1).map((i): Space => { const p = at(i / 2, -2, [0.1, -2]); return [p[0], p[1], p[2] - k * step]; }), ...count(2 * n + 1).map((i): Space => { const p = at(2, -2 + i / 2, [2, -2 + i / 2 + 0.01]); return [p[0], p[1], p[2] - k * step]; })], tone: "blue", weight: "thin", name: "sheets" }];
  const low = -2.6 * step;
  return { kind: "free", shows: "The top of a crystal made of sheets. From the middle to the front edge runs a step, one sheet high. From the lower side of the step one can walk once around the middle, always slightly uphill, and arrives on its upper side", view: { turn: 32, lift: 34 }, parts: [
    { line: [[-2, -2, low], [0, -2, low], [0, -2, step], ...count(n + 1).map((i): Space => at(-i / 2, -2, [-0.1, -2]))], closed: true, fill: true, tone: "quiet", weight: "thin", name: "sheets" }, { line: [[0, -2, low], [2, -2, low], ...count(n + 1).map((i): Space => at(2 - i / 2, -2, [0.1, -2]))], closed: true, fill: true, tone: "quiet", weight: "thin", name: "sheets" },
    { line: [[2, -2, low], [2, 2, low], ...count(2 * n + 1).map((i): Space => at(2, 2 - i / 2, [2, 2 - i / 2 - 0.01]))], closed: true, fill: true, tone: "quiet", weight: "thin", name: "sheets" }, ...[1, 2].flatMap(side),
    ...tiles.map(([x, y]): Part => ({ line: ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as Place[]).map(([a, b]) => at(x + a / 4, y + b / 4, [x, y])), closed: true, fill: true, tone: "blue", weight: "thin", name: "top" })),
    { line: [[0, 0, 0], [0, -2, 0], [0, -2, step], [0, 0, step]], closed: true, fill: true, tone: "orange", name: "step" }, { line: [[0, 0, step / 2], [0, 0, 1.75]], dash: true, tone: "ink", name: "middle" }, { arrow: count(33).map((i): Space => { const a = 18 + 10.1 * i; return [...polar(1.15, a - 90), (step * a) / 360 + 0.04]; }), tone: "purple", name: "once around" }, { text: "step", at: [-0.75, -2, -2.1], tone: "orange", name: "step" }, { arrow: [[-0.62, -2, -1.78], [-0.05, -2, 0.12]], tone: "orange", weight: "thin", name: "step" },
  ] };
})();

/** Its description is what it shows, without a list of its many small parts. */
const told = (sketch: Sketch, more = ""): Sketch => {
  const words = sketch.kind === "pair" ? ([sketch.left, sketch.right] as const).map((half, i) => `${sketch.names?.[i]}: ${half.kind === "free" ? half.shows : more}.`).join(" ") : sketch.kind === "free" ? `${sketch.shows}.` : undefined;
  return words ? { ...sketch, alt: sketch.rough ? `${words} (${sketch.rough})` : words } : sketch;
};

export const LESSON = lesson("crystals", "Crystals", "Why is salt cubic and snow six-sided?", "Learn how repeating atoms make crystals, what holds them, which patterns are possible, how crystals grow, and why metals bend at a thousandth of the strength they ought to have.", 134, [
  read("Inside every grain",
    "Look at salt through a magnifying glass: little cubes. Crush one, and the pieces are little blocks again. Snowflakes have six sides. Quartz has flat faces that meet at the same angles wherever you find it, in a tiny piece or a huge one.",
    "Such order on the outside comes from order inside. The atoms are stacked in a pattern that repeats over and over, billions of times."),
  read("Many small crystals, or none",
    "Nearly every rock, metal and salt is like that inside. A piece of iron does not look like a crystal, but it is made of thousands of small ones, called grains, grown together at odd angles. On a new zinc bucket or lamp post you can see them with bare eyes.",
    "Glass is different. Its atoms stopped in disorder when it cooled, like a crowd that froze in mid-step."),
  ask("Why does a crystal have flat faces?", 1, [["Someone cut it", "Gems are cut, but grains of salt are not."], ["Its atoms are arranged in regular layers", "Right. The faces follow the layers."], ["Water wore it smooth", "Water makes things round, like pebbles."]]),
  read("How do we know?",
    "Layers explain a lot. Pile up equal bricks, and the pile has flat sides. The angles between its sides belong to the shape of the brick, so they are the same in a small pile and in a huge one. That is what people saw in quartz. But for a long time the layers were only a good guess.",
    "Then in 1912 Max von Laue had X-rays sent through a crystal, and a pattern of sharp spots appeared on the photographic plate. X-rays are waves about as short as the distance between atoms. Every layer of atoms reflects them a little. Only at certain angles do all the reflections arrive in step, and there you get a spot."),
  work("At which angles?", ["We found the rule in the lesson on diffraction. Here it is once more, step by step. Two layers of atoms lie one above the other, at the distance d. An X-ray comes in at the angle θ (theta) to the layers. A part of it is thrown back by the upper layer, a part by the lower one.", { kind: "layers", angle: 22.6 }], [
    ["The lower way is longer", "The wave that goes down to the lower layer has to go a bit farther, and then back up again. So it comes out behind the other.", point("rays")],
    ["Extra way down: d sin θ", "The dotted line d leads from one layer straight down to the next. From its top runs the front of the wave, at a right angle to the ray. That makes a triangle with a right angle. Its long side is d, and the extra way, in orange, is the side across from the angle θ. That is what the sine gives.", point("+extra0", "square", "gap", "angle")],
    ["Down and up: 2 d sin θ", "On the way up it is the same once more.", point("extra0", "+extra1")],
    ["2 d sin θ = m λ", "The two waves arrive in step if the extra way is one whole wavelength λ (lambda), or two, or three. So m is a whole number.", "How much longer may the way be, if crest is to meet crest?"],
    ["d = 0.2 nm, λ = 0.154 nm: sin θ = 0.154 ÷ 0.4 = 0.385", "Try it with m = 1. The angle with this sine is 22.6°."],
  ], "Why are the spots so sharp? There are not two layers but thousands. A little off this angle each one is a bit more behind than the last, and all together they cancel."),
  read("From spots to atoms",
    "From the angles you find how far apart the layers are. And from how bright each spot is, you can work out where every atom sits between them. Say there are other atoms just halfway between two layers. At a spot with m = 1 their wave is half a wavelength behind, crest on trough, and makes the spot weaker. So you try a pattern, work out how bright every spot should be, and compare.",
    told(salt),
    "William and Lawrence Bragg solved salt first, father and son. It was a surprise. The formula of salt is NaCl, one sodium and one chlorine, and so chemists thought of pairs. But there are no pairs of one sodium and one chlorine in it. Each sodium has six chlorines around it, all equally near, as the one in the middle of the sketch. And each chlorine has six sodiums. Later the same method showed the shape of DNA and of thousands of proteins."),
  work("How much room has one atom?", ["There is a second way to the distances in salt, without any X-rays. You only have to weigh it, and to know how many atoms there are: 58.4 grams of salt contain 6.02 × 10²³ sodiums and as many chlorines. One cubic meter weighs 2,165 kg."], [
    ["0.0584 ÷ 2,165 = 2.70 × 10⁻⁵ m³", "First the room that these 58.4 grams take. That is 0.0584 kg, and 2,165 kg fill one cubic meter."],
    ["2 × 6.02 × 10²³ = 1.204 × 10²⁴ atoms", "The sodiums and the chlorines together."],
    ["2.70 × 10⁻⁵ ÷ (1.204 × 10²⁴) = 2.24 × 10⁻²⁹ m³", "Divide the room by the number of atoms. 2.70 ÷ 1.204 is 2.24, and −5 − 24 = −29."],
  ], "That is the room for one atom. In salt the atoms stand in rows at right angles to each other, like boxes on a shelf. So the room of each one is a little cube."),
  number("You can find the distance in salt without X-rays, if you know how many atoms there are. 58.4 grams of salt contain 6.02 × 10²³ sodiums and as many chlorines, and one cubic meter weighs 2,165 kg. So each atom has a little cube of 2.24 × 10⁻²⁹ cubic meters for itself. How long is the side of that cube, in nanometers? (1 nanometer is 10⁻⁹ m.)", 0.282, "nm", "Take the cube root. 2.24 × 10⁻²⁹ is 22.4 × 10⁻³⁰, and the cube root of 10⁻³⁰ is 10⁻¹⁰.", "The cube root of 22.4 is 2.82, so 2.82 × 10⁻¹⁰ m = 0.282 nm. X-rays give the same: with waves of 0.154 nm the first strong spot comes at θ = 15.85°, and 0.154/(2 sin 15.85°) = 0.282 nm. A grain of salt a third of a millimeter wide is about a million atoms across."),
  read("Five kinds of glue",
    "What keeps atoms in their places? It is always electricity and quantum mechanics, but it works in different ways.",
    "We can compare them by the energy it takes to pull the crystal apart, counted for each atom in electron volts. One electron volt, eV, is the energy an electron gets from 1 volt.",
    "Is that much? Compare it with heat. At room temperature the jiggling of an atom has only about 0.025 eV on offer. So a bond of several eV holds very well, and one of less than a tenth of an eV holds only in the cold."),
  read("Ions, and shared electrons",
    "In salt, each sodium has given an electron to a chlorine. So the sodium is plus and the chlorine minus, and the charged atoms, called ions, attract. This is an ionic bond. To pull all the ions apart costs about 8 eV for each pair.",
    "In diamond, neighbors share electrons, two for each bond. Such an electron spends its time between the two atoms and pulls on both. These are covalent bonds. They are strong, over 7 eV for each atom, and they point in fixed directions, four to an atom.",
    "Fixed directions matter. To bend a diamond you would have to turn its bonds away from where they want to point, and they resist. So diamond is hard and stiff. Silicon and germanium are built the same way."),
  read("Weak glue, and the glue of metals",
    "In solid argon, or in mothballs, atoms or whole molecules are complete in themselves and only stick weakly, because their electrons slosh in step. What does that mean? At any moment the electrons of an atom are a little more on one side. That side is minus, the other plus. The electrons of the next atom feel this and shift too, so that a plus side faces a minus side. The two attract. A moment later both have changed over, still in step.",
    told({ kind: "pair", names: ["Now", "A moment later"], left: sloshing(1), right: sloshing(-1) }),
    "This is molecular bonding. For argon it is less than a tenth of an eV, so argon melts at −189 °C.",
    "In a metal the outer electrons belong to nobody. They flow freely between the atoms and hold them all together, like a glue without direction. Each atom has given an electron away and is plus. So the atoms repel each other, but all of them are drawn to the minus charge that flows between them. This is metallic bonding. For copper it is about 3.5 eV for each atom."),
  read("The glue of ice",
    "In ice there is something in between, the hydrogen bond. In a water molecule the oxygen pulls the electrons to its side. So it is a little minus, and the two hydrogens are a little plus. The hydrogen of one water molecule is drawn to the oxygen of the next. It takes about half an eV to pull one molecule out.",
    told(iceRing),
    "Six molecules are drawn here. Each lends one hydrogen to the next, along the dotted lines, and points its other one outward, to molecules farther out. So each molecule has two hydrogens to offer, and its oxygen has room for two from others. This gives each molecule four neighbors, in an open, six-sided pattern. That is why snowflakes have six sides, and why ice floats: in the open pattern the molecules take more room than in the crowd of the liquid, so ice is lighter."),
  read("Two kinds in one crystal",
    "One crystal can use two kinds at once. In graphite each atom shares electrons with its neighbors in a flat sheet, but the sheets only stick weakly to each other.",
    told(graphite),
    "So graphite is strong along the sheets and slides easily between them. That is why a pencil leaves sheets on the paper."),
  ask("Candle wax is made of long molecules. Inside each one, carbon atoms share electrons, just as in diamond. Yet wax melts at 60 °C, and no flame can melt a diamond. Which bonds let go when wax melts?", 1, [["The shared electrons between the carbon atoms", "Then the molecules would fall to pieces, and you would not get wax back when it cools. Each of these bonds takes more than 3 eV to break, and at 60 °C heat has only about 0.03 eV on offer."], ["Only the weak sticking between one molecule and the next", "Right. The molecules stay whole and begin to slide past each other. A diamond has no separate molecules. The whole stone is one, so nothing can come loose without breaking shared bonds."], ["The bonds between its ions", "Wax has no ions. No atom in it has given an electron away."]]),
  ask("Hit a grain of salt and it shatters. Hit a piece of gold and it gets flat. Why?", 2, [["Gold atoms are held more weakly", "Pulling an atom out of gold costs about as much as out of salt. It is not a matter of strength."], ["Gold is not a crystal", "It is, like all ordinary metals."], ["In salt, sliding a layer in most directions brings equal charges face to face, but in gold the atoms do not care who their neighbor is", "Right. In salt the layers then repel and the crystal splits. In a metal the free electrons hold the new neighbors just as well as the old ones."]]),
  read("How a crystal grows",
    "Put a crystal into strong salt water. Atoms come from the water, land on it, and wander about. Most leave again. An atom alone on a flat face touches the crystal only from below, so it is held weakly, and heat soon knocks it off."),
  read("The notch",
    "But suppose there is an unfinished layer on the face, and its edge has a notch in it. Think of a brick wall in the making: a row has been laid halfway, and there it stops.",
    told(notch),
    "An atom that lands in the notch, the orange one, has neighbors below, behind and beside. With three neighbors in place of one it is held three times as well, and it stays. Then the notch has moved by one atom, ready for the next. So the row fills up, then the next row, until the layer is complete."),
  work("How long does an atom stay?", ["Every bit of energy counts here, since the time an atom stays goes as e^(W/(k T)). W is the energy that holds it, T is the temperature, and k is Boltzmann's constant. Let us see what that means for two atoms, one held by W and the other by 0.1 eV more."], [
    ["Chance for a kick that is strong enough: e^(−W/(k T))", "To leave, the atom needs the energy W all at once. In the lesson on evaporation we saw how rarely heat gives so much to one atom."],
    ["Time it stays goes as e^(W/(k T))", "If the chance is a tenth, you wait ten times as long. So the time goes as 1 over the chance, and that turns the sign of the power around.", "The chance for a kick gets ten times smaller. What happens to the time?"],
    ["Longer by the factor e^((W + 0.1)/(k T)) ÷ e^(W/(k T)) = e^(0.1/(k T))", "To divide powers of e, take one power from the other. The W drops out. Only the difference between the two counts."],
    ["e^(0.1/0.025) = e⁴", "At room temperature k T is about 0.025 eV. And 0.1 is four times 0.025."],
    ["e⁴ = 55", "e is 2.718. Its square is 7.39, and the square of that is 54.6."],
  ], "So an atom held by just 0.1 eV more stays 55 times as long."),
  read("Stuck!",
    "And when the layer is full, the crystal is stuck. There is no notch any more, only a flat face. Someone has to start a new layer.",
    "That is very hard, as the first few atoms there are all badly held. The first has no neighbor beside it at all, the second has one. Most are gone before the next one comes. Remember this puzzle. We will come back to it."),
  number("Say each neighbor holds an atom with 0.2 eV, and k T = 0.025 eV. An atom in a notch has three neighbors, an atom alone on the face has one. How many million times longer does the one in the notch stay?", 8.89, "million times", "The difference in energy is 0.4 eV. Work out e to the power 0.4/0.025.", "0.4 ÷ 0.025 = 16, and e¹⁶ = 8.9 million. This is why a crystal builds itself so neatly: atoms in wrong places are gone in no time."),
  ask("Some faces of a crystal grow quickly outward, others slowly. Which ones do you see on the finished crystal?", 0, [["The slow ones", "Right. A fast face runs ahead and gets smaller, until it ends in an edge or a point. What is left are the faces that hardly grew: the smooth, tightly packed layers."], ["The fast ones, because they are the largest", "It sounds natural, but a face that moves out quickly is squeezed between its slower neighbors. Its edges close in, and it ends in a point."], ["All of them equally", "Then crystals would be nearly round. Their few flat faces show that something chooses."]]),
  read("Pattern and motif",
    "How can we describe all this order? Think of wallpaper. There is a motif, say a rose, and a rule for repeating it: this far to the right, that far up.",
    told({ kind: "pair", names: ["The lattice", "With the motif"], left: wallpaper(false), right: wallpaper(true) }),
    "The same is true of a crystal. Put a motif, one atom or a thousand, at every point of a regular set of points. The set of points is called the lattice. So a lattice is not made of atoms. It only says where to put them, like the pencil marks on the wall before you hang the paper. (The marks are blue in the sketch, and the motif is the rose.)"),
  read("Three steps to every point",
    "In a plane two steps are enough, call them a and b. One goes to the next rose in the row, the other to the next row. In space you need three:",
    "any lattice point = l a + m b + n c",
    told(threeSteps),
    "Here l, m and n are whole numbers. In words: go l steps of the first kind, m of the second and n of the third. With l = 2, m = 1 and n = 0, for example, you go two steps along a and one along b, as the orange arrows do. Whole numbers below zero mean steps the other way.",
    "The block with a, b and c as its edges is called a unit cell. Fill space with copies of it and you have the crystal."),
  read("Many cells, one size",
    "You can choose the steps in many ways. In a net of squares, take one step to the right and one straight up, and the cell is a square. Or take one step to the right and one up along the diagonal. It leads to a lattice point too, and now the cell leans.",
    told({ kind: "pair", names: ["Straight up", "Along the diagonal"], left: squareNet([0, 1]), right: squareNet([1, 1]) }),
    "But every smallest cell has the same volume. Why? The cells fill the whole space without gaps, and there is just one of them for every lattice point. So the volume of a cell is the room that belongs to one point. How you cut the space does not change how many points there are in it."),
  read("The test for a lattice",
    "The test for a lattice is this. Stand on one point and look around. Then stand on another. Everything must look exactly the same, in every direction.",
    told({ kind: "pair", names: ["A lattice", "Not a lattice"], left: lookAround(false), right: lookAround(true) }),
    "The corners of a chessboard pass the test. (Take a board without an edge.) From each corner you see a neighbor to the right, to the left, above and below. Now rub out every second corner in every second row. Next to some corners there is a gap, as above and below the orange one. Next to others there is none. What is left fails."),
  ask("Graphene is a sheet of carbon atoms at the corners of hexagons, like a honeycomb. Do the atoms alone form a lattice?", 1, [["Yes, all the atoms are carbon and all have three neighbors", "Look at where the neighbors are. For half of the atoms they form a Y, for the other half an upside-down Y."], ["No, the motif has two atoms", "Right. Next-door atoms see their neighbors in opposite directions, so they are not equal places. Take the two as a pair, and the pairs do form a lattice."], ["No, a honeycomb never repeats", "It repeats perfectly. Slide it by the right step and it falls on itself."]]),
  read("Which turns are allowed?",
    "Turn a square net by 90° and it looks the same. A net of triangles does this at 60°. Try it with regular pentagons and you fail: they leave gaps.",
    told(aroundOnePoint),
    "Is there a deeper reason? Yes, and it takes only a few lines. We take any lattice that looks the same after some turn, and ask what this does to one single step of it."),
  work("Turn the shortest step", ["Suppose a lattice looks the same after a turn by the angle θ (theta). Which angles can that be? Pick its shortest step in the plane, of length a, and let it point to the right. It is the blue arrow.", told(turnedStep)], [
    ["Turn that step by θ to the left: it is a step again", "The whole lattice looks the same after the turn. So where the turned step ends, there must be a lattice point.", point("first", "up")],
    ["Turn it by θ to the right: also a step", "If the lattice looks the same after a turn, it also does when you turn it back.", point("first", "down")],
    ["Go one of these two, then the other", "One goes to the right and up, the other to the right and just as much down. So the sideways parts cancel.", "One step slants up, the other slants down by the same angle. Where do you end up?", point("up", "down", "ways", "+sum")],
    ["You have moved 2 a cos θ along the first direction", "Each step has the length a, and its share along the first direction is a cos θ. There are two of them.", point("sum")],
    ["2 a cos θ = a whole number × a", "Two steps lead from a lattice point to a lattice point. And along that line the points are exactly a apart, with none in between, since a is the shortest step there is. In the sketch θ is 50°, and the two steps end between two points. So a turn by 50° is not possible.", point("points", "sum")],
    ["2 cos θ is a whole number", "Divide by a. The size of the lattice has dropped out."],
    ["It can only be 2, 1, 0, −1 or −2", "A cosine is never above 1 and never below −1.", "Which whole numbers can twice a cosine be?"],
    ["The angles are 0°, 60°, 90°, 120° and 180°", "The cosines are 1, ½, 0, −½ and −1. And that is all."],
  ], "A repeating pattern can look the same after a sixth, a quarter, a third or half of a turn. A fifth of a turn is impossible, and so are a seventh, an eighth and all the rest."),
  graph("Try every turn", "The slider chooses how many equal turns make a full circle. Look for whole numbers.", "turncheck", "Only 2, 3, 4 and 6 give a whole number. For 5 you get 0.618, for 8 you get 1.414. It holds in three dimensions as well, since the argument works in the plane across the axis of the turn."),
  read("Order that never repeats",
    "Since 1982 there is a footnote. Dan Shechtman looked at a metal alloy that had been cooled very fast, and found sharp spots like those of a crystal, but in a pattern of ten around the middle. So it looked the same after a tenth of a turn, which is 36°. And 2 cos 36° is 1.618, no whole number. No crystal can do that. People laughed at first.",
    "Our proof is right, and so was he. The proof begins with a lattice, a pattern that repeats in equal steps. In this alloy the atoms are in order, but the pattern does not repeat. Such things are called quasicrystals, and they brought him a Nobel Prize."),
  read("Seventeen wallpapers",
    "A pattern may have more symmetry than turns. It can have mirror lines: the part on one side is the mirror image of the part on the other. It can also have a glide: reflect it and slide it along the line by half a step, like footprints in the sand. The left foot is the mirror image of the right one, but half a pace farther on.",
    told({ kind: "pair", names: ["A mirror", "A glide"], left: footprints(0), right: footprints(1.5) }),
    "Now combine everything that fits together: steps, turns, mirrors and glides. How many truly different patterns are there in a plane? You may draw any motif you like, flowers, fish or letters, but the answer is always one of just 17 kinds. (The next steps count them.) The old tile makers of Granada in Spain used most of them, long before anyone could prove it."),
  read("Going deeper: count to seventeen",
    "(Steps called “Going deeper” work out in full what the others only use. You can pass them by.) Why 17, and not 16 or 20? We sort the patterns and count, box by box.",
    "Sort the patterns by their greatest turn. We have just shown that there are only five cases: none, a half, a third, a quarter or a sixth. With nothing but steps and turns, each case gives one pattern. That makes 5.",
    "Now come the mirrors and the glides. First we must know which nets fit a mirror line. Then we go through the five cases again."),
  work("Going deeper: which nets fit a mirror?", ["Let there be a mirror line. Which steps go with it? The whole pattern is its own mirror image. So if it has a step, it also has the mirror image of that step.", told(mirrorBox)], [
    ["A step and its image, added: a step along the line", "The two slant to opposite sides by the same amount. So the sideways parts cancel.", point("step", "image", "+sum")],
    ["The image taken away instead: a step straight across", "Now the parts along the line cancel.", point("step", "image", "+difference")],
    ["So there is always a box", "It has sides along and across the line. Let the sides be the shortest steps in these two directions, u along the line and w across it.", point("+box")],
    ["2 × any step = (step + image) + (step − image)", "The image comes in once with plus and once with minus. The first bracket is a whole number of u, the second a whole number of w."],
    ["So every step is made of half sides", "Divide by 2. A step can be some halves of u and some halves of w.", "Twice any step is made of whole sides. What is the step itself made of?"],
    ["½ u alone cannot be a step, and ½ w alone cannot either", "The sides u and w were the shortest in their directions."],
    ["½ u + ½ w may be a step", "Half of one and half of the other together lead to the middle of the box. Nothing forbids that. The step in the sketch is one of this sort.", point("step", "middle", "box")],
  ], "So there are just two nets: the plain box, and the box with an extra point in its middle."),
  work("Going deeper: no turn, one kind of line", ["The line may also be a glide. How many patterns are there, if no turn fits at all?", told({ kind: "pair", names: ["Plain box", "Middle point"], left: flags(false), right: flags(true) }), "On the left you see one of them. On the right, the box has a point in its middle. The orange lines are mirrors, the dotted ones glides. The flags are the motif, and one box is colored."], [
    ["A glide slides by half a side", "A glide done twice is a plain step along the line, because the two mirrorings cancel. The shortest such step is u. So one glide slides by ½ u."],
    ["Plain box: all mirrors, or all glides: 2", "A mirror, followed by the step w, is again a mirror, half a w farther on: a point at the distance x from the line goes to −x, and the step takes it on to w − x, just as far beyond ½ w as x is before it. So one mirror makes all the lines mirrors, and one glide makes them all glides. In the plain box you can have one or the other, and that makes 2 patterns.", point("left")],
    ["Middle point: a mirror, then the step to the middle, is a glide", "The step to the middle goes ½ u along the line and ½ w across. So after the mirroring you have also slid by ½ u, and that is a glide, along a line beside the first.", point("right.mirrors", "right.glides", "right.flags", "right.points")],
    ["And a glide, followed by that step, is a mirror", "The glide slides by ½ u and the step by another ½ u. Together that is a whole side, and a whole side changes nothing."],
    ["Middle point: 1", "In the box with a middle point you have no choice. Both are always there.", "How many patterns does this box give?"],
    ["2 + 1 = 3", "That makes 3."],
  ]),
  work("Going deeper: turns and lines together", ["Now add the turns, one case after the other. First the half turns and the quarter turns.", told(mirrorAndTurn), "The flag stands for the motif. Follow it from 1 to 2 to 3."], [
    ["With half turns, each line brings others straight across it", "The mirror swaps left and right. The half turn swaps left and right, and also up and down. So the two together swap only up and down, as from flag 1 to flag 3, and that is a mirror or a glide in the other direction.", point("start", "mirror", "image", "half turn", "turned", "+new line")],
    ["Half turns: 3 + 1 = 4", "In the plain box each of the two directions can have mirrors or glides: two kinds of mirrors, two kinds of glides, or one of each, so 3. The box with a middle point again gives 1."],
    ["Quarter turns: 2", "With quarter turns the box is a square, and the turn makes its sides alike. So there are mirrors along both or glides along both. (The lines along the diagonals come by themselves, for along them the square net is a box with a middle point.)", "A quarter turn carries one side of the box to the other. Can one have mirrors and the other glides?"],
  ], "Two cases are left, and both have a net of triangles."),
  work("Going deeper: lines in a net of triangles", ["With third and sixth turns the net is made of triangles. How can the lines lie in it?", told(triangleLines)], [
    ["Along its shortest steps, or halfway between them", "The first sort is drawn in orange, the second dotted. Only these lines fit the net. For either sort the net is a box with a middle point. So mirrors and glides always come together, and there is nothing to choose but the sort.", point("along", "halfway")],
    ["A mirror, followed by a turn, is a mirror turned by half as much", "Measure the angle from the mirror line. A point at the angle β goes to −β. A turn by θ takes it on to θ − β. That is just as far beyond ½ θ as β is before it. So it is the mirror image in a line at ½ θ."],
    ["Third turns: 2", "Half of a third of a circle is a sixth, and that leads from one shortest step to the next. So one mirror brings the others of its sort, but not those of the other sort. You can have one sort or the other.", point("along")],
    ["Sixth turns: 1", "Now half of a sixth of a circle is a twelfth, and that leads from a shortest step to the direction halfway between two. So with sixth turns you have both at once.", "And what is half of a sixth of a circle? Where does it lead?", point("along", "halfway")],
    ["5 + 3 + 4 + 2 + 2 + 1 = 17", "Now add up: only turns, then lines with no turn, with half, quarter, third and sixth turns."],
  ], "One thing we took on trust: that each of these cases can really be drawn, and in only one way. You can check it with paper and pencil, case by case."),
  ask("A wallpaper looks the same after a third of a turn about a certain point. A mirror line runs through that point. How many mirror lines run through it at least?", 2, [["One", "Then turn the wallpaper by a third. The line now lies in another direction, and the paper no longer looks the same. So there must be a line in that direction too."], ["Two", "The turn carries the first line to the second. But it carries the second on as well, to a place where these two are not."], ["Three", "Right. Each third of a turn carries a line to the next one, and after three you are back at the first. In the same way a quarter turn makes two lines out of one along the sides of the box. That is why we could count whole families at once."]]),
  read("Seven families",
    "In space there is more room. By the shape of their cells, crystals fall into seven families. Start with the most even one and take the evenness away, bit by bit. Six of the seven are drawn here.",
    "The cell may be a cube (cubic), as in salt, copper and diamond. Stretch the cube upward, and it is a box with a square floor (tetragonal). Make the floor longer one way too, and it is a box with three different sides (orthorhombic).",
    "Now push the box over. It may lean in one direction (monoclinic), as in gypsum. Or it may lean in all directions, with nothing equal at all (triclinic), as in the blue crystals of copper sulfate.",
    told(families),
    "Two families are left. The cell may stand on a six-sided pattern (hexagonal), as in ice, or on a three-sided one (trigonal), as in quartz."),
  read("Fourteen lattices",
    "In some families extra points can sit in the middle of the cell or of its faces, and still every point sees the same all around. The cube, for example, comes in three versions: points only at the corners, one more in the middle of the cube, or one more in the middle of each face.",
    told(threeCubes),
    "Count all versions of all families, and you get 14 lattices. (The next steps do it.) Auguste Bravais had the full list in 1848."),
  read("One lattice, three crystals",
    "Salt, copper and diamond all have the same lattice, the cube with points on its faces. How can that be, when they are so different?",
    told({ kind: "pair", names: ["Copper", "Salt"], left: frontFace(false), right: frontFace(true) }),
    "Only the motif differs. In copper it is one atom, in diamond two carbons, in salt one sodium and one chlorine. Put it at every point of the lattice, always in the same position, and the crystal is there. The sketch shows it on one face of the cube: in salt, a chlorine (green) sits half an edge to the right of every sodium (gold). The lattice says how it repeats, and the motif says what repeats."),
  read("Going deeper: count to fourteen",
    "Where can extra points sit, besides the corners? For each family we ask what its symmetry allows.",
    "Start with the families whose cells are upright boxes: the cube, the box with a square floor, and the box with three different sides. Such a lattice looks the same after half a turn about each of the three edges.",
    "We write every step in edges, as (x, y, z). The first number says how many times the first edge, and so on. So (1, 0, 0) is one whole first edge, and (½, ½, 0) leads to the middle of the floor."),
  work("Going deeper: only halves are allowed", ["Take any step (x, y, z) of the lattice, and use one of the half turns on it.", told(halfTurn)], [
    ["Half a turn about the first edge: (x, −y, −z)", "What lies along the axis stays. What lies across it goes to the other side. The lattice looks the same afterward, so that is a step too.", point("step", "turn", "+turned")],
    ["(x, y, z) + (x, −y, −z) = (2x, 0, 0)", "Add the two, and you have a step along the first edge.", point("step", "turned", "ways", "+sum")],
    ["2x is a whole number", "The edge is the shortest step in its own direction. So on this line there are points only at whole edges."],
    ["So are 2y and 2z", "Do the same with half turns about the other two edges. Extra points can sit only at halves."],
    ["(½, 0, 0) is out", "It would make a shorter edge.", "Could an extra point sit in the middle of an edge?"],
    ["Left: (½, ½, 0) and its like, and (½, ½, ½)", "The first is the middle of a face, and there are three kinds of faces. The second is the middle of the box."],
  ]),
  work("Going deeper: which can be there together?", ["The sum of two steps is a step. So one extra point can call for another.", thirdFace, "The first edge runs to the right, the second to the back, the third up."], [
    ["(½, ½, 0) + (½, 0, ½) = (1, ½, ½)", "Take the middles of two different faces. The orange step leads to the middle of the floor. The purple one is the step from a corner to the middle of the front, half an edge to the right and half an edge up. Go one after the other.", point("first", "second")],
    ["Apart from one whole edge that is (0, ½, ½)", "A whole edge leads to a point that looks the same, so we may take it away. What is left is the third face. So two pairs of faces always bring the third. In the sketch you see it at once: the two steps end in the middle of the right side.", "Take away the whole edge. Which point is left?", point("first", "second", "+third", "faces")],
    ["(½, ½, 0) + (½, ½, ½) = (1, 1, ½)", "Now a face and the middle of the box."],
    ["Apart from whole edges that is (0, 0, ½)", "Half an edge, and that is forbidden. So a face and the middle cannot both be there."],
  ], "So there are four choices: no extra point, one pair of faces, all faces, or the middle."),
  work("Going deeper: family by family", ["Now see which of the four choices fit each family, and which of them are really new.", told(smallerSquare), "The sketch is for the second line. It shows a square floor from above, one square in gold, with an extra point (orange) in the middle of each square."], [
    ["Three different sides: 4", "All four are possible. (Which pair of faces it is does not matter. Lay the box on another side, and it is floor and top.)"],
    ["Square floor: 2", "A quarter turn swaps two of the edges, so a single pair of faces must be floor and top. But a square net with points in the middle of its squares is just a smaller square net, turned by an eighth, like the purple square. So that is nothing new. And all faces is the same as the middle: over the smaller squares, the middles of the upright faces lie in the middle of the box. (From above such a middle is the green dot, over the edge of the large square and in the middle of the small one.)", point("large", "middles", "corners", "+small", "+face")],
    ["Cube: 3", "A third of a turn about the long diagonal carries each pair of faces to the next. So a single pair is out.", "A cube looks the same after a third of a turn about its long diagonal. Which of the four choices does not?"],
  ], "Upright boxes give 4 + 2 + 3 = 9 lattices."),
  work("Going deeper: the cells that lean", ["Now push the box over in one direction. Lay it so that its floor leans, with edges that do not meet at a right angle, and one edge stands upright on it (thick and purple in the sketch). Of the three half turns only the one about the upright edge is left. What does it say about a step (x, y, z), if z counts along the upright edge?", told(leaningCells)], [
    ["Half a turn about the upright edge: (−x, −y, z)", "What lies along the axis stays. What lies in the floor goes to the other side."],
    ["Add the two: (0, 0, 2z). Take one from the other: (2x, 2y, 0)", "The first goes straight up, the second lies in the floor. We take the smallest cell in the floor, so there every step is made of whole edges. Then 2x, 2y and 2z are whole numbers, as before."],
    ["An extra point lies at half the height, and not straight above a corner", "In the floor itself there is none, since its cell is the smallest. And (0, 0, ½) would make a shorter upright edge.", "Which places are left for an extra point?", point("left.places", "left.edges")],
    ["(½, 0, ½), (0, ½, ½) or (½, ½, ½), and only one of them", "The first two are middles of upright faces, blue in the sketch. The third is the middle of the box, in orange. Two of them together would add up to an extra point in the floor.", point("left.face", "left.middle")],
    ["All three are the same lattice", "You can cut the floor into cells in many ways. Take its diagonal as one of the edges, as the purple cell does, and the middle of the floor is now the middle of an edge. So the middle of the box has become the middle of a face.", point("right.first", "right.second", "right.same")],
    ["Leaning in one direction: 2", "No extra point, or one pair of faces."],
    ["Leaning in all directions: 1", "Now no turn is left, and so there is no reason to prefer a larger cell. Take the smallest cell and you are done."],
  ]),
  work("Going deeper: layers of triangles", ["Last come the third and sixth turns. Across their axis lies a net of triangles. How can the next layer lie above it?", { kind: "cell", type: "thirds", also: [
    ...[30, 150, 270].map((a): Part => ({ arrow: [[0, 0, 0], [...polar(1.7 / Math.sqrt(3), a), 0.9]], tone: "purple", name: "steps" })), { arrow: [[0, 0, 0], [0, 0, 2.7]], tone: "gold", name: "sum" },
  ], alt: "Four level layers of points, one above the other, each a net of triangles. The second is shifted, so that its points lie above the middles of triangles, the third is shifted once more, and the fourth lies straight above the first. From one point of the first layer three equal steps slant up to three points of the second. Another arrow leads straight up to the fourth layer." }], [
    ["Take a step to a higher layer, and the same step after a third and after two thirds of a turn", "The lattice looks the same after these turns, so all three are steps. They go up equally high and slant to three sides. (They are purple in the sketch. One of them comes toward you, so it looks short.)", point("steps", "layer1")],
    ["Add the three: straight up, three times as high", "The sideways parts cancel, like three people who pull equally hard from three sides.", point("steps", "+sum")],
    ["So a layer lies at a third, two thirds or the whole of the upright edge", "Three times its height must be a whole number of upright edges. It can lie at no other height."],
    ["None in between: 1", "Then each layer is straight above the last."],
    ["Layers at the thirds: 1", "This is the one in the sketch. Each layer is shifted to the middle of a triangle, for only there does a third of a turn carry the layer into itself. (A sixth of a turn does not: it carries the middle of a triangle to the middle of its neighbor. So this lattice is for third turns only.)", point("layer0", "layer1", "layer2", "layer3")],
    ["4 + 2 + 3 + 2 + 1 + 2 = 14", "Now add up all families: the three upright boxes, the two that lean, and the nets of triangles. The six-sided and the three-sided family share the last 2."],
  ]),
  ask("Someone draws a cube with extra points in the middle of the floor and the top, but not on the four side faces, and calls it a cubic crystal. Why can that not be?", 0, [["Turn a cube by a third about its long diagonal, and the floor becomes a side face", "Right. A cubic lattice must look the same after that turn. So if one pair of faces has points, all three have them."], ["The points in the faces are too close to each other", "How close they are does not matter for the symmetry. Copper has points in all six faces."], ["A cube can have points only at its corners", "The middle of the cube is allowed, and so are all the faces at once. Iron and copper are built like that."]]),
  number("In copper there is an atom at each of the 8 corners of the cube, and one in the middle of each of its 6 faces. But cubes stand side by side in all directions. A corner belongs to 8 cubes, and a face to 2. How many atoms does that make for one cube?", 4, "atoms", "Count an eighth for each corner and a half for each face.", "8 × ⅛ + 6 × ½ = 1 + 3 = 4. So this handy cube is not the smallest possible cell. The smallest one leans, and holds a single atom. We use the cube since it shows the symmetry."),
  read("Two hundred and thirty crystals",
    "So far we counted only lattices. Now add the symmetry of the motif: turns and mirrors that leave one point in its place. A single snowflake has six turns and some mirrors about its middle, a single brick has others. In a crystal they fit together in just 32 ways. (The deeper steps count them, first the turns and later the mirrors.)",
    "Then add glides, and a new thing, the screw, which is a turn and a step at once. We will see one soon. All together there are exactly 230 kinds, called space groups. This was worked out around 1890, by thought alone, twenty years before anyone saw an atom's place in a crystal. Every repeating crystal ever found is one of them."),
  work("All the turns of a cube", ["What is such a set of turns? Take a cube in your hand and count in how many ways you can turn it so that it looks as before. Look for the axes. The sketch shows one of each sort.", axes], [
    ["From face to face: 3 axes, 3 × 3 = 9 turns", "An axis through the middles of two opposite faces. The cube looks the same after one, two and three quarters of a turn. There are three such axes, since there are three pairs of faces.", point("from face to face")],
    ["From corner to corner: 4 axes, 4 × 2 = 8 turns", "The long diagonals. Look along one, and three edges meet at the corner in front of you. So the cube looks the same after one and two thirds of a turn.", "Hold a cube so that a corner points at you. After what part of a turn does it look the same?", point("from corner to corner")],
    ["From edge to edge: 6 axes, 6 × 1 = 6 turns", "Through the middles of two opposite edges. Here only half a turn works. There are twelve edges, so six pairs.", point("from edge to edge")],
    ["9 + 8 + 6 + 1 = 24", "The 1 is “no turn”. We count it too, because after it the cube looks the same as well."],
    ["Check: 6 × 4 = 24", "Any of the 6 faces can lie on the table, and with each you can turn the cube in 4 ways."],
  ], "This is one of the sets. Turns that belong together like this, always with quarters, thirds, halves and sixths only, are what a crystal has to choose from."),
  read("Going deeper: eleven sets of turns",
    "First take turns only. All their axes go through one point. Which sets of turns fit together? If two turns are in the set, then one after the other must be in it as well.",
    "Say there are N turns in the set, counting “no turn” as one of them. Put a ball around the point and mark a pole wherever an axis comes out. Every axis comes out at two places, like the axis of the Earth. In the sketch it is done for the turns of the cube, and three of the axes are dotted.",
    told(poles),
    "A pole is of order p if the smallest turn about it is a pth of a circle. Order 4 means quarter turns. Our plan is to count the poles in two ways and to compare."),
  work("Going deeper: count the poles in two ways", ["Every real turn has an axis, and the axis has two poles. Let us see what that says about the orders."], [
    ["To a pole of order p belong p − 1 real turns", "At order 4 these are the turns by one, two and three quarters. The fourth brings you back to where you were and is “no turn”."],
    ["Add up p − 1 over all the poles: 2 (N − 1)", "There are N − 1 real turns. Every real turn has two poles, so each is counted twice."],
    ["Poles of the same kind: N/p", "Two are of the same kind if some turn of the set carries one to the other. Let all N turns act on one pole. p of the N turns leave it where it is. In the same way p turns bring it to each other place. So it gets to N/p places, its own included.", "N turns act on one pole, and always p of them bring it to the same place. How many places are there?"],
    ["Each kind adds (N/p)(p − 1) to the sum", "N/p poles, each with p − 1."],
    ["sum over the kinds of (1 − 1/p) = 2 − 2/N", "Set the sum over all kinds equal to 2 (N − 1), and divide everything by N. On the left (p − 1)/p is 1 − 1/p."],
  ], "Test it with a single axis of order 4. There N is 4. The two poles are two kinds, since no turn carries one to the other. On the left ¾ + ¾ = 1½, and on the right 2 − 2/4 = 1½."),
  work("Going deeper: two kinds or three", ["This one line sorts everything. First, how many kinds of poles can there be?"], [
    ["Each term on the left is at least ½ and less than 1", "The order p is at least 2. So 1/p is at most ½, and it is never zero."],
    ["The right side is at least 1 and less than 2", "With at least one real turn N is 2 or more. So 2/N is at most 1."],
    ["So there are two or three kinds, never more", "One term is less than 1, and that is too little. Four terms make 2 or more, and that is too much.", "Each kind gives between ½ and 1, and all together must give between 1 and 2. How many kinds can there be?"],
    ["Two kinds: 1/p + 1/p′ = 2/N", "The left side is 2 − 1/p − 1/p′. Take the 2 away on both sides."],
    ["Both p and p′ are N", "No order is larger than N, since the turns about one pole are only a part of all N. So each of the two is at least 1/N. Together they are 2/N only if both are just 1/N."],
    ["4 sets, and 5 with the one that has no turn at all", "All N turns belong to one single axis. In a crystal it has the order 2, 3, 4 or 6."],
  ]),
  work("Going deeper: three kinds", ["With three kinds the left side is 3 − 1/p − 1/p′ − 1/p″."], [
    ["1/p + 1/p′ + 1/p″ = 1 + 2/N", "Take both sides away from 3. That is more than 1."],
    ["At least one of the orders is 2", "Three thirds make only 1."],
    ["2, 2 and p: always, so 4 sets", "½ + ½ + 1/p is 1 + 1/p, more than 1 for every p. It is an axis with half turns across it. With p = 2, 3, 4 or 6 that makes 4."],
    ["Otherwise a second order must be 3", "½ + ¼ + ¼ is only 1."],
    ["2, 3, 3: N = 12", "½ + ⅓ + ⅓ = 7/6. So 2/N is 1/6. These are the turns of a pyramid with four equal sides."],
    ["2, 3, 4: N = 24", "½ + ⅓ + ¼ = 13/12. So 2/N is 1/12. These are the turns of a cube.", "By how much is the sum more than 1, and what is N then?"],
    ["2, 3, 5: not in a crystal", "The next needs fifths of a turn, and no crystal has them. With 2, 3, 6 the sum is down to 1, and it is over."],
    ["5 + 4 + 2 = 11", "So there are 11 sets of turns."],
  ]),
  number("We passed over the orders 2, 3 and 5, since no crystal can have fifths of a turn. But a soccer ball has them, and so do many viruses. How many turns are in that set, with “no turn” counted as one? Use 1/p + 1/p′ + 1/p″ = 1 + 2/N.", 60, "turns", "½ + ⅓ + ⅕ is 31/30. So 2/N is 1/30.", "½ + ⅓ + ⅕ = 15/30 + 10/30 + 6/30 = 31/30. That is 1/30 more than 1, so N = 60. You can check it on the ball: it has 12 black patches with five sides, and each fits on itself in 5 ways. 12 × 5 = 60.", 0.005),
  read("Symmetry decides what a crystal can do",
    "Why all this counting? Because you can predict things from the pattern without knowing any forces.",
    "In a cube-shaped crystal, for instance, heat flows equally well in all directions. The three edges are equal, so heat has no reason to prefer one of them. That it then flows equally well along every slanted direction too is less plain, but the three equal edges turn out to be enough. The next lesson shows why."),
  read("Squeeze a crystal",
    "Or take piezoelectricity, a voltage that appears when you squeeze a crystal. Many crystals have a center of symmetry, also called a center of inversion: for every atom there is an equal one just as far away on the opposite side of the center. On the left of the sketch it is so. On the right the minus ion above the middle has no partner below.",
    told({ kind: "pair", names: ["With a center", "Without one"], left: squeezed(true), right: squeezed(false) }),
    "Squeeze such a crystal from two sides, as the purple arrows do. The squeeze looks the same from both directions, and so does the crystal. Then which way should the plus side point? There is no reason to choose one end over the other. So the voltage must be zero.",
    "Salt has such a center: stand on a sodium, and to every chlorine on your right there is one just as far on your left. Quartz has none. That is why there is quartz in a watch, and no salt."),
  ask("A new crystal gives a voltage whenever it is squeezed. What do you know about its pattern, before any X-ray picture?", 2, [["It must be a cube", "Some crystals built on cubes do it and others do not. The shape of the cell does not settle it."], ["It must contain metal atoms", "Sugar crystals do it too, with only carbon, hydrogen and oxygen."], ["It has no center of symmetry", "Right. With a center both ends would be equal, and no end could become the plus side."]]),
  read("Stairs in a crystal",
    "One thing is left from the list of 230: the screw. Turn by a third, say, and move up by a third of a cell, like stairs in a tower. After three such moves, from one purple atom to the next, you have turned once around and are one whole cell higher. There everything looks as before. So a screw fits into a repeating pattern, as a glide does.",
    told({ kind: "pair", names: ["Left-hand stair", "Right-hand stair"], left: stairs(-1), right: stairs(1) }),
    "Quartz is built like such stairs. They can wind to the left or to the right, so there are two kinds of quartz, mirror images of each other. You can turn a left-hand stair as you like, it never becomes a right-hand one. The two kinds turn the direction of polarized light in opposite ways."),
  read("Going deeper: now the mirrors",
    "Mirrors turn left into right, and no turn can do that, as with the two kinds of quartz. Before, we found 11 sets of turns. What can mirrors add?",
    "Call it an inversion if every point goes to the opposite side of the center. We met it when we squeezed a crystal. A mirror is half a turn followed by an inversion. Check it in the sketch, with the floor as the mirror: half a turn about the upright axis brings a point to the other side of the axis, at the same height. The inversion brings it back to the first side, but now it is below the floor. That is its mirror image.",
    told(floorMirror),
    "In the same way everything that is not a turn is some turn followed by an inversion. So we only need to ask where inversions can come in."),
  work("Going deeper: with the inversion, or without it", ["Take a set that has more than turns in it. There are two cases."], [
    ["The inversion itself is in the set: 11 more", "Then for every turn there is also the turn with an inversion. That doubles one of the 11 sets."],
    ["It is not: half are turns, half are turns with an inversion", "Take one of the second sort and do it after each of the turns. That gives all the others of the second sort, one for each turn. So there are equally many of both."],
    ["Leave the inversions away: one of the 11 sets, split into two halves", "One half were plain turns before, and they are a set by themselves. The other half had an inversion."],
    ["Rule for the halves: like even and odd numbers", "Two from the second half, one after the other, make one of the first, because two inversions cancel. One from each half make one of the second.", "Do two inversions, one after the other. What do you have?"],
  ], "So count the ways to split. (Ways that differ only in how you hold the crystal count once.)"),
  work("Going deeper: count the ways to split", ["Go through the 11 sets. Which of them can be split into two such halves?"], [
    ["One axis of order 2, 4 or 6: 3 ways", "Keep every second turn, so one way each. At order 4 these are the half turn and “no turn”, and the two quarter turns get an inversion. (Three turns cannot be halved.)"],
    ["An axis with half turns across it: 4 ways", "Keep the turns about the axis, and give the inversion to the half turns. That makes 4, one for each p."],
    ["The same with p = 4 or 6: 2 ways more", "If p is 4 or 6 there is a second way: keep every second turn about the axis and every second half turn."],
    ["The cube: 1 way", "Keep the 12 turns of the pyramid that fits into it."],
    ["And the pyramid? None", "Take a turn from either half, do it twice, and you always land in the first half, as odd plus odd is even. But each of the pyramid's 8 third turns is another third turn done twice: two thirds and two thirds are four thirds, a full circle and one third. So all 8 would have to be in the first half, and that has room for only 6.", "Half of its 12 turns are 6. Can you split it?"],
    ["3 + 4 + 2 + 1 = 10", "All together there are 10 ways."],
    ["11 + 11 + 10 = 32", "The sets of turns, the same with an inversion, and the split ones."],
  ]),
  read("Going deeper: on to 230",
    "For the 230 you go on in the same spirit. Take each of the 32 with each lattice that fits it, and let every turn and mirror slide along by a part of a step, as the glides and the screws did.",
    "It is the same kind of sorting, but it fills a book. So here we only tell you how it ends."),
  read("How strong should metal be?",
    "In copper the atoms lie like oranges in a box, each layer in the hollows of the one below. No packing of equal balls is tighter. Such smooth, dense layers can slide over each other, and they are called slip planes.",
    "Remember these words: to bend a metal is to slide its layers. It does not tear them apart. After the slide the atoms lie in hollows again, only in other ones."),
  read("Two ways to pile oranges",
    "There are two neat ways to go on piling. Lay one layer of oranges on the table, each with six others around it. Between any three that touch there is a hollow. A layer has twice as many hollows as oranges, so the next layer can fill only half of them.",
    told(oranges, "A cube with an atom at each corner and one in the middle of each face. A plane on a slant, through three corners, is colored. It is one of the dense layers"),
    "Say the second layer lies in the orange hollows. The third layer may then lie exactly above the first, as in zinc. Or it may lie above the hollows that were left empty, the purple ones, as in copper. It sounds like a trifle.",
    "But the first pile has dense layers in only one direction, flat on the table. The second turns out to be a cube standing on its corner. A cube has four long diagonals, from corner to corner, and across each of them lie dense layers. One is colored in the sketch. So it has them in four directions. That is why copper can give way however you push, and zinc is more brittle."),
  work("What it should take", ["How much stress, force per area, does it take to slide one layer over the next? All atoms of a layer have to climb out of their hollows together. Let x be the slide, counted in steps from one hollow to the next.", told(slide)], [
    ["At x = 0 and x = 1: no stress", "There the atoms lie in their hollows. Nothing has to hold them.", point("in the hollows")],
    ["At x = ½: no stress either", "Halfway, each atom is on top between two hollows, and both pull equally. Before that point the layer pulls back, and after it the layer is pulled on into the next hollow.", "Halfway between two hollows, which way is the layer pulled?", point("on top", "+pulls")],
    ["stress = S sin(2π x)", "The stress rises, falls to zero halfway, and then pulls the other way. A smooth wave with one full swing for each step describes it roughly. S is the top of the wave, and that is what we want to know."],
    ["Small slide: stress = G × x", "The start of the wave must fit the ordinary stiffness of the metal. We call that G: small stress = G × (slide ÷ distance between layers). If the step and the distance are about equal, that is G × x."],
    ["S × 2π x = G × x, so S = G/2π", "For a small x the sine is nearly 2π x itself. So the wave begins as S × 2π x, and it must begin as G × x.", "For small angles, what is the sine nearly equal to?"],
    ["stress = (G/2π) sin(2π x)", "This is the whole wave. Its top, a quarter of the way along, is G/2π. And 1 ÷ 6.28 is 0.16, so that is about a sixth of G."],
    ["Copper: 48 ÷ 6.28 = 7.6 billion N/m²", "The stiffness G of copper is 48 billion newtons per square meter."],
  ], "That should be the strength. At a smaller stress the layer springs back. At a larger one it slides on and on."),
  graph("Slide a whole layer", "The first value is for copper. Aluminum has 26, iron about 82, tungsten 160.", "slipforce", "For copper the top is at 7.6 billion newtons per square meter. Better sums give 2 to 3 billion. But a real crystal of pure copper starts to give way at about 1 million! It is thousands of times weaker than it should be. Something in our picture is badly wrong."),
  read("The wrinkle in the carpet",
    "How do you move a heavy carpet by a few centimeters? Not by pulling at one end. Then the whole carpet has to rub over the floor at once.",
    "You make a wrinkle at the other end and push it across. At every moment only the wrinkle moves, and that is easy. When it has come out on the far side, the whole carpet has moved.",
    told(carpet),
    "Follow it in the sketch from 1 to 4. To make the wrinkle you pull the left edge in a little. What the wrinkle has passed (orange) lies that much farther to the right. What is still ahead of it (blue) has not moved at all. The dotted lines show where the edges were at first."),
  read("A page that ends halfway",
    "In 1934 Geoffrey Taylor, Egon Orowan and Michael Polanyi saw, each on his own, that metals must do the same. No crystal is perfect. Somewhere a layer of atoms ends in the middle, like a page that goes only halfway down a book. The edge of that extra layer is called an edge dislocation. The sketch shows it from the side, with the extra layer in orange. The arrow is the push.",
    told(extraLayer),
    "Around it the atoms are out of place, half way between two hollows. There, as we have just seen, an atom is pulled equally to both sides. Some atoms are a bit before the middle and are pulled back, others are a bit past it and are pulled on, and the pulls nearly cancel. So a small push is enough to move them on, and the fault moves by one atom.",
    "So it runs through the crystal, and when it comes out at the side, one half has slid by one step over the other. (Look at the left edge of the first picture. There the fault has already passed, and the upper half has moved on by one step.) It is the same slide as before. But no layer ever had to move all at once.",
    "Twenty years later, electron microscopes showed the lines themselves, running through thin metal foil."),
  graph("Send the fault along the row", "Each point on the axis is an atom of the upper row. Move the fault from left to right and back.", "wrinkle", "Far to the left the atoms have already moved by one full step. Far to the right they have not moved yet. Only about five atoms at the fault are on their way at any time, out of billions in the row."),
  ask("Why is a real metal so much weaker than a perfect crystal?", 0, [["The atoms slide a few at a time, with the help of a fault that runs through", "Right. The perfect crystal must move a whole layer at once, millions of atoms by millions."], ["Its bonds are weaker than we think", "The bonds are fine. The stiffness of the metal shows it."], ["There are holes between the grains", "Even a single crystal without any grains is just as weak. In fact, it is weaker."]]),
  read("Making metals strong",
    "So to make a metal harder, stop the wrinkles. Hammer or bend it, and new dislocations are made by the million. They run into each other, tangle and block. It is like a carpet with many wrinkles that cross: none of them can get through any more.",
    "A bar of copper grown as one single crystal can be bent with two fingers, once. Try to bend it back and you cannot. The bending itself has filled it with tangles. A paper clip bent back and forth gets stiff in the same way, and in the end it breaks."),
  read("Foreign atoms and small grains",
    "Or mix in a few foreign atoms for the wrinkles to get caught on. A larger or smaller atom bends the rows around it, and a dislocation that has come to rest there needs an extra push to leave. That is what tin does in bronze and carbon does in steel.",
    "Small grains help as well, because a dislocation cannot easily cross from one grain into the next. The rows there run in another direction."),
  read("Heat makes it soft again",
    "Heat undoes the hammering. In a glowing metal the atoms can move about, the tangles dissolve, and new, clean grains grow. The metal is soft again. A smith uses both, in turn.",
    "And if you grow a very thin hair of metal with no fault that can move, a whisker, it comes close to the strength we worked out at first. So that sum was right all along, for a perfect crystal.",
    "So the outline is clear. But to work out beforehand, from the atoms alone, just how strong a new alloy will be is still very hard. Much of it is found by trying."),
  number("In soft copper all the dislocation lines in one cubic centimeter add up to about 10 km. In hammered copper it can be 10,000 times as much, enough to go more than twice around the Earth. The strength goes as the square root of this length. How many times stronger is the hammered copper?", 100, "times", "The square root of 10,000.", "100 times. When there are more lines, the free stretches between two knots are shorter, and shorter stretches are harder to push through. The odd thing is that faults make a metal weak, and very many faults make it strong again."),
  ask("A coppersmith hammers a bowl until the copper gets stiff and is about to crack. What helps?", 1, [["Hammer more gently", "It still makes new dislocations, only more slowly. The old tangles stay."], ["Heat it until it glows, and let it cool", "Right. The hot atoms rearrange themselves and most of the tangles vanish. Then you can go on hammering."], ["Cool it with ice", "Cold atoms move even less, so all the tangles stay where they are."]]),
  read("The answer to the growing puzzle",
    "We left a crystal stuck, with all its layers complete. A new layer needs a small island of atoms to begin with. As long as the island is small, most of its atoms sit at the edge and are badly held, so it falls apart again. Only an island that happens to get large enough goes on growing.",
    "That is so rare that by the sums a new layer should start only if the water holds far more salt than it can keep, 25 to 50% too much. But real crystals grow well with less than 1%. Why?"),
  read("A ramp without an end",
    "Again it is a fault, of another kind. Cut a stack of paper from one side to the middle, and shift one lip of the cut up by the thickness of one sheet. Now the pages are no longer separate. Go once around the end of the cut, and you are one page higher. They form one single winding ramp, like a parking garage. This is a screw dislocation.",
    told(ramp),
    "Where it comes out of the crystal's face there is a step, the orange wall in the sketch, that can never be completed. On a flat face the step moves outward until it reaches the edge, and then it is gone. Here one end of the step is held fast at the middle. Atoms fill in along the step, the step just winds around, and there is always a notch for the next one.",
    "Charles Frank proposed this in 1949. Soon after, people looked at crystal faces under the microscope and found the spirals. So without faults, crystals would hardly grow and metals would hardly bend."),
  ask("Two salt crystals hang in water with 1% too much salt. One is perfect. In the other a screw dislocation comes out at the top face. What happens?", 2, [["Both grow equally, since the water is the same", "The water brings atoms to both. But only one of them offers a place where they stay."], ["The perfect one grows, and the other falls apart at its fault", "A fault sounds like damage. Here it is a help, because it keeps an edge open for new atoms."], ["The faulty one grows at its top, the perfect one hardly at all", "Right. The step of the ramp never comes to an end. On a perfect face each finished layer needs a new start, and for that 1% is far too little."]]),
  read("A crystal in a soup bowl",
    "Do you want to see all of this? In 1947 Lawrence Bragg and John Nye made a crystal out of soap bubbles. Blow air at a steady rate through a very thin nozzle just under soapy water, so that all the bubbles come out equal, 1 or 2 millimeters wide.",
    "They float together and pack into a neat, six-sided raft. The water surface pulls them together. It is drawn up a little around each bubble, and as a bubble always floats upward, it climbs the slope beside its neighbor. And when they touch they push back. That is just what atoms in a metal do: pull from a little way off, and push when they touch."),
  read("Look along the raft",
    "Blow a large raft and look at it from the side, at a low angle. You see patches with rows in different directions: grains, with ragged borders between them. Here and there a single bubble is missing. And if one bubble is too large or too small, it bends the rows over a wide patch around it, as a foreign atom does in an alloy.",
    "Now push gently on the edge of the raft. A row ends in the middle of a patch, and this end darts across like lightning: a dislocation! Stir the raft and it becomes a mess of tiny grains. Leave it alone, and the large grains slowly eat the small ones, just as in hot metal.",
    "The model is flat, and bubbles are not atoms. But it shows in a minute what is very hard to see inside a piece of metal."),
], [
  "Crystals are patterns of atoms that repeat. The faces show the layers inside, and X-rays measure them.",
  "They are held by opposite charges, by shared electrons, by weak sticking between molecules, or by the free electrons of a metal.",
  "A crystal is a lattice, l a + m b + n c, with a motif at every point.",
  "Since 2 cos θ must be a whole number, only half, third, quarter and sixth turns are possible. There are 17 patterns in a plane and 230 in space.",
  "Symmetry alone can forbid things, such as a voltage from squeezing a crystal with a center.",
  "Metals bend because dislocations run through them. Block them, and the metal gets hard.",
  "Screw dislocations let crystals grow, because their step never ends.",
  "What comes next: how a crystal answers a push that comes at a slant. Much later, electrons will run through these rows of atoms as waves.",
]);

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
const mirrorBox: Of<"free"> = { kind: "free", shows: "An upright mirror line. One step slants to the right, its mirror image just as much to the left. One after the other they lead straight up along the line. The step from the tip of the image to the tip of the first one leads straight across. These two steps are the sides of a box", points: { O: [0, 0], P: [1.7, 1.45], Q: [-1.7, 1.45], U: [0, 2.9], W: [3.4, 0], UW: [3.4, 2.9] }, parts: [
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
  return { kind: "free", shows: "An upright mirror line and a point on it. Flag 1 stands at the upper right. The mirror carries it to the upper left, flag 2. Half a turn about the point carries flag 2 to the lower right, flag 3. Flags 1 and 3 are mirror images of each other in a horizontal line through the point", parts: [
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
  return { kind: "free", shows: "A level floor with a vertical axis. A point above it goes half a turn around the axis to the other side, at the same height. The inversion takes it through the center to a place below the floor, straight under the start. That is the mirror image of the start in the floor", view: { turn: 16, lift: 22 }, parts: [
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

export const LESSON = lesson("crystals", "Crystals", "Why is salt cubic and snow six-sided?", "Learn how repeating atoms make crystals, what holds them, which patterns are possible, how crystals grow, and why metals bend at a thousandth of the strength they ought to have.", 144, [
  read("Inside every grain",
    "Put a few grains of table salt under a magnifying glass and you'll find little cubes. Crush one, and the pieces are little blocks again. Snowflakes have six sides, never five or seven. And quartz has flat faces that meet at the same angles in every stone, whether it's a tiny splinter or as big as your fist.",
    "Nobody carves them like that, so the shape has to come from inside. The atoms in a crystal are stacked in a pattern that repeats millions of times in every direction, and the flat faces are that pattern showing through.",
    "So we'll want to know what holds the atoms in their places, which patterns are possible, and how a crystal ever manages to build itself so neatly. At the end we'll run into a real puzzle, because if you calculate how strong a perfect piece of copper should be, you get an answer that's thousands of times too big."),
  read("Many small crystals, or none",
    "Crystals may sound like something from a jewelry store, but nearly every rock, metal and salt is crystalline inside. A piece of iron doesn't look like it because it's made of thousands of small crystals, called grains, that grew together at odd angles. On a new zinc bucket or lamp post the grains are big enough to see with the naked eye.",
    "Glass is different. As it cooled, its atoms got too sluggish to move before they had found their places in a pattern, so they're stuck in a jumble."),
  ask("Why does a crystal have flat faces?", 1, [["Someone cut it and polished the sides", "Gems are cut, but nobody cuts grains of salt."], ["Its atoms are arranged in regular layers", "Right. The faces follow the layers."], ["Running water wore it smooth over the years", "Water rounds things off, as it does with pebbles."]]),
  read("How do we know?",
    "Layers would certainly explain a lot. If you pile up identical bricks, the pile has flat sides, and the angles between those sides depend only on the shape of the brick. So a small pile and a huge one have the same angles, which is just what people had noticed in quartz. But for a long time the layers were only a good guess.",
    "Then, in 1912, Max von Laue had X-rays sent through a crystal, and a pattern of sharp spots showed up on the photographic plate. X-rays are waves, and their wavelength is about the same as the distance between atoms. Each layer of atoms reflects a little of the wave, and only at certain angles do all those reflections arrive in step. That's where you get a spot."),
  work("At which angles?", ["We found the rule in the lesson on diffraction, but it's worth going through again, because it's how we know almost everything about crystals. Take two layers of atoms a distance d apart, and let an X-ray come in at an angle θ (theta) to the layers. The upper layer reflects part of it, and the lower layer reflects another part.", { kind: "layers", angle: 22.6 }], [
    ["The lower path is longer", "The wave that goes down to the lower layer has to travel a bit farther and then come back up, so it comes out behind the other one.", point("rays")],
    ["Extra distance on the way down: d sin θ", "The dotted line d runs straight from one layer to the next, and the front of the wave crosses the ray at a right angle. Together they make a right triangle whose long side is d. The extra distance, in orange, is the side opposite the angle θ, so the sine gives it to us.", point("+extra0", "square", "gap", "angle")],
    ["Down and up: 2 d sin θ", "The way up adds the same amount again.", point("extra0", "+extra1")],
    ["2 d sin θ = m λ", "The two waves come out in step if the extra distance is one whole wavelength λ (lambda), or two, or three. So m can be any whole number.", "How much longer can the lower path be if crest has to meet crest?"],
    ["d = 0.2 nm, λ = 0.154 nm: sin θ = 0.154 ÷ 0.4 = 0.385", "Let's try real sizes, with m = 1. The angle with this sine is 22.6°."],
  ], "The spots are so sharp because there are thousands of layers, not just two. If you're even slightly off the right angle, each layer lags a little more than the one above it, and all those reflections together cancel out."),
  read("From spots to atoms",
    "The angles of the spots tell you how far apart the layers are. Their brightness tells you what sits in between. Suppose there are other atoms exactly halfway between two layers. For the m = 1 spot, their wave comes out half a wavelength behind, crest on trough, and makes the spot weaker. So you guess a pattern, calculate how bright each spot should be, compare that with the photograph, and improve your guess.",
    told(salt),
    "Salt was one of the first crystals solved this way, by William Bragg and his son Lawrence, and it held a surprise. The formula is NaCl, one sodium for each chlorine, so chemists had pictured a crystal full of little pairs. There aren't any. The sodium in the middle of the drawing has six chlorines around it, all equally close, and every chlorine has six sodiums around it in the same way. Later the same method revealed the shape of DNA and of thousands of proteins."),
  work("How much room has one atom?", ["You can also get the distances in salt without any X-rays, just by weighing it, as long as you know how many atoms there are. In 58.4 grams of salt there are 6.02 × 10²³ sodiums and just as many chlorines, and a cubic meter of salt weighs 2,165 kg."], [
    ["0.0584 ÷ 2,165 = 2.70 × 10⁻⁵ m³", "First we need the volume of those 58.4 grams, so we divide the mass by the mass of a cubic meter."],
    ["2 × 6.02 × 10²³ = 1.204 × 10²⁴ atoms", "Sodiums and chlorines both take up room, so we count them together."],
    ["2.70 × 10⁻⁵ ÷ (1.204 × 10²⁴) = 2.24 × 10⁻²⁹ m³", "Sharing the volume among all the atoms gives the room for one of them."],
  ], "In salt the atoms stand in rows at right angles to each other, like boxes on a shelf, so the room that belongs to each one is a tiny cube."),
  number("You can find the distance in salt without X-rays, if you know how many atoms there are. 58.4 grams of salt contain 6.02 × 10²³ sodiums and as many chlorines, and one cubic meter weighs 2,165 kg. So each atom has a little cube of 2.24 × 10⁻²⁹ cubic meters for itself. How long is the side of that cube, in nanometers? (1 nanometer is 10⁻⁹ m.)", 0.282, "nm", "Take the cube root. It's easier if you write 2.24 × 10⁻²⁹ as 22.4 × 10⁻³⁰, because the cube root of 10⁻³⁰ is 10⁻¹⁰.", "The cube root of 22.4 is 2.82, so the side is 2.82 × 10⁻¹⁰ m = 0.282 nm. X-rays agree: with a wavelength of 0.154 nm the first strong spot comes at θ = 15.85°, and 0.154/(2 sin 15.85°) = 0.282 nm. That makes a grain of salt a third of a millimeter wide about a million atoms across."),
  read("Five kinds of glue",
    "So we know where the atoms are. What keeps them there? It always comes down to electricity and quantum mechanics, but atoms have several different ways of using them, and that's a big part of why some crystals are hard and others soft, and why some shatter and others bend.",
    "To compare them, we'll ask how much energy it takes to pull the crystal apart, counted for each atom in electron volts. One electron volt, or eV, is the energy an electron gains when it's pulled through 1 volt.",
    "The number to compare that with is heat. At room temperature the jiggling of an atom carries only about 0.025 eV. So a bond of several eV hardly notices the jiggling, while one of less than a tenth of an eV survives only in the cold."),
  read("Ions, and shared electrons",
    "In salt, each sodium has given an electron to a chlorine. That leaves the sodium with a plus charge and the chlorine with a minus charge, and these charged atoms, called ions, attract each other. This is an ionic bond. Pulling all the ions apart costs about 8 eV for each pair.",
    "In diamond, nobody gives anything away. Neighboring atoms share electrons, two for each bond, and because these electrons spend much of their time between the two atoms, they pull on both. Such covalent bonds are strong, more than 7 eV for each atom. They also point in definite directions, four from every atom.",
    "Those directions are what make diamond so hard. To dent it, you'd have to twist its bonds away from the directions they want, and they resist. Silicon and germanium are built the same way."),
  read("Weak glue, and the glue of metals",
    "Some atoms and molecules are complete in themselves and have no use for a neighbor's electrons. Even they stick together a little, as in solid argon or mothballs. The reason is that electrons are always sloshing around. At any moment an atom has slightly more of them on one side, which makes that side minus and the other side plus. The electrons in the next atom feel this and shift too, so a plus side ends up facing a minus side and the two atoms attract. A moment later both have sloshed the other way, still in step, and they still attract.",
    told({ kind: "pair", names: ["Now", "A moment later"], left: sloshing(1), right: sloshing(-1) }),
    "This is molecular bonding, and it's weak. For argon it's less than a tenth of an eV, so solid argon melts at −189 °C.",
    "A metal does something else again. Its outer electrons don't belong to any particular atom but flow freely through the whole piece. Every atom has given some away and is left with a plus charge, so the atoms repel each other, but they're all attracted to the sea of minus charge flowing between them. This is metallic bonding, a glue that doesn't care about direction. In copper it's worth about 3.5 eV for each atom."),
  read("The glue of ice",
    "Ice uses the fifth kind, which is stronger than the weak sticking and weaker than the rest. In a water molecule the oxygen pulls the electrons toward itself, so it's slightly minus and the two hydrogens are slightly plus. A hydrogen of one molecule is then attracted to the oxygen of the next, and that's called a hydrogen bond. Pulling one molecule out of the ice takes about half an eV.",
    told(iceRing),
    "The drawing shows six molecules in a ring. Each one points one hydrogen at the next molecule, along the dotted line, and its other hydrogen outward, to a molecule we haven't drawn. An oxygen can accept two hydrogens from other molecules as well, so every molecule ends up with four neighbors, in an open, six-sided pattern.",
    "Now you know why snowflakes have six sides. You also know why ice floats: the open pattern takes up more room than the crowded molecules of the liquid, so ice is lighter than water."),
  read("Two kinds in one crystal",
    "A crystal can even use two kinds of glue at once. In graphite, each carbon atom shares electrons with its neighbors in a flat sheet, but one sheet only sticks weakly to the next.",
    told(graphite),
    "So the sheets themselves are very strong, but they slide off each other easily. When you write with a pencil, that's what you're doing: leaving sheets of graphite behind on the paper."),
  ask("Candle wax is made of long molecules. Inside each one, carbon atoms share electrons, just as in diamond. Yet wax melts at 60 °C, and no flame can melt a diamond. Which bonds let go when wax melts?", 1, [["The shared electrons between the carbon atoms", "Then the molecules would fall to pieces, and you wouldn't get wax back when it cooled. Each of these bonds takes more than 3 eV to break, and at 60 °C heat has only about 0.03 eV to offer."], ["Only the weak sticking between molecules", "Right. The molecules stay whole and begin to slide past each other. A diamond has no separate molecules, because the whole stone is one big network, so nothing in it can come loose without breaking shared bonds."], ["The bonds between the plus and minus ions", "There are no ions in wax, because none of its atoms has given an electron away."]]),
  ask("Hit a grain of salt and it shatters. Hit a piece of gold and it flattens. Why?", 2, [["Gold atoms are held together much more weakly than the ions in salt", "Pulling an atom out of gold costs about as much as pulling one out of salt, so the strength of the glue can't be the reason."], ["Gold isn't a crystal, so it has no layers that could split apart", "It is a crystal, like all ordinary metals."], ["Sliding brings equal charges together in salt, but not in gold", "Right. When a layer of salt slides, in most directions plus ends up facing plus, the layers repel, and the crystal splits. In gold every atom is the same, and the free electrons hold the new neighbors just as well as the old ones."]]),
  read("How a crystal grows",
    "Now that we know what holds atoms together, we can watch a crystal build itself. Put a small crystal into very salty water. Atoms keep landing on it from the water and wandering around on its faces, but most of them leave again. An atom sitting alone on a flat face touches the crystal only from below, so it's held weakly and heat soon knocks it off.",
    "If that were the whole story, no crystal would ever get any bigger. There has to be some place on the surface where an atom gets a better grip."),
  read("The notch",
    "Suppose there's an unfinished layer on the face, and one of its rows stops partway, like the top row of a brick wall when the bricklayer has gone home for the day.",
    told(notch),
    "An atom that lands in that notch, like the orange one, has neighbors below, behind and beside it. With three neighbors instead of one it's held three times as well, and it stays. Now the notch has moved over by one atom and is ready for the next. That's how the row fills up, and then the next row, until the whole layer is finished."),
  work("How long does an atom stay?", ["How much difference does a better grip really make? An enormous one, because the time an atom stays grows as e^(W/(k T)). Here W is the energy that holds it, T is the temperature, and k is Boltzmann's constant. Let's see where that comes from and then compare two atoms, one held by W and the other by 0.1 eV more."], [
    ["Chance of a strong enough kick: e^(−W/(k T))", "To get away, the atom needs the energy W all at once. In the lesson on evaporation we found how rarely heat gives one atom that much."],
    ["Time it stays goes as e^(W/(k T))", "The rarer the kick, the longer the wait. So the time goes as 1 over the chance, and that changes the sign in the exponent.", "The chance of a kick gets ten times smaller. What happens to the time?"],
    ["Longer by the factor e^((W + 0.1)/(k T)) ÷ e^(W/(k T)) = e^(0.1/(k T))", "To compare the two atoms, we divide their times. Dividing powers means subtracting the exponents, so W drops out and only the difference in energy matters."],
    ["e^(0.1/0.025) = e⁴", "At room temperature k T is about 0.025 eV, and 0.1 is four times that."],
    ["e⁴ = 55", "The number e is 2.718, its square is 7.39, and squaring that gives 54.6. So with only 0.1 eV of extra grip, the atom stays 55 times as long."],
  ], "That exponential is why a crystal can be so choosy about where its atoms end up."),
  read("Stuck!",
    "But look at what happens when the layer is finished. The notch is gone, and all that's left is a flat face where nothing sticks. Before the crystal can grow any more, some atoms have to start a new layer.",
    "That's very hard, because the first few atoms up there are all badly held. The first one has nobody beside it, and the second has only the first. Most of them are gone before the next one arrives. So by our reasoning crystals should get stuck all the time, and yet they grow. Keep that puzzle in mind, because it will take us almost to the end of the lesson to solve it."),
  number("Say each neighbor holds an atom with 0.2 eV, and k T = 0.025 eV. An atom in a notch has three neighbors, an atom alone on the face has one. How many million times longer does the one in the notch stay?", 8.89, "million times", "The notch has two extra neighbors, so the difference in energy is 0.4 eV. Work out e to the power 0.4/0.025.", "0.4 ÷ 0.025 = 16, and e¹⁶ = 8.9 million. That's why a crystal builds itself so neatly: an atom in the wrong place is gone almost at once, and one in the right place stays."),
  ask("Some faces of a crystal grow quickly outward, others slowly. Which ones do you see on the finished crystal?", 0, [["The slow ones", "Right. A fast face runs ahead of its neighbors and gets smaller as it goes, until it ends in an edge or a point. What's left are the faces that hardly grew, the smooth, tightly packed layers."], ["The fast ones, because they are the largest", "That sounds natural, but a face that moves outward quickly gets squeezed between its slower neighbors. Its edges close in until it ends in a point."], ["All of them equally", "Then crystals would be nearly round. They have only a few flat faces, so something must be choosing among them."]]),
  read("Pattern and motif",
    "We've talked about the pattern as if we knew what that word means. To find out which patterns are possible, we need to say it precisely, and wallpaper is a good place to start. A wallpaper has a motif, a rose for example, and a rule for repeating it: this far to the right, and this far up.",
    told({ kind: "pair", names: ["The lattice", "With the motif"], left: wallpaper(false), right: wallpaper(true) }),
    "A crystal works the same way. You take a regular set of points and put the same motif at each one. The motif can be a single atom or a group of thousands. The set of points is called the lattice.",
    "Keep in mind that a lattice isn't made of atoms. It only tells you where the motifs go, like pencil marks on a wall that show you where to hang the pictures."),
  read("Three steps to every point",
    "How do you describe such a set of points? In a plane you need only two steps, a and b. One takes you to the next rose in the row, and the other takes you to the next row. In space you need a third step, c, and then you can reach every point:",
    "any lattice point = l a + m b + n c",
    told(threeSteps),
    "Here l, m and n are whole numbers that say how many steps to take of each kind. For l = 2, m = 1 and n = 0 you take two steps along a and one along b, which is the path of the orange arrows. Negative numbers mean steps backward.",
    "The block that has a, b and c as its edges is called a unit cell. Stack copies of it until space is full, and you have the whole crystal."),
  read("Many cells, one size",
    "There's more than one way to choose the steps. In a net of squares you could step one to the right and one straight up, and your cell is a square. Or you could step one to the right and one along the diagonal, which also gets you from point to point, and now your cell leans.",
    told({ kind: "pair", names: ["Straight up", "Along the diagonal"], left: squareNet([0, 1]), right: squareNet([1, 1]) }),
    "But the smallest possible cells all have the same volume, whatever their shape. That's because they fill space without gaps and there's exactly one cell for every lattice point. So the volume of a cell is the room that belongs to one point, and cutting up the space differently doesn't change how many points are in it."),
  read("The test for a lattice",
    "Not every tidy arrangement of points is a lattice. Here's how you check. Stand on one point and look around, then go and stand on another one. You have to see exactly the same thing in every direction, so that you couldn't tell which point you're on.",
    told({ kind: "pair", names: ["A lattice", "Not a lattice"], left: lookAround(false), right: lookAround(true) }),
    "The corners of the squares on an endless chessboard pass this test. From any corner you see neighbors to the right, to the left, above and below. Now erase every other corner in every other row. The purple point still has all four neighbors, but the orange one has gaps above and below it. You can tell the two apart, so this isn't a lattice, even though it's perfectly regular."),
  ask("Graphene is a sheet of carbon atoms at the corners of hexagons, like a honeycomb. Do the atoms alone form a lattice?", 1, [["Yes, all the atoms are carbon and all have three neighbors", "Look at where those neighbors are. For half of the atoms they form a Y, and for the other half an upside-down Y."], ["No, the motif has two atoms", "Right. Two atoms next to each other see their neighbors in opposite directions, so their places aren't equivalent. But if you take the two as a pair, the pairs do form a lattice."], ["No, a honeycomb never repeats", "It repeats perfectly. Slide it by the right step and it lands exactly on itself."]]),
  read("Which turns are allowed?",
    "Now we can ask our question properly. Turn a net of squares by 90° and it looks the same as before. A net of triangles looks the same after 60°. But try to build a net out of regular pentagons, and you can't even get started, because they leave gaps.",
    told(aroundOnePoint),
    "Is that just bad luck with pentagons, or is there a deeper reason? There is one, and it takes only a few lines to find. We take any lattice that looks the same after some turn, and we follow what the turn does to a single step."),
  work("Turn the shortest step", ["Suppose a lattice looks the same after you turn it by the angle θ (theta). We want to know what θ can be. Take the shortest step in the plane, of length a, and let it point to the right, like the blue arrow.", told(turnedStep)], [
    ["Turn that step by θ to the left: it is a step again", "The lattice looks the same after the turn, so there has to be a lattice point where the turned arrow ends.", point("first", "up")],
    ["Turn it by θ to the right: also a step", "If the lattice looks the same after a turn, it looks the same when you turn it back.", point("first", "down")],
    ["Take one of these steps, then the other", "One slants up and the other slants down by the same amount, so the up and down parts cancel and you end up back on the line you started from.", "One step slants up, the other slants down by the same angle. Where do you end up?", point("up", "down", "ways", "+sum")],
    ["You have moved 2 a cos θ along the first direction", "Each step has the length a, so it moves you a cos θ along the line, and you took two of them.", point("sum")],
    ["2 a cos θ = a whole number × a", "Two steps always take you to another lattice point. On this line the points are exactly a apart, because a was the shortest step there is. In the drawing θ is 50°, and the two steps end in the gap between two points, so a turn by 50° is impossible.", point("points", "sum")],
    ["2 cos θ is a whole number", "Divide by a, and the size of the lattice has disappeared. So whatever we find is true for every lattice."],
    ["It can only be 2, 1, 0, −1 or −2", "A cosine is never above 1 or below −1, so twice a cosine has very few whole numbers to choose from.", "Which whole numbers can twice a cosine be?"],
    ["The angles are 0°, 60°, 90°, 120° and 180°", "These are the angles whose cosines are 1, ½, 0, −½ and −1, and there aren't any others."],
  ], "So a repeating pattern can look the same after a sixth, a quarter, a third or half of a turn, and that's all. A fifth of a turn is impossible, and so is a seventh, an eighth and everything after that. No snowflake will ever have five sides."),
  graph("Try every turn", "The slider sets how many equal turns make a full circle. See which ones give you a whole number.", "turncheck", "Only 2, 3, 4 and 6 give a whole number. For 5 you get 0.618, and for 8 you get 1.414. The same is true in three dimensions, because we can run the whole argument in a plane at right angles to the axis of the turn."),
  read("Order that never repeats",
    "In 1982 it looked as if someone had caught nature breaking this rule. Dan Shechtman was studying a metal alloy that had been cooled very fast. It gave sharp spots, just like a crystal, but they were arranged in rings of ten, so the pattern looked the same after a tenth of a turn, which is 36°. And 2 cos 36° is 1.618, which isn't a whole number. Many colleagues told him he must have made a mistake.",
    "Our proof is right, but so was he. The proof starts from a lattice, a pattern that repeats in equal steps. The atoms in Shechtman's alloy are perfectly ordered, but their pattern never repeats, so the proof has nothing to say about them. Hardly anyone had expected a solid to be ordered in that way. These materials are called quasicrystals, and they won him a Nobel Prize."),
  read("Seventeen wallpapers",
    "A pattern can have other symmetries besides turns. It can have a mirror line, where one side is the mirror image of the other. Or it can have a glide, where you reflect the pattern and then slide it along the line by half a step. Your own footprints in the sand do that: the left foot is the mirror image of the right one, but half a step farther along.",
    told({ kind: "pair", names: ["A mirror", "A glide"], left: footprints(0), right: footprints(1.5) }),
    "Now combine steps, turns, mirrors and glides in every way that fits together. How many really different patterns can you make in a plane? You're free to choose any motif you like, flowers or fish or letters, so you might expect the possibilities to be endless. But there are just 17 kinds. The tile makers of Granada in Spain had used most of them centuries before anyone could prove it."),
  read("Going deeper: count to seventeen",
    "The steps marked “Going deeper” work out the counting in full. You can skip them and still follow the rest of the lesson.",
    "Why 17, and not 16 or 20? We'll sort the patterns by the smallest turn that leaves them looking the same. We've just shown that there are only five cases: no turn at all, or half, a third, a quarter or a sixth of a circle. If a pattern has nothing but steps and turns, each case gives one kind. That makes 5.",
    "The other 12 have mirrors or glides. So first we'll find out which nets can have a mirror line at all, and then we'll go through the five cases again."),
  work("Going deeper: which nets fit a mirror?", ["Suppose the pattern has a mirror line. Then the whole pattern is its own mirror image, so for every step in it, the mirror image of that step must be there too.", told(mirrorBox)], [
    ["A step and its image, added: a step along the line", "The two slant to opposite sides by the same amount, so the sideways parts cancel.", point("step", "image", "+sum")],
    ["The image subtracted instead: a step straight across", "This time the parts along the line cancel.", point("step", "image", "+difference")],
    ["So there is always a box", "We've found steps along the line and steps across it. Take the shortest one in each direction, u along the line and w across it, and they're the sides of a box.", point("+box")],
    ["2 × any step = (step + image) + (step − image)", "This lets us express every other step by u and w. The image cancels on the right, the first bracket is a whole number of u, and the second is a whole number of w."],
    ["So every step is made of half sides", "Divide by 2, and any step is some number of halves of u and some number of halves of w.", "Twice any step is made of whole sides. What is the step itself made of?"],
    ["½ u alone cannot be a step, and ½ w alone cannot either", "We chose u and w as the shortest steps in their directions, so nothing shorter can exist there."],
    ["½ u + ½ w may be a step", "Half of each together takes you to the middle of the box, and nothing forbids that. The step in the drawing is one of this kind.", point("step", "middle", "box")],
  ], "So only two nets can have a mirror line: the plain box, and the box with an extra point in the middle."),
  work("Going deeper: no turn, one kind of line", ["The argument works just as well if the line is a glide. So let's count the patterns that have mirrors or glides but no turns.", told({ kind: "pair", names: ["Plain box", "Middle point"], left: flags(false), right: flags(true) }), "The flags are the motif. Orange lines are mirrors and dotted lines are glides."], [
    ["A glide slides by half a side", "Do a glide twice and the two reflections cancel, so what's left is a plain step along the line. The shortest of those is u, so a single glide slides by ½ u. If it slid by a whole u, you could take that step back and you'd be left with an ordinary mirror."],
    ["Plain box: all mirrors, or all glides: 2", "Reflect the pattern and then take the step w. A point at a distance x from the line goes to −x and then to w − x, which is its mirror image in a line at ½ w. So one mirror brings more mirrors, and in the same way one glide brings more glides. A plain box has one or the other, and that makes 2 patterns.", point("left")],
    ["Middle point: a mirror, then the step to the middle, is a glide", "The step to the middle goes ½ w across the line and ½ u along it. The part across moves the mirror line over, and the part along turns it into a glide.", point("right.mirrors", "right.glides", "right.flags", "right.points")],
    ["And a glide, followed by that step, is a mirror", "The glide has already slid by ½ u, and the step adds another ½ u. That's a whole side, which changes nothing."],
    ["Middle point: 1", "So with a point in the middle you don't get to choose. Mirrors and glides always come together.", "How many patterns does this box give?"],
    ["2 + 1 = 3", "Two from the plain box and one from the other."],
  ]),
  work("Going deeper: turns and lines together", ["Now we'll add turns, starting with half turns and quarter turns. The drawing shows what a mirror and a half turn do together. Follow the flag from 1 to 2 to 3.", told(mirrorAndTurn)], [
    ["With half turns, each line brings others at right angles to it", "The mirror swaps left and right. The half turn swaps left and right again, and also up and down. So together they swap only up and down, and that's a mirror or a glide in the other direction.", point("start", "mirror", "image", "half turn", "turned", "+new line")],
    ["Half turns: 3 + 1 = 4", "In the plain box each of the two directions can have mirrors or glides. You can have mirrors in both, glides in both, or one of each, so that's 3. The box with a middle point gives 1 more."],
    ["Quarter turns: 2", "A quarter turn makes the box a square and carries one side to the other, so both must have mirrors or both must have glides. The lines along the diagonals aren't a new choice, because seen along them the square net is a box with a middle point.", "A quarter turn carries one side of the box to the other. Can one have mirrors and the other glides?"],
  ], "That leaves third turns and sixth turns, and both of them need a net of triangles."),
  work("Going deeper: lines in a net of triangles", ["Where can mirror lines run in a net of triangles?", told(triangleLines)], [
    ["Along its shortest steps, or halfway between them", "Six shortest steps leave each point, and a mirror has to carry them into each other. That only works if the line runs along one of them, like the orange lines, or halfway between two, like the dotted ones. Whichever kind you pick, the net seen along that line is a box with a middle point. So mirrors and glides come together again, and the only choice is which kind of line to use.", point("along", "halfway")],
    ["A mirror, followed by a turn, is a mirror turned by half as much", "Measure angles from the mirror line. A point at the angle β goes to −β, and the turn by θ takes it on to θ − β. That's exactly its mirror image in a line at ½ θ."],
    ["Third turns: 2", "Half of a third of a circle is a sixth, and a sixth takes you from one shortest step to the next. So one mirror brings all the others of its own kind but none of the other kind. You can choose either kind.", point("along")],
    ["Sixth turns: 1", "Half of a sixth of a circle is a twelfth, which takes you from a shortest step to the line halfway between two of them. So with sixth turns you always get both kinds.", "And what is half of a sixth of a circle? Where does it lead?", point("along", "halfway")],
    ["5 + 3 + 4 + 2 + 2 + 1 = 17", "That's the patterns with turns only, and then those with lines and no turn, half, quarter, third and sixth turns."],
  ], "We did take on trust that each of these cases can really be drawn, and in only one way. You can check that with pencil and paper."),
  ask("A wallpaper looks the same after a third of a turn about a certain point. A mirror line runs through that point. What is the smallest number of mirror lines that can run through it?", 2, [["One", "Turn the wallpaper by a third, and that line points in another direction. If the paper still looks the same, there has to be a mirror line in that direction too."], ["Two", "The turn carries the first line to the second, but it also carries the second one on, to a place where neither of these two lies."], ["Three", "Right. Each third of a turn carries a line to the next one, and after three turns you're back at the first. This is how symmetries work: once you have two of them, they force others on you, and that's why there are so few possible patterns."]]),
  read("Seven families",
    "Crystals live in space, not on a wall, so there's more room for variety. We can sort them by the shape of their cells, starting with the most regular one and making it less regular bit by bit. That gives seven families, and six of them are in the drawing.",
    "The simplest cell is a cube (cubic), as in salt, copper and diamond. Stretch the cube upward, and you have a box on a square floor (tetragonal). Make the floor longer in one direction as well, and all three sides are different (orthorhombic).",
    "Next, push the box over. It can lean in one direction (monoclinic), as in gypsum, or in every direction, with no two sides or angles that have to match (triclinic), as in the blue crystals of copper sulfate.",
    told(families),
    "The last two families have a six-sided pattern (hexagonal), as in ice, or a three-sided one (trigonal), as in quartz."),
  read("Fourteen lattices",
    "In some of these families you can add extra points in the middle of the cell or of its faces, and it still passes the lattice test: every point sees the same surroundings. The cube comes in three versions, with points only at the corners, with one more in the middle, or with one more in the middle of each face.",
    told(threeCubes),
    "Count all the versions in all the families and you get 14 lattices. Auguste Bravais had the complete list in 1848, more than sixty years before X-rays showed anyone a real one."),
  read("One lattice, three crystals",
    "Salt, copper and diamond all have the same lattice, the cube with points on its faces. How can that be, when one shatters, one bends and one is the hardest stone there is?",
    told({ kind: "pair", names: ["Copper", "Salt"], left: frontFace(false), right: frontFace(true) }),
    "Because the lattice is only half the story. The lattice tells you how the crystal repeats, and the motif tells you what gets repeated. In copper the motif is one atom, in diamond it's two carbons, and in salt it's one sodium and one chlorine.",
    "The drawing shows one face of the cube. In salt there's a chlorine (green) half an edge to the right of every sodium (gold), always at the same distance and on the same side. If you look only at the sodiums, you see exactly the pattern of copper, and if you look only at the chlorines, you see it again, just shifted over. So two crystals can repeat in the same way and still have almost nothing else in common."),
  read("Going deeper: count to fourteen",
    "Why 14? We'll ask, family by family, where the symmetry allows points besides the corners. We start with the upright boxes: the cube, the box on a square floor, and the box with three different sides. All three have lattices that look the same after half a turn about any of the three edges, and that's nearly all we need.",
    "We'll write each step as (x, y, z), measured in edges. So (1, 0, 0) is one whole step along the first edge, and (½, ½, 0) takes you to the middle of the floor."),
  work("Going deeper: only halves are allowed", ["Take any step (x, y, z) in the lattice and give it half a turn about the first edge.", told(halfTurn)], [
    ["Half a turn about the first edge: (x, −y, −z)", "The part along the axis stays the same and the parts across it flip to the other side. Since the lattice looks the same afterward, this must be a step too.", point("step", "turn", "+turned")],
    ["(x, y, z) + (x, −y, −z) = (2x, 0, 0)", "Add the two steps, and everything across the axis cancels. What's left is a step along the first edge.", point("step", "turned", "ways", "+sum")],
    ["2x is a whole number", "The edge is the shortest step in its direction, so along this line there are only points at whole edges."],
    ["So are 2y and 2z", "Half turns about the other two edges give the same result. So extra points can only sit at halves."],
    ["(½, 0, 0) is out", "It would be a shorter step along the edge, and we said there isn't one.", "Could an extra point sit in the middle of an edge?"],
    ["Left: (½, ½, 0) and the like, and (½, ½, ½)", "The first kind is the middle of a face, and since opposite faces are the same, there are three of those. The second is the middle of the box."],
  ]),
  work("Going deeper: which can be there together?", ["If you take two steps in a row, you've made another step. So having one extra point can force you to have another.", thirdFace, "The first edge runs to the right, the second to the back, and the third up."], [
    ["(½, ½, 0) + (½, 0, ½) = (1, ½, ½)", "Suppose two different faces have a point in the middle. The orange arrow goes to the middle of the floor. The purple one is the step from a corner to the middle of the front, but we start it where the orange one ended.", point("first", "second")],
    ["Apart from one whole edge that is (0, ½, ½)", "Going one whole edge farther brings you to an identical place, so we can leave it out. What remains is the middle of the third kind of face. In the drawing, that's where the two arrows end. So two kinds of faces always bring the third.", "Take away the whole edge. Which point is left?", point("first", "second", "+third", "faces")],
    ["(½, ½, 0) + (½, ½, ½) = (1, 1, ½)", "Now try a face together with the middle of the box."],
    ["Apart from whole edges that is (0, 0, ½)", "That's half an edge, which we've ruled out. So a face and the middle can't both have points."],
  ], "That leaves four choices: no extra points, one pair of faces, all the faces, or the middle."),
  work("Going deeper: family by family", ["Now we check which of the four choices fit each family, and which of them give something new. The drawing is for the second line. It shows square floors from above, with an extra point (orange) in the middle of each square.", told(smallerSquare)], [
    ["Three different sides: 4", "All four choices work here. It doesn't matter which pair of faces has the points, because you can always lay the box on another side and make them floor and top."],
    ["Square floor: 2", "A quarter turn swaps the side faces, so a single pair has to be floor and top. But a square net with points in the middle of its squares is just a smaller square net, turned by an eighth, like the purple square. So that's nothing new. For the same reason, points on all the faces is the same lattice as a point in the middle: the green dot marks the middle of a side face, and it lies over the middle of the small square.", point("large", "middles", "corners", "+small", "+face")],
    ["Cube: 3", "A third of a turn about the long diagonal carries each pair of faces to the next one, so a single pair is impossible. The other three choices all work.", "A cube looks the same after a third of a turn about its long diagonal. Which of the four choices does not?"],
  ], "So the upright boxes give 4 + 2 + 3 = 9 lattices."),
  work("Going deeper: the cells that lean", ["Now push the box over in one direction, and lay it down so that the floor is the part that leans. One edge, the thick purple one, still stands upright on the floor. Only the half turn about this upright edge still fits. We let z count along it, and ask again what the half turn does to a step (x, y, z).", told(leaningCells)], [
    ["Half a turn about the upright edge: (−x, −y, z)", "The part along the axis stays, and the part in the floor flips to the other side."],
    ["Add the two: (0, 0, 2z). Subtract them: (2x, 2y, 0)", "The first step goes straight up and the second lies in the floor. If we choose the smallest possible floor cell, every step in the floor is made of whole edges. So 2x, 2y and 2z are whole numbers, just as before."],
    ["An extra point lies at half the height, and not straight above a corner", "There can't be one in the floor, because we took its smallest cell. And (0, 0, ½) would be a shorter upright edge.", "Which places are left for an extra point?", point("left.places", "left.edges")],
    ["(½, 0, ½), (0, ½, ½) or (½, ½, ½), and only one of them", "The first two are the middles of upright faces, blue in the drawing, and the third is the middle of the box, in orange. If you had two of them, the difference would be an extra point in the floor.", point("left.face", "left.middle")],
    ["All three are the same lattice", "It only depends on how you cut up the floor. If you use the diagonal of the gold cell as an edge, as the purple cell does, the middle of the floor becomes the middle of an edge. So what we called the middle of the box is now the middle of a face.", point("right.first", "right.second", "right.same")],
    ["Leaning in one direction: 2", "Either there's no extra point, or there's one pair of faces."],
    ["Leaning in all directions: 1", "Here no turn is left at all, so there's no reason to use anything but the smallest cell, and that has no extra points."],
  ]),
  work("Going deeper: layers of triangles", ["The third and sixth turns are left. In a plane at right angles to their axis, the points form a net of triangles. How can the next layer sit on top of it?", { kind: "cell", type: "thirds", also: [
    ...[30, 150, 270].map((a): Part => ({ arrow: [[0, 0, 0], [...polar(1.7 / Math.sqrt(3), a), 0.9]], tone: "purple", name: "steps" })), { arrow: [[0, 0, 0], [0, 0, 2.7]], tone: "gold", name: "sum" },
  ], alt: "Four level layers of points, one above the other, each a net of triangles. The second is shifted, so that its points lie above the middles of triangles, the third is shifted once more, and the fourth lies straight above the first. From one point of the first layer three equal steps slant up to three points of the second. Another arrow leads straight up to the fourth layer." }], [
    ["Take a step to a higher layer, and the same step after a third and after two thirds of a turn", "The lattice looks the same after these turns, so all three are steps. They're the purple arrows, which rise equally high and slant in three directions. One of them points toward you, so it looks short.", point("steps", "layer1")],
    ["Add the three: straight up, three times as high", "The sideways parts cancel, like three people pulling equally hard on a ring from three sides.", point("steps", "+sum")],
    ["So a layer lies at a third, two thirds or the whole of the upright edge", "Three times its height has to be a whole number of upright edges, so no other height is possible."],
    ["None in between: 1", "Then each layer sits straight above the last one."],
    ["Layers at the thirds: 1", "This is the lattice in the drawing. Each layer is shifted so that its points lie over the middles of triangles, because only there does a third of a turn carry the layer onto itself. A sixth of a turn doesn't, since it moves the middle of one triangle to the middle of its neighbor. So this lattice allows only third turns.", point("layer0", "layer1", "layer2", "layer3")],
    ["4 + 2 + 3 + 2 + 1 + 2 = 14", "Add up the three upright boxes, the two cells that lean, and the nets of triangles. The hexagonal and trigonal families share those last 2."],
  ]),
  ask("Someone draws a cube with extra points in the middle of the floor and the top, but not on the four side faces, and calls it a cubic crystal. Why can't that be right?", 0, [["A third of a turn about the long diagonal makes the floor a side face", "Right. A cubic lattice has to look the same after that turn. So if one pair of faces has points, all three pairs must have them."], ["The points in the middle of the faces would be too close to each other", "Distances don't matter for the symmetry. And copper has points on all six faces."], ["A cube can only ever have points at its corners, never in between", "The middle of the cube is allowed, and so are all the faces at once. Iron and copper are built like that."]]),
  number("In copper there is an atom at each of the 8 corners of the cube, and one in the middle of each of its 6 faces. But cubes stand side by side in all directions. A corner belongs to 8 cubes, and a face to 2. How many atoms does that make for one cube?", 4, "atoms", "Count an eighth for each corner and a half for each face.", "8 × ⅛ + 6 × ½ = 1 + 3 = 4. That tells you this cube isn't the smallest possible cell. The copper atoms are the lattice points themselves, so the smallest cell holds just one of them and has a quarter of the volume. But that cell leans, and nobody looking at it would guess how symmetric copper is, so we draw the cube instead."),
  read("Two hundred and thirty crystals",
    "So far we've counted only lattices, but the motif has a symmetry of its own. A snowflake has six turns and some mirrors, and they all leave its middle in place. A brick has other turns and mirrors. Sets like these, turns and mirrors around a single point, come in just 32 kinds if they have to fit a crystal.",
    "Then there are the glides, and something that only exists in space, the screw, which is a turn and a step at the same time. We'll see one soon. Put everything together and you get exactly 230 kinds, called space groups. People worked this out around 1890 by pure thought, twenty years before anyone knew where a single atom sits in a crystal, and every repeating crystal that has ever been found is one of the 230."),
  work("All the turns of a cube", ["What does one of these sets look like? Pick up a cube and count how many ways you can turn it so that it looks the same as before. The trick is to go through the axes, and the drawing shows one of each kind.", axes], [
    ["From face to face: 3 axes, 3 × 3 = 9 turns", "These go through the middles of two opposite faces. The cube looks the same after one, two or three quarters of a turn, and there are three pairs of faces.", point("from face to face")],
    ["From corner to corner: 4 axes, 4 × 2 = 8 turns", "These are the long diagonals. If you look straight at a corner, three edges meet there, so the cube looks the same after one or two thirds of a turn.", "Hold a cube so that a corner points at you. After what part of a turn does it look the same?", point("from corner to corner")],
    ["From edge to edge: 6 axes, 6 × 1 = 6 turns", "These go through the middles of two opposite edges, where only half a turn works. A cube has twelve edges, so there are six pairs.", point("from edge to edge")],
    ["9 + 8 + 6 + 1 = 24", "The extra 1 is “no turn”. We count it too, because the cube certainly looks the same after it."],
    ["Check: 6 × 4 = 24", "You can put any of the 6 faces on the table, and then turn the cube in 4 ways."],
  ], "Every crystal has a set like this, built from halves, thirds, quarters and sixths of a turn, though most have fewer turns than the cube."),
  read("Going deeper: eleven sets of turns",
    "We'll get to 32 in two stages, first with turns only and later with mirrors. So which turns about a single point fit together in one set? The condition is that if two turns are in the set, then doing one after the other must be in it as well.",
    "Say a set has N turns, counting “no turn” as one of them. Put a ball around the point, and mark a pole wherever an axis comes out. Every axis has two poles, like the axis of the Earth. In the drawing we've done this for the cube, with three of its axes dotted.",
    told(poles),
    "A pole has order p if the smallest turn about it is one pth of a circle, so order 4 means quarter turns. Now we'll count the poles in two different ways, and the comparison will tell us which sets can exist."),
  work("Going deeper: count the poles in two ways", ["Every real turn has an axis, and every axis has two poles. Let's see what that says about the orders."], [
    ["To a pole of order p belong p − 1 real turns", "At order 4, for example, these are the turns by one, two and three quarters. The fourth one brings you back to the start, so it's “no turn”."],
    ["Add up p − 1 over all the poles: 2 (N − 1)", "That's the first count. There are N − 1 real turns, and each one gets counted twice, once at each of its poles."],
    ["Poles of the same kind: N/p", "We say two poles are the same kind if some turn in the set carries one to the other. Apply all N turns to one pole. There are p of them that leave it where it is, and in the same way p of them take it to each of its other places. So it gets to N/p places in all.", "N turns act on one pole, and always p of them bring it to the same place. How many places are there?"],
    ["Each kind adds (N/p)(p − 1) to the sum", "This is the second count: N/p poles of that kind, with p − 1 turns at each."],
    ["sum over the kinds of (1 − 1/p) = 2 − 2/N", "Set the two counts equal and divide by N. On the left, (p − 1)/p is the same as 1 − 1/p."],
  ], "We can test this on a single axis of order 4, where N is 4. No turn carries one pole to the other, so they're two different kinds. The left side is ¾ + ¾ = 1½, and the right side is 2 − 2/4 = 1½."),
  work("Going deeper: two kinds or three", ["That one line is enough to sort out every possible set. We begin with how many kinds of poles there can be."], [
    ["Each term on the left is at least ½ and less than 1", "The order p is 2 or more, so 1/p is at most ½, and it's never zero."],
    ["The right side is at least 1 and less than 2", "With at least one real turn, N is 2 or more, so 2/N is at most 1."],
    ["So there are two or three kinds, never more", "A single term is less than 1, which isn't enough. Four terms make at least 2, which is too much.", "Each kind gives between ½ and 1, and all together must give between 1 and 2. How many kinds can there be?"],
    ["Two kinds: 1/p + 1/p′ = 2/N", "Take the case of two kinds first. The left side is 2 − 1/p − 1/p′, and the 2 cancels on both sides."],
    ["Both p and p′ are N", "The turns about one pole are only some of the N turns, so no order can be larger than N. That makes each fraction at least 1/N, and they can only add up to 2/N if both are exactly 1/N."],
    ["4 sets, and 5 with the one that has no turn at all", "So all the turns share a single axis, and in a crystal its order has to be 2, 3, 4 or 6."],
  ]),
  work("Going deeper: three kinds", ["With three kinds of poles, the left side is 3 − 1/p − 1/p′ − 1/p″."], [
    ["1/p + 1/p′ + 1/p″ = 1 + 2/N", "Subtract both sides from 3. The three fractions have to add up to a little more than 1, and that's hard to do."],
    ["At least one of the orders is 2", "If they were all 3 or more, the fractions would add up to 1 at best."],
    ["2, 2 and p: always, so 4 sets", "½ + ½ + 1/p is more than 1 for any p. This is an axis with half turns at right angles to it, and p can be 2, 3, 4 or 6."],
    ["Otherwise a second order must be 3", "With only one 2, the best you could do without a 3 is ½ + ¼ + ¼, which is just 1."],
    ["2, 3, 3: N = 12", "½ + ⅓ + ⅓ = 7/6, so 2/N is 1/6. These are the turns of a pyramid made of four equal-sided triangles."],
    ["2, 3, 4: N = 24", "½ + ⅓ + ¼ = 13/12, so 2/N is 1/12. These are the 24 turns of the cube, which we counted by hand.", "By how much is the sum more than 1, and what is N then?"],
    ["2, 3, 5: not in a crystal", "This set exists, but it needs fifths of a turn, which no lattice allows. After that it's over, because 2, 3, 6 already brings the sum down to 1."],
    ["5 + 4 + 2 = 11", "So there are 11 sets of turns."],
  ]),
  number("We passed over the orders 2, 3 and 5, since no crystal can have fifths of a turn. But a soccer ball has them, and so do many viruses. How many turns are in that set, with “no turn” counted as one? Use 1/p + 1/p′ + 1/p″ = 1 + 2/N.", 60, "turns", "½ + ⅓ + ⅕ is 31/30, so 2/N is 1/30.", "½ + ⅓ + ⅕ = 15/30 + 10/30 + 6/30 = 31/30. That's 1/30 more than 1, so N = 60. You can check it on the ball. It has 12 black patches with five sides, any of them can be on top, and then you can turn the ball in 5 ways: 12 × 5 = 60.", 0.005),
  read("Symmetry decides what a crystal can do",
    "Why go to all this trouble of counting patterns? Because the pattern alone lets you predict what a crystal will do, without knowing anything about the forces inside.",
    "Take the way heat flows. In a cubic crystal the three edges are equivalent, so heat has to flow equally well along each of them. You might still expect it to flow differently along a slanted direction, but it doesn't. For heat, it turns out, three equal edges are enough to make every direction equal, and in the next lesson we'll see why."),
  read("Squeeze a crystal",
    "Here's a more striking example. Some crystals produce a voltage when you squeeze them, which is called piezoelectricity. Which ones can do it?",
    "Many crystals have a center of symmetry, also called a center of inversion. That means every atom has an identical partner just as far away on the opposite side of the center. The pattern on the left has one. The pattern on the right doesn't, because the minus ion at the top has no partner at the bottom.",
    told({ kind: "pair", names: ["With a center", "Without one"], left: squeezed(true), right: squeezed(false) }),
    "Now squeeze the left one from above and below. The squeeze is the same from both ends, and so is the crystal. So which end should become plus? There's nothing to favor one over the other, so the voltage has to be zero.",
    "Salt has such a center. If you stand on a sodium, for every chlorine on your right there's another one just as far away on your left. Quartz has none. That's why there's quartz in your watch, and not salt."),
  ask("A new crystal gives a voltage whenever it is squeezed. What do you know about its pattern, before any X-ray picture?", 2, [["It must be a cube", "Some cubic crystals do this and others don't, so the shape of the cell doesn't settle it."], ["It must contain metal atoms", "Sugar crystals do it too, and they contain only carbon, hydrogen and oxygen."], ["It has no center of symmetry", "Right. With a center both ends would be the same, and neither could become the plus side."]]),
  read("Stairs in a crystal",
    "I still owe you the screw. Turn by a third of a circle, for example, and at the same time move up by a third of a cell, as if you were climbing a spiral staircase. After three of these moves you've gone around once and you're exactly one cell higher, where everything looks as it did before. So a screw fits into a repeating pattern, just as a glide does.",
    told({ kind: "pair", names: ["Left-hand stair", "Right-hand stair"], left: stairs(-1), right: stairs(1) }),
    "Quartz is built like this. A spiral staircase can wind to the left or to the right, so there are two kinds of quartz, each the mirror image of the other. However you turn a left-hand staircase around, it never becomes a right-hand one. You can tell the two kinds apart by shining polarized light through them, because they rotate its direction in opposite ways."),
  read("Going deeper: now the mirrors",
    "We found 11 sets of turns, and now we want the mirrors as well. A mirror does something that no turn can do. It makes left into right, as with the two kinds of quartz.",
    "It helps to use the inversion, which takes every point through the center to the opposite side. We met it when we squeezed a crystal. A mirror turns out to be half a turn followed by an inversion. In the drawing the floor is the mirror. Half a turn about the vertical axis takes the point to the other side at the same height, and the inversion brings it back, but now it's below the floor, right where its mirror image should be.",
    told(floorMirror),
    "The same is true of everything else that makes left into right. Do an inversion after it, and left is back to being left, so together the two make a plain turn. That means the thing itself was a turn followed by an inversion. So we don't have to deal with mirrors separately. We only have to ask where inversions can come in."),
  work("Going deeper: with the inversion, or without it", ["Take a set that contains something besides turns. There are two possibilities."], [
    ["The inversion itself is in the set: 11 more", "Then every turn also appears a second time, followed by the inversion. So each of our 11 sets gives one new set, twice as large."],
    ["It is not: half are turns, half are turns with an inversion", "Pick one member of the second kind and do it after each of the plain turns. You get all the others of the second kind, one for each turn, so there are equally many of both."],
    ["Leave the inversions out: one of the 11 sets, split into two halves", "What's left is only turns, so we already know the set. We just have to remember which half had an inversion."],
    ["Rule for the halves: like even and odd numbers", "Two members of the second half, one after the other, give one of the first half, because their inversions cancel. One from each half gives a member of the second.", "Do two inversions, one after the other. What do you have?"],
  ], "So we have to count the ways of splitting the 11 sets by this rule. Two ways that differ only in how you hold the crystal count as one."),
  work("Going deeper: count the ways to split", ["Let's go through the 11 sets and see which ones can be split into two such halves."], [
    ["One axis of order 2, 4 or 6: 3 ways", "Keep every other turn as it is, and give the others an inversion. At order 4, that keeps “no turn” and the half turn, and the two quarter turns get the inversion. Order 3 is out, because you can't divide three turns into halves."],
    ["An axis with half turns across it: 4 ways", "Keep the turns about the main axis, and give the inversion to the half turns. That works for each of the four values of p."],
    ["The same with p = 4 or 6: 2 ways more", "If p is 4 or 6 you can also keep every other turn about the main axis together with every other half turn."],
    ["The cube: 1 way", "Keep the 12 turns that belong to the pyramid, which fits inside the cube."],
    ["And the pyramid? None", "Do any turn twice and you land in the first half, the way odd plus odd is even. But each of the pyramid's 8 third turns is another third turn done twice, since two thirds and two thirds make a full circle and a third. So all 8 would have to be in the first half, which has room for only 6.", "Half of its 12 turns are 6. Can you split it?"],
    ["3 + 4 + 2 + 1 = 10", "So there are 10 ways to split."],
    ["11 + 11 + 10 = 32", "The sets with only turns, the sets with the inversion, and the ones we got by splitting."],
  ]),
  read("Going deeper: on to 230",
    "To reach 230 you go on in the same spirit. You combine each of the 32 sets with each lattice that fits it, and you allow every turn and every mirror to slide along by part of a step, as the screws and glides do.",
    "There's no new idea in it, but the cases fill a book, so we'll stop here."),
  read("How strong should metal be?",
    "Now for the puzzle about metals. In copper the atoms are packed like oranges in a crate, each layer sitting in the hollows of the one below, and there's no tighter way to pack equal balls. These smooth, dense layers can slide over each other, so they're called slip planes.",
    "When you bend a piece of metal, that's what happens inside. The layers don't come apart. They slide, and afterward the atoms are sitting in hollows again, just different ones."),
  read("Two ways to pile oranges",
    "There are two neat ways to stack those oranges, and the difference matters more than you'd think. Lay one layer on the table, so that each orange touches six others. Wherever three of them touch there's a hollow, and there are twice as many hollows as oranges. So the next layer can use only half of them.",
    told(oranges, "A cube with an atom at each corner and one in the middle of each face. A plane on a slant, through three corners, is colored. It is one of the dense layers"),
    "Say the second layer sits in the orange hollows. Then the third layer has a choice. It can sit directly above the first, as in zinc, or above the purple hollows that were left empty, as in copper.",
    "The first way gives you dense layers in only one direction, flat on the table. The second way turns out to be our cube with points on its faces, standing on one corner. A cube has four long diagonals, and there are dense layers at right angles to every one of them, like the colored plane in the drawing. So copper has slip planes in four directions and can give way however you push it, while zinc is more brittle."),
  work("What it should take", ["How much stress, which means force per area, do we need to slide one layer over the next? In a perfect crystal, all the atoms in the layer have to climb out of their hollows together. We'll call the distance they've slid x, counted in steps from one hollow to the next.", told(slide)], [
    ["At x = 0 and x = 1: no stress", "The atoms are resting in their hollows, so you don't have to hold them there.", point("in the hollows")],
    ["At x = ½: no stress either", "Halfway across, each atom sits on top of a lower one, and the hollows on both sides pull equally. Before that point the layer pulls back, and after it the layer wants to go on into the next hollow.", "Halfway between two hollows, which way is the layer pulled?", point("on top", "+pulls")],
    ["stress = S sin(2π x)", "So the stress rises, falls to zero halfway, and then points the other way. A sine wave that repeats once per step is a good rough description. Its peak S is the strength of the metal, and that's what we're after."],
    ["Small slide: stress = G × x", "We can find S by looking at tiny slides, because there the layer just acts like a spring, and we know how stiff metals are. The stiffness G is defined by stress = G × (slide ÷ distance between layers). If that distance is about the same as one step, this is simply G × x."],
    ["S × 2π x = G × x, so S = G/2π", "For small x, the sine is nearly the same as 2π x, so the wave starts out as S × 2π x. It has to match the spring.", "For small angles, what is the sine nearly equal to?"],
    ["stress = (G/2π) sin(2π x)", "So the greatest stress is G/2π, about a sixth of the stiffness, and it comes a quarter of the way across."],
    ["Copper: 48 ÷ 6.28 = 7.6 billion N/m²", "The stiffness G of copper is 48 billion newtons per square meter."],
  ], "That's how strong perfect copper should be. With any less stress the layer springs back, and with any more it slides on and on."),
  graph("Slide a whole layer", "The slider starts at the stiffness of copper. You can also try aluminum, with 26, iron, with about 82, or tungsten, with 160.", "slipforce", "For copper the peak is at 7.6 billion newtons per square meter, and more careful calculations give 2 to 3 billion. But a real crystal of pure copper begins to give way at about 1 million! It's thousands of times weaker than it should be. When a calculation is off by that much, something must be wrong with the picture behind it."),
  read("The wrinkle in the carpet",
    "Here's a hint. How do you move a big, heavy carpet over by a few centimeters? If you pull on one end, the whole carpet has to drag across the floor at once, and it hardly budges.",
    "But you can make a wrinkle at one end and push the wrinkle across. That's easy, because only the wrinkle is moving at any moment. When it comes out at the far end, the whole carpet has moved.",
    told(carpet),
    "The drawing shows it in four stages. The orange part has already moved over, because the wrinkle has passed it. The blue part, ahead of the wrinkle, hasn't moved at all."),
  read("A page that ends halfway",
    "In 1934 Geoffrey Taylor, Egon Orowan and Michael Polanyi each realized that metals must do the same thing. What went wrong in our calculation was the word perfect. In a real crystal, here and there, a layer of atoms simply stops partway in, like a page in a book that ends halfway down. The edge of such an extra layer is called an edge dislocation. In the drawing the extra layer is orange, and we're pushing the upper half to the right.",
    told(extraLayer),
    "Around that edge the atoms are already out of their hollows. Some haven't quite reached the halfway point and are being pulled back, while others are just past it and are being pulled forward, so the pulls nearly cancel. A small push is enough to shift them, and then the dislocation has moved over by one atom.",
    "So it runs through the crystal like the wrinkle through the carpet. When it comes out at the side, the upper half has slid by one full step, just as in our calculation, but the layer never had to move all at once.",
    "All this was worked out with pencil and paper. It took another twenty years before electron microscopes showed the dislocations themselves, as lines running through thin metal foil."),
  graph("Send the fault along the row", "Each number on the axis is an atom in the upper row. Move the fault from left to right and back again.", "wrinkle", "Far to the left the atoms have already moved over by one full step, and far to the right they haven't moved yet. Only about five atoms near the fault are on their way at any time, no matter how long the row is."),
  ask("Why is a real metal so much weaker than a perfect crystal?", 0, [["Its atoms slide a few at a time, as a fault runs through", "Right. In a perfect crystal a whole layer has to move at once, millions of atoms by millions."], ["Its bonds are much weaker than the ones we calculated with", "The bonds are fine. We measured them when we measured the stiffness of the metal."], ["There are tiny holes left between the grains of the metal", "Even a single crystal without any grains is just as weak. In fact, it's weaker."]]),
  read("Making metals strong",
    "Once you know that, you also know how to make a metal stronger: stop the dislocations from running. One way is to hammer it. That sounds wrong, because hammering makes new dislocations by the million. But they run into each other and tangle, like wrinkles crossing in a carpet, until none of them can get through.",
    "You can bend a bar of copper that has been grown as a single crystal with two fingers, but only once. Try to bend it back and you can't, because the bending has filled it with tangles. The same thing happens when you bend a paper clip back and forth. It gets stiff, and in the end it breaks.",
    "Another way is to mix in a few foreign atoms. An atom that's too large or too small distorts the rows around it, and a dislocation that settles there needs an extra push to get away. That's what tin does in bronze and carbon does in steel.",
    "Small grains help too. The rows in the next grain run in a different direction, so a dislocation can't easily cross the border."),
  read("Heat makes it soft again",
    "Heat undoes the hammering. In red-hot metal the atoms can move around, so the tangles dissolve and new, clean grains grow. A blacksmith uses both, heating the metal to make it soft and hammering it cold to make it hard.",
    "And what about the strength we calculated for a perfect crystal? You can grow very thin hairs of metal, called whiskers, that contain no dislocation able to move, and they come close to it. So the calculation was right. It just described a kind of crystal that you hardly ever find.",
    "That doesn't mean the subject is closed. If you ask how strong a new alloy will be, it's still very hard to calculate the answer from the atoms alone, and a lot of alloys are found by trial and error."),
  number("In soft copper all the dislocation lines in one cubic centimeter add up to about 10 km. In hammered copper it can be 10,000 times as much, enough to go more than twice around the Earth. The strength goes as the square root of this length. How many times stronger is the hammered copper?", 100, "times", "Take the square root of 10,000.", "√10,000 = 100 times. With more lines, the free stretch between two tangles gets shorter, and a short stretch is harder to push through. So a few faults make a metal weak, and a huge number of them makes it strong again."),
  ask("A coppersmith hammers a bowl until the copper gets stiff and is about to crack. What helps?", 1, [["Hammer it more gently", "That still makes new dislocations, only more slowly, and the old tangles are still there."], ["Heat it until it glows", "Right. The hot atoms rearrange themselves and most of the tangles vanish. After it cools, the coppersmith can go on hammering."], ["Cool it down with ice", "Cold atoms move even less, so all the tangles stay where they are."]]),
  read("The answer to the growing puzzle",
    "Now let's go back to the crystal we left stuck, with its layer finished and no notch anywhere. To start a new layer you need a small island of atoms. As long as the island is small, most of its atoms sit at the edge, where they're badly held, and it falls apart again. Only an island that happens to get large enough will keep growing.",
    "That's so rare that, according to the calculations, a new layer should start only when the water holds 25 to 50% more salt than it can normally keep dissolved. But real crystals grow nicely with less than 1% extra. Our reasoning about metals was off by a factor of thousands because we assumed a perfect crystal. Could it be the same mistake?"),
  read("A ramp without an end",
    "It is. This time it's a different kind of fault, though. Take a stack of paper, cut it from one side to the middle, and shift everything on one side of the cut up by one sheet. Now go once around the end of the cut, and you're one sheet higher. The separate sheets have become one continuous ramp, like the one in a parking garage. This is called a screw dislocation.",
    told(ramp),
    "Where it comes out at the surface there's a step, the orange wall in the drawing. An ordinary step moves outward as atoms join it, until it reaches the edge of the crystal and disappears. But this one is pinned at the middle. Atoms fill in along it, and all it can do is wind around and around. So there's always an edge where new atoms can settle, and the crystal never gets stuck.",
    "Charles Frank suggested this in 1949, and soon afterward people looked at crystal faces under the microscope and found the spirals. It's a strange thought: if crystals were perfect, they'd hardly grow, and metals would hardly bend."),
  ask("Two salt crystals hang in water with 1% too much salt. One is perfect. In the other a screw dislocation comes out at the top face. What happens?", 2, [["Both grow equally, since the water is the same", "The water does bring atoms to both, but only one of them offers a place where they'll stay."], ["The perfect one grows, and the other falls apart at its fault", "A fault sounds like damage. Here it helps, because it keeps an edge open for new atoms."], ["The faulty one grows, and the perfect one hardly at all", "Right. The step on the ramp never comes to an end. On the perfect crystal every finished layer needs a new start, and 1% is far too little for that."]]),
  read("A crystal in a soup bowl",
    "You can see all of this for yourself in a bowl of soapy water. In 1947 Lawrence Bragg and John Nye made crystals out of soap bubbles. You blow air at a steady rate through a very thin nozzle just below the surface, so that all the bubbles come out the same size, 1 or 2 millimeters across.",
    "The bubbles drift together and pack into a neat, six-sided raft. What pulls them together is the shape of the water surface, which curves up a little around each bubble. A bubble always tries to rise, so it climbs the slope next to its neighbor. Once they touch, they push back. That's much like what atoms in a metal do: they pull on each other from a little way off and push when they get too close."),
  read("Look along the raft",
    "Blow a large raft and look across it at a low angle. You'll see patches whose rows run in different directions. Those are grains, with ragged borders between them. Here and there a bubble is missing. And where one bubble is too large or too small, it bends the rows for a long way around it, just as a foreign atom does in an alloy.",
    "Now push gently on the edge of the raft. Somewhere in a patch there's a row that stops partway, and suddenly its end darts across the patch. That's a dislocation. If you stir the raft you get a mess of tiny grains, and if you then leave it alone, the large grains slowly swallow the small ones, just as they do in hot metal.",
    "Of course the raft is flat, and bubbles aren't atoms. But in a minute or two it lets you watch what's very hard to see inside a piece of metal."),
], [
  "A crystal is a pattern of atoms that repeats. Its flat faces show the layers inside, and X-rays measure how far apart they are.",
  "What holds it together can be opposite charges, shared electrons, hydrogen bonds, the free electrons of a metal, or just a weak sticking between molecules.",
  "Every crystal is a lattice, l a + m b + n c, with the same motif at every point.",
  "In a lattice 2 cos θ must be a whole number, so only half, third, quarter and sixth turns are possible. That leaves 17 kinds of patterns in a plane and 230 in space.",
  "Symmetry alone can rule things out. A crystal with a center, for example, can't give a voltage when you squeeze it.",
  "Metals bend easily because dislocations run through them. If you block the dislocations, the metal gets strong.",
  "Crystals keep growing because a screw dislocation gives them a step that never ends.",
  "Next we'll see how a crystal answers a push that comes at a slant. Much later, electrons will travel through these rows of atoms as waves.",
]);

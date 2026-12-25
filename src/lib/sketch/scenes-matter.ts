/** Atoms, gases, crystals and flowing water. */

import type { Of } from "@/lib/lessons/sketch";
import type { Piece, Scene } from "./board";
import { add, clip, dice, dist, dot, len, mix, mul, polar, RAD, range, spread, type Rect, type V, type V3 } from "./geo";
import { add3, CONSTRUCTION, list, named, num } from "./scenes-force";

export function row(p: Of<"row">): Scene {
  const { one, shown } = named(p, { gap: "", atoms: "", springs: "" }, ["gap", "atoms", "springs"]);
  const n = p.count, step = 1.7, big = Math.max(0.3, ...(p.shifts ?? []).map(Math.abs));
  // Shifts are drawn as they are given, as parts of the distance, but never so far that two atoms touch.
  const k = big > 0.36 ? 0.36 / big : 1;
  const home = (i: number) => i * step, x = (i: number) => home(i) + (p.shifts?.[i] ?? 0) * k * step;
  const problems = [...(p.shifts && p.shifts.length !== n ? [`there are ${n} atoms but ${p.shifts.length} shifts`] : []), ...(p.names && p.names.length !== n ? [`there are ${n} atoms but ${p.names.length} names`] : [])];
  const r = (i: number) => (i === p.odd ? 0.5 : 0.38);
  const pieces: Piece[] = [];
  const ends = p.walls ? ([[-1.5, x(0) - r(0)], [x(n - 1) + r(n - 1), home(n - 1) + 1.5]] as const) : [];
  if (shown("springs")) {
    for (const i of range(n - 1)) pieces.push({ spring: [[x(i) + r(i), 0], [x(i + 1) - r(i + 1), 0]], turns: 5, tone: "quiet", name: `springs, spring${i}` });
    for (const [a, b] of ends) pieces.push({ spring: [[a, 0], [b, 0]], turns: 5, tone: "quiet", name: "springs" });
  }
  if (p.walls) pieces.push({ ground: [[-1.5, -0.9], [-1.5, 0.9]] }, { ground: [[home(n - 1) + 1.5, 0.9], [home(n - 1) + 1.5, -0.9]] });
  for (const i of range(n)) {
    const shift = x(i) - home(i);
    if (p.shifts) pieces.push({ line: [[home(i), -0.75], [home(i), 0.75]], ...CONSTRUCTION, paint: { w: 2 }, name: `home${i}` });
    pieces.push({ circle: [x(i), 0], r: r(i), weight: "none", paint: { fill: i === p.odd ? "orange.fill" : "blue.fill" }, name: `atoms, atom${i}`, label: p.names?.[i], side: "in" });
    if (Math.abs(shift) > 0.02) pieces.push({ arrow: [[home(i), 0.86], [x(i), 0.86]], tone: "orange", name: `shift${i}`, weight: "thin" });
  }
  if (n > 1) pieces.push(...one("gap", { span: [[home(0), -0.75], [home(1), -0.75]], away: -6, side: "below" }, one("gap", { arrow: "" })[0]?.label ? {} : { span: [[0, 0], [0, 0]] } as Partial<Piece>).filter(({ label }) => label));
  return {
    pieces, problems, high: 220, points: Object.fromEntries(range(n).map((i) => [`atom${i}`, [x(i), 0] as V])),
    words: [`${n} atoms in a row${shown("springs") ? ", with springs between them" : ""}${p.walls ? " and to the walls on both sides" : ""}.${p.odd !== undefined ? ` Number ${p.odd + 1} is a different one.` : ""}${p.shifts ? ` ${p.shifts.map((s, i) => (Math.abs(s) < 1e-6 ? "" : `Atom ${i + 1} is ${s > 0 ? "right" : "left"} of its place.`)).filter(Boolean).join(" ")}` : ""}`],
  };
}

/** Places in a box that keep a distance from each other. */
function scatter(count: number, [x0, y0, x1, y1]: Rect, seed: number, apart: number): V[] {
  const roll = dice(seed), out: V[] = [];
  let gap = apart;
  for (let tries = 0; out.length < count && tries < 9000; tries++) {
    const p: V = [x0 + roll() * (x1 - x0), y0 + roll() * (y1 - y0)];
    if (out.every((q) => dist(p, q) > gap)) out.push(p);
    if (tries % 400 === 399) gap *= 0.88;
  }
  return out;
}

export function gas(p: Of<"gas">): Scene {
  const { one } = named(p, { gas: "", piston: "", push: "F", area: "", others: "" }, p.piston !== undefined ? ["gas", "piston", "push", "others"] : ["gas", "others"]);
  const W = 6.4, H = 3.7, end = p.piston === undefined ? W : W * (1 - 0.72 * p.piston), r = 0.17;
  const problems = [...(p.count + (p.others ?? 0) > 90 ? ["more than 90 atoms get too small to see"] : []), ...(p.piston !== undefined && (p.piston < 0 || p.piston > 1) ? ["the piston moves from 0 to 1"] : [])];
  const inside: Rect = [0.32, 0.32, end - 0.32, H - 0.32];
  const half = end / 2;
  const total = p.count + (p.others ?? 0);
  const near = Math.min(0.85, 0.72 * Math.sqrt(((inside[2] - inside[0]) * (inside[3] - inside[1])) / total));
  const [a, b] = p.apart ? [scatter(p.count, [0.32, 0.32, half - 0.32, H - 0.32], 7, near), scatter(p.others ?? 0, [half + 0.32, 0.32, end - 0.32, H - 0.32], 11, near)]
    : ((all) => [all.filter((_, i) => i < p.count), all.slice(p.count)])(scatter(total, inside, 7, near));
  // With this start, some of the atoms near a piston fly at it.
  const roll = dice(2472);
  const drawn: V[] = [];
  /** Where an arrow ends: in the box, and of some ways that chance offers the one with the most room, so that it runs into no other atom or arrow. */
  const flies = (at: V): V => {
    const long = 0.5 + 0.4 * roll();
    const along = (to: V) => [0.5, 0.75, 1].map((t) => mix(at, to, t));
    const room = (to: V) => (to[0] < 0.1 || to[0] > end - 0.1 || to[1] < 0.1 || to[1] > H - 0.1 ? -1 : Math.min(...along(to).flatMap((q) => [...[...a, ...b].filter((other) => other !== at).map((other) => dist(q, other) - r), ...drawn.map((other) => dist(q, other))])));
    const best = range(12).map(() => add(at, polar(long, 360 * roll()))).reduce((one, other) => (room(one) < 0.2 && room(other) > room(one) ? other : one));
    drawn.push(...along(best));
    return best;
  };
  const atom = (at: V, kind: "gas" | "others"): Piece[] => [
    ...(p.arrows ? ([{ arrow: [at, flies(at)], tone: kind === "gas" ? "blue" : "orange", weight: "thin", paint: { w: 2.2 }, name: kind }] as Piece[]) : []),
    { circle: at, r, weight: "none", paint: { fill: kind === "gas" ? "blue.fill" : "orange.fill" }, name: kind },
  ];
  return {
    problems, points: { piston: [end, H / 2], corner: [0, 0] }, pieces: [
      { line: [[0, 0], [end, 0], [end, H], [0, H]], closed: true, weight: "none", paint: { fill: "quiet.soft" } }, ...a.flatMap((at) => atom(at, "gas")), ...b.flatMap((at) => atom(at, "others")),
      { line: p.piston === undefined ? [[0, 0], [W, 0], [W, H], [0, H], [0, 0]] : [[W + 0.5, 0], [0, 0], [0, H], [W + 0.5, H]], paint: { w: 5 }, name: "box" }, ...(p.apart ? ([{ line: [[half, 0], [half, H]], paint: { w: 4 }, name: "wall" }] as Piece[]) : []),
      ...(p.piston !== undefined ? ([{ line: [[end, 0.07], [end + 0.42, 0.07], [end + 0.42, H - 0.07], [end, H - 0.07]], closed: true, weight: "none", paint: { fill: "gold.fill" }, name: "piston" }, { line: [[end + 0.42, H / 2], [W + 1.1, H / 2]], paint: { w: 9, line: "gold.fill" }, name: "piston" }] as Piece[]) : []),
      ...one("push", { arrow: [[W + 2.6, H / 2], [W + 1.2, H / 2]], tone: "orange", weight: "thick", side: "above" }), ...one("piston", { hang: [end + 0.21, H], side: "above", away: 5 }), ...one("gas", { hang: [Math.min(end, half) / 2 + 0.2, 0], side: "below", away: 8, tone: "blue" }), ...(p.others ? one("others", { hang: [end * 0.75, 0], side: "below", away: 8, tone: "orange" }) : []),
      ...one("area", { hang: [end + 0.42, H * 0.2], side: "right" }),
    ],
    words: [`A box with ${p.count} atoms of a gas${p.others ? `, and ${p.others} of another kind ${p.apart ? "behind a wall in the middle" : "mixed with them"}` : ""}.${p.arrows ? " Small arrows show that they fly in all directions." : ""}${p.piston !== undefined ? ` From the right a piston closes the box${p.piston > 0 ? ` and leaves ${num(1 - 0.72 * p.piston, 2)} of the room` : ""}. A push from outside holds it.` : ""}`],
  };
}

export function lattice(p: Of<"lattice">): Scene {
  const { one, shown } = named(p, { a: "a", b: "b", cell: "", lines: "", extra: "" }, ["a", "b", "cell", ...(p.lines ? (["lines"] as const) : []), ...(p.extra ? (["extra"] as const) : [])]);
  const [nx, ny] = p.count ?? [6, 4];
  const { a, b } = p, area = a[0] * b[1] - a[1] * b[0];
  const problems = Math.abs(area) < 1e-6 ? ["the two steps point along one line"] : [];
  const L = Math.max(len(a), len(b));
  const [w, h] = [nx * L * 0.98, ny * L * 0.98];
  const window: Rect = [-w / 2, -h / 2, w / 2, h / 2];
  const fits = ([x, y]: V) => x >= window[0] - 0.02 * L && x <= window[2] + 0.02 * L && y >= window[1] - 0.02 * L && y <= window[3] + 0.02 * L;
  // The cell stands near the middle.
  const start = add(mul(a, -0.5), b, -0.5), at = (i: number, j: number): V => add(add(start, a, i), b, j);
  const many = 14, all = range(2 * many + 1).flatMap((i) => range(2 * many + 1).map((j) => at(i - many, j - many)));
  const r = 0.115 * L;
  const pieces: Piece[] = [...one("cell", { line: [start, at(1, 0), at(1, 1), at(0, 1)], closed: true, weight: "none", paint: { fill: "gold.soft" }, side: "in" })];
  if (p.lines && shown("lines")) {
    const [hh, kk] = p.lines;
    // All points with h i + k j = m lie on one line.
    const way = add(mul(a, kk), b, -hh);
    for (const m of range(41).map((i) => i - 20)) {
      const on = hh ? at(m / hh, 0) : at(0, m / kk);
      for (const line of clip([add(on, way, -30), add(on, way, 30)], window)) pieces.push({ line, tone: "purple", paint: { w: 2.4 }, name: "lines" });
    }
  }
  for (const q of all) {
    if (fits(q)) pieces.push({ circle: q, r, weight: "none", paint: { fill: "blue.fill" }, name: "points" });
    if (p.extra) {
      const e = add(add(q, a, p.extra[0]), b, p.extra[1]);
      if (fits(e)) pieces.push({ circle: e, r: r * 0.8, weight: "none", paint: { fill: "orange.fill" }, name: "extra" });
    }
  }
  pieces.push(...one("a", { arrow: [start, at(1, 0)], tone: "orange" }), ...one("b", { arrow: [start, at(0, 1)], tone: "purple" }), ...(p.lines ? one("lines", { hang: [window[2], window[3]], side: "right", tone: "purple" }) : []));
  const open = Math.abs(Math.acos(dot(a, b) / (len(a) * len(b))) / RAD);
  return {
    pieces, problems, points: { start, a: at(1, 0), b: at(0, 1), c: at(1, 1) },
    words: [`A flat pattern of points. Two steps lead from each point to its neighbors: they are ${num(len(a), 2)} and ${num(len(b), 2)} long, with ${num(open)} degrees between them. The cell they span is ${num(Math.abs(area), 2)} large.${p.extra ? " In each cell there is one more atom of another kind." : ""}${p.lines ? " Parallel lines run through rows of points." : ""}`],
  };
}

const CORNERS = range(8).map((i) => [i & 1, (i >> 1) & 1, (i >> 2) & 1] as V3);

export function cell(p: Of<"cell">): Scene {
  const { one, shown, label } = named(p, { a: "", b: "", c: "", corners: "", extra: "", plane: "" });
  const [la, lb, lc] = (p.sides ?? [1, 1, 1]).map((s) => s * (2.6 / Math.max(...(p.sides ?? [1, 1, 1])))) as V3;
  const ball = (at: V3, kind: "corners" | "extra", r = 0.17): Piece => ({ dot: at, size: (r / 0.17) * 1.75, paint: { fill: kind === "corners" ? "blue.fill" : "orange.fill" }, name: kind });
  // From 26 degrees the front edge would hide the point in the middle of the back.
  const view = { turn: p.type === "face" ? 20 : 26, lift: 17 };
  if (p.type === "hexagon" || p.type === "thirds") {
    const hex = (z: number, by = 0): V3[] => range(6).map((i) => [1.7 * Math.cos((60 * i + by) * RAD), 1.7 * Math.sin((60 * i + by) * RAD), z]);
    const h = 2.7;
    const layers = p.type === "hexagon" ? [0, h] : [0, h / 3, (2 * h) / 3, h];
    const move = (i: number): V3 => (p.type === "hexagon" || i % 3 === 0 ? [0, 0, 0] : [...polar(1.7 / Math.sqrt(3), i % 3 === 1 ? 30 : 90), 0]);
    const net = (z: number, i: number): Piece[] => {
      const points = [[0, 0, z] as V3, ...hex(z)].map((q) => add3(q, move(i)));
      const rim = points.slice(1), tone = p.type === "thirds" && i % 3 ? "orange" : "blue";
      return [{ line: rim, closed: true, tone, paint: { fill: `${tone}.soft`, w: 2.2 }, name: `layer${i}` }, ...rim.map((q): Piece => ({ line: [points[0], q], tone, paint: { w: 1.5 }, name: `layer${i}` })), ...points.map((q) => ({ ...ball(q, tone === "orange" ? "extra" : "corners", 0.13), name: `layer${i}, ${tone === "orange" ? "extra" : "corners"}` }))];
    };
    return {
      view: { turn: 8, lift: 22 }, high: 330, pieces: [
        ...layers.flatMap((z, i) => [...net(z, i), ...(i < layers.length - 1 && p.type === "hexagon" ? hex(z).map((q): Piece => ({ line: [q, [q[0], q[1], h]], paint: { w: 2 }, tone: "quiet" })) : [])]),
        ...(p.type === "thirds" ? ([{ line: [[0, 0, 0], [0, 0, h]], ...CONSTRUCTION, name: "c" }] as Piece[]) : []), ...one("c", { span: [[1.7, 0, 0], [1.7, 0, h]], away: -20, side: "right" }).filter(({ label: text }) => text),
      ],
      words: [p.type === "hexagon" ? "Two level layers of points. In each, six points stand around a seventh in the middle, and the upper layer lies straight above the lower one." : "Four level layers of points, one above the other, each a net of triangles. The second is shifted, so that its points lie above the middles of triangles, the third is shifted once more, and the fourth lies straight above the first. So each step up is a third of the way."],
    };
  }
  const lean = p.type === "leaning";
  const [a, b, c]: V3[] = [[la, 0, 0], lean ? [lb * Math.cos(62 * RAD), lb * Math.sin(62 * RAD), 0] : [0, lb, 0], [0, 0, lc]];
  const at = (i: number, j: number, k: number): V3 => [0, 1, 2].map((q) => a[q] * i + b[q] * j + c[q] * k) as V3;
  const [O, X, Y, XY, Z, XZ, YZ, XYZ] = CORNERS.map(([i, j, k]) => at(i, j, k));
  const edges: [V3, V3, boolean][] = [[Y, O, true], [Y, XY, true], [Y, YZ, true], [O, X, false], [X, XY, false], [O, Z, false], [X, XZ, false], [XY, XYZ, false], [Z, XZ, false], [XZ, XYZ, false], [XYZ, YZ, false], [YZ, Z, false]];
  const faces: V3[] = p.type === "face" ? [[0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, 0, 0.5], [0.5, 1, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5]] : p.type === "body" ? [[0.5, 0.5, 0.5]] : [];
  const planes: Record<NonNullable<typeof p.plane>, V3[]> = { face: [at(0, 0, 0.5), at(1, 0, 0.5), at(1, 1, 0.5), at(0, 1, 0.5)], diagonal: [O, XY, XYZ, Z], corners: [Z, X, XYZ] };
  return {
    view, points: { O, X, Y, Z, XY, XZ, YZ, XYZ, middle: at(0.5, 0.5, 0.5) }, pieces: [
      ...edges.filter(([, , hidden]) => hidden).map(([u, v]): Piece => ({ line: [u, v], tone: "quiet", dash: true, name: "edges" })), ball(Y, "corners"),
      ...(p.plane ? ([{ line: planes[p.plane], closed: true, tone: "gold", paint: { fill: "gold.soft", w: 2.4 }, name: "plane", ...(label("plane") && { label: label("plane"), side: "in" }) }] as Piece[]) : []),
      ...(p.type === "body" ? CORNERS.map(([i, j, k]): Piece => ({ line: [at(0.5, 0.5, 0.5), at(i, j, k)], ...CONSTRUCTION, paint: { w: 1.8 }, name: "extra" })) : []),
      // Lines across the three faces in front, so that one sees which atoms lie on them.
      ...(p.type === "face" ? [[O, XZ], [X, Z], [X, XYZ], [XY, XZ], [Z, XYZ], [XZ, YZ]].map(([u, v]): Piece => ({ line: [u, v], ...CONSTRUCTION, paint: { w: 1.8 }, name: "extra" })) : []),
      ...(shown("extra") ? [...faces].sort((u, v) => v[1] - u[1]).map(([i, j, k]) => ball(at(i, j, k), "extra")) : []), ...edges.filter(([, , hidden]) => !hidden).map(([u, v]): Piece => ({ line: [u, v], name: "edges", paint: { w: 2.8 } })),
      ...[O, X, XY, Z, XZ, YZ, XYZ].map((q) => ball(q, "corners")),
      ...([["a", O, X, "below"], ["b", X, XY, "right"], ["c", O, Z, "left"]] as const).flatMap(([name, u, v, side]) => one(name, { arrow: [u, v], tone: "purple", side }).filter(({ label: text }) => text)),
    ],
    words: [
      `One ${lean ? "cell of a crystal whose floor leans: its level edges do not meet at a right angle" : la === lb && lb === lc ? "cube of a crystal" : "box of a crystal, with three different edges"}. There is an atom at each of its eight corners${p.type === "body" ? " and one in the very middle" : p.type === "face" ? " and one in the middle of each of its six faces" : ""}.`,
      ...(p.plane ? [`A colored plane cuts through it ${{ face: "level, halfway up", diagonal: "upright, from edge to opposite edge", corners: "on a slant, through three corners" }[p.plane]}.`] : []),
    ],
  };
}

export function dipoles(p: Of<"dipoles">): Scene {
  const { one } = named(p, { field: "E", pairs: "", left: "", right: "" }, p.order > 0 ? ["field", "pairs", "left", "right"] : ["pairs"]);
  const [nx, ny] = p.count ?? [6, 4], roll = dice(3);
  const pieces: Piece[] = [], step = 1.35, tall = 1.05;
  // A jumble really adds up to nothing: every direction comes once, in an order that is thrown with dice.
  const ways = range(nx * ny).map((k) => [roll(), ((k + 0.5) / (nx * ny)) * 360 - 180]).sort(([a], [b]) => a - b);
  for (const j of range(ny)) for (const i of range(nx)) {
    const angle = ways[j * nx + i][1] * (1 - p.order) ** 1.1, at: V = [i * step, j * tall], u = polar(1, angle);
    if (p.magnets) pieces.push({ arrow: [add(at, u, -0.46), add(at, u, 0.46)], tone: "orange", name: "pairs" });
    else pieces.push({ line: [add(at, u, -0.27), add(at, u, 0.27)], paint: { w: 13, line: "quiet.soft" }, name: "pairs" }, { circle: add(at, u, -0.27), r: 0.2, weight: "none", paint: { fill: "blue.fill" }, name: "pairs" }, { circle: add(at, u, 0.27), r: 0.2, weight: "none", paint: { fill: "orange.fill" }, name: "pairs" }, { text: "−", at: add(at, u, -0.27), z: 0.6, name: "pairs" }, { text: "+", at: add(at, u, 0.27), z: 0.6, name: "pairs" });
  }
  const [w, h] = [(nx - 1) * step, (ny - 1) * tall];
  pieces.push(...one("field", { arrow: [[w * 0.28, h + 1], [w * 0.72, h + 1]], tone: "purple", side: "right" }), ...one("left", { hang: [-0.5, h / 2], side: "left" }), ...one("right", { hang: [w + 0.5, h / 2], side: "right" }));
  return {
    pieces, problems: p.order < 0 || p.order > 1 ? ["the order must be between 0 and 1"] : [],
    words: [`${nx * ny} small ${p.magnets ? "magnets" : "pairs of a plus and a minus charge"}, ${p.order <= 0.02 ? "pointing in all directions, so together they make nothing" : p.order >= 0.98 ? "all pointing along the field, to the right" : "most of them leaning toward the field, which points to the right"}.`],
  };
}

export function pipe(p: Of<"pipe">): Scene {
  const { one } = named(p, { wide: "A₁", narrow: "A₂", v1: "v₁", v2: "v₂", lines: "" });
  const most = Math.max(...p.widths), [a, b] = p.widths.map((w) => (w / most) * 1.5);
  const L = 9.4, x1 = 3.4, x2 = 5.6;
  const soft = (x: number) => (x <= x1 ? 0 : x >= x2 ? 1 : ((t) => t * t * (3 - 2 * t))((x - x1) / (x2 - x1)));
  const half = (x: number) => a + (b - a) * soft(x);
  const edge = (sign: number, k = 1): V[] => spread(0, L, 60).map((x) => [x, sign * k * half(x)]);
  const speed = (w: number) => 0.8 * (1.5 / w) * 0.95;
  const [s1, s2] = [speed(a), speed(b)], k = Math.min(1, 2.7 / Math.max(s1, s2));
  return {
    problems: Math.min(...p.widths) <= 0 ? ["a pipe must have some width"] : Math.max(s1, s2) / Math.min(s1, s2) > 6 ? ["the speeds differ too much to draw both"] : [], points: { left: [1.7, 0], right: [7.6, 0] }, high: 250,
    pieces: [
      { line: [...edge(1), ...edge(-1).reverse()], closed: true, weight: "none", paint: { fill: "blue.soft" }, name: "water" }, { line: edge(1), paint: { w: 4.4 }, name: "pipe" }, { line: edge(-1), paint: { w: 4.4 }, name: "pipe" },
      ...[-0.72, -0.36, 0.36, 0.72].map((q): Piece => ({ line: edge(1, q), tone: "blue", paint: { w: 2 }, name: "lines" })),
      ...one("wide", { span: [[0.35, -a], [0.35, a]], tone: "ink", side: "right" }), ...one("narrow", { span: [[L - 0.35, -b], [L - 0.35, b]], tone: "ink", away: -10, side: "right" }),
      ...one("v1", { arrow: [[1.5, 0], [1.5 + s1 * k, 0]], tone: "orange", weight: "thick", side: "above" }), ...one("v2", { arrow: [[5.9, 0], [5.9 + s2 * k, 0]], tone: "orange", weight: "thick", side: "above", labelAt: [[5.9 + (s2 * k) / 2, b + 0.5]] }),
    ],
    words: [`Water flows to the right through a pipe that gets ${b < a ? "narrower" : "wider"}. Its opening changes from ${num(p.widths[0], 2)} to ${num(p.widths[1], 2)}. In each second the same amount must pass, so the speed is ${num(a / b, 2)} times as large on the right. The stream lines come ${b < a ? "closer together" : "farther apart"} there.`],
  };
}

export function flowAround(p: Of<"around">): Scene {
  const { one } = named(p, { lines: "", ball: "" });
  const R = 1, [W, H] = [4.6, 2.6];
  // Along a stream line y (1 − R²/r²) keeps its value.
  const lineAt = (c: number): V[] => spread(-W, W, 81).map((x) => {
    let [low, high] = [0, Math.abs(c) + R + 0.6];
    for (let i = 0; i < 40; i++) {
      const y = (low + high) / 2, r2 = x * x + y * y;
      if (r2 <= R * R || y * (1 - (R * R) / r2) < Math.abs(c)) low = y;
      else high = y;
    }
    return [x, Math.sign(c) * low] as V;
  });
  const calm = [0.22, 0.62, 1.05, 1.5, 1.98].flatMap((c) => [c, -c]);
  // With a wake the lines stay as wide apart as they are beside the ball.
  const behind = (line: V[], c: number): V[] => line.map(([x, y]): V => {
    const t = Math.min(1, Math.max(0, (x - 0.1) / 1.9)), soft = t * t * (3 - 2 * t);
    return [x, y + (Math.sign(c) * (1.08 + Math.abs(c) * 0.62) - y) * (x > 0.1 ? soft : 0)];
  });
  const curl = (at: V, sign: number): Piece[] => {
    const line = spread(0, 620, 50).map((d): V => add(at, mul(polar(0.08 + d / 1500, sign * d), 1)));
    return [{ line, tone: "purple", paint: { w: 2.8 }, name: "wake" }];
  };
  return {
    high: 270, points: { center: [0, 0] }, window: [-W, -H, W, H], pieces: [
      { line: [[-W, -H], [W, -H], [W, H], [-W, H]], closed: true, weight: "none", paint: { fill: "blue.soft" } }, ...calm.map((c): Piece => ({ line: p.wake ? behind(lineAt(c), c) : lineAt(c), tone: "blue", paint: { w: 2.5 }, name: "lines", cut: true })),
      ...calm.map((c): Piece => { const [x, y] = lineAt(c)[8]; return { line: [[x + 0.24, y], [x - 0.12, y + 0.15], [x - 0.12, y - 0.15]], closed: true, weight: "none", paint: { fill: "blue" }, name: "lines" }; }),
      { circle: [0, 0], r: R, weight: "none", paint: { fill: "gold.fill" }, name: "ball", side: "in", label: one("ball", { arrow: "" })[0]?.label }, ...(p.wake ? [...curl([1.75, 0.46], 1), ...curl([1.75, -0.46], -1), ...curl([2.95, 0.4], 1), ...curl([2.95, -0.4], -1)] : []), ...one("lines", { hang: [W, 1.6], side: "right", tone: "blue" }),
    ],
    words: [p.wake ? "Water flows to the right past a ball. In front the stream lines part. Behind the ball they do not close again: there the water turns around in pairs of whirls." : "Water flows to the right around a ball. The stream lines part in front of it, come close together above and below, where the water is fastest, and close again behind it, so front and back look the same."],
  };
}

export function cube(p: Of<"cube">): Scene {
  const s = 1;
  // Right-handed: x toward us, y to the right, z up.
  const P = (x: number, y: number, z: number): V3 => [y, -x, z];
  const v = (i: number, j: number, k: number) => P(i ? s : -s, j ? s : -s, k ? s : -s);
  const face = (corners: V3[], fill: string): Piece => ({ line: corners, closed: true, tone: "blue", paint: { fill, line: "board", w: 2 }, name: "box" });
  const box = [face([v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1)], "face.front"), face([v(1, 1, 0), v(0, 1, 0), v(0, 1, 1), v(1, 1, 1)], "face.side"), face([v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), v(0, 0, 1)], "face.top")];
  const view = { turn: 27, lift: 22 };
  if (p.show === "pull") {
    const normal: V3[] = [P(1, 0, 0), P(0, 1, 0), P(0, 0, 1)], names = ["x", "y", "z"], tones = ["orange", "gold", "purple"] as const;
    const arrows = normal.flatMap((n, f) => normal.map((d, i): Piece => {
      const from = add3([0, 0, 0], n, s), out = i === f;
      const name = `S_${names[i]}${names[f]}`;
      return { arrow: [from, add3(from, d, out ? 1.35 : 0.8)], tone: tones[f], name: `${name}, face_${names[f]}`, label: name, z: 0.86, weight: out ? "normal" : "thin" };
    }));
    return { view, pieces: [...box, ...arrows], points: {}, high: 340, words: ["A small cube with three arrows on each of the three faces that one can see. One arrow stands square on its face and pulls, the two others lie in the face and slide it. The first letter of each name says where the force points, the second which way the face looks: x toward you, y to the right, z up."] };
  }
  const ways: Record<string, V3> = { left: [-1, 0, 0], right: [1, 0, 0], back: [0, 1, 0], front: [0, -1, 0], bottom: [0, 0, -1], top: [0, 0, 1] };
  const flow = Object.entries(p.flow ?? {}) as [keyof typeof ways, [number, string?]][];
  const most = Math.max(...flow.map(([, [amount]]) => Math.abs(amount)), 1e-9);
  const problems = flow.length ? [] : ["say how much flows through the sides"];
  const hidden = (side: string) => side === "left" || side === "back" || side === "bottom";
  const arrow = ([side, [amount, label]]: [string, [number, string?]]): Piece => {
    const w = ways[side], size = (hidden(side) ? 0.95 : 0.45) + (1.05 * Math.abs(amount)) / most;
    // What flows into a side that one cannot see ends where the box begins to hide it, so that the tip is seen.
    const gap = amount < 0 && side === "left" ? 0.57 : amount < 0 && side === "bottom" ? 0.52 : s * 0.02;
    const [near, far] = [add3([0, 0, 0], w, s + gap), add3([0, 0, 0], w, s * 1.02 + size)];
    return { arrow: amount >= 0 ? [near, far] : [far, near], tone: amount >= 0 ? "orange" : "purple", weight: "thick", name: label ? `${side}, ${label}` : side, label: label ?? "", free: true };
  };
  const total = flow.reduce((sum, [, [amount]]) => sum + amount, 0);
  const [dx, dy, dz] = p.sides ?? ["", "", ""];
  return {
    view, problems, points: {}, pieces: [
      ...flow.filter(([side]) => hidden(side)).map(arrow), ...box, ...flow.filter(([side]) => !hidden(side)).map(arrow),
      ...([[dx, [-s, -s, -s], [s, -s, -s], "below"], [dy, [s, -s, -s], [s, s, -s], "below"], [dz, [-s, -s, -s], [-s, -s, s], "left"]] as [string, V3, V3, "below" | "left"][]).filter(([label]) => label).map(([label, u, w, side]): Piece => ({ line: [u, w], tone: "ink", paint: { w: 3 }, label, side, name: "sides", free: true })),
    ],
    words: [`A small box with a flow through its sides: ${list(flow.map(([side, [amount]]) => `${num(Math.abs(amount), 2)} ${amount >= 0 ? "out" : "in"} at the ${side}`))}. Together ${Math.abs(total) < 1e-9 ? "as much goes in as comes out" : `${num(Math.abs(total), 2)} more ${total > 0 ? "comes out than goes in" : "goes in than comes out"}`}.`],
  };
}

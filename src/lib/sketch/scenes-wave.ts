/** Waves on strings and on water, and light. */

import type { Of, WaveRow } from "@/lib/lessons/sketch";
import { TONES, type Piece, type Scene } from "./board";
import { add, clamp, clip, dist, left, mul, polar, RAD, range, spread, sub, unit, type Rect, type V, type V3 } from "./geo";
import { spoken } from "./label";
import { CONSTRUCTION, list, named, num } from "./scenes-force";

const LONG = 10;
const heightOf = ({ waves = 2.5, high = 1, late = 0, shape = "wave", place = 0.5 }: WaveRow) => (x: number): number => {
  const s = x / LONG;
  if (shape === "wave") return high * Math.cos(2 * Math.PI * (waves * s - late / 360) - Math.PI / 2);
  const bump = Math.exp(-(((s - place) / (shape === "pulse" ? 0.055 : 0.13)) ** 2));
  return shape === "pulse" ? high * bump : high * bump * Math.cos(2 * Math.PI * (waves * (s - place) - late / 360));
};

export function waves(p: Of<"waves">): Scene {
  const unitHigh = 0.8;
  const pieces: Piece[] = [], problems: string[] = [];
  let y = 0;
  const lines: { f: (x: number) => number; y: number }[] = [];
  // Many short waves need more points, or their tops get corners.
  const count = Math.max(201, 36 * Math.ceil(Math.max(...p.rows.map((row) => row.waves ?? 0))) + 1);
  const put = (f: (x: number) => number, high: number, row: Partial<WaveRow>, name: string, tone: WaveRow["tone"], thick = false) => {
    const top = Math.max(0.35, high) * unitHigh;
    const x = row.shape && row.shape !== "wave" ? (row.place ?? 0.5) * LONG : LONG * 0.5, by = row.moves === "left" ? -1 : 1;
    const above = lines.at(-1);
    if (row.moves && above) {
      // The arrow of its way lies 0.12 under the row above. It keeps clear of a valley that is there.
      const valley = above.y + unitHigh * Math.min(0, ...spread(x - 0.4 * by, x + 1.5 * by, 25).map(above.f));
      y -= Math.max(0, y + 0.26 - valley);
    }
    y -= above ? top + 0.42 : 0;
    const at = y;
    lines.push({ f, y: at });
    pieces.push({ line: [[0, at], [LONG, at]], ...CONSTRUCTION, paint: { w: 2 } }, { line: spread(0, LONG, count).map((x): V => [x, at + unitHigh * f(x)]), tone, name, paint: { w: thick ? 5 : 3.8 } });
    if (row.label) pieces.push({ hang: [0, at], label: row.label, side: "left", away: 7, tone, name });
    if (row.moves) pieces.push({ arrow: [[x - 0.2 * by, at + top + 0.3], [x + 1.3 * by, at + top + 0.3]], tone: "ink", weight: "thin", name });
    y -= top;
  };
  p.rows.forEach((row, i) => put(heightOf(row), Math.abs(row.high ?? 1), row, row.name ?? `row${i}`, row.tone ?? TONES[(i + 1) % TONES.length]));
  if (p.sum !== undefined) {
    const f = (x: number) => p.rows.reduce((sum, row) => sum + heightOf(row)(x), 0);
    const most = Math.max(...spread(0, LONG, 201).map((x) => Math.abs(f(x))));
    put(f, most, { label: p.sum }, "sum", "orange", true);
  }
  const first = p.rows[0];
  const crest = (row: WaveRow, k: number) => ((k + 0.25 + (row.late ?? 0) / 360) / (row.waves ?? 2.5)) * LONG;
  const { y: y0 } = lines[0], top0 = y0 + unitHigh * Math.abs(first.high ?? 1);
  if (p.wavelength !== undefined) {
    if ((first.waves ?? 2.5) < 1.5 || (first.shape ?? "wave") !== "wave") problems.push("the first row needs one and a half waves to show a wavelength");
    let k = 0;
    while (crest(first, k) < 0.2) k++;
    const [a, b] = [crest(first, k), crest(first, k + 1)];
    pieces.push({ span: [[a, top0], [b, top0]], away: 13, label: p.wavelength, name: "wavelength", tone: "ink", side: "above" });
  }
  if (p.late !== undefined && p.rows[1]) {
    let k = 0;
    while (crest(first, k) < 2) k++;
    const [a, b] = [crest(first, k), crest(p.rows[1], k)];
    const { y: y1 } = lines[1], top1 = y1 + unitHigh * Math.abs(p.rows[1].high ?? 1);
    const level = top1 + 0.26;
    // A label that is wider than the bar would lie across the dotted line. Then it stands beside the bar.
    const fits = b - a > (Math.max(...p.late.split("\n").map(({ length }) => length)) * LONG) / 36;
    pieces.push({ line: [[a, top0], [a, level]], ...CONSTRUCTION, name: "late" }, { line: [[a, level], [b, level]], tone: "ink", name: "late", label: fits ? p.late : undefined, weight: "thick" });
    if (!fits && p.late) pieces.push({ hang: [a, level], label: p.late, side: "left", away: 7, tone: "ink", name: "late" });
    if (Math.abs((first.waves ?? 2.5) - (p.rows[1].waves ?? 2.5)) > 1e-9) problems.push("two waves of different length are not late by one fixed angle");
  }
  const sentence = (row: WaveRow, i: number) => {
    const name = row.label ? spoken(row.label) : `row ${i + 1}`;
    if (row.shape === "pulse") return `${name}: one ${(row.high ?? 1) < 0 ? "dip" : "hump"}, ${num(Math.abs(row.high ?? 1), 2)} high${row.moves ? `, running to the ${row.moves}` : ""}`;
    return `${name}: ${row.shape === "packet" ? "a short train of waves" : `${num(row.waves ?? 2.5)} waves`}, ${num(row.high ?? 1, 2)} high${row.late ? `, ${num(row.late)} degrees behind` : ""}${row.moves ? `, running to the ${row.moves}` : ""}`;
  };
  const total = p.sum !== undefined ? Math.max(...spread(0, LONG, 401).map((x) => Math.abs(p.rows.reduce((sum, row) => sum + heightOf(row)(x), 0)))) : 0;
  return {
    pieces, problems, points: Object.fromEntries(lines.map(({ y: at }, i) => [`row${i}`, [0, at] as V])),
    words: [`Waves drawn one below the other. ${p.rows.map(sentence).join("; ")}.`, ...(p.sum !== undefined ? [total < 0.03 ? "Added up they cancel everywhere." : `Added up they give a wave that is ${num(total, 2)} high at most.`] : [])],
  };
}

export function standing(p: Of<"standing">): Scene {
  const { one, label, shown } = named(p, { wave: "", still: "", half: "" }, ["wave", "still"]);
  const [a, b] = p.ends ?? ["held", "held"];
  const fits = a === b ? Number.isInteger(p.halves) : Number.isInteger(p.halves + 0.5);
  const k = (Math.PI * p.halves) / LONG, high = 1.15;
  const f = (x: number) => high * (a === "held" ? Math.sin(k * x) : Math.cos(k * x));
  const still = range(Math.ceil(p.halves) + 1).map((i) => (a === "held" ? i : i + 0.5) * (LONG / p.halves)).filter((x) => x <= LONG + 1e-6);
  const line = (sign: number) => spread(0, LONG, 161).map((x): V => [x, sign * f(x)]);
  const wall = (x: number, end: "held" | "free", way: 1 | -1): Piece[] => (end === "held" ? [{ ground: way > 0 ? [[x, 1.4], [x, -1.4]] : [[x, -1.4], [x, 1.4]] }] : [{ line: [[x, 1.4], [x, -1.4]], tone: "quiet", paint: { w: 2.6 } }]);
  return {
    high: 230, problems: fits ? [] : [a === b ? "between two equal ends a whole number of half waves must fit" : "with one end held and one free an odd quarter must be left over, such as 1.5"],
    points: Object.fromEntries(still.map((x, i) => [`still${i}`, [x, 0] as V])),
    pieces: [
      ...wall(0, a, -1).map((piece): Piece => ("ground" in piece ? { ground: [[0, -1.4], [0, 1.4]] } : piece)), ...wall(LONG, b, 1).map((piece): Piece => ("ground" in piece ? { ground: [[LONG, 1.4], [LONG, -1.4]] } : piece)),
      { line: [...line(1), ...line(-1).reverse()], closed: true, weight: "none", paint: { fill: "blue.soft" }, name: "wave" },
      { line: line(-1), tone: "blue", dash: true, name: "wave" }, ...one("wave", { line: line(1), tone: "blue", paint: { w: 4.2 } }),
      ...(shown("still") ? still.map((x, i): Piece => ({ dot: [x, 0], tone: "orange", size: 1.3, name: "still", ...(i === Math.min(1, still.length - 1) && { label: label("still"), side: "below" as const }) })) : []),
      ...(still.length > 1 ? one("half", { span: [[still[0], -1.15], [still[1], -1.15]], away: -12, side: "below", tone: "ink" }) : []),
    ],
    words: [`A standing wave: ${num(p.halves)} half waves fit between ${a === b ? `two ${a === "held" ? "held" : "free"} ends` : `an end that is ${a} and one that is ${b}`}. It swings between the solid line and the dotted one. ${still.length} place${still.length === 1 ? " never moves" : "s never move"}.`],
  };
}

export function crests(p: Of<"crests">): Scene {
  const { one, shown, label } = named(p, { rings: "", wavelength: "λ", strong: "", silent: "" }, ["rings"]);
  const [sx, sy] = p.size ?? [5, 3.4];
  const xs = p.sources.map(({ at }) => at[0]), ys = p.sources.map(({ at }) => at[1]);
  const [cx, cy] = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
  const base = p.wall ? cy : cy - sy;
  const window: Rect = [cx - sx, base, cx + sx, cy + sy];
  const lambda = p.wavelength, far = Math.hypot(2 * sx, 2 * sy);
  const pieces: Piece[] = [{ line: [[window[0], window[1]], [window[2], window[1]], [window[2], window[3]], [window[0], window[3]]], closed: true, weight: "none", paint: { fill: "blue.soft" }, name: "water" }];
  p.sources.forEach(({ at, late = 0 }, i) => {
    for (let r = (1 - late / 360) * lambda; r < far; r += lambda) {
      if (r > 0.05) pieces.push({ circle: at, r, tone: p.sources.length > 1 ? (["blue", "purple", "green"] as const)[i % 3] : "blue", paint: { w: 2.4 }, name: `rings, rings${i}`, cut: true });
    }
  });
  if (p.sources.length === 2) {
    const [a, b] = p.sources;
    const half = dist(a.at, b.at) / 2, u = unit(sub(b.at, a.at)), n = left(u), mid = mul(add(a.at, b.at), 0.5);
    const lag = (((b.late ?? 0) - (a.late ?? 0)) / 360) * lambda;
    // Where the way from b, with its delay, is longer by `more` than the way from a.
    const branch = (more: number): V[] | null => {
      const x = (more - lag) / 2;
      // Right on the line through both sources the longer way is longer by all that lies between them.
      if (Math.abs(Math.abs(x) - half) < 1e-6) return [add(mid, u, -x), add(mid, u, -Math.sign(x) * (half + far))];
      if (Math.abs(x) > half) return null;
      const y = Math.sqrt(half * half - x * x);
      return spread(-3.4, 3.4, 81).map((s) => add(add(mid, u, -x * Math.cosh(s)), n, y * Math.sinh(s)));
    };
    /** Beside the last place of a line that can still be seen. */
    const tops = (line: V[]): V[] => {
      const seen = clip(line, window).flat().reduce<V | null>((top, q) => (!top || q[1] > top[1] || (q[1] === top[1] && Math.abs(q[0]) > Math.abs(top[0])) ? q : top), null) ?? mid;
      const out = Math.sign(seen[0] - cx);
      return [seen[1] < base + 0.3 ? [seen[0] - 0.4 * out, seen[1] + 0.4] : [seen[0] + (seen[1] > window[3] - 0.05 ? 0 : 0.35 * out), seen[1] + 0.32]];
    };
    const most = Math.ceil((2 * half) / lambda) + 1;
    for (const m of range(2 * most + 1).map((i) => i - most)) {
      const [strong, silent] = [branch(m * lambda), branch((m + 0.5) * lambda)];
      if (shown("strong") && strong) pieces.push({ line: strong, tone: "orange", paint: { w: 4 }, name: `strong, m${Math.abs(m)}`, cut: true, free: true, ...(p.numbers ? { label: String(Math.abs(m)), side: "above" as const, labelAt: tops(strong) } : m === 0 && { label: label("strong") }) });
      if (shown("silent") && silent) pieces.push({ line: silent, tone: "ink", dash: true, name: "silent", cut: true, ...(m === 0 && { label: label("silent") }) });
    }
  }
  if (p.wall) pieces.push({ ground: [[window[0], base], [window[2], base]] });
  p.sources.forEach(({ at, label: text }, i) => pieces.push({ dot: at, tone: "orange", size: 1.7, label: text, name: text ?? `source${i}`, side: p.wall ? "above" : undefined }));
  const s0 = p.sources[0];
  const way: V = [Math.SQRT1_2, Math.SQRT1_2 * (p.wall ? 1 : -1)];
  const r0 = (2 - (s0.late ?? 0) / 360) * lambda;
  pieces.push(...one("wavelength", { span: [add(s0.at, way, r0), add(s0.at, way, r0 + lambda)], tone: "ink" }));
  const apart = p.sources.length === 2 ? dist(p.sources[0].at, p.sources[1].at) / lambda : 0;
  return {
    pieces, window, words: [
      `Water seen from above, with rings of crests around ${p.sources.length === 1 ? "one source" : `${p.sources.length} sources`}${p.wall ? " in a wall" : ""}.${apart ? ` The sources are ${num(apart, 2)} wavelengths apart${p.sources.some(({ late }) => late) ? `, and the second is ${num((p.sources[1].late ?? 0) - (s0.late ?? 0))} degrees behind the first` : " and swing together"}.` : ""}`,
      ...(shown("strong") ? ["Solid lines run through the places where crest meets crest: there the waves are strong."] : []), ...(shown("silent") ? ["Dotted lines run where crest meets trough: there the water stays still."] : []),
    ],
  };
}

export function slant(p: Of<"slant">): Scene {
  const { one, shown } = named(p, { crests: "", way: "", wavelength: "λ", acrossX: "λ/cos θ", acrossY: "λ/sin θ", angle: "θ" });
  const a = p.angle, u = polar(1, a), n = polar(1, a + 90);
  const [w, h] = [9, 5.6], lambda = 2.1;
  const [ax, ay] = [lambda / u[0], lambda / u[1]];
  const window: Rect = [0, 0, w, h];
  const pieces: Piece[] = [{ line: [[0, 0], [w, 0], [w, h], [0, h]], closed: true, weight: "none", paint: { fill: "blue.soft" } }, { line: [[0, h], [0, 0], [w, 0]], paint: { w: 3 } }];
  const start = 1.1;
  for (let d = start; d < w + h; d += lambda) {
    const on = mul(u, d);
    for (const line of clip([add(on, n, -20), add(on, n, 20)], window)) pieces.push({ line, tone: "blue", name: "crests" });
  }
  const from = add(mul(u, start + lambda), n, 0);
  const mid: V = add(mul(u, start + 2 * lambda), n, 0.4);
  pieces.push(
    ...one("way", { arrow: [mid, add(mid, u, 1.9)], tone: "orange" }), ...one("wavelength", { line: [from, add(from, u, lambda)], tone: "orange", weight: "thick", free: true }),
    ...one("acrossX", { line: [[start / u[0], 0], [start / u[0] + ax, 0]], tone: "purple", weight: "thick", side: "below", free: true }), ...one("acrossY", { line: [[0, start / u[1]], [0, start / u[1] + ay]], tone: "gold", weight: "thick", side: "left", free: true }),
  );
  if (shown("angle")) pieces.push({ line: [from, add(from, [2.2, 0])], ...CONSTRUCTION }, ...one("angle", { angle: [add(from, [1, 0]), from, add(from, u)] }));
  return {
    pieces, window, problems: a <= 5 || a >= 85 ? ["the angle must be between 6 and 84 degrees"] : ax > w - start / u[0] + 1e-9 && shown("acrossX") ? ["the wave is too steep to show its spacing along the floor"] : [],
    words: [`Straight crests seen from above. The wave runs at ${num(a)} degrees from the floor of the picture. Along its own way the crests are one wavelength apart. Along the floor they are farther apart, ${num(1 / u[0], 2)} wavelengths, and along the left wall ${num(1 / u[1], 2)} wavelengths.`],
  };
}

export function wake(p: Of<"wake">): Scene {
  const boat = p.boat;
  const usual = { thing: "", rings: "", edge: "", angle: "θ", back: "v t", radius: boat ? "v t/4" : "c t", crests: "", way: "" };
  const { one, shown, label } = named(p, usual, ["thing", "rings", "edge", "angle", "back", "radius"]);
  const L = 8, ratio = boat ? 1 / 3 : (p.ratio ?? 0.5);
  const problems = ratio <= 0 || ratio >= 1 ? ["there is a cone only when the thing is faster than its waves"] : [];
  const open = Math.asin(clamp(ratio, 0.01, 0.99)) / RAD;
  const pieces: Piece[] = [], old: V = [-L, 0];
  const edge = (sign: number): V => polar(L * Math.cos(open * RAD) * (boat ? 0.96 : 1.08), 180 + sign * open);
  pieces.push({ line: [edge(1), [0, 0], edge(-1)], closed: true, weight: "none", paint: { fill: "blue.soft" }, name: "edge" });
  if (boat) {
    const c: V = [-0.75 * L, 0], r = L / 4;
    pieces.push({ circle: [-L / 2, 0], r: L / 2, ...CONSTRUCTION, name: "big" }, ...one("rings", { circle: c, r, tone: "blue", paint: { w: 3.4 } }));
    for (const k of [0.62, 0.34]) pieces.push({ circle: [c[0] * k, 0], r: r * k, tone: "blue", paint: { w: 2 }, name: "rings" });
    const touch = add(c, polar(r, 90 - open));
    pieces.push(...one("radius", { line: [c, touch], tone: "orange" }), { dot: c, name: "radius" });
    if (shown("radius")) pieces.push({ angle: [c, touch, [0, 0]], name: "radius" });
    if (p.direction !== undefined) {
      const f = p.direction, far = polar(L * Math.cos(f * RAD), f);
      const end = add(old, far), half = add(old, far, 0.5), across = polar(1, f + 90);
      pieces.push({ line: [old, end], tone: "purple", dash: true, name: "way", label: label("way") }, { line: [end, [0, 0]], ...CONSTRUCTION, name: "way" }, { angle: [old, end, [0, 0]], name: "way" }, { angle: [[0, 0], old, end], name: "direction", label: "φ" });
      pieces.push(...one("crests", { line: [add(half, across, -0.7), add(half, across, 0.7)], tone: "purple", weight: "thick" }), { arrow: [old, half], tone: "purple", name: "crests" });
    }
  } else {
    for (const k of [0.25, 0.5, 0.75]) pieces.push({ circle: [-L * k, 0], r: L * k * ratio, tone: "blue", paint: { w: 2.2 }, name: "rings" }, { dot: [-L * k, 0], size: 0.7, tone: "blue", name: "rings" });
    pieces.push(...one("rings", { circle: old, r: L * ratio, tone: "blue", paint: { w: 3.2 } }));
    const touch = add(old, polar(L * ratio, 90 - open));
    pieces.push(...one("radius", { line: [old, touch], tone: "orange" }), ...(shown("radius") ? ([{ angle: [old, touch, [0, 0]], name: "radius" }] as Piece[]) : []));
  }
  pieces.push(...one("edge", { line: [edge(-1), [0, 0], edge(1)], tone: "ink", paint: { w: 4 } }), { line: [old, [0, 0]], tone: "purple", paint: { w: 3 }, name: "back" }, { dot: old, name: "back" });
  pieces.push(...one("back", { hang: [boat ? -L * 0.45 : -L / 2, 0], side: "below", away: 3, tone: "purple" }), ...one("angle", { angle: [edge(-1), [0, 0], old], out: 1.5 }));
  pieces.push(...one("thing", { thing: boat ? "boat" : "jet", at: [boat ? -0.5 : -0.62, 0], size: boat ? 0.5 : 0.62 }));
  return {
    pieces, problems, points: { old, tip: [0, 0] },
    words: [boat
      ? `A boat seen from above, with the place where it was a time t ago. The waves from back then lie on a circle that starts at the old place and reaches halfway to the boat: its middle is a quarter of the way along. Two lines from the boat touch this circle and all the smaller ones that came later. Each makes an angle of 19.5 degrees with the path.${p.direction !== undefined ? ` A dotted circle twice as large goes through the old place and the boat. A wave sent off at ${num(p.direction)} degrees would have reached it with its crests, but its energy came only half as far.` : ""}`
      : `Something flies to the right faster than the waves it makes: they have ${num(ratio, 2)} of its speed. Around each earlier place there is a ring, and the older the ring, the larger. Two straight lines from the thing touch all of them, each at an angle of ${num(open)} degrees to its path.`],
  };
}

/** Short lines across a ray for light that shakes in the picture, dots for light that shakes out of it. */
const shaking = (from: V, to: V, how: "level" | "plane" | "both", name: string): Piece[] => {
  const u = unit(sub(to, from)), n = left(u), l = dist(from, to);
  return (how === "both" ? [0.3, 0.46, 0.62, 0.78] : [0.34, 0.52, 0.7]).flatMap((t, i): Piece[] => {
    const at = add(from, u, l * t);
    const plane = how === "plane" || (how === "both" && i % 2 === 1);
    return plane ? [{ arrow: [add(at, n, -0.42), add(at, n, 0.42)], both: true, tone: "purple", weight: "thin", name }] : [{ dot: at, tone: "blue", size: 1.25, name }];
  });
};

export function surface(p: Of<"surface">): Scene {
  const usual = { in: "", back: "", bent: "", normal: "", i: "i", r: "r", top: "", below: "", straight: "", backAngle: "", right: "" };
  const { one, shown, label } = named(p, usual, ["in", "back", "bent", "normal", "i", "r"]);
  const [n1, n2] = p.n, i = p.angle;
  const s = (n1 / n2) * Math.sin(i * RAD);
  const passes = s < 1, r = passes ? Math.asin(s) / RAD : 90;
  const L = 3.7;
  const O: V = [0, 0], A = polar(L, 90 + i), B = polar(L, 90 - i), C = polar(L, -90 + r), wide = 4.2;
  // Marks of the shaking need the middle of a ray for themselves.
  const ray = (a: V, b: V): Piece[] => [{ line: [a, b] } as Piece, { arrow: [a, add(a, sub(b, a), p.shakes ? 0.24 : 0.58)] } as Piece];
  // How much of each kind comes back.
  const square = (v: number) => v * v;
  const [ci, cr] = [Math.cos(i * RAD), Math.cos(r * RAD)];
  const plane = passes ? square((n1 * cr - n2 * ci) / (n1 * cr + n2 * ci)) : 1;
  const problems = i < 0 || i >= 90 ? ["the angle must be between 0 and 89 degrees"] : [];
  if (!passes && p.show?.includes("bent")) problems.push(`nothing gets through: above ${num(Math.asin(n2 / n1) / RAD)} degrees all of it comes back`);
  const pieces: Piece[] = [
    { line: [[-wide, 0], [wide, 0], [wide, -3.3], [-wide, -3.3]], closed: true, weight: "none", paint: { fill: n2 > n1 ? "blue.soft" : "board" }, name: "below" },
    ...(n1 > n2 ? ([{ line: [[-wide, 0], [wide, 0], [wide, 3.5], [-wide, 3.5]], closed: true, weight: "none", paint: { fill: "blue.soft" }, name: "top" }] as Piece[]) : []),
    { line: [[-wide, 0], [wide, 0]], paint: { w: 3.4 }, name: "surface" }, ...one("normal", { line: [[0, 3.4], [0, -3.2]], ...CONSTRUCTION }),
  ];
  const rays: [name: "in" | "back" | "bent" | "straight", a: V, b: V, tone: "orange" | "gold" | "quiet"][] = [["in", A, O, "orange"], ["back", O, B, "gold"], ...(passes ? ([["bent", O, C, "orange"]] as ["bent", V, V, "orange"][]) : [])];
  if (shown("straight")) pieces.push({ line: [O, polar(L, -90 + i)], ...CONSTRUCTION, name: "straight", label: label("straight") });
  for (const [name, a, b, tone] of rays) {
    if (!shown(name)) continue;
    pieces.push(...ray(a, b).map((piece): Piece => ({ ...piece, tone, name }) as Piece));
    if (label(name)) pieces.push({ hang: name === "in" ? a : b, label: label(name), name, away: 3 });
    if (p.crests) {
      // One crest runs through the place where the ray meets the surface. So the crests of both sides meet there.
      const u = unit(sub(b, a)), n = left(u), step = 0.72 * (name === "bent" ? n1 / n2 : 1);
      const half: Rect = name === "bent" ? [-wide, -3.3, wide, 0] : [-wide, 0, wide, 3.5];
      for (const k of range(17).map((k) => k - 4)) {
        const at = mul(u, name === "in" ? -k * step : k * step);
        if (k * step < L) for (const line of clip([add(at, n, -1.35), add(at, n, 1.35)], half)) pieces.push({ line, tone, paint: { w: 2.2 }, name: "crests" });
      }
    }
    if (p.shakes) {
      const how = p.shakes === "both" && name === "back" && plane < 0.004 ? "level" : p.shakes;
      if (!(p.shakes === "plane" && name === "back" && plane < 0.004)) pieces.push(...shaking(a, b, how, `shakes, ${name}`));
    }
  }
  if (i > 0) pieces.push(...one("i", { angle: [[0, 1], O, A], tone: "ink" }), ...one("backAngle", { angle: [B, O, [0, 1]] }), ...(passes ? one("r", { angle: [[0, -1], O, C] }) : []));
  if (shown("right") && passes) {
    if (Math.abs(i + r - 90) > 0.6) problems.push(`the ray that comes back and the bent one make ${num(180 - i - r)} degrees, not a right angle`);
    else pieces.push({ line: [mul(unit(B), 0.62), add(mul(unit(B), 0.62), unit(C), 0.62), mul(unit(C), 0.62)], tone: "purple", paint: { w: 3 }, name: "right" });
  }
  pieces.push(...one("top", { text: label("top"), at: [-wide + 0.9, 0.4] } as Piece), ...one("below", { text: label("below"), at: [-wide + 0.9, -0.42] } as Piece));
  return {
    pieces, problems, points: { O, in: A, back: B, bent: C },
    words: [
      `Light comes down from the upper left onto a level surface, ${num(i)} degrees away from the vertical line.`,
      ...(shown("back") ? ["A part goes back up to the right at the same angle."] : []),
      ...(shown("bent") && passes ? [`The rest goes on below, ${num(r)} degrees away from the vertical line${r < i ? ", so it is bent toward it" : r > i ? ", so it is bent away from it" : ""}.`] : passes ? [] : ["Nothing gets through."]),
      ...(p.shakes ? [`${p.shakes === "level" ? "Dots on the rays: the light shakes straight out of the picture and back." : p.shakes === "plane" ? "Short double arrows across the rays: the light shakes in the picture." : "Dots mark light that shakes straight out of the picture, short double arrows light that shakes in it."}${p.shakes !== "level" && plane < 0.004 ? " On the ray that comes back there are no double arrows." : ""}`] : []),
      ...(p.crests ? [`Lines across the rays are crests. Below they are ${num(n1 / n2, 2)} times as far apart as above.`] : []),
    ],
  };
}

export function lens(p: Of<"lens">): Scene {
  const usual = { object: "", image: "", focus: "F", f: "", far: "", near: "", straight: "", through: "", parallel: "" };
  const { one, shown, label } = named(p, usual, ["object", "image", "focus", "straight", "through", "parallel"]);
  const { f, object: o, mirror } = p, h = p.high ?? 1;
  const problems = o <= 0 ? ["the thing must stand in front of it"] : Math.abs(o - f) < 0.02 * Math.abs(f) ? ["at the focus there is no image: the rays leave side by side"] : [];
  const i = Math.abs(o - f) < 1e-9 ? 1e3 : 1 / (1 / f - 1 / o), m = -i / o;
  // For a lens the image is on the right when i is above 0. A mirror sends it back to the left.
  const side = mirror ? -1 : 1;
  const real = i > 0;
  const xi = i * side, yi = m * h;
  const right = mirror ? Math.max(0.25 * Math.abs(f), real ? 0 : xi) : Math.max(real ? xi : 0, Math.abs(f)) + 0.5 * Math.abs(f);
  const west = Math.max(o, Math.abs(f), mirror ? -xi : real ? 0 : -xi) + 0.12 * Math.abs(f);
  const tall = Math.max(h, Math.abs(yi)) * 1.18;
  const span = right + west;
  // Heights are stretched, so that the rays can be told apart.
  const kx = 10 / span, ky = Math.min(1.9 / Math.max(h, 1e-9), 2.45 / tall);
  const map = ([x, y]: V): V => [x * kx, y * ky];
  const back = ([x, y]: V): V => [x / kx, y / ky];
  const T: V = [-o, h], I: V = [xi, yi];
  const top = Math.max(tall, 0.0001);
  const glass: V[] = f > 0
    ? [...spread(-1, 1, 21).map((t): V => [0.34 * (1 - t * t), t * 2.6]), ...spread(1, -1, 21).map((t): V => [-0.34 * (1 - t * t), t * 2.6])]
    : [...spread(-1, 1, 21).map((t): V => [0.1 + 0.26 * t * t, t * 2.6]), ...spread(1, -1, 21).map((t): V => [-0.1 - 0.26 * t * t, t * 2.6])];
  const curve = spread(-1, 1, 21).map((t): V => [(f > 0 ? -0.42 : 0.42) * t * t, t * 2.6]);
  const pieces: Piece[] = [
    { line: [[-west, 0], [right, 0]], tone: "quiet", paint: { w: 2.2 }, name: "line" },
    ...(mirror
      ? ([{ line: [...curve, ...[...curve].reverse().map(([x, y]): V => [x + 0.22, y])].map(back), closed: true, weight: "none", paint: { fill: "quiet.soft" }, name: "mirror" }, { line: curve.map(back), tone: "blue", weight: "thick", name: "mirror" }] as Piece[])
      : ([{ line: glass.map(back), closed: true, tone: "blue", paint: { fill: "blue.soft", w: 2.6 }, name: "lens" }] as Piece[])),
  ];
  const ray = (name: "parallel" | "through" | "straight", tone: "orange" | "purple" | "green", at: V, slope: number) => {
    // From the tip to the glass, then on. A ray that only seems to come from the image is dotted back to it.
    const end = side * (mirror ? west : right);
    const reach = mirror ? -west : end;
    const line: V[] = [T, at, ...clip([at, [reach, at[1] + slope * (reach - at[0])]], [-west, -top * 1.12, right, top * 1.12]).flat().slice(1)];
    pieces.push(...one(name, { line, tone, paint: { w: 3 } }));
    if (shown(name) && !real) pieces.push({ line: [at, I], tone, dash: true, paint: { w: 2.4 }, name });
  };
  const hits: Record<"parallel" | "straight" | "through", V> = { parallel: [0, h], straight: [0, 0], through: [0, yi] };
  for (const [name, tone] of [["parallel", "orange"], ["straight", "purple"], ["through", "green"]] as const) {
    const at = hits[name];
    ray(name, tone, at, (yi - at[1]) / (xi - at[0]));
  }
  pieces.push({ dot: [-f, 0], label: shown("focus") ? label("focus") : "", name: "focus", side: "below" }, ...(mirror ? [] : ([{ dot: [f, 0], label: shown("focus") ? label("focus") : "", name: "focus", side: real ? "above" : "below" }] as Piece[])));
  pieces.push(...one("object", { arrow: [[-o, 0], T], tone: "ink", weight: "thick", side: "left" }), ...one("image", { arrow: [[xi, 0], I], tone: "blue", weight: "thick", dash: !real, side: xi > 0 ? "right" : "left" }));
  const low = (row: number) => -top * 1.02 - (row * 0.42) / ky;
  if (shown("far")) pieces.push({ span: [[-o, low(0.4)], [0, low(0.4)]], label: label("far"), name: "far", side: "below" });
  if (shown("near")) pieces.push({ span: [[0, low(0.4)], [xi, low(0.4)]], label: label("near"), name: "near", side: "below" });
  if (shown("f")) pieces.push({ span: [[0, 0], [f * (mirror ? -1 : 1), 0]], away: 24, label: label("f"), name: "f" });
  return {
    pieces, map, problems, points: { focus: [f * side, 0], focus2: [-f * side, 0], object: T, image: I, middle: [0, 0] },
    words: [
      `${mirror ? (f > 0 ? "A hollow mirror" : "A mirror that bulges out") : f > 0 ? "A lens that is thicker in the middle" : "A lens that is thinner in the middle"}, with its focus ${num(Math.abs(f), 2)} away. A thing stands ${num(o, 2)} in front of it.`,
      Math.abs(i) > 500 ? "The rays leave side by side." : real ? `The rays from its tip meet ${num(Math.abs(i), 2)} ${mirror ? "in front of the mirror" : "behind the lens"}. There is the image, upside down and ${num(Math.abs(m), 2)} times as large.` : `The rays spread. Followed backward, along dotted lines, they seem to come from one place ${num(Math.abs(i), 2)} ${mirror ? "behind the mirror" : "in front of the lens"}. There one sees the image, upright and ${num(Math.abs(m), 2)} times as large.`,
    ],
  };
}

export function slits(p: Of<"slits">): Scene {
  const usual = { gap: "d", extra: "d sin θ", angle: "θ", ways: "", square: "", in: "", extraIn: "" };
  const { one, shown, label } = named(p, usual, ["gap", "extra", "angle", "ways", "square"]);
  const n = p.count ?? 2, a = p.angle;
  const problems = a <= 0 || a > 75 ? ["the angle must be between 1 and 75 degrees"] : [];
  if (p.wall) {
    const { away, up, labels = ["", ""] } = p.wall;
    const X = 8, k = 1.15, Y = Math.min(2.6, (X * up) / away) || 1.6;
    const P: V = [X, Math.max(1.4, Y)];
    const far = Math.atan(P[1] / X) / RAD;
    return {
      problems: up <= 0 || away <= 0 ? ["the wall needs a distance and a height above 0"] : [], points: { P, slit1: [0, k / 2], slit2: [0, -k / 2], middle: [0, 0] },
      pieces: [
        { line: [[0, 2.4], [0, k / 2 + 0.16]], weight: "thick", paint: { w: 7 } }, { line: [[0, k / 2 - 0.16], [0, 0.16 - k / 2]], weight: "thick", paint: { w: 7 } }, { line: [[0, -k / 2 - 0.16], [0, -2.4]], weight: "thick", paint: { w: 7 } },
        { ground: [[X, 3], [X, -2.4]] }, { line: [[0, 0], [X, 0]], ...CONSTRUCTION, name: "away" }, ...one("gap", { span: [[-0.42, k / 2], [-0.42, -k / 2]], side: "left", free: true }),
        { line: [[0, k / 2], P], tone: "blue", name: "ways, way0" }, { line: [[0, -k / 2], P], tone: "purple", name: "ways, way1" }, { line: [[0, 0], P], ...CONSTRUCTION },
        { hang: [X * 0.62, 0], label: labels[0], side: "below", name: "away", away: 3 }, { line: [[X, 0], P], tone: "orange", weight: "thick", label: labels[1], name: "up", side: "left", free: true }, ...one("angle", { angle: [[X, 0], [0, 0], P], out: 1.5 }), { dot: P, tone: "orange", size: 1.3, name: "up" },
      ],
      words: [`Two slits in a screen on the left, and a wall on the right. From each slit a line leads to one place on the wall, above the middle. The slanted line to it, the horizontal line${labels[0] ? ` (${spoken(labels[0])})` : ""} and the height on the wall${labels[1] ? ` (${spoken(labels[1])})` : ""} make a right-angled triangle. The picture is not to scale${far ? "" : ""}: the slits are much closer together than drawn.`],
    };
  }
  const d = 2, u = polar(1, 90 - a), last: V = [(n - 1) * d, 0];
  const L = Math.max(4.2, (n - 1) * d * Math.sin(a * RAD) + 1.6);
  const foot = (i: number): V => add([i * d, 0], u, (n - 1 - i) * d * Math.sin(a * RAD));
  const pieces: Piece[] = [];
  for (const i of range(n + 1)) pieces.push({ line: [[(i - 1) * d + (i === 0 ? 0.6 : 0.16), 0], [i * d - (i === n ? 0.6 : 0.16), 0]], weight: "thick", paint: { w: 6 }, name: "row" });
  if (shown("ways")) for (const i of range(n)) pieces.push({ line: [[i * d, 0], add([i * d, 0], u, L)], tone: "blue", paint: { w: 2.8 }, name: `ways, way${i}` }, { arrow: [add([i * d, 0], u, L * 0.8), add([i * d, 0], u, L)], tone: "blue", name: `ways, way${i}`, weight: "thin" });
  if (shown("extra")) for (const i of range(n - 1)) pieces.push({ line: [[i * d, 0], foot(i)], tone: "orange", weight: "thick", name: `extra, extra${i}`, free: true, ...(i === n - 2 && { label: n > 2 && p.labels?.extra === undefined ? "d sin θ" : label("extra"), side: "left" as const }) });
  if (shown("square")) pieces.push({ line: [last, foot(0)], tone: "purple", dash: true, name: "square", label: label("square") }, { angle: [last, foot(n - 2), [(n - 2) * d, 0]], name: "square", tone: "purple" });
  if (shown("angle")) pieces.push({ line: [[(n - 1) * d, 0], [(n - 1) * d, 2.6]], ...CONSTRUCTION, name: "angle" }, { angle: [[(n - 1) * d, 1], last, add(last, u)], label: label("angle"), name: "angle", out: 1.1 }, { angle: [[0, 0], last, foot(0)], label: n === 2 ? label("angle") : "", name: "angle", out: 1.05 });
  pieces.push(...one("gap", { span: [[(n - 2) * d, 0], last], away: -20, side: "below" }));
  if (p.slanted !== undefined) {
    const w = polar(1, 90 - p.slanted), more = d * Math.sin(p.slanted * RAD);
    for (const i of range(n)) pieces.push({ line: [add([i * d, 0], w, -2.6), [i * d, 0]], tone: "green", paint: { w: 2.8 }, name: "in" }, { arrow: [add([i * d, 0], w, -2.3), add([i * d, 0], w, -1.2)], tone: "green", weight: "thin", name: "in" });
    const start = add([(n - 1) * d, 0], w, -more);
    pieces.push({ line: [[(n - 2) * d, 0], start], tone: "purple", dash: true, name: "extraIn" }, ...one("extraIn", { line: [start, last], tone: "gold", weight: "thick", free: true, side: "right" }));
  }
  for (const i of range(n)) pieces.push({ dot: [i * d, 0], tone: "orange", size: 1.3, name: `source${i}` });
  return {
    pieces, problems, points: { ...Object.fromEntries(range(n).flatMap((i): [string, V][] => [[`s${i}`, [i * d, 0]], [`foot${i}`, foot(i)]])) },
    words: [
      `${n} sources in a level row, equally far apart. From each a line leads to the upper right, ${num(a)} degrees away from straight up. Far away all these lines meet.`,
      ...(shown("extra") ? [`From the source at the right end a line is drawn square across the others. What sticks out below it is the extra path: ${num(Math.sin(a * RAD), 2)} of the distance between two neighbors${n > 2 ? `, then ${list(range(n - 2).map((i) => `${i + 2} times`))} that` : ""}. Row, square line and extra path make a small right-angled triangle, and the angle at its right corner is ${num(a)} degrees again.`] : []),
      ...(p.slanted !== undefined ? [`The light comes in from below at ${num(p.slanted)} degrees, so on the way in the right one has the longer path, by ${num(Math.sin(p.slanted * RAD), 2)} of that distance.`] : []),
    ],
  };
}

export function layers(p: Of<"layers">): Scene {
  const { shown, label } = named(p, { gap: "d", extra: "d sin θ", angle: "θ", rays: "", layers: "", square: "" });
  // At a flat angle the name of the angle needs more room beside the middle atom, so there the atoms stand farther apart.
  const a = p.angle, rows = p.rows ?? 3, d = 2.2, end = 4.2, [step, wide] = a < 27 ? [2.8, 1] : [1.9, 2];
  const go = polar(1, -a), up = polar(1, a), L = 4.1;
  const [U, D]: V[] = [[0, 0], [0, -d]];
  const extra = d * Math.sin(a * RAD);
  const [P, Q] = [add(D, go, -extra), add(D, up, extra)];
  const pieces: Piece[] = [];
  for (const row of range(rows)) {
    pieces.push({ line: [[-end, -row * d], [end, -row * d]], tone: "quiet", paint: { w: 2 }, name: "layers" });
    for (const k of range(2 * wide + 1)) pieces.push({ circle: [(k - wide) * step, -row * d], r: 0.24, weight: "none", paint: { fill: "blue.fill" }, name: "layers" });
  }
  if (shown("rays")) {
    for (const [at, k] of [[U, 0], [D, 1]] as const) {
      const [from, to] = [add(at, go, -L), add(at, up, L)];
      pieces.push({ line: [from, at, to], tone: "gold", paint: { w: 3 }, name: `rays, ray${k}` }, { arrow: [from, add(from, go, 1.3)], tone: "gold", weight: "thin", name: `rays, ray${k}` }, { arrow: [add(to, up, -1), to], tone: "gold", weight: "thin", name: `rays, ray${k}` });
    }
  }
  if (shown("extra")) pieces.push({ line: [P, D], tone: "orange", weight: "thick", name: "extra, extra0", label: label("extra"), free: true, labelAt: [[-1.75, -d - 0.6]] }, { line: [D, Q], tone: "orange", weight: "thick", name: "extra, extra1", label: label("extra"), free: true, labelAt: [[1.75, -d - 0.6]] });
  if (shown("square")) for (const [i, foot] of [P, Q].entries()) pieces.push({ line: [U, foot], tone: "purple", dash: true, name: `square, square${i}` }, { angle: [U, foot, D], tone: "purple", name: `square, square${i}` });
  // The second θ leans on the line that is square to the ray, so it waits for that line.
  if (shown("angle")) pieces.push({ angle: [[-1, 0], U, add(U, go, -1)], label: label("angle"), name: "angle", out: 1.2 }, ...(shown("square") ? ([{ angle: [P, U, D], label: label("angle"), name: "angle, square, lean", out: 0.9 }] as Piece[]) : []));
  if (shown("gap")) pieces.push({ line: [U, D], tone: "ink", dash: true, name: "gap" }, { span: [[end + 0.35, 0], [end + 0.35, -d]], label: label("gap"), name: "gap", side: "right" });
  return {
    pieces, problems: a < 8 || a > 70 ? ["the angle must be between 8 and 70 degrees"] : [], points: { upper: U, lower: D, in: P, out: Q }, high: 340,
    words: [`${rows} level layers of atoms, one below the other. Two rays come down from the left at ${num(a)} degrees to the layers and go up to the right at the same angle. One bounces off an atom of the first layer, the other off the atom straight below it. Lines from the upper atom at right angles to the lower ray cut off the extra path: two equal pieces, one on the way in and one on the way out, each ${num(Math.sin(a * RAD), 2)} of the distance between two layers.`],
  };
}

export function filters(p: Of<"filters">): Scene {
  const gap = 2.7, big = 1.15;
  const at = (x: number, angle: number, r: number): V3 => [x, r * Math.sin(angle * RAD), r * Math.cos(angle * RAD)];
  const swing = (x: number, angle: number, size: number, name: string): Piece[] => (size < 0.03 ? [] : [{ arrow: [at(x, angle, -size * 0.98), at(x, angle, size * 0.98)], both: true, tone: "orange", name }]);
  const pieces: Piece[] = [], end = p.filters.length * gap;
  pieces.push({ line: [[-0.4, 0, 0], [end + 0.9, 0, 0]], tone: "quiet", paint: { w: 2.2 }, name: "beam" });
  pieces.push(...(p.light === "all" ? [0, 45, 90, 135].flatMap((angle) => swing(0, angle, 1, "light")) : swing(0, p.light, 1, "light")));
  let share = 1, angle = p.light;
  const said: string[] = [];
  p.filters.forEach((way, i) => {
    const x = (i + 0.5) * gap;
    const pass = angle === "all" ? 0.5 : Math.cos((way - angle) * RAD) ** 2;
    share *= pass;
    angle = way;
    pieces.push(
      { circle: [x, 0, 0], r: big, around: [1, 0, 0], tone: "blue", paint: { fill: "blue.soft", w: 3 }, name: `filter${i}` },
      ...[-0.6, -0.3, 0, 0.3, 0.6].map((k): Piece => {
        const half = Math.sqrt(big * big - (k * big) ** 2) * 0.92, off = at(x, way + 90, k * big);
        const [a, b] = [at(x, way, half), at(x, way, -half)];
        return { line: [[x, off[1] + a[1], off[2] + a[2]], [x, off[1] + b[1], off[2] + b[2]]], tone: "blue", paint: { w: 1.8 }, name: `filter${i}` };
      }),
      ...swing((i + 1) * gap, way, Math.sqrt(share * (p.light === "all" ? 2 : 1)), `after${i}`),
      { hang: [(i + 1) * gap, 0, -big - 0.1], label: p.labels?.[i] ?? (share < 5e-4 ? "nothing" : `${Number((share * 100).toFixed(share < 0.1 ? 1 : 0))}%`), side: "below", away: 2, name: `after${i}` },
    );
    said.push(`filter ${i + 1} lets light through that shakes ${num(way)} degrees from upright; behind it ${share < 5e-4 ? "nothing is left" : `${num(share * 100, 1)} percent of the light is left`}`);
  });
  return {
    pieces, view: { turn: 32, lift: 8 }, high: 230,
    words: [`Light goes to the right through ${p.filters.length} filter${p.filters.length > 1 ? "s" : ""}. It starts out ${p.light === "all" ? "shaking in all directions" : `shaking ${num(p.light)} degrees from upright`}; ${said.join("; ")}.`],
  };
}

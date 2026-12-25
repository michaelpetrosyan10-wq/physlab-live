/** Charges, currents, fields, and circuits. */

import type { Device, Of, Side, Spot, Tone } from "@/lib/lessons/sketch";
import type { Piece, Scene } from "./board";
import { add, dist, dot, left, len, mix, mul, polar, RAD, range, spread, sub, unit, wayOf, type Rect, type V, type V3 } from "./geo";
import { spoken } from "./label";
import { add3, CONSTRUCTION, list, named, num, oval } from "./scenes-force";

interface Source { q: number; at: V }
const fieldAt = (sources: readonly Source[], p: V): V => sources.reduce<V>((sum, { q, at }) => {
  const d = sub(p, at), r = Math.max(len(d), 1e-6);
  return add(sum, d, q / r ** 3);
}, [0, 0]);

/** A small arrowhead on a line. */
const tipOn = (at: V, way: V, tone: Tone, name: string, size = 0.17): Piece => {
  const [u, n] = [unit(way), left(unit(way))];
  return { line: [add(at, u, size), add(add(at, u, -size * 0.7), n, size * 0.72), add(add(at, u, -size * 0.7), n, -size * 0.72)], closed: true, weight: "none", paint: { fill: tone }, name };
};

/** Follows the field from a plus charge, or backward from a minus one, until it reaches another charge or leaves the window. */
function fieldLine(sources: Source[], from: V, sign: number, window: Rect): V[] {
  const line: V[] = [from], h = 0.045;
  let p = from;
  for (let i = 0; i < 700; i++) {
    const a = unit(fieldAt(sources, p)), b = unit(fieldAt(sources, add(p, a, (sign * h) / 2)));
    p = add(p, b, sign * h);
    line.push(p);
    if (p[0] < window[0] || p[0] > window[2] || p[1] < window[1] || p[1] > window[3]) break;
    if (sources.some(({ q, at }) => q * sign < 0 && dist(p, at) < 0.2)) break;
  }
  return line;
}

export function charges(p: Of<"charges">): Scene {
  const show = p.show ?? (p.field || p.forces ? "nothing" : "lines");
  const places = [...p.charges.map(({ at }) => at), ...(p.field ? [p.field.at] : [])];
  const [xs, ys] = [places.map(([x]) => x), places.map(([, y]) => y)];
  const wide = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), 0.001);
  // All distances are drawn with the same scale, about 3 units for the largest.
  const k = p.charges.length + (p.field ? 1 : 0) > 1 ? 3 / wide : 1;
  const sources: Source[] = p.charges.map(({ q, at }) => ({ q, at: mul(at, k) }));
  const mid: V = [((Math.min(...xs) + Math.max(...xs)) / 2) * k, ((Math.min(...ys) + Math.max(...ys)) / 2) * k];
  const [rx, ry] = [((Math.max(...xs) - Math.min(...xs)) * k) / 2 + 2.1, ((Math.max(...ys) - Math.min(...ys)) * k) / 2 + 2.05];
  const window: Rect = [mid[0] - rx, mid[1] - ry, mid[0] + rx, mid[1] + ry];
  const pieces: Piece[] = [];
  const names = p.charges.map(({ label }, i) => label ?? `charge${i}`);
  if (show === "lines") {
    const total = sources.reduce((sum, { q }) => sum + q, 0);
    const sign = total < -1e-9 ? -1 : 1;
    const big = Math.max(...sources.map(({ q }) => Math.abs(q)));
    for (const { q, at } of sources) {
      const way = q > 0 ? 1 : -1, count = Math.max(3, Math.round((12 * Math.abs(q)) / big));
      for (const i of range(count)) {
        const line = fieldLine(sources, add(at, polar(0.12, (360 * (i + 0.5)) / count)), way, window);
        // A line that runs from charge to charge is drawn from one of its ends only.
        if (way !== sign && sources.some((other) => other.q * way < 0 && dist(line.at(-1)!, other.at) < 0.25)) continue;
        pieces.push({ line, tone: "blue", paint: { w: 2.4 }, name: "lines", cut: true });
        const m = Math.min(line.length - 2, Math.round(Math.min(line.length * 0.5, 34)));
        if (line.length > 14) pieces.push(tipOn(line[m], mul(sub(line[m + 1] ?? line[m], line[m]), way), "blue", "lines"));
      }
    }
    pieces.push({ line: [[window[0], window[1]], [window[2], window[3]]], weight: "none" });
  }
  if (show === "arrows") {
    const step = 0.86;
    for (let x = mid[0] - Math.floor(rx / step) * step; x <= window[2] + 1e-9; x += step) {
      for (let y = mid[1] - Math.floor(ry / step) * step; y <= window[3] + 1e-9; y += step) {
        if (sources.some(({ at }) => dist(at, [x, y]) < 0.45)) continue;
        const e = fieldAt(sources, [x, y]);
        const size = 0.74 * (len(e) / (len(e) + 0.35)) ** 0.8;
        const u = unit(e);
        pieces.push({ arrow: [add([x, y], u, -size / 2), add([x, y], u, size / 2)], tone: "blue", weight: "thin", paint: { w: 2.2 }, name: "lines" });
      }
    }
  }
  const said = [`${p.charges.length === 1 ? "One charge" : `${p.charges.length} charges`}: ${list(p.charges.map(({ q, label }) => `${label ? `${spoken(label)}, ` : ""}${q > 0 ? "plus" : "minus"} ${num(Math.abs(q), 2)}`))}.`];
  if (show !== "nothing") said.push(`${show === "lines" ? "Lines" : "Small arrows"} show the field. It points away from plus charges and toward minus charges${show === "lines" ? ", and it is strong where the lines are close together" : ", and longer arrows mean a stronger field"}.`);
  sources.forEach(({ q, at }, i) => {
    const size = p.charges.some(({ q: other }) => Math.abs(other) !== Math.abs(q)) ? 0.8 + 0.45 * (Math.abs(q) / Math.max(...sources.map((s) => Math.abs(s.q)))) : 1.15;
    pieces.push({ dot: at, sign: q > 0 ? "+" : "−", size, name: names[i], label: p.charges[i].label });
  });
  if (p.forces) {
    const all = sources.map(({ q, at }, i) => mul(fieldAt(sources.filter((_, j) => j !== i), at), q));
    const most = Math.max(...all.map(len));
    // Two charges that attract each other point at each other. Their arrows must not meet in the middle.
    const long = sources.some(({ q }) => q > 0) && sources.some(({ q }) => q < 0) ? 0.98 : 1.25;
    all.forEach((f, i) => {
      const u = unit(f);
      pieces.push({ arrow: [add(sources[i].at, u, 0.32), add(sources[i].at, u, 0.32 + (long * len(f)) / most)], tone: "orange", name: "forces" });
      said.push(`${p.charges[i].label ? spoken(p.charges[i].label!) : `Charge ${i + 1}`} is pushed ${wayOf(f)}.`);
    });
  }
  if (p.field) {
    const spot = mul(p.field.at, k);
    const each = sources.map((s) => fieldAt([s], spot)), sum = fieldAt(sources, spot);
    const most = Math.max(...each.map(len), len(sum));
    pieces.unshift(...sources.map(({ at }): Piece => ({ line: [at, spot], ...CONSTRUCTION })));
    if (sources.length > 1) each.forEach((e, i) => pieces.push({ arrow: [spot, add(spot, e, 1.7 / most)], tone: sources[i].q > 0 ? "gold" : "purple", name: `field${i}`, label: p.field!.each?.[i] }));
    if (sources.length === 2 && len(sum) > 0.02 * most) for (const e of each) pieces.push({ line: [add(spot, e, 1.7 / most), add(spot, sum, 1.7 / most)], ...CONSTRUCTION, name: "field" });
    if (len(sum) > 0.02 * most) pieces.push({ arrow: [spot, add(spot, sum, 1.7 / most)], tone: "orange", weight: "thick", name: "field", label: p.field.label ?? "E" });
    pieces.push({ dot: spot, name: "field" });
    said.push(`At a marked place ${sources.length > 1 ? "each charge gives one arrow of the field. Their sum" : "the field"} ${len(sum) > 0.02 * most ? `points ${wayOf(sum)}` : "is nothing"}.`);
  }
  return { pieces, window, points: Object.fromEntries(sources.map(({ at }, i) => [names[i].replace(/\s/g, "_"), at])), words: said };
}

export function plates(p: Of<"plates">): Scene {
  const { one, shown } = named(p, { field: "E", gap: "d", plus: "", minus: "", inside: "", path: "" }, p.beam ? ["field", "plus", "minus", "path"] : ["field", "gap", "plus", "minus", "inside"]);
  const wide = 7, d = 3.2, count = 8;
  const x = (i: number) => ((i + 0.5) * wide) / count;
  const fill: [number, number] = [1, 2.2];
  const pieces: Piece[] = [
    ...one("plus", { line: [[0, d + 0.22], [wide, d + 0.22]], weight: "thick", paint: { line: "orange.fill", w: 13 } }, { label: "" }), ...one("minus", { line: [[0, -0.22], [wide, -0.22]], weight: "thick", paint: { line: "blue.fill", w: 13 } }, { label: "" }),
    // Their names stand over and under the middle, clear of the signs.
    ...one("plus", { hang: [wide / 2, d + 0.22], side: "above", away: 13 }), ...one("minus", { hang: [wide / 2, -0.22], side: "below", away: 13 }),
    ...range(count).flatMap((i): Piece[] => [{ text: "+", at: [x(i), d + 0.22], z: 0.9, name: "plus", rim: "orange.fill" }, { text: "−", at: [x(i), -0.22], z: 0.9, name: "minus", rim: "blue.fill" }]),
  ];
  if (p.filling) {
    pieces.push({ line: [[0.2, fill[0]], [wide - 0.2, fill[0]], [wide - 0.2, fill[1]], [0.2, fill[1]]], closed: true, weight: "none", paint: { fill: p.filling === "metal" ? "quiet.fill" : "gold.soft" }, name: "inside" });
    const skin = p.filling === "metal" ? range(count) : range(count).filter((i) => i % 2 === 0);
    for (const i of skin) pieces.push({ text: "−", at: [x(i), fill[1] - 0.2], z: 0.8, name: "inside" }, { text: "+", at: [x(i), fill[0] + 0.2], z: 0.8, name: "inside" });
    pieces.push(...one("inside", { hang: [wide, (fill[0] + fill[1]) / 2], side: "right" }));
  }
  if (shown("field")) {
    const lines = range(count - 1).map((i) => ((i + 1) * wide) / count);
    lines.forEach((at, i) => {
      const label = i === lines.length - 1 ? one("field", { arrow: [[0, 0], [0, 0]] })[0].label : undefined;
      const parts: [number, number][] = p.filling === "metal" ? [[d - 0.02, fill[1]], [fill[0], 0.02]] : p.filling && i % 2 === 0 ? [[d - 0.02, fill[1]], [fill[0], 0.02]] : [[d - 0.02, 0.02]];
      parts.forEach(([a, b], j) => pieces.push({ arrow: [[at, a], [at, b]], tone: "purple", weight: "thin", name: "field", ...(j === 0 && label && { label, side: "right" as const }) }));
    });
  }
  pieces.push(...one("gap", { span: [[-0.35, 0], [-0.35, d]], side: "left" }));
  const sign = p.beam === "+" ? -1 : 1;
  if (p.beam) {
    const y0 = p.beam === "+" ? d * 0.72 : d * 0.28;
    const y = (s: number) => y0 + sign * (s <= wide ? 0.034 * s * s : 0.034 * wide * wide + 0.068 * wide * (s - wide));
    pieces.push({ line: [[-1.6, y0], [wide + 0.6, y0]], ...CONSTRUCTION, name: "path" }, ...one("path", { arrow: [[-1.6, y0], ...spread(0, wide + 1.4, 30).map((s): V => [s, y(s)])], tone: "orange" }, { side: undefined }), { dot: [-1.6, y0], sign: p.beam, size: 0.9, name: "path" });
  }
  return {
    // The round ends of the thick plates reach over their lines.
    pieces, room: [-0.13, 0, wide + 0.13, d], words: [
      `Two level plates, the upper one with plus charge and the lower one with minus charge.${shown("field") ? " The field between them points straight down and is equally strong everywhere." : ""}`,
      ...(p.filling === "metal" ? ["A block of metal lies between them. Minus charge has gathered on its upper side and plus charge below, and inside the metal there is no field."] : p.filling ? ["A block of insulator lies between them. A little minus charge shows on its upper side and plus charge below, so only a part of the field lines goes on inside."] : []),
      ...(p.beam ? [`A ${p.beam === "+" ? "plus" : "minus"} charge flies in level from the left and is bent ${sign > 0 ? "up" : "down"}, more and more, until it leaves the plates. From there it goes straight on.`] : []),
    ],
  };
}

export function gauss(p: Of<"gauss">): Scene {
  const usual = { charge: "", surface: "", field: "E", radius: "r", length: "L", side: "", top: "" };
  const first = { point: ["charge", "surface", "field", "radius"], wire: ["charge", "surface", "field", "radius", "length"], sheet: ["charge", "surface", "field", "top"] }[p.around] as ("charge" | "surface" | "field")[];
  const { one, shown } = named(p, usual, first);
  if (p.around === "point") {
    const r = 1.9;
    return {
      points: { center: [0, 0] }, pieces: [
        { circle: [0, 0], r, tone: "blue", paint: { fill: "blue.soft", w: 3 }, name: "surface" }, ...one("surface", { hang: [r * 0.75, -r * 0.75], side: "right", tone: "blue" }), { line: oval([0, 0], r, r * 0.3, 0, 180), tone: "blue", dash: true, name: "surface" }, { line: oval([0, 0], r, r * 0.3, 180, 360), tone: "blue", paint: { w: 2.2 }, name: "surface" },
        ...range(12).map((i): Piece => ({ arrow: [polar(r * 0.98, i * 30 + 15), polar(r * 1.55, i * 30 + 15)], tone: "orange", name: "field", ...(i === 0 && one("field", { arrow: "" })[0] && { label: one("field", { arrow: "" })[0].label, side: "right" as const }) })),
        ...one("radius", { line: [[0, 0], polar(r, 128)], tone: "ink", paint: { w: 2.6 } }), { dot: [0, 0], sign: "+", size: 1.3, name: "charge" }, ...one("charge", { hang: [0, 0], away: 15, side: "below" }),
      ],
      words: ["A plus charge in the middle of a hollow ball that one only thinks of. The field points straight out through its surface, equally strong on all sides."],
    };
  }
  if (p.around === "wire") {
    const r = 1.15, a = -2, b = 2;
    const out = (x: number, deg: number, from: number, to: number): Piece => ({ arrow: [[x, from * Math.cos(deg * RAD), from * Math.sin(deg * RAD)], [x, to * Math.cos(deg * RAD), to * Math.sin(deg * RAD)]], tone: "orange", name: "field" });
    const stretch = (from: number, to: number): Piece => ({ line: [[from, 0, 0], [to, 0, 0]], weight: "thick", paint: { w: 8, line: "orange.fill" }, name: "charge" });
    return {
      view: { turn: 24, lift: 16 }, points: { left: [a, 0, 0], right: [b, 0, 0], center: [0, 0, 0] }, pieces: [
        // From far to near: the wire goes in behind the far lid and comes out through the middle of the near one. A plus would lie on top of the far lid, so there is none at -2.25.
        stretch(-3.6, a), { circle: [a, 0, 0], r, around: [1, 0, 0], tone: "blue", paint: { fill: "blue.soft", w: 2.6 }, name: "surface" }, { line: [[a, 0, r], [b, 0, r]], tone: "blue", name: "surface" }, { line: [[a, 0, -r], [b, 0, -r]], tone: "blue", name: "surface" },
        ...[-1.4, 0, 1.4].flatMap((x) => [out(x, 90, r, r + 1.05), out(x, -90, r, r + 1.05)]),
        stretch(a, b), { circle: [b, 0, 0], r, around: [1, 0, 0], tone: "blue", paint: { fill: "blue.soft", w: 2.6 }, name: "surface" }, stretch(b, 3.6),
        ...one("charge", { hang: [3.6, 0, 0], side: "right", away: 4 }), ...[-3.15, -1.35, -0.45, 0.45, 1.35, 2.25, 3.15].map((x): Piece => ({ text: "+", at: [x, 0, 0], z: 0.72, name: "charge", rim: "none" })), ...one("radius", { line: [[b, 0, 0], [b, 0, r]], tone: "ink", side: "right" }), ...one("length", { span: [[a, 0, -r], [b, 0, -r]], away: -26, side: "below" }),
        ...one("field", { hang: [0, 0, r + 1.05], side: "above", tone: "orange" }), ...one("surface", { hang: [a, 0, r], side: "left", tone: "blue" }), ...one("side", { hang: [b, 0, -r], side: "right", tone: "blue" }),
      ],
      words: ["A long charged wire with a round can around it that one only thinks of. The wire runs through the middle of both lids. The field points straight away from the wire: it goes out through the curved wall, and nothing goes through the two lids."],
    };
  }
  const s = 2.7, r = 0.85, h = 1.25;
  return {
    view: { turn: 28, lift: 24 }, points: { center: [0, 0, 0] }, pieces: [
      ...(shown("field") ? [[-1.7, 0.4], [1.7, -0.6], [0, 0]].map(([x, y]): Piece => ({ arrow: [[x, y, -0.05], [x, y, -h - 1]], tone: "orange", name: "field" })) : []),
      { circle: [0, 0, -h], r, around: [0, 0, 1], tone: "blue", paint: { fill: "blue.soft", w: 2.4 }, name: "surface" }, { line: [[-r * 0.98, 0.05, -h], [-r * 0.98, 0.05, 0]], tone: "blue", name: "surface" }, { line: [[r, 0, -h], [r, 0, 0]], tone: "blue", name: "surface" },
      { line: [[-s, -s * 0.8, 0], [s, -s * 0.8, 0], [s, s * 0.8, 0], [-s, s * 0.8, 0]], closed: true, weight: "none", paint: { fill: "orange.fill" }, name: "charge" }, ...one("charge", { hang: [s, -s * 0.8, 0], side: "right", away: 4 }),
      ...range(5).flatMap((i) => range(3).map((j): Piece => ({ text: "+", at: [-2.1 + i * 1.05, -1.4 + j * 1.35, 0], z: 0.74, name: "charge" }))),
      { circle: [0, 0, 0], r, around: [0, 0, 1], tone: "blue", dash: true, name: "surface" }, { line: [[-r * 0.98, 0.05, 0], [-r * 0.98, 0.05, h]], tone: "blue", name: "surface" }, { line: [[r, 0, 0], [r, 0, h]], tone: "blue", name: "surface" }, { circle: [0, 0, h], r, around: [0, 0, 1], tone: "blue", paint: { fill: "blue.soft", w: 2.4 }, name: "surface" },
      ...(shown("field") ? [[-1.7, 0.4], [1.7, -0.6], [0, 0]].map(([x, y]): Piece => ({ arrow: [[x, y, x === 0 ? h : 0.05], [x, y, h + 1.05]], tone: "orange", name: "field" })) : []),
      ...one("field", { hang: [1.7, -0.6, h + 0.75], side: "right", tone: "orange", away: 6 }), ...one("top", { hang: [-r, 0, h], side: "left", tone: "blue" }),
    ],
    words: ["A flat charged sheet with a short can standing through it that one only thinks of. The field leaves the sheet straight up above it and straight down below it, so it goes out through both lids of the can, and nothing goes through its wall."],
  };
}

export function spreading(p: Of<"spread">): Scene {
  const { one, label } = named(p, { source: "", near: "r", far: "2 r", patch: "", rays: "" });
  const d = 3, a = 0.95;
  const square = (k: number): V3[] => [[k * d, -k * a, -k * a], [k * d, k * a, -k * a], [k * d, k * a, k * a], [k * d, -k * a, k * a]];
  const [near, far] = [square(1), square(2)], S: V3 = [0, 0, 0];
  const cells = range(2).flatMap((i) => range(2).map((j): V3[] => [[0, 0], [1, 0], [1, 1], [0, 1]].map(([y, z]) => [2 * d, (i - 1 + y) * 2 * a, (j - 1 + z) * 2 * a] as V3)));
  return {
    view: { turn: 34, lift: 7 }, points: { source: S, near: [d, 0, 0], far: [2 * d, 0, 0] },
    pieces: [
      ...cells.map((cell, i): Piece => ({ line: cell, closed: true, tone: "blue", paint: { fill: "blue.soft", w: 2.6 }, name: `far, far${i}`, ...(label("patch") && { label: label("patch"), side: "in" }) })),
      ...far.map((c, i): Piece => ({ line: [near[i], c], tone: "gold", paint: { w: 2.2 }, name: "rays" })), { line: near, closed: true, tone: "orange", paint: { fill: "orange.soft", w: 3 }, name: "near", ...(label("patch") && { label: label("patch"), side: "in" }) },
      ...near.map((c): Piece => ({ line: [S, c], tone: "gold", paint: { w: 2.2 }, name: "rays" })), { dot: S, tone: "gold", size: 1.8, name: "source" }, ...one("source", { hang: S, side: "left", away: 9 }),
      { span: [[0, -a, -2 * a - 0.55], [d, -a, -2 * a - 0.55]], label: label("near"), side: "below", tone: "orange", name: "near" }, { span: [[0, -a, -2 * a - 1.45], [2 * d, -a, -2 * a - 1.45]], label: label("far"), side: "below", tone: "blue", name: "far" },
    ],
    words: ["Four rays go out from one point. At one distance they pass through the corners of a square. At twice the distance they pass through a square that is twice as wide and twice as high, and so holds four squares of the first size."],
  };
}

export function patch(p: Of<"patch">): Scene {
  const usual = { flow: "", patch: "", normal: "n", angle: "θ", shadow: "" };
  const { one } = named(p, usual);
  const a = p.angle, half = 1.7, n = polar(1, a), along = polar(1, a + 90);
  const problems = a < 0 || a > 80 ? ["the angle must be between 0 and 80 degrees"] : [];
  if (p.cone) {
    // The narrow cone keeps its two edges. The slanted patch reaches farther on one side.
    const eye: V = [-6.4, 0], open = 13;
    const [up, down] = [polar(1, open), polar(1, -open)];
    const hit = (way: V, line: V, at: V): V => {
      const d = way[0] * line[1] - way[1] * line[0];
      return add(eye, way, ((at[0] - eye[0]) * line[1] - (at[1] - eye[1]) * line[0]) / d);
    };
    const [A, B] = [hit(up, along, [0, 0]), hit(down, along, [0, 0])];
    const [C, D] = [hit(up, [0, 1], [0, 0]), hit(down, [0, 1], [0, 0])];
    return {
      problems, points: { eye, top: A, bottom: B }, pieces: [
        { line: [eye, A, B], closed: true, weight: "none", paint: { fill: "gold.soft" }, name: "flow" }, ...one("flow", { line: [eye, add(eye, up, len(sub(A, eye)) * 1.12)], tone: "gold", paint: { w: 2.6 } }, { label: "" }), { line: [eye, add(eye, down, len(sub(B, eye)) * 1.12)], tone: "gold", paint: { w: 2.6 }, name: "flow" },
        { line: [eye, [1.6, 0]], ...CONSTRUCTION, name: "sight" }, ...one("shadow", { line: [C, D], tone: "purple", weight: "thick" }), ...one("patch", { line: [add(A, along, 0.6), add(B, along, -0.6)], tone: "quiet" }, { label: "" }), ...one("patch", { line: [A, B], tone: "blue", weight: "thick", paint: { w: 7 }, side: "right" }),
        ...one("normal", { arrow: [[0, 0], mul(n, 1.7)], tone: "ink", weight: "thin" }), ...one("angle", { angle: [[1, 0], [0, 0], n], out: 1.1 }), { thing: "eye", at: add(eye, [-0.35, 0]), size: 0.9, name: "eye" },
      ],
      words: [`A narrow cone goes out from an eye. It is cut straight across, and also by a sheet that leans by ${num(a)} degrees. The slanted cut is ${num(1 / Math.cos(a * RAD), 2)} times as long as the straight one.`],
    };
  }
  const [A, B] = [mul(along, half), mul(along, -half)];
  const lines = 7, tall = half * Math.cos(a * RAD);
  return {
    problems, points: { center: [0, 0], top: A, bottom: B }, pieces: [
      ...range(lines + 4).map((i): Piece => {
        const y = (2 * tall * (i - 1.5)) / lines - tall;
        const inside = Math.abs(y) < tall;
        return { arrow: [[-3.1, y], [3.6, y]], tone: inside ? "orange" : "quiet", weight: "thin", paint: { w: 2.2 }, name: "flow" };
      }),
      ...one("flow", { hang: [3.6, tall * 0.2], side: "right", tone: "orange" }),
      ...one("shadow", { line: [[-3.5, tall], [-3.5, -tall]], tone: "purple", weight: "thick", side: "left" }), { line: [A, B], tone: "blue", paint: { w: 8 }, name: "patch" }, ...one("patch", { hang: A, side: "above", tone: "blue", away: 6 }),
      ...one("normal", { arrow: [[0, 0], mul(n, 2)], tone: "ink", side: "above" }), ...one("angle", { angle: [[1, 0], [0, 0], n], out: 1.35 }),
    ],
    words: [`A flow runs level to the right through a flat patch that is seen from its edge. The arrow that stands square on the patch makes an angle of ${num(a)} degrees with the flow. The patch catches as much as an upright one of ${num(Math.cos(a * RAD), 2)} times its size, its shadow.`],
  };
}

export function loop(p: Of<"loop">): Scene {
  const { one, shown, label } = named(p, { bottom: "", right: "", top: "", left: "", inside: "" }, ["bottom", "right", "top", "left"]);
  const [nx, ny] = p.cells ?? [1, 1];
  const c = nx * ny === 1 ? 3 : 1.7, [w, h] = [nx * c, ny * c];
  const corners: V[] = [[0, 0], [w, 0], [w, h], [0, h]];
  const names = ["bottom", "right", "top", "left"] as const, sides: Side[] = ["below", "right", "above", "left"];
  const most = Math.max(1e-9, ...(p.flow ?? []).map(Math.abs));
  const outer = names.map((name, i): Piece[] => {
    const [a, b] = [corners[i], corners[(i + 1) % 4]];
    const v = p.flow?.[i];
    // Without numbers the arrows only show the way around.
    if (v === undefined) return one(name, { arrow: [a, mix(a, b, nx * ny === 1 ? 0.62 : 0.55)], tone: "orange", side: sides[i] }, { name: `${name}, loop`, free: true });
    if (Math.abs(v) < 1e-9) return one(name, { hang: mix(a, b, 0.5), side: sides[i] });
    const part = (0.76 * Math.abs(v)) / most, m = 0.5;
    const [s, e] = [mix(a, b, m - (part / 2) * Math.sign(v)), mix(a, b, m + (part / 2) * Math.sign(v))];
    const off = mul(left(unit(sub(b, a))), -0.3);
    return one(name, { arrow: [add(s, off), add(e, off)], tone: v > 0 ? "orange" : "purple", side: sides[i], free: true });
  }).flat();
  const cells = nx * ny > 1 ? range(nx).flatMap((i) => range(ny).flatMap((j): Piece[] => {
    const at: V = [i * c, j * c], m = 0.24;
    const inner: V[] = [[m, m], [c - m, m], [c - m, c - m], [m, c - m]].map((q) => add(at, q as V));
    return range(4).map((k): Piece => {
      const edge = [j === 0, i === nx - 1, j === ny - 1, i === 0][k];
      return { arrow: [mix(inner[k], inner[(k + 1) % 4], 0.1), mix(inner[k], inner[(k + 1) % 4], 0.9)], tone: edge ? "gold" : "quiet", weight: "thin", paint: { w: 2.2 }, name: edge ? "cells" : "cells, shared" };
    });
  })) : [];
  const total = p.flow?.reduce((sum, v) => sum + v, 0);
  return {
    points: { A: corners[0], B: corners[1], C: corners[2], D: corners[3] }, pieces: [
      { line: corners, closed: true, paint: { fill: "blue.soft", w: 4 }, tone: "blue", name: "loop" }, ...range(nx - 1).map((i): Piece => ({ line: [[(i + 1) * c, 0], [(i + 1) * c, h]], tone: "blue", paint: { w: 2 }, name: "loop" })), ...range(ny - 1).map((j): Piece => ({ line: [[0, (j + 1) * c], [w, (j + 1) * c]], tone: "blue", paint: { w: 2 }, name: "loop" })),
      ...cells, ...outer, ...(shown("inside") && label("inside") ? ([{ text: label("inside"), at: [w / 2, h / 2], name: "inside" }] as Piece[]) : []),
    ],
    words: [
      nx * ny > 1 ? `A loop cut into ${nx * ny} small cells. One walks around each of them against the clock. Where two cells touch, the two walks go in opposite directions and cancel, so only the outer edge is left.` : "A small loop with four sides. One walks around it against the clock: along the bottom to the right, up, back along the top, and down.",
      ...(p.flow ? [`Counted along the walk the flow is ${list(p.flow.map((v, i) => `${num(v, 2)} on the ${names[i]}${names[i] === "top" || names[i] === "bottom" ? "" : " side"}`))}. Together that is ${num(total!, 2)}.`] : []),
    ],
  };
}

export function shell(p: Of<"shell">): Scene {
  const usual = { radius: "a", x: "x", ring: "b", slice: "s", peel: "", you: "", away: "R", far: "r", small: "" };
  const { one, shown } = named(p, usual, p.you ? ["radius", "x", "ring", "slice", "away", "far"] : ["radius", "x", "ring", "slice", "peel", "small"]);
  const a = 2.6, x = p.at * a, thick = 0.34;
  const y = (v: number) => Math.sqrt(Math.max(0, a * a - v * v));
  const problems = Math.abs(p.at) > 0.9 ? ["the slice must sit between −0.9 and 0.9 of the radius"] : [];
  const ring: V = [x, y(x)], P: V | null = p.you ? [p.you * a, 0] : null;
  if (p.you && Math.abs(p.you - 1) < 0.05) problems.push("put yourself clearly inside or outside of the shell");
  const slice = (sign: number) => spread(x - thick / 2, x + thick / 2, 7).map((v): V => [v, sign * y(v)]);
  const [s0, s1] = [slice(1)[0], slice(1)[6]];
  const pieces: Piece[] = [
    { circle: [0, 0], r: a, tone: "blue", paint: { w: 3.6 }, name: "shell" }, { line: [...slice(1), ...slice(-1).reverse()], closed: true, weight: "none", paint: { fill: "gold.soft" }, name: "slice" },
    { line: [s0, [s0[0], -s0[1]]], tone: "gold", paint: { w: 2 }, name: "slice" }, { line: [s1, [s1[0], -s1[1]]], tone: "gold", paint: { w: 2 }, name: "slice" },
    { line: slice(1), tone: "orange", weight: "thick", name: "peel, slice" }, { line: slice(-1), tone: "orange", weight: "thick", name: "peel, slice" },
    { line: [[-a * 1.12, 0], [P ? Math.max(P[0], a * 1.12) : a * 1.12, 0]], tone: "quiet", paint: { w: 2 }, name: "axis" },
    ...one("radius", { line: [[0, 0], ring], tone: "blue" }), ...one("x", { line: [[0, 0], [x, 0]], tone: "purple", weight: "thick", side: "below" }), ...one("ring", { line: [[x, 0], ring], tone: "green", weight: "thick", side: x >= 0 ? "right" : "left" }),
    ...(shown("ring") ? ([{ angle: [[0, 0], [x, 0], ring], name: "ring" }] as Piece[]) : []), { dot: [0, 0], name: "center" },
    ...one("slice", { span: [[x - thick / 2, -y(x) - 0.05], [x + thick / 2, -y(x) - 0.05]], away: -14, side: "below", tone: "ink" }),
  ];
  if (P) pieces.push(...one("far", { line: [P, ring], tone: "orange" }), ...one("away", { span: [[0, -a - 0.2], [P[0], -a - 0.2]], side: "below" }), { dot: P, size: 1.6, tone: "orange", name: "you" }, ...one("you", { hang: P, side: "right", away: 8 }));
  if (shown("small") && !P) {
    // The peel under a glass: the same triangle as radius, x and b, turned by a right angle.
    const k = 3.6, at: V = [a + 1.3, 0.4];
    const way = unit([y(x), -x]), w = thick * k, peel = w / Math.max(way[0], 0.2);
    const end = add(at, way, peel);
    pieces.push({ line: [at, end], tone: "orange", weight: "thick", name: "peel, small", label: one("peel", { arrow: "" })[0]?.label, free: true }, { line: [[at[0], end[1]], end], tone: "gold", name: "small, slice", label: one("slice", { arrow: "" })[0]?.label, side: "below", free: true }, { line: [at, [at[0], end[1]]], name: "small", ...CONSTRUCTION }, ...(Math.abs(end[1] - at[1]) > 0.1 ? ([{ angle: [at, [at[0], end[1]], end], name: "small" }] as Piece[]) : []), { line: [add(ring, [0.2, 0.05]), add(at, [-0.2, 0.15])], ...CONSTRUCTION, name: "small", paint: { w: 2 } });
  }
  return {
    pieces, problems, points: { center: [0, 0], ring, ...(P && { you: P }) },
    words: [
      `A hollow ball seen from the side, cut into thin upright slices. One slice sits ${num(Math.abs(p.at), 2)} of the radius to the ${x >= 0 ? "right" : "left"} of the center. Its rim is a ring with ${num(y(x) / a, 2)} of the ball's radius. Radius, way to the slice and ring make a right-angled triangle.`,
      ...(shown("small") && !P ? [`Beside it the piece of peel is drawn larger: it is the long side of a small triangle of the same shape, ${num(a / y(x), 2)} times as long as the slice is thick.`] : []), ...(P ? [`You are ${num(p.you!, 2)} radii away from the center, on the line through the middle. A slanted line leads from you to the ring.`] : []),
    ],
  };
}

export function rings(p: Of<"rings">): Scene {
  const usual = { height: "h", radius: "ρ", slanted: "r", ring: "", angle: "", pull: "", straight: "" };
  const { one, shown } = named(p, usual, ["height", "radius", "slanted", "ring"]);
  const k = 2.5 / Math.max(p.high ?? 1.2, (p.out ?? 1) * 0.9);
  const h = (p.high ?? 1.2) * k, rho = (p.out ?? 1) * k, w = 0.34, big = Math.max(rho + 1, 2.4);
  const rim = (r: number): V3[] => spread(0, 360, 61).map((d) => [r * Math.cos(d * RAD), r * Math.sin(d * RAD), 0]);
  const T: V3 = [0, 0, h], E: V3 = [rho, 0, 0], r = Math.hypot(h, rho);
  return {
    view: { turn: 14, lift: 24 }, points: { top: T, middle: [0, 0, 0], rim: E },
    pieces: [
      { circle: [0, 0, 0], r: Math.floor(big / 0.62) * 0.62, around: [0, 0, 1], weight: "none", paint: { fill: "blue.soft" }, name: "sheet" }, { line: [...rim(rho + w / 2), ...rim(rho - w / 2).reverse()], closed: true, weight: "none", paint: { fill: "orange.fill" }, name: "ring" },
      ...range(Math.floor(big / 0.62)).map((i) => (i + 1) * 0.62).filter((q) => Math.abs(q - rho) > 0.42).map((q): Piece => ({ circle: [0, 0, 0], r: q, around: [0, 0, 1], tone: "blue", paint: { w: 1.8 }, name: "sheet" })),
      ...one("radius", { line: [[0, 0, 0], E], tone: "purple", side: "below" }), ...one("height", { line: [[0, 0, 0], T], tone: "ink", side: "left" }), ...one("slanted", { line: [T, E], tone: "gold", side: "right" }), { angle: [T, [0, 0, 0], E] },
      ...one("angle", { angle: [[0, 0, 0], T, E] }), ...one("pull", { arrow: [T, [(rho / r) * 1.5, 0, h - (h / r) * 1.5]], tone: "orange" }), ...one("straight", { arrow: [T, [0, 0, h - (h / r) * 1.5]], tone: "green", side: "left" }),
      ...one("ring", { hang: [rho + w, 0, 0], side: "right", tone: "orange", away: 6 }), { dot: T, size: 1.4, tone: "orange", name: "you" }, { dot: [0, 0, 0] },
    ],
    words: [`A flat sheet cut into rings, with a place above its middle. One ring is colored. The height, the radius of the ring and the slanted way to it make a right-angled triangle: the slanted way is ${num(r / h, 2)} times the height.${shown("pull") ? ` Of a pull along the slanted way only the share ${num(h / r, 2)} points straight down.` : ""}`],
  };
}

export function wires(p: Of<"wires">): Scene {
  const { shown, label } = named(p, { field: "B", push: "F", rings: "", sum: "B" }, p.at ? ["field"] : p.wires.length === 2 ? ["rings", "push"] : ["rings"]);
  const xs = p.wires.map(({ at }) => at[0]), ys = p.wires.map(({ at }) => at[1]);
  const wide = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), ...(p.at ? p.wires.map(({ at }) => dist(at, p.at!)) : []), 1e-6);
  const k = p.wires.length > 1 || p.at ? 3.4 / wide : 1;
  const all = p.wires.map(({ at, flows, label: text }, i) => ({ at: mul(at, k), sign: flows === "out" ? 1 : -1, name: text ?? `wire${i}`, label: text }));
  const pieces: Piece[] = [];
  if (shown("rings")) all.forEach(({ at, sign }, i) => [0.75, 1.4].slice(0, p.wires.length > 2 ? 1 : 2).forEach((r, j) => {
    pieces.push({ circle: at, r, tone: i % 2 ? "purple" : "blue", paint: { w: 2.4 }, name: `rings, rings${i}`, ...(i === 0 && j === 1 && { label: label("rings") }) });
    for (const deg of [90, 270]) pieces.push(tipOn(add(at, polar(r, deg + (i % 2 ? 20 : -20))), mul(left(polar(1, deg + (i % 2 ? 20 : -20))), sign), i % 2 ? "purple" : "blue", `rings rings${i}`));
  }));
  const said = [`${p.wires.length === 1 ? "A wire" : `${p.wires.length} wires`} seen from the end: ${list(all.map(({ sign, label: text }) => `${text ? `${spoken(text)}, ` : ""}current ${sign > 0 ? "toward you" : "away from you"}`))}. The field circles ${all.map(({ sign }) => (sign > 0 ? "against the clock" : "with the clock")).join(" and ")}.`];
  const fieldOf = ({ at, sign }: { at: V; sign: number }, spot: V): V => {
    const d = sub(spot, at);
    return mul(left(d), sign / dot(d, d));
  };
  if (p.at) {
    const spot = mul(p.at, k), each = all.map((w) => fieldOf(w, spot)), sum = each.reduce<V>((s, b) => add(s, b), [0, 0]);
    const most = Math.max(...each.map(len), len(sum));
    pieces.push(...all.map(({ at }): Piece => ({ line: [at, spot], ...CONSTRUCTION })));
    each.forEach((b, i) => pieces.push({ arrow: [spot, add(spot, b, 1.6 / most)], tone: i % 2 ? "purple" : "blue", name: `field${i}`, ...(p.wires.length === 1 && { label: label("field") }) }));
    if (p.wires.length > 1 && len(sum) > 0.02 * most) pieces.push({ arrow: [spot, add(spot, sum, 1.6 / most)], tone: "orange", weight: "thick", name: "sum", label: label("sum") });
    pieces.push({ dot: spot });
    said.push(`At a marked place the field${p.wires.length > 1 ? "s add up to one that" : ""} ${len(sum) > 0.02 * most ? `points ${wayOf(sum)}` : "is nothing"}.`);
  }
  all.forEach(({ at, sign, name, label: text }) => pieces.push({ dot: at, sign: sign > 0 ? "out" : "into", size: 1.35, name, label: text }));
  if (shown("push") && all.length === 2) {
    const same = all[0].sign === all[1].sign, u = unit(sub(all[1].at, all[0].at));
    [0, 1].forEach((i) => {
      const way = mul(u, (i ? -1 : 1) * (same ? 1 : -1));
      pieces.push({ arrow: [add(all[i].at, way, 0.38), add(all[i].at, way, 1.45)], tone: "orange", name: "push", label: label("push"), side: "above" });
    });
    said.push(same ? "The currents run the same way, so the wires pull on each other." : "The currents run opposite ways, so the wires push each other apart.");
  }
  return { pieces, points: Object.fromEntries(all.map(({ at, name }) => [name.replace(/\s/g, "_"), at])), words: said };
}

export function wire(p: Of<"wire">): Scene {
  const { one, label } = named(p, { current: "I", field: "B", radius: "" }, ["current", "field"]);
  const ring = (r: number, z: number, name: string, text?: string): Piece[] => [
    { arc: [0, 0, z], r, from: 0, to: 180, around: [0, 0, 1], tone: "blue", paint: { w: 2.6 }, name }, { arc: [0, 0, z], r, from: 180, to: 292, around: [0, 0, 1], tip: true, tone: "blue", paint: { w: 4 }, name, label: text, side: "below" }, { arc: [0, 0, z], r, from: 280, to: 360, around: [0, 0, 1], tone: "blue", paint: { w: 2.6 }, name },
  ];
  const back = (piece: Piece) => "arc" in piece && piece.from === 0;
  const all = [...ring(1.15, 0, "field"), ...ring(2.1, 0, "field", label("field"))];
  return {
    view: { turn: 0, lift: 22 }, points: { middle: [0, 0, 0] }, pieces: [
      ...all.filter(back), { line: [[0, 0, -2.2], [0, 0, 2.1]], tone: "orange", paint: { w: 7 }, name: "current" }, ...one("current", { arrow: [[0, 0, 1.4], [0, 0, 2.7]], tone: "orange", weight: "thick", side: "right" }), ...all.filter((piece) => !back(piece)),
      ...one("radius", { line: [[0, 0, 0], [2.1, 0, 0]], tone: "ink" }), ...(p.hand ? ([{ thing: "hand", at: [3.9, 0.1], size: 1.15, name: "hand" }] as Piece[]) : []),
    ],
    words: [`A straight wire with a current that runs up. The magnetic field goes around it in level rings, against the clock when seen from above.${p.hand ? " A right hand beside it has its thumb up, along the current, and its fingers curl the way the field goes." : ""}`],
  };
}

export function coil(p: Of<"coil">): Scene {
  const { one, shown } = named(p, { field: "B", current: "I", core: "", loop: "" }, ["field", "current"]);
  const n = p.turns ?? 7, step = 5.6 / n, r = 1.1, lean = step * 0.5;
  const x = (i: number) => -2.8 + (i + 0.25) * step;
  const pieces: Piece[] = [];
  // Behind: the far halves of the turns, then the core and the field, then the near halves.
  for (const i of range(n)) pieces.push({ line: spread(90, 270, 16).map((d): V => [x(i) + lean / 2 - 0.3 * Math.cos((d - 180) * RAD) + (lean * (d - 90)) / 180, r * Math.sin(d * RAD)]), tone: "gold", paint: { w: 3, line: "quiet" }, name: "loop" });
  if (p.iron) pieces.push({ line: [[-3.3, -0.62], [3.3, -0.62], [3.3, 0.62], [-3.3, 0.62]], closed: true, weight: "none", paint: { fill: "quiet.fill" }, name: "core" }, ...one("core", { hang: [-3.3, -0.4], side: "left" }));
  if (shown("field")) {
    for (const y of [-0.5, 0, 0.5]) pieces.push({ arrow: [[-3.6, y], [3.9, y]], tone: "blue", name: "field", weight: "thin", paint: { w: 3 }, ...(y === 0 && { label: one("field", { arrow: "" })[0].label, side: "right" as const, labelAt: [[4.35, 0]] as Spot[] }) });
    for (const s of [1, -1]) {
      const line: V[] = [[3.4, 0.85 * s], [4.15, 1.35 * s], [3.4, 2.15 * s], [0, 2.45 * s], [-3.4, 2.15 * s], [-4.15, 1.35 * s], [-3.4, 0.85 * s]];
      pieces.push({ line, smooth: true, tone: "blue", paint: { w: 2.4 }, name: "field" }, tipOn([0, 2.45 * s], [-1, 0], "blue", "field"));
    }
  }
  for (const i of range(n)) {
    const line = spread(90, -90, 16).map((d): V => [x(i) + lean / 2 + 0.3 * Math.cos(d * RAD) - (lean * (d - 90)) / -180 + 0, r * Math.sin(d * RAD)]);
    pieces.push({ line, tone: "gold", paint: { w: 5.2 }, name: "loop" });
    if (i % 2 === 0) pieces.push(tipOn(line[8], sub(line[9], line[7]), "ink", "current", 0.2));
  }
  pieces.push(...one("current", { hang: [x(0) - 0.15, -r], side: "below", away: 4, tone: "gold" }), ...one("loop", { hang: [x(n - 1), r], side: "above", away: 4, tone: "gold" }));
  return { pieces, points: { left: [-3.3, 0], right: [3.3, 0], center: [0, 0] }, words: [`A long coil with ${n} turns, lying level${p.iron ? ", with a core of iron" : ""}. On the near side the current runs down. The magnetic field runs to the right through the coil, straight and even, comes out at the right end, and goes back around the outside in wide loops.`] };
}

export function bend(p: Of<"bend">): Scene {
  const { one } = named(p, { field: "", velocity: "v", push: "F", path: "", radius: "" }, ["field", "velocity", "push", "path"]);
  const R = 2.1;
  // Moving to the right, a plus charge in a field toward us is pushed down.
  const down = (p.charge === "+") === (p.field === "out");
  const at: V = [0, down ? R : -R], sign = down ? -1 : 1;
  const place = polar(R, down ? 30 : -30), way = mul(left(unit(place)), sign);
  return {
    points: { center: [0, 0], charge: place }, pieces: [
      ...range(6).flatMap((i) => range(4).map((j): Piece => ({ dot: [(i - 2.5) * 1.15, (j - 1.5) * 1.25], sign: p.field, tone: "quiet", size: 0.72, name: "field" }))), ...one("field", { hang: [-2.5 * 1.15, 1.5 * 1.25], side: "left", away: 10 }),
      ...one("path", { circle: [0, 0], r: R, tone: "blue", dash: true }, { label: "" }), ...one("radius", { line: [[0, 0], place], tone: "ink", paint: { w: 2.6 } }), tipOn(add([0, 0], polar(R, down ? 215 : 145)), mul(left(polar(1, down ? 215 : 145)), sign), "blue", "path", 0.22),
      ...one("push", { arrow: [place, mul(place, 0.36)], tone: "orange" }), ...one("velocity", { arrow: [place, add(place, way, 1.55)], tone: "purple" }), { dot: place, sign: p.charge, size: 1.25, name: "charge" },
      ...one("path", { hang: [0, -at[1]], away: 6, tone: "blue" }),
    ],
    words: [`A magnetic field points straight ${p.field === "out" ? "out of the picture, toward you" : "into the picture, away from you"}. A ${p.charge === "+" ? "plus" : "minus"} charge goes around in it on a circle, ${down ? "with" : "against"} the clock. Its velocity points along the circle, and the push always points to the center, square to the velocity.`],
  };
}

export function frame(p: Of<"frame">): Scene {
  const { one, label } = named(p, { field: "B", normal: "μ", angle: "θ", current: "I", push: "F", axle: "", loop: "" }, ["field", "normal", "angle", "push", "current"]);
  const a = p.angle * RAD, w = 1.35, l = 1.5;
  const n: V3 = [Math.cos(a), 0, Math.sin(a)], u: V3 = [-Math.sin(a), 0, Math.cos(a)];
  const at = (s: number, t: number): V3 => [u[0] * s * w, t * l, u[2] * s * w];
  // The current runs around the normal as the fingers of the right hand do, along n × (the way out): toward us on the upper side, down the near one. So B pushes the upper side up.
  const corners = [at(-1, 1), at(-1, -1), at(1, -1), at(1, 1)];
  const up: V3 = [0, 0, 1];
  const B = (y: number, z: number): Piece => ({ arrow: [[-3, y, z], [3.1, y, z]], tone: "quiet", weight: "thin", paint: { w: 2.2 }, name: "field" });
  const problems = p.angle < 0 || p.angle > 180 ? ["the angle must be between 0 and 180 degrees"] : [];
  // Seen from here the axle leans by 29 degrees, and the normal by nearly its own angle.
  if (p.angle > 25 && p.angle < 38) problems.push("the arrow square on the loop lies on the axle in the picture, as if it were flat in the loop. Take an angle below 25 or above 38 degrees");
  return {
    problems, view: { turn: 22, lift: 13 }, points: { center: [0, 0, 0], top: at(1, 0), low: at(-1, 0) }, pieces: [
      B(1.5, -1.7), B(1.5, 0), B(1.5, 1.7), ...one("field", { hang: [3.1, 1.5, 0], side: "right" }),
      { line: corners, closed: true, tone: "gold", paint: { fill: "gold.soft", w: 5 }, name: "loop" }, { line: [[0, -2.3, 0], [0, 2.3, 0]], ...CONSTRUCTION, name: "axle" }, ...one("axle", { hang: [0, -2.3, 0], side: "below" }), ...one("loop", { hang: at(1, 1), side: "above" }),
      ...one("current", { arrow: [mix3(corners[2], corners[1], 0.32), mix3(corners[2], corners[1], 0.8)], tone: "ink", weight: "thin", side: "left" }),
      ...one("push", { arrow: [at(1, 0), add3(at(1, 0), up, 1.25)], tone: "orange", side: "above" }), ...one("push", { arrow: [at(-1, 0), add3(at(-1, 0), up, -1.25)], tone: "orange", side: "below" }),
      ...one("normal", { arrow: [[0, 0, 0], [n[0] * 2, 0, n[2] * 2]], tone: "purple" }), { line: [[0, 0, 0], [1.9, 0, 0]], ...CONSTRUCTION }, ...one("angle", { angle: [[1, 0, 0], [0, 0, 0], n], out: 1.2 }),
    ],
    words: [`A flat loop of wire on a level axle, in a magnetic field that points to the right. The arrow that stands square on the loop, ${spoken(label("normal"))}, makes an angle of ${num(p.angle)} degrees with the field. The upper side is pushed up and the lower side down${p.angle > 3 && p.angle < 177 ? ", so the loop is twisted toward the field" : ", and because they lie in one line nothing turns"}.`],
  };
}
const mix3 = (a: V3, b: V3, t: number): V3 => a.map((c, i) => c + (b[i] - c) * t) as V3;

/** One device in the middle of a piece of wire. Everything is about one unit large. */
function device(is: Device, a: V, b: V, name: string, tone: Tone | undefined, label: string | undefined, side: Side | undefined): Piece[] {
  const u = unit(sub(b, a)), n = left(u), m = mix(a, b, 0.5), l = dist(a, b);
  const at = (s: number, t = 0): V => add(add(m, u, s), n, t);
  const wireTo = (half: number): Piece[] => [{ line: [a, at(-half)], paint: { w: 3 }, name }, { line: [at(half), b], paint: { w: 3 }, name }];
  const where = side ?? (Math.abs(u[1]) > 0.3 ? "right" : "above");
  // The label stands clear of the device, on the side that was asked for.
  const away = (t: number): Piece[] => {
    const out = { above: [0, 1], below: [0, -1], left: [-1, 0], right: [1, 0], in: [0, 0] }[where] as V;
    const off = mul(n, (dot(n, out) >= 0 ? 1 : -1) * t);
    return label ? [{ hang: add(m, off), label, side: where, name, tone, away: 3 }] : [];
  };
  const fill = tone ?? "blue";
  const h = Math.min(0.62, l / 2 - 0.1);
  switch (is) {
    case "wire": return [{ line: [a, b], paint: { w: 3, ...(tone && { line: tone }) }, name }, ...away(0.02)];
    case "gap": return [...wireTo(h * 0.7), { dot: at(-h * 0.7), name }, { dot: at(h * 0.7), name }, ...away(0.1)];
    case "resistor": return [...wireTo(h), { line: [at(-h, 0.24), at(h, 0.24), at(h, -0.24), at(-h, -0.24)], closed: true, weight: "none", paint: { fill: `${tone ?? "gold"}.fill` }, name }, ...away(0.24)];
    case "box": return [...wireTo(h), { line: [at(-h, 0.44), at(h, 0.44), at(h, -0.44), at(-h, -0.44)], closed: true, weight: "none", paint: { fill: `${fill}.fill` }, label, side: "in", name }];
    case "coil": return [...wireTo(h), { line: range(4).flatMap((i) => spread(180, 0, 9).map((d) => at(-h + (i + 0.5) * (h / 2) + (h / 4) * Math.cos(d * RAD), 0.3 * Math.sin(d * RAD)))), tone: fill, paint: { w: 4 }, name }, ...away(0.32)];
    case "capacitor": return [...wireTo(0.13), { line: [at(-0.13, 0.46), at(-0.13, -0.46)], weight: "thick", paint: { w: 5.5 }, tone: fill, name }, { line: [at(0.13, 0.46), at(0.13, -0.46)], weight: "thick", paint: { w: 5.5 }, tone: fill, name }, ...away(0.5)];
    case "battery": return [...wireTo(0.13), { line: [at(0.13, 0.5), at(0.13, -0.5)], paint: { w: 3.4 }, tone: tone ?? "orange", name }, { line: [at(-0.13, 0.26), at(-0.13, -0.26)], weight: "thick", paint: { w: 8 }, tone: tone ?? "orange", name }, ...away(0.52)];
    case "switch": return [...wireTo(h * 0.8), { dot: at(-h * 0.8), name }, { dot: at(h * 0.8), name }, { line: [at(-h * 0.8), at(h * 0.55, 0.52)], tone: tone ?? "orange", paint: { w: 4.4 }, name }, ...away(0.55)];
    case "lamp": return [...wireTo(0.42), { circle: m, r: 0.42, weight: "none", paint: { fill: "gold.fill" }, name }, { line: [add(m, polar(0.42, 45)), add(m, polar(0.42, 225))], paint: { w: 2.6, line: "dark" }, name }, { line: [add(m, polar(0.42, 135)), add(m, polar(0.42, 315))], paint: { w: 2.6, line: "dark" }, name }, ...away(0.45)];
    case "meter": return [...wireTo(0.44), { circle: m, r: 0.44, tone: tone ?? "ink", paint: { fill: "board", w: 3 }, label, side: "in", name }];
    case "generator": return [...wireTo(0.46), { circle: m, r: 0.46, weight: "none", paint: { fill: `${tone ?? "orange"}.fill` }, name }, { line: spread(-0.26, 0.26, 17).map((s): V => [m[0] + s, m[1] + 0.15 * Math.sin((s / 0.26) * Math.PI)]), paint: { w: 3, line: "dark" }, name }, ...away(0.48)];
    case "diode": return [...wireTo(0.34), { line: [at(-0.34, 0.38), at(0.34, 0), at(-0.34, -0.38)], closed: true, weight: "none", paint: { fill: `${tone ?? "purple"}.fill` }, name }, { line: [at(0.34, 0.4), at(0.34, -0.4)], paint: { w: 4 }, name }, ...away(0.42)];
  }
}
const SAID: Record<Device, string> = { wire: "a wire", battery: "a battery", resistor: "a resistor", coil: "a coil", capacitor: "a capacitor", switch: "a switch", box: "a box", lamp: "a lamp", meter: "a meter", generator: "a generator", diode: "a one-way part", gap: "an open gap" };

export function circuit(p: Of<"circuit">): Scene {
  const k = 1.75;
  const problems: string[] = [];
  const at = (v: readonly [number, number]): V => [v[0] * k, v[1] * k];
  const ends = new Map<string, number>();
  for (const { from, to } of p.parts) {
    if (dist(from, to) < 1e-9) problems.push("a part of the circuit has no length");
    for (const end of [from, to]) ends.set(end.join(), (ends.get(end.join()) ?? 0) + 1);
  }
  // A joint in the middle of another wire counts too.
  const joints = [...ends].filter(([, count]) => count > 2).map(([key]) => key.split(",").map(Number) as V);
  const kinds = p.parts.filter(({ is }) => is && is !== "wire");
  return {
    problems, points: Object.fromEntries([...ends.keys()].map((key) => [`j${key.replace(",", "_")}`, at(key.split(",").map(Number) as V)])),
    pieces: [
      ...p.parts.flatMap(({ from, to, is = "wire", label, name, tone, side }, i) => device(is, at(from), at(to), name ?? label ?? `part${i}`, tone, label, side)), ...joints.map((v): Piece => ({ dot: at(v), size: 1.05 })),
      ...(p.windows ?? []).flatMap(({ at: v, label, name }): Piece[] => [{ arc: at(v), r: 0.62, from: 215, to: -80, tip: true, tone: "orange", name: name ?? label }, { text: label, at: at(v), name: name ?? label, tone: "orange" }]),
      ...(p.currents ?? []).map(({ at: v, angle, label, name }): Piece => ({ arrow: [add(at(v), polar(-0.42, angle)), add(at(v), polar(0.42, angle))], tone: "orange", label, name: name ?? label ?? "current" })),
    ],
    words: [`A circuit with ${list(kinds.map(({ is, label }) => `${SAID[is!]}${label && !SAID[is!].endsWith(` ${label}`) ? ` ${spoken(label)}` : ""}`))}.${p.windows?.length ? ` In each window a current runs around with the clock: ${list(p.windows.map(({ label }) => spoken(label)))}.` : ""}${p.currents?.length ? ` Arrows show currents${p.currents.some(({ label }) => label) ? `: ${list(p.currents.flatMap(({ label }) => (label ? [spoken(label)] : [])))}` : ""}.` : ""}`],
  };
}

export function ladder(p: Of<"ladder">): Scene {
  const { label, shown } = named(p, { along: "Z₁", down: "Z₂", section: "", end: "Z" }, ["along", "down", "end"]);
  const [first, second] = p.devices ?? ["box", "box"];
  const n = p.sections, w = 2.5, h = 2.5;
  const pieces: Piece[] = [];
  if (p.labels?.section !== undefined || p.show?.includes("section")) pieces.push({ line: [[0.28, -0.42], [w + 0.5, -0.42], [w + 0.5, h + 0.95], [0.28, h + 0.95]], closed: true, weight: "none", paint: { fill: "gold.soft" }, name: "section" }, { hang: [w / 2 + 0.4, -0.42], label: label("section"), side: "below", name: "section" });
  for (const i of range(n)) {
    pieces.push(...device(first, [i * w, h], [(i + 1) * w, h], `along, along${i}`, "blue", label("along"), "above"), ...device(second, [(i + 1) * w, h], [(i + 1) * w, 0], `down, down${i}`, "purple", label("down"), "right"), { line: [[i * w, 0], [(i + 1) * w, 0]], paint: { w: 3 } });
    if (i < n - 1 || p.end) pieces.push({ dot: [(i + 1) * w, h] }, { dot: [(i + 1) * w, 0] });
  }
  pieces.push({ dot: [0, h], tone: "orange", size: 1.4 }, { dot: [0, 0], tone: "orange", size: 1.4 });
  if (p.end === "endless") for (const y of [0, h]) pieces.push({ line: [[n * w, y], [n * w + 0.7, y]], paint: { w: 3 }, name: "end" }, ...range(3).map((i): Piece => ({ dot: [n * w + 1.05 + i * 0.32, y], size: 0.7, name: "end" })));
  if (p.end === "box") pieces.push({ line: [[n * w, h], [(n + 1) * w - 0.6, h]], paint: { w: 3 }, name: "end" }, { line: [[n * w, 0], [(n + 1) * w - 0.6, 0]], paint: { w: 3 }, name: "end" }, ...device("box", [(n + 1) * w - 0.6, h], [(n + 1) * w - 0.6, 0], "end", "orange", shown("end") ? label("end") : "", undefined));
  return {
    pieces, points: { top: [0, h], bottom: [0, 0] },
    words: [`A ladder of ${n} equal section${n > 1 ? "s" : ""}. In each, ${SAID[first]} ${spoken(label("along"))} lies along the top, and ${SAID[second]} ${spoken(label("down"))} leads from the top wire to the bottom wire.${p.end === "endless" ? " It goes on to the right without end." : p.end === "box" ? ` The right end is closed by one box, ${spoken(label("end"))}.` : ""}`],
  };
}

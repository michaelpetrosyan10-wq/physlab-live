/** Paths, circles, orbits and triangles. */

import type { Of } from "@/lib/lessons/sketch";
import type { Piece, Scene } from "./board";
import { add, angleOf, clamp, dist, mix, mul, polar, RAD, range, smooth, spread, sub, turn as turned, unit, wayOf, type V } from "./geo";
import { claimOf, spoken } from "./label";
import { CONSTRUCTION, list, named, num } from "./scenes-force";

/** A place a part of the way along a line, and where the line goes there. */
export function along(line: V[], t: number): { at: V; way: V } {
  const total = line.reduce((sum, p, i) => (i ? sum + dist(p, line[i - 1]) : 0), 0);
  let rest = clamp(t, 0, 1) * total;
  for (let i = 1; i < line.length; i++) {
    const l = dist(line[i], line[i - 1]);
    if (rest <= l || i === line.length - 1) return { at: mix(line[i - 1], line[i], l ? rest / l : 0), way: unit(sub(line[i], line[i - 1])) };
    rest -= l;
  }
  return { at: line[0], way: [1, 0] };
}

export function path(p: Of<"path">): Scene {
  const line = smooth(p.through);
  const xs = p.through.map(([x]) => x), ys = p.through.map(([, y]) => y);
  const size = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), 1e-6);
  const places = p.places ?? [];
  const longest = Math.max(1e-9, ...places.map(({ long }) => long ?? 1));
  const points = Object.fromEntries(places.map(({ at, label }, i) => [label ?? String(i), along(line, at).at]));
  return {
    points,
    pieces: [
      { line, name: "path", label: p.label, ...(places.some(({ velocity }) => velocity !== undefined) ? { tone: "quiet" as const } : {}) },
      ...places.flatMap(({ at, label, velocity, long, thing }, i): Piece[] => {
        const { at: spot, way } = along(line, at);
        const name = label ?? String(i);
        return [
          ...(velocity !== undefined ? ([{ arrow: [spot, add(spot, way, (0.3 * size * (long ?? 1)) / longest)], label: velocity, name, tone: "orange" }] as Piece[]) : []),
          thing ? { thing, at: spot, size: size * 0.09, turn: thing === "car-above" || thing === "boat" ? angleOf(way) : 0, label, name } : { dot: spot, label, name, size: 1.2 },
        ];
      }),
    ],
    words: [
      `A path${p.label ? `, marked ${spoken(p.label)},` : ""}${places.length ? ` with ${places.length} place${places.length > 1 ? "s" : ""} on it${places.some(({ label }) => label) ? `: ${list(places.map(({ label }, i) => spoken(label ?? String(i + 1))))}` : ""}` : ""}.`,
      ...places.filter(({ velocity }) => velocity !== undefined).map(({ at, label, velocity, long }) => `${label ? `At ${spoken(label)}` : "At one place"} the velocity${velocity ? ` ${spoken(velocity)}` : ""} points ${wayOf(along(line, at).way)}, along the path${long ? `, ${num(long)} large` : ""}.`),
    ],
  };
}

export function throwing(p: Of<"throw">): Scene {
  const steps = p.steps ?? 6;
  const { one, shown, label } = named(p, { path: "", straight: "", fall: "", velocity: "v", across: "vx", up: "vy" }, ["path", "velocity", "across", "up"]);
  const [cx, cy] = polar(1, p.angle);
  // Units in which the whole flight takes 1 and is 8 wide, or 5 high for a steep throw.
  const flat = p.angle <= 0;
  const T = 1, k = flat ? 7 / cx : Math.min(8 / cx, 14 / cy);
  const g = flat ? 7 : (2 * k * cy) / T;
  const at = (t: number): V => [k * cx * t, k * cy * t - (g / 2) * t * t];
  const line = spread(0, T, 41).map(at);
  const times = range(steps + 1).map((i) => (i * T) / steps);
  const half = 0.2;
  const show = times[1] ?? half;
  return {
    points: { start: [0, 0], ...Object.fromEntries(times.map((t, i) => [`p${i}`, at(t)])) },
    pieces: [
      ...(flat ? [] : ([{ ground: [[-0.5, 0], [k * cx + 0.5, 0]] }] as Piece[])),
      ...one("straight", { line: [[0, 0], [k * cx * (flat ? 1 : 0.62), k * cy * (flat ? 1 : 0.62)]], ...CONSTRUCTION }),
      ...(shown("fall") ? times.slice(1).filter((t) => flat || t <= 0.63).map((t, i): Piece => ({ arrow: [[k * cx * t, k * cy * t], at(t)], tone: "purple", weight: "thin", name: "fall", ...(i === 1 && { label: label("fall") }) })) : []),
      ...one("path", { line, tone: "blue" }),
      ...times.map((t, i): Piece => ({ dot: at(t), size: 1.15, name: `path, p${i}` })),
      ...(shown("velocity") ? times.filter((_, i) => i === 1 || (!flat && steps > 3 && i === steps - 1)).flatMap((t): Piece[] => {
        const [x, y] = at(t), [vx, vy] = [k * cx, k * cy - g * t];
        const end: V = [x + vx * half, y + vy * half];
        const first = t === show;
        return [
          ...(shown("across") ? ([{ line: [[x + vx * half, y], end], ...CONSTRUCTION }] as Piece[]) : []),
          ...one("across", { arrow: [[x, y], [x + vx * half, y]], tone: "gold", side: "below" }, first ? {} : { label: "" }), ...(Math.abs(vy) * half > 0.12 ? one("up", { arrow: [[x, y], [x, y + vy * half]], tone: "purple", side: "left" }, first ? {} : { label: "" }) : []),
          ...one("velocity", { arrow: [[x, y], end], tone: "orange" }, first ? {} : { label: "" }),
        ];
      }) : []),
    ],
    words: [
      flat ? `A ball thrown level, drawn at ${steps + 1} moments with equal time between them.` : `A ball thrown up at ${num(p.angle)} degrees, drawn at ${steps + 1} moments with equal time between them.`,
      "From one moment to the next it goes equally far to the side, while the steps up and down change.",
      ...(shown("velocity") ? ["The level part of its velocity stays the same all the way. The upright part shrinks, turns around, and grows downward."] : []),
      ...(shown("fall") ? ["Below the straight line of a throw without gravity it is 1, 4, 9 times as far down after 1, 2, 3 equal times."] : []),
    ],
  };
}

export function turn(p: Of<"turn">): Scene {
  const usual = { radius: "r", angle: "θ", path: "r θ", before: "v", after: "v′", change: "Δv", ahead: "v t", gap: "d", toCenter: "", long: "r + d" };
  const { one, shown, label } = named(p, usual, ["radius", "angle", "path", "before", "after"]);
  const r = 4, open = p.angle;
  const [O, A, B]: V[] = [[0, 0], [0, r], polar(r, 90 - open)];
  const falls = shown("ahead") || shown("gap") || shown("long");
  const E: V = [r * Math.tan(open * RAD), r];
  const v = 1.9;
  const after = polar(v, -open);
  // The two velocities once more from one place, with the piece between their tips.
  const T: V = [Math.max(B[0] + (shown("after") ? after[0] : 0), 1.6) + 1.3, r * 0.55];
  const k = 1.35;
  const problems = open < 3 || open > 100 ? ["the angle must be between 3 and 100 degrees"] : falls && open > 60 ? ["with more than 60 degrees the straight way ahead gets too long"] : [];
  return {
    problems, points: { center: O, start: A, end: B, ahead: E, tip: T },
    pieces: [
      ...one("path", { arc: O, r, from: 90 - open - 14, to: 90 + 14, tone: "quiet", paint: { w: 2.6 }, label: "" }, { name: "circle" }),
      { arc: O, r, from: 90 - open, to: 90, tone: "blue", weight: "thick", label: shown("path") ? label("path") : "", name: "path" },
      { line: [O, A], label: shown("radius") ? label("radius") : "", name: "radius" }, { line: [O, B], name: "radius" },
      { dot: O, name: "center" }, ...one("angle", { angle: [A, O, B], out: 1.3 }),
      ...(shown("ahead") ? ([{ angle: [O, A, E], name: "ahead" }] as Piece[]) : []),
      ...one("ahead", { line: [A, E], tone: "orange" }), ...one("long", { line: [B, E], tone: "ink", label: "" }), ...one("gap", { line: [B, E], tone: "purple", weight: "thick" }),
      ...(shown("long") ? ([{ span: [O, E], away: -26, label: label("long"), name: "long" }] as Piece[]) : []),
      ...one("before", { arrow: [A, [v, r]], tone: "orange" }), ...one("after", { arrow: [B, add(B, after)], tone: "gold" }),
      ...one("toCenter", { arrow: [A, [0, r - 1.7]], tone: "purple" }),
      ...(shown("change") ? [
        ...one("before", { arrow: [T, add(T, [v * k, 0])], tone: "orange", side: "above" }), ...one("after", { arrow: [T, add(T, after, k)], tone: "gold", side: "below" }),
        ...one("change", { arrow: [add(T, [v * k, 0]), add(T, after, k)], tone: "purple" }), ...one("angle", { angle: [add(T, [1, 0]), T, add(T, after)], out: 0.95 }),
      ] : []),
      ...(p.thing ? ([{ thing: p.thing, at: A, size: 0.45 }, { thing: p.thing, at: B, size: 0.45, turn: -open }] as Piece[]) : [{ dot: A, size: 1.2 } as Piece, { dot: B, size: 1.2 } as Piece]),
    ],
    words: [
      `A piece of a circle. Two lines of equal length run from the center to two places on it, with an angle of ${num(open)} degrees between them.`,
      ...(shown("before") ? ["At the first place the velocity points straight ahead, along the circle. At the second it is just as long, but turned by the same angle."] : []),
      ...(shown("change") ? [`Beside it both velocities start from one point. The small arrow from the tip of the first to the tip of the second is the change, ${num(2 * Math.sin((open * RAD) / 2), 2)} times as long as they are.`] : []),
      ...(shown("ahead") ? [`Going straight ahead instead leads past the circle: the line ahead, the radius and the line from the center to its end make a right-angled triangle. The gap to the circle is ${num(1 / Math.cos(open * RAD) - 1, 3)} of the radius.`] : []),
    ],
  };
}

/** Where a planet is after a part of its time around, counted from the nearest place. The Sun is at (0, 0) and the long half axis is 1. */
export function planetAt(e: number, part: number): V {
  const M = 2 * Math.PI * part;
  let E = M;
  for (let i = 0; i < 40; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  return [Math.cos(E) - e, Math.sqrt(1 - e * e) * Math.sin(E)];
}

export function orbit(p: Of<"orbit">): Scene {
  const { one, shown, label } = named(p, { sun: "", planet: "", path: "", areas: "", empty: "", near: "", far: "" }, ["sun", "planet", "path", "areas"]);
  const e = p.e, b = Math.sqrt(1 - e * e);
  const k = 4;
  // The nearest place is on the left, so that the wide loop has room.
  const to = ([x, y]: V): V => [-x * k, y * k];
  const problems = e < 0 || e > 0.9 ? ["how stretched it is must be between 0 and 0.9"] : [];
  const pieces: Piece[] = [], tones = ["gold", "blue", "green", "purple"] as const;
  const areas = p.areas ?? [];
  areas.forEach(([from, end], i) => {
    const rim = spread(from, end, 24).map((t) => to(planetAt(e, t)));
    pieces.push({ line: [[0, 0], ...rim], closed: true, tone: tones[i % 4], fill: true, weight: "thin", name: `areas, area${i}`, label: i === 0 ? label("areas") : "" });
  });
  pieces.push({ circle: to([-e, 0]), r: [k, k * b], paint: { w: 2.8 }, tone: "ink", name: "path", label: label("path") });
  const here = p.string !== undefined ? to([Math.cos(p.string * RAD) - e, b * Math.sin(p.string * RAD)]) : to(planetAt(e, areas.length ? areas.at(-1)![1] : 0.13));
  const other = to([-2 * e, 0]);
  if (p.string !== undefined) pieces.push({ line: [[0, 0], here], tone: "orange", name: "string" }, { line: [other, here], tone: "purple", name: "string" });
  pieces.push(...one("near", { line: [to([1 - e, 0]), [0, 0]], tone: "orange" }), ...one("far", { line: [[0, 0], to([-1 - e, 0])], tone: "purple" }));
  if (shown("empty") || p.string !== undefined) pieces.push({ dot: other, name: "empty", label: label("empty") });
  pieces.push(...one("sun", { thing: "sun", at: [0, 0], size: 0.85 }), ...one("planet", { thing: "planet", at: here, size: 0.55 }));
  const equal = areas.length > 1 && areas.every(([from, end]) => Math.abs(end - from - (areas[0][1] - areas[0][0])) < 1e-9);
  return {
    pieces, problems, points: { sun: [0, 0], empty: other, planet: here, near: to([1 - e, 0]), far: to([-1 - e, 0]), center: to([-e, 0]) },
    words: [
      e === 0 ? "A circle with the Sun in its middle." : `An ellipse with the Sun at one of its two inner points. The nearest place is ${num(1 - e, 2)} and the farthest ${num(1 + e, 2)} times half its length away from the Sun.`,
      ...(areas.length ? [`${areas.length} areas are colored, each swept by the line from the Sun to the planet in ${list(areas.map(([from, end]) => num(end - from, 3)))} of the time once around.${equal ? " The times are equal, and so are the areas: near the Sun the area is short and wide, far away it is long and thin." : ""}`] : []),
      ...(p.string !== undefined ? ["Two lines run from the two inner points to one place on the ellipse. Together they are as long for every place."] : []),
    ],
  };
}

export function triangle(p: Of<"triangle">): Scene {
  const { label } = named(p, { base: "", high: "", long: "", angle: "", top: "" });
  const foot = p.foot ?? p.base;
  const right = Math.abs(foot - p.base) < 1e-9;
  const shape = (scale: number, by: number, move: V) => [[0, 0], [p.base, 0], [foot, p.high], [foot, 0]].map((v) => add(turned(mul(v as V, scale), by), move));
  const draw = (corners: V[], call: (key: string) => string, end: string, tone: "blue" | "gold"): Piece[] => {
    const [L, R, T, F] = corners;
    return [
      { line: [L, R, T], closed: true, weight: "none", paint: { fill: `${tone}.soft` }, name: `shape${end}` },
      { line: [L, R], label: call("base"), name: `base${end}`, side: end ? undefined : "below" }, { line: [L, T], label: call("long"), name: `long${end}`, tone: "ink", side: end ? undefined : "left" },
      ...(right ? ([{ line: [R, T], label: call("high"), name: `high${end}`, side: end ? undefined : "right" }, { angle: [L, R, T], name: `right${end}` }] as Piece[])
        : ([{ line: [R, T], name: `shape${end}` }, { line: [F, T], label: call("high"), name: `high${end}`, dash: true }, { angle: [L, F, T], name: `high${end}` }] as Piece[])),
      ...(call("angle") ? ([{ angle: [R, L, T], label: call("angle"), name: `angle${end}`, tone: "orange" }] as Piece[]) : []),
      ...(call("top") ? ([{ angle: [L, T, R], label: call("top"), name: `top${end}`, tone: "purple" }] as Piece[]) : []),
    ];
  };
  const first = shape(1, 0, [0, 0]);
  const pieces = draw(first, (key) => label(key as "base"), "", "blue");
  const points: Record<string, V> = { A: first[0], B: first[1], C: first[2] };
  const long = Math.hypot(foot, p.high), open = angleOf([foot, p.high]);
  const words = [
    `A ${right ? "right-angled " : ""}triangle. Its base is ${num(p.base, 3)} long${label("base") ? ` (${spoken(label("base"))})` : ""}, its height ${num(p.high, 3)}${label("high") ? ` (${spoken(label("high"))})` : ""}, and the slanted side ${num(long, 3)}${label("long") ? ` (${spoken(label("long"))})` : ""}. The angle at the left is ${num(open)} degrees${label("angle") && claimOf(label("angle")) === null ? ` (${spoken(label("angle"))})` : ""}.`,
  ];
  const problems: string[] = [];
  if (p.base <= 0 || p.high <= 0) problems.push("base and height must be larger than 0");
  if (p.partner) {
    const { scale, turn: by = 0, labels } = p.partner;
    const raw = shape(scale, by, [0, 0]);
    const lowest = Math.min(...raw.map(([, y]) => y)), nearest = Math.min(...raw.map(([x]) => x));
    const gap = Math.max(p.base, p.high) * 0.28;
    const second = shape(scale, by, [Math.max(p.base, foot) + gap - nearest, -lowest]);
    pieces.push(...draw(second, (key) => labels?.[key as "base"] ?? "", "2", "gold"));
    Object.assign(points, { A2: second[0], B2: second[1], C2: second[2] });
    words.push(`Beside it stands the same shape again, ${num(scale, 3)} times as large${by ? ` and turned by ${num(by)} degrees` : ""}: all angles are equal, and every side is ${num(scale, 3)} times its partner.`);
  }
  return { pieces, points, problems, words };
}

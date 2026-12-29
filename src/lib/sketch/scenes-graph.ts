/** Graphs, chances, energies and maps of time. */

import type { Of, Spot, Tone } from "@/lib/lessons/sketch";
import { TONES, type Piece, type Scene } from "./board";
import { add, clamp, clip, dice, dist, formulaOf, left, mul, polar, RAD, range, spread, sub, unit, type V } from "./geo";
import { claimOf, spoken } from "./label";
import { CONSTRUCTION, list, named, num, oval } from "./scenes-force";

const W = 10;

/** Two arrows with a name each, for a graph. */
const axis = (zero: V, right: number, up: number, [x, y]: readonly [string?, string?] = [], low: V = zero): Piece[] => [
  { arrow: [[low[0], zero[1]], [right, zero[1]]], weight: "thin", paint: { w: 2.4 }, name: "axes" }, { arrow: [[zero[0], low[1]], [zero[0], up]], weight: "thin", paint: { w: 2.4 }, name: "axes" },
  ...(x ? ([{ line: [[zero[0] + (right - zero[0]) * 0.42, Math.min(low[1], zero[1])], [right, Math.min(low[1], zero[1])]], weight: "none", label: x, side: "below", z: 0.92, name: "axes", ...(low[1] < zero[1] && { axisTip: [right, zero[1]] }) }] as Piece[]) : []),
  ...(y ? ([{ hang: [zero[0], up], label: y, side: "right", away: 4, z: 0.92, name: "axes" }] as Piece[]) : []),
];

export function curves(p: Of<"curves">): Scene {
  const H = 5.7, [x0, x1] = p.x, [y0, y1] = p.y;
  const problems: string[] = [];
  const map = ([x, y]: V): V => [((x - x0) / (x1 - x0)) * W, ((y - y0) / (y1 - y0)) * H];
  const back = ([x, y]: V): V => [x0 + (x / W) * (x1 - x0), y0 + (y / H) * (y1 - y0)];
  const safe = (text: string) => {
    try {
      return formulaOf(text);
    } catch (error) {
      problems.push((error as Error).message);
      return () => 0;
    }
  };
  const fs = p.curves.map(({ of }) => safe(of));
  const zero: V = [clamp(0, x0, x1), clamp(0, y0, y1)];
  const f = (on = 0) => fs[on] ?? fs[0];
  const pieces: Piece[] = [];
  const toneOf = (i: number): Tone => p.curves[i]?.tone ?? TONES[i % TONES.length];
  const nameOf = (i: number) => p.curves[i].name ?? p.curves[i].label ?? `curve${i}`;
  const said: string[] = [`A graph${p.names?.[1] ? ` of ${spoken(p.names[1])}` : ""}${p.names?.[0] ? ` against ${spoken(p.names[0])}` : ""}.`];
  /** A curve that has no label is called by its color, as in the text beside it, unless another one has that color too. */
  const called = (i: number) => {
    const [tone, bare] = [toneOf(i), p.curves.flatMap(({ label }, k) => (label ? [] : [toneOf(k)]))];
    return bare.filter((other) => other === tone).length > 1 ? `curve ${i + 1}` : `${tone === "quiet" ? "gray" : tone === "ink" ? "dark" : tone} curve`;
  };
  const place = (x: number, on?: number): V => [x, f(on)(x)];
  const under = (on: number | undefined, from: number, to: number): V[] => spread(from, to, 60).map((x): V => [x, clamp(f(on)(x), y0, y1)]);
  const shape = (i: number): string => {
    const { from = x0, to = x1 } = p.curves[i];
    const ys = spread(from, to, 41).map(f(i)).filter(Number.isFinite);
    const [first, last, low, high] = [ys[0], ys.at(-1)!, Math.min(...ys), Math.max(...ys)];
    const tall = high - low || 1;
    if (high - low < 1e-9 * Math.max(1, Math.abs(high))) return `stays level at ${num(high, 2)}`;
    if (Math.abs(first - low) < 0.03 * tall && Math.abs(last - high) < 0.03 * tall) return "rises from left to right";
    if (Math.abs(first - high) < 0.03 * tall && Math.abs(last - low) < 0.03 * tall) return "falls from left to right";
    const at = spread(from, to, 41);
    const top = at[ys.indexOf(high)], bottom = at[ys.indexOf(low)];
    return `runs between ${num(low, 2)}, reached at ${num(bottom, 2)}, and ${num(high, 2)}, reached at ${num(top, 2)}`;
  };

  if (p.land) pieces.push({ line: [[x0, y0], ...under(0, x0, x1), [x1, y0]], closed: true, weight: "none", paint: { fill: `${toneOf(0)}.soft` }, name: "land" });
  if (p.area) {
    const { from, to, on, label, strips, strip } = p.area;
    if (from >= to) problems.push("the area must go from left to right");
    const base = zero[1];
    if (strips) {
      const wide = (to - from) / strips;
      for (const i of range(strips)) {
        const x = from + i * wide, top = f(on)(x + wide / 2);
        pieces.push({ line: [[x, base], [x, top], [x + wide, top], [x + wide, base]], closed: true, weight: "thin", tone: i === strip ? "orange" : "blue", paint: { fill: i === strip ? "orange.fill" : "blue.soft", w: 1.6 }, name: i === strip ? "strip, area" : "area", ...(i === Math.floor(strips / 2) && strip === undefined && { label, side: "in" as const }) });
      }
      if (strip !== undefined && label) pieces.push({ hang: [from + (strip + 0.5) * wide, f(on)(from + (strip + 0.5) * wide)], label, name: "strip", away: 4 });
      said.push(`The area under it from ${num(from, 2)} to ${num(to, 2)} is cut into ${strips} upright strips of equal width${strip === undefined ? "" : `, and number ${strip + 1} stands out`}.`);
    } else {
      pieces.push({ line: [[from, base], ...under(on, from, to), [to, base]], closed: true, weight: "none", paint: { fill: "gold.soft" }, name: "area" });
      const middle = spread(from, to, 21).map((x): V => [x, f(on)(x)]).reduce((best, q) => (Math.abs(q[1] - base) > Math.abs(best[1] - base) * 1.02 ? q : best));
      if (label) pieces.push({ text: label, at: [middle[0] * 0.5 + (from + to) * 0.25, base + (middle[1] - base) * 0.42], name: "area" });
      said.push(`The area under it from ${num(from, 2)} to ${num(to, 2)} is colored${label ? ` and marked ${spoken(label)}` : ""}.`);
    }
  }
  pieces.push(...axis(zero, x1 + (x1 - x0) * 0.03, y1 + (y1 - y0) * 0.05, p.names, [x0, y0]));
  // A comma parts two names.
  const tick = (label: string) => `axes, tick ${label.replace(/,/g, "")}`;
  p.ticks?.x?.forEach(([x, label]) => pieces.push({ line: [[x, zero[1] - (y1 - y0) * 0.018], [x, zero[1] + (y1 - y0) * 0.018]], paint: { w: 2.2 }, name: tick(label) }, { hang: [x, Math.min(zero[1], zero[1])], label, side: "below", away: 5, z: 0.86, name: tick(label) }));
  p.ticks?.y?.forEach(([y, label]) => pieces.push({ line: [[zero[0] - (x1 - x0) * 0.012, y], [zero[0] + (x1 - x0) * 0.012, y]], paint: { w: 2.2 }, name: tick(label) }, { hang: [zero[0], y], label, side: "left", away: 5, z: 0.86, name: tick(label) }));
  p.levels?.forEach(({ y, label, name, tone = "purple", from = x0, to = x1 }) => {
    pieces.push({ line: [[from, y], [to, y]], tone, dash: true, label, name: name ?? label ?? "level" });
    said.push(`A horizontal line${label ? `, ${spoken(label)},` : ""} runs at ${num(y, 2)}.`);
  });
  p.curves.forEach(({ of, from = x0, to = x1, label, dash }, i) => {
    pieces.push({ curve: of, from, to, label, dash, tone: toneOf(i), name: nameOf(i), cut: true });
    said.push(`The ${p.curves.length === 1 ? "curve" : label ? `curve ${spoken(label)}` : called(i)} ${shape(i)}.`);
    if (!spread(from, to, 41).some((x) => f(i)(x) >= y0 && f(i)(x) <= y1)) problems.push(`the curve "${of}" lies outside the graph`);
  });
  if (p.slope) {
    const { at, run, on, labels = ["", ""], label } = p.slope;
    const [a, b] = [place(at, on), place(at + run, on)];
    const steep = (b[1] - a[1]) / (b[0] - a[0]);
    const line = (x: number): V => [x, a[1] + steep * (x - a[0])];
    const more = (x1 - x0) * 0.16;
    const seen = clip([map(line(Math.min(a[0], b[0]) - more)), map(line(Math.max(a[0], b[0]) + more))], [0, 0, W, H])[0] ?? [map(a), map(b)];
    pieces.push(
      { line: seen.map(back), name: "slope", label, tone: "ink", paint: { w: 2.6 }, free: true },
      { line: [a, [b[0], a[1]]], name: "run", label: labels[0], tone: "blue", weight: "thick", side: b[1] >= a[1] ? "below" : "above" }, { line: [[b[0], a[1]], b], name: "rise", label: labels[1], tone: "purple", weight: "thick", side: run > 0 ? "right" : "left" },
      { dot: a, name: "slope" }, { dot: b, name: "slope" },
    );
    said.push(`A small triangle shows its steepness at ${num(at, 2)}: ${num(run, 3)} to the ${run > 0 ? "right" : "left"}${labels[0] ? ` (${spoken(labels[0])})` : ""} it ${b[1] >= a[1] ? "rises" : "drops"} by ${num(Math.abs(b[1] - a[1]), 3)}${labels[1] ? ` (${spoken(labels[1])})` : ""}.`);
  }
  p.marks?.forEach(({ x, on, label, name, drop }) => {
    const at = place(x, on);
    const called = name ?? label ?? "mark";
    if (at[1] < y0 || at[1] > y1 || x < x0 || x > x1) problems.push(`the mark at ${x} lies outside the graph`);
    if (drop) {
      const [low, side] = drop;
      pieces.push({ line: [[x, zero[1]], at, [zero[0], at[1]]], ...CONSTRUCTION, name: called });
      if (low) pieces.push({ hang: [x, zero[1]], label: low, side: "below", away: 5, name: called });
      if (side) pieces.push({ hang: [zero[0], at[1]], label: side, side: "left", away: 5, name: called });
    }
    pieces.push({ dot: at, label, name: called, size: 1.25 });
    said.push(`A dot${label ? `, ${spoken(label)},` : ""} marks the place ${num(x, 2)}${drop?.[0] ? ` (${spoken(drop[0])})` : ""} with the value ${num(at[1], 2)}${drop?.[1] ? ` (${spoken(drop[1])})` : ""}.`);
  });
  if (p.ball) {
    const { x, on, moves } = p.ball;
    const [a, b] = [map(place(x - (x1 - x0) * 0.004, on)), map(place(x + (x1 - x0) * 0.004, on))];
    const u = unit(sub(b, a)), n = left(u), r = 0.34;
    const center = add(map(place(x, on)), n, r + 0.05);
    if (moves) pieces.push({ arrow: [center, add(center, u, moves === "right" ? 1.6 : -1.6)].map(back), tone: "ink", name: "ball", free: true });
    pieces.push({ line: spread(0, 360, 25).map((d) => back(add(center, polar(r, d)))), closed: true, weight: "none", paint: { fill: "orange.fill" }, name: "ball" });
    said.push(`A ball ${moves ? `rolls to the ${moves}` : "lies"} on it at ${num(x, 2)}.`);
  }
  return { pieces, problems, map, window: [0, 0, W, H], room: [0, 0, W, H], points: { zero }, words: said };
}

export function bars(p: Of<"bars">): Scene {
  const n = p.values.length, most = Math.max(...p.values, p.level?.at ?? 0, 1e-9);
  const step = W / n, wide = step * (n > 12 ? 0.86 : 0.64), H = 5;
  const labels = p.labels === true ? p.values.map((v) => num(v, 3)) : p.labels;
  const problems = [
    ...(p.values.some((v) => v < 0) ? ["a bar cannot be shorter than nothing"] : []),
    ...(p.names && p.names.length !== n ? [`there are ${n} bars but ${p.names.length} names`] : []),
    ...(p.tones && p.tones.length !== n ? [`there are ${n} bars but ${p.tones.length} colors`] : []),
    ...(labels ?? []).flatMap((label, i) => {
      const claim = claimOf(label);
      const value = claim && claim.unit === "%" ? claim.value / 100 : claim?.value;
      const real = p.values[i];
      return claim && value !== undefined && Math.abs(value - real) > 0.02 * Math.abs(real) + 0.006 && Math.abs(claim.value - real) > 0.02 * Math.abs(real) + 0.006 ? [`the bar with "${label}" is drawn for ${real}`] : [];
    }),
  ];
  const x = (i: number) => (i + 0.5) * step;
  return {
    problems, room: [0, 0, W, 1], points: Object.fromEntries(p.values.map((v, i) => [`top${i}`, [x(i), (v / most) * H] as V])),
    pieces: [
      ...p.values.map((v, i): Piece => ({ line: [[x(i) - wide / 2, 0], [x(i) - wide / 2, (v / most) * H], [x(i) + wide / 2, (v / most) * H], [x(i) + wide / 2, 0]], closed: true, weight: "none", paint: { fill: `${p.tones?.[i] ?? "blue"}.fill` }, name: `bar${i}` })),
      { line: [[0, 0], [W, 0]], paint: { w: 2.6 } },
      ...(labels ?? []).map((label, i): Piece => ({ hang: [x(i), (p.values[i] / most) * H], label, side: "above", away: 1, name: `bar${i}` })),
      ...(p.names ?? []).map((label, i): Piece => ({ hang: [x(i), 0], label, side: "below", away: 3, name: `bar${i}`, z: n > 6 ? 0.88 : 1 })),
      ...(p.level ? ([{ line: [[0, (p.level.at / most) * H], [W, (p.level.at / most) * H]], dash: true, tone: "orange", label: p.level.label, name: "level" }] as Piece[]) : []),
      ...(p.axis ? ([{ line: [[0, p.names ? -0.95 : 0], [W, p.names ? -0.95 : 0]], weight: "none", label: p.axis, side: "below", z: 0.92 }] as Piece[]) : []),
    ],
    words: [`${n} bars${p.axis ? ` (${spoken(p.axis)})` : ""}: ${p.values.map((v, i) => `${p.names?.[i] ? `${spoken(p.names[i])} ` : ""}${num(v, 3)}`).join(", ")}.${p.level ? ` A dashed line at ${num(p.level.at, 3)} is marked ${spoken(p.level.label)}.` : ""}`],
  };
}

export function dots(p: Of<"dots">): Scene {
  const { one, shown } = named(p, { dots: "", chance: "" }, p.across && !p.cloud ? ["dots", "chance"] : ["dots"]);
  const problems = p.count > 600 ? ["more than 600 dots only make a gray field"] : [];
  const roll = dice(17), places: V[] = [];
  let f: (x: number) => number = () => 1;
  try {
    if (p.across) f = formulaOf(p.across);
  } catch (error) {
    problems.push((error as Error).message);
  }
  const X = 4.6, H = 2.7;
  const heights = spread(-3, 3, 121).map((x) => Math.max(0, f(x)));
  const most = Math.max(...heights, 1e-9);
  // Each dot is thrown until a second throw says that it may stay.
  for (let tries = 0; places.length < Math.min(p.count, 600) && tries < 60_000; tries++) {
    if (p.cloud) {
      const far = 0.85 * Math.sqrt(-2 * Math.log(1 - 0.995 * roll()));
      places.push(polar(far, 360 * roll()));
    } else {
      const x = 6 * roll() - 3;
      if (roll() * most <= f(x)) places.push([(x / 3) * X, H * (2 * roll() - 1)]);
    }
  }
  const curve = heights.map((h, i): V => [((i / 60 - 1) * X), -H - 2.1 + (1.6 * h) / most]);
  return {
    problems, points: { middle: [0, 0] }, pieces: [
      ...(p.cloud ? [] : ([{ line: [[-X - 0.2, -H - 0.15], [X + 0.2, -H - 0.15], [X + 0.2, H + 0.15], [-X - 0.2, H + 0.15]], closed: true, weight: "none", paint: { fill: "quiet.soft" }, name: "screen" }] as Piece[])),
      { specks: places, tone: "orange", name: "dots" }, ...(p.cloud ? ([{ dot: [0, 0], tone: "ink", size: 1.1, name: "middle" }] as Piece[]) : []), ...one("dots", { hang: p.cloud ? [0, -2.6] : [0, H + 0.15], side: p.cloud ? "below" : "above", away: 3 }),
      ...(shown("chance") ? ([{ line: [[-X, -H - 2.1], ...curve, [X, -H - 2.1]], closed: true, weight: "none", paint: { fill: "blue.soft" }, name: "chance" }, ...one("chance", { line: curve, tone: "blue", paint: { w: 3.6 } })] as Piece[]) : []),
    ],
    words: [p.cloud ? `A cloud of ${places.length} dots around one point. Each dot is a place where something was found. They lie close together near the middle and grow rare farther out.` : `${places.length} dots on a screen, each one a single hit.${p.across ? ` They are crowded where a hit is likely and rare elsewhere${shown("chance") ? ", as the curve below shows" : ""}.` : " They fall everywhere with the same chance."}`],
  };
}

export function coins(p: Of<"coins">): Scene {
  const longest = Math.max(...p.rows.map((row) => row.length));
  const pieces = p.rows.flatMap((row, i): Piece[] => [
    ...[...row].map((side, k): Piece => ({ circle: [k * 1.1, -i * 1.15], r: 0.48, weight: "none", paint: { fill: side === "H" ? "gold.fill" : "quiet.fill" }, label: side, side: "in", name: `row${i}`, plain: true })),
    ...(p.notes?.[i] ? ([{ hang: [(longest - 1) * 1.1 + 0.48, -i * 1.15], label: p.notes[i], side: "right", away: 6, name: `row${i}` }] as Piece[]) : []),
  ]);
  return {
    pieces, problems: p.rows.some((row) => /[^HT]/.test(row)) ? ["a coin shows H or T"] : [],
    words: [`${p.rows.length} row${p.rows.length > 1 ? "s" : ""} of coins, H for heads and T for tails: ${p.rows.map((row, i) => `${[...row].join(" ")}${p.notes?.[i] ? ` (${spoken(p.notes[i])})` : ""}`).join("; ")}.`],
  };
}

export function walk(p: Of<"walk">): Scene {
  const { one, label } = named(p, { walk: "", start: "start", end: "" });
  const places = p.steps.reduce<number[]>((all, step) => [...all, all.at(-1)! + step], [0]);
  const down = Math.min(0.62, 5 / p.steps.length);
  const at = (i: number): V => [places[i] * 0.9, -i * down];
  const last = places.length - 1;
  const most = Math.max(2, ...places.map(Math.abs));
  return {
    points: { start: at(0), end: at(last) }, problems: p.steps.some((s) => Math.abs(s) !== 1) ? ["a step is 1 or −1"] : [],
    pieces: [
      { line: [[-most * 0.9 - 0.4, 0.55], [most * 0.9 + 0.4, 0.55]], paint: { w: 2.2 }, tone: "quiet" }, ...range(2 * most + 1).map((i): Piece => ({ line: [[(i - most) * 0.9, 0.44], [(i - most) * 0.9, 0.66]], paint: { w: 2.2 }, tone: "quiet" })),
      { line: [[0, 0.55], [0, at(last)[1]]], ...CONSTRUCTION },
      ...one("walk", { line: places.map((_, i) => at(i)), tone: "blue" }), ...places.map((_, i): Piece => ({ dot: at(i), size: 0.7, tone: "blue", name: "walk" })),
      ...one("start", { dot: at(0), size: 1.4 }), { dot: at(last), size: 1.7, tone: "orange", name: "end" },
      ...(places[last] !== 0 ? ([{ line: [[0, at(last)[1]], at(last)], tone: "orange", name: "end", label: label("end") || num(Math.abs(places[last])), side: "below", free: true }] as Piece[]) : []),
    ],
    words: [`A walk of ${p.steps.length} steps, each one to the right or to the left: ${p.steps.map((s) => (s > 0 ? "right" : "left")).join(", ")}. It ends ${places[last] === 0 ? "where it began" : `${Math.abs(places[last])} step${Math.abs(places[last]) > 1 ? "s" : ""} to the ${places[last] > 0 ? "right" : "left"} of the start`}.`],
  };
}

/** Light as a wave with a tip. */
const photon = (from: V, to: V, label: string, name: string): Piece => ({ wave: [from, to], tip: true, tone: "gold", label, name });

export function levels(p: Of<"levels">): Scene {
  const all = p.levels.map(({ energy }) => energy);
  const [low, high] = [Math.min(...all), Math.max(...all)];
  const H = 5.4, y = (energy: number) => (high === low ? 0 : ((energy - low) / (high - low)) * H);
  const columns = Math.max(1, ...p.levels.map(({ column = 0 }) => column + 1), p.columns?.length ?? 0);
  const wide = columns > 1 ? 2.3 : 3.4, step = wide + 1.5;
  const x = (column = 0) => column * step;
  const problems: string[] = [];
  const nameOf = (i: number) => p.levels[i].name ?? p.levels[i].label ?? `level${i}`;
  const jumps = p.jumps ?? [];
  const pieces: Piece[] = p.levels.flatMap(({ energy, label, holds = 0, column }, i): Piece[] => [
    { line: [[x(column), y(energy)], [x(column) + wide, y(energy)]], weight: "thick", name: nameOf(i) },
    ...(label ? ([{ hang: [x(column) + wide, y(energy)], label, side: "right", away: 4, name: nameOf(i) }] as Piece[]) : []),
    ...range(holds).map((k): Piece => ({ arrow: [[x(column) + wide * (holds > 1 ? 0.4 + 0.2 * k : 0.5), y(energy) + (k ? 0.46 : -0.42)], [x(column) + wide * (holds > 1 ? 0.4 + 0.2 * k : 0.5), y(energy) + (k ? -0.42 : 0.46)]], tone: "blue", name: nameOf(i) })),
  ]);
  p.joins?.forEach(([a, b]) => {
    const [from, to] = [p.levels[a], p.levels[b]].sort((s, t) => (s.column ?? 0) - (t.column ?? 0));
    pieces.push({ line: [[x(from.column) + wide, y(from.energy)], [x(to.column), y(to.energy)]], ...CONSTRUCTION, name: "joins" });
  });
  jumps.forEach(({ from, to, label, light }, i) => {
    const [a, b] = [p.levels[from], p.levels[to]];
    if (!a || !b || a.energy === b.energy) return void problems.push(`jump ${i} needs two different levels`);
    const at = x(a.column) + (wide * (i + 1)) / (jumps.length + 1) + (light && jumps.length === 1 ? wide * 0.12 : 0);
    pieces.push({ arrow: [[at, y(a.energy)], [at, y(b.energy)]], tone: "orange", label, name: `jump${i}`, free: true });
    if (light !== undefined) {
      const middle = (y(a.energy) + y(b.energy)) / 2;
      const up = b.energy > a.energy;
      pieces.push(up ? photon([x(0) - 2.9, middle], [at - 0.25, middle], light, `jump${i}`) : photon([at + 0.25, middle], [x(columns - 1) + wide + 2.4, middle], light, `jump${i}`));
    }
  });
  p.columns?.forEach((name, i) => pieces.push({ hang: [x(i) + wide / 2, 0], label: name, side: "below", away: 21, z: 0.92 }));
  const said = [...p.levels.keys()].sort((a, b) => p.levels[b].energy - p.levels[a].energy).map((i) => `${p.levels[i].label ? spoken(p.levels[i].label!) : "one"} at ${num(p.levels[i].energy, 2)}${p.levels[i].holds ? ` with ${p.levels[i].holds} electron${p.levels[i].holds! > 1 ? "s" : ""}` : ""}${p.columns ? ` (${spoken(p.columns[p.levels[i].column ?? 0])})` : ""}`);
  return {
    pieces, problems, points: Object.fromEntries(p.levels.flatMap(({ energy, column }, i): [string, Spot][] => [[`l${i}`, [x(column), y(energy)]], [`r${i}`, [x(column) + wide, y(energy)]]])),
    words: [
      `Levels of energy, drawn as rungs, from the top: ${said.join(", ")}.`,
      ...jumps.map(({ from, to, light }) => `An arrow leads ${p.levels[to]?.energy > p.levels[from]?.energy ? "up" : "down"} from ${spoken(p.levels[from]?.label ?? "one level")} to ${spoken(p.levels[to]?.label ?? "another")}${light !== undefined ? `, and light${light ? ` (${spoken(light)})` : ""} ${p.levels[to]?.energy > p.levels[from]?.energy ? "is taken in" : "goes out"}` : ""}.`),
    ],
  };
}

export function bands(p: Of<"bands">): Scene {
  const { one, label } = named(p, { gap: "gap", jump: "", level: "" }, ["gap"]);
  const [low, high] = [Math.min(...p.bands.map(({ from }) => from)), Math.max(...p.bands.map(({ to }) => to))];
  const y = (e: number) => ((e - low) / (high - low)) * 5.4, wide = 4.4;
  const sorted = [...p.bands].sort((a, b) => a.from - b.from);
  const problems = sorted.some((band, i) => i > 0 && band.from < sorted[i - 1].to) ? ["two bands lie on each other"] : [];
  const gap = sorted.length > 1 ? [sorted.at(-2)!.to, sorted.at(-1)!.from] : null;
  return {
    problems, points: gap ? { below: [wide / 2, y(gap[0])], above: [wide / 2, y(gap[1])] } : {},
    pieces: [
      ...sorted.flatMap(({ from, to, label: text, full = 0 }, i): Piece[] => {
        const name = text ?? `band${i}`;
        const area = (a: number, b: number, fill: string): Piece => ({ line: [[0, y(a)], [wide, y(a)], [wide, y(b)], [0, y(b)]], closed: true, weight: "none", paint: { fill }, name });
        return [area(from, to, "blue.soft"), ...(full > 0 ? [area(from, from + (to - from) * full, "blue.fill")] : []), { line: [[0, y(from)], [wide, y(from)], [wide, y(to)], [0, y(to)]], closed: true, tone: "blue", paint: { w: 2.6 }, name }, ...(text ? ([{ hang: [wide, y((from + to) / 2)], label: text, side: "right", away: 8, name }] as Piece[]) : [])];
      }),
      ...(gap ? one("gap", { span: [[-0.6, y(gap[0])], [-0.6, y(gap[1])]], side: "left", tone: "purple" }) : []),
      ...(gap && p.level !== undefined ? ([{ line: [[0.4, y(p.level)], [wide - 0.4, y(p.level)]], dash: true, tone: "orange", name: "level", label: label("level") }] as Piece[]) : []),
      ...(gap && p.jump ? ([{ arrow: [[wide * 0.72, y(gap[0]) - 0.3], [wide * 0.72, y(gap[1]) + 0.35]], tone: "orange", name: "jump", label: label("jump"), free: true }, { circle: [wide * 0.72, y(gap[0]) - 0.45], r: 0.2, tone: "orange", paint: { fill: "board", w: 2.6 }, name: "jump" }, { dot: [wide * 0.72, y(gap[1]) + 0.55], tone: "orange", size: 1.5, name: "jump" }] as Piece[]) : []),
    ],
    words: [`Bands of energy, from the bottom: ${sorted.map(({ from, to, label: text, full = 0 }) => `${text ? spoken(text) : "one"} from ${num(from, 2)} to ${num(to, 2)}, ${full >= 1 ? "full" : full <= 0 ? "empty" : `filled to ${num(full, 2)}`}`).join("; ")}.${gap ? ` Between the last two there is a gap of ${num(gap[1] - gap[0], 2)}.` : ""}${p.jump ? " One electron jumps across the gap and leaves an empty place behind." : ""}`],
  };
}

export function barrier(p: Of<"barrier">): Scene {
  const { one, label } = named(p, { wall: "", energy: "E", wave: "", after: "", width: "" }, ["wall", "energy", "wave", "after"]);
  const E = clamp(p.energy, 0.02, 0.98), k = Math.PI, fade = k * Math.sqrt((1 - E) / E);
  const wide = clamp((p.wide ?? 0.5) * 2, 0.3, 3.2), a = 4, b = a + wide, end = b + 4;
  const H = 4.2, y = E * H, big = 0.85;
  const lag = Math.atan(fade / k), c0 = big * Math.cos(lag), c1 = c0 * Math.exp(-fade * wide);
  const wave = (x: number) => (x < a ? big * Math.cos(k * (x - a) + lag) : x < b ? c0 * Math.exp(-fade * (x - a)) : (c1 / Math.cos(lag)) * Math.cos(k * (x - b) + lag));
  const left = c1 / c0;
  return {
    problems: p.energy <= 0 || p.energy >= 1 ? ["the energy must be a part of the wall's height, between 0 and 1"] : [], points: { front: [a, y], back: [b, y] },
    pieces: [
      ...one("wall", { line: [[a, 0], [a, H], [b, H], [b, 0]], closed: true, weight: "none", paint: { fill: "quiet.soft" }, side: "above" }), { line: [[0, 0], [a, 0], [a, H], [b, H], [b, 0], [end, 0]], paint: { w: 3.4 }, name: "wall" },
      ...one("energy", { line: [[0, y], [end, y]], dash: true, tone: "purple" }, { label: "" }), ...(label("energy") ? ([{ hang: [end, y], label: label("energy"), side: "right", away: 6, tone: "purple", name: "energy" }] as Piece[]) : []),
      ...one("wave", { line: spread(0, b, 90).map((x): V => [x, y + wave(x)]), tone: "orange", paint: { w: 4 } }), ...one("after", { line: spread(b, end, 50).map((x): V => [x, y + wave(x)]), tone: "orange", paint: { w: 4 } }),
      ...one("width", { span: [[a, 0], [b, 0]], away: -16, side: "below" }),
    ],
    words: [`A wave comes from the left to a wall. Its energy is only ${num(p.energy, 2)} of the wall's height. Inside the wall the wave does not swing but fades away, and behind it a smaller wave goes on, ${num(left, 3)} times as high.`],
  };
}

export function sorters(p: Of<"sorters">): Scene {
  const wide = 2.7, gap = 1.25, step = wide + gap;
  const problems: string[] = [];
  const pieces: Piece[] = [], end = p.machines.length * step - gap;
  pieces.push({ line: [[-1.3, 0], [0, 0]], tone: "orange", weight: "thick", name: "beam" });
  const passes = (i: number) => p.machines.slice(0, i + 1).every(({ open, ways }) => !open || open.length > 0 && open.every((way) => ways.includes(way)));
  p.machines.forEach(({ label, ways, open, tilt }, i) => {
    const x = i * step, H = 2, name = `machine${i}`;
    if (open?.some((way) => !ways.includes(way))) problems.push(`"${open.join(", ")}" is not a way through ${label}`);
    pieces.push({ line: [[x, -H], [x + wide, -H], [x + wide, H], [x, H]], closed: true, paint: { fill: "blue.soft", w: 3 }, tone: "blue", name }, { hang: [x + wide / 2, H], label: label, side: "above", away: 4, name });
    if (tilt) pieces.push({ arrow: [add([x + wide / 2, -H - 0.75], polar(-0.55, 90 - tilt)), add([x + wide / 2, -H - 0.75], polar(0.55, 90 - tilt))], tone: "purple", name, label: `${tilt}°`, side: "right", free: true });
    ways.forEach((way, k) => {
      const y = ways.length === 1 ? 0 : 1.16 - (2.32 * k) / (ways.length - 1);
      const free = !open || open.includes(way);
      const line: V[] = [[x, 0], [x + 0.72, y], [x + wide - 0.72, y], [x + wide, 0]];
      pieces.push(free ? { line, tone: "orange", name, paint: { w: 3.4 } } : { line: [...line.slice(0, 1), line[1], [x + wide * 0.62, y]], tone: "quiet", name, paint: { w: 2.6 } });
      if (!free) pieces.push({ line: [[x + wide * 0.62, y - 0.34], [x + wide * 0.62, y + 0.34]], weight: "thick", paint: { w: 7 }, name });
      pieces.push({ hang: [x + wide * 0.4, y], label: way, side: "above", away: 3, z: 0.86, name });
    });
    if (i < p.machines.length - 1 || p.end !== undefined) pieces.push(passes(i) ? { line: [[x + wide, 0], [x + wide + gap, 0]], tone: "orange", weight: "thick", name: "beam" } : { line: [[x + wide, 0], [x + wide + gap, 0]], tone: "quiet", dash: true, name: "beam" });
  });
  if (p.end !== undefined) pieces.push({ thing: "detector", at: [end + gap, 0], size: 1.25, name: "end", label: p.end, side: "below" });
  return {
    pieces, problems, high: 240,
    words: [`A beam goes through ${p.machines.length} sorting machine${p.machines.length > 1 ? "s" : ""}. ${p.machines.map(({ label, ways, open, tilt }, i) => `Machine ${i + 1}, ${spoken(label)}${tilt ? `, tilted by ${num(tilt)} degrees` : ""}, splits it into ${list(ways.map(spoken))}${open ? ` and lets only ${list(open.map(spoken))} through` : ", all open, and joins them again"}.`).join(" ")}${p.end ? ` At the end stands a counter, ${spoken(p.end)}.` : ""}`],
  };
}

export function states(p: Of<"states">): Scene {
  const { one, label, shown } = named(p, { first: "1", second: "2", link: "", back: "" }, ["first", "second", "link", "back"]);
  const wide = 3, tall = 2.6, gap = 3;
  const box = (x: number, name: "first" | "second"): Piece[] => {
    const r = 0.5;
    const corners = ([[x + wide - r, tall / 2 - r, 0], [x + r, tall / 2 - r, 90], [x + r, r - tall / 2, 180], [x + wide - r, r - tall / 2, 270]] as const).flatMap(([cx, cy, from]) => oval([cx, cy], r, r, from, from + 90));
    return [{ line: corners, closed: true, paint: { fill: name === "first" ? "blue.fill" : "gold.fill" }, weight: "none", name }];
  };
  const x2 = wide + gap;
  return {
    pieces: [
      ...box(0, "first"), ...box(x2, "second"),
      ...(["first", "second"] as const).map((name, i): Piece => ({ text: label(name), at: [(i ? x2 : 0) + wide / 2, p.arrows ? 0.72 : 0], name, labelAt: [[(i ? x2 : 0) + wide / 2, p.arrows ? 0.72 : 0]] })),
      ...(p.arrows ?? []).map((angle, i): Piece => ({ arrow: [add([(i ? x2 : 0) + wide / 2, -0.4], polar(-0.68, angle)), add([(i ? x2 : 0) + wide / 2, -0.4], polar(0.68, angle))], paint: { line: "dark" }, name: i ? "second" : "first" })),
      ...one("link", { arrow: oval([wide + gap / 2, 0.45], gap / 2 - 0.2, 0.75, 180, 0), tone: "orange", side: "above" }),
      ...(shown("back") ? ([{ arrow: oval([wide + gap / 2, -0.45], gap / 2 - 0.2, 0.75, 0, -180), tone: "purple", label: label("back"), name: "back", side: "below" }] as Piece[]) : []),
    ],
    words: [`Two boxes stand for two states, ${spoken(label("first"))} and ${spoken(label("second"))}. An arrow${label("link") ? `, ${spoken(label("link"))},` : ""} leads from the first to the second${shown("back") ? `, and another${label("back") ? `, ${spoken(label("back"))},` : ""} leads back` : ""}.`],
  };
}

export function spacetime(p: Of<"spacetime">): Scene {
  const S = p.size ?? 4, k = 5 / S;
  const { label, shown } = named(p, { x: "x", t: "t", x2: "x′", t2: "t′", light: "light" });
  const v = p.speed;
  const problems = v !== undefined && Math.abs(v) >= 1 ? ["nothing moves as fast as light, so the speed must be below 1"] : [];
  const past = p.cone || p.events?.some(({ t }) => t < 0) || p.paths?.some(({ through }) => through.some(([, t]) => t < 0));
  const west = p.cone || p.events?.some(({ x }) => x < 0) || p.paths?.some(({ through }) => through.some(([x]) => x < 0));
  const [left0, low] = [west ? -S : -S * 0.06, past ? -S : -S * 0.06];
  const to = ([x, t]: readonly [number, number]): V => [x * k, t * k];
  const pieces: Piece[] = [];
  if (p.cone) pieces.push({ line: [[0, 0], [S, S], [-S, S]].map((q) => to(q as V)), closed: true, weight: "none", paint: { fill: "gold.soft" }, name: "future" }, { line: [[0, 0], [S, -S], [-S, -S]].map((q) => to(q as V)), closed: true, weight: "none", paint: { fill: "blue.soft" }, name: "past" });
  pieces.push({ arrow: [to([left0, 0]), to([S * 1.06, 0])], weight: "thin", paint: { w: 2.4 }, name: "x" }, { hang: to([S * 1.06, 0]), label: label("x"), side: "right", name: "x" }, { arrow: [to([0, low]), to([0, S * 1.06])], weight: "thin", paint: { w: 2.4 }, name: "t" }, { hang: to([0, S * 1.06]), label: label("t"), side: "above", name: "t" });
  if (shown("light")) {
    pieces.push({ line: [to([past && west ? -S : 0, past && west ? -S : 0]), to([S, S])], tone: "gold", dash: true, name: "light" }, { hang: to([S, S]), label: label("light"), tone: "gold", side: "right", away: 2, name: "light" });
    if (west) pieces.push({ line: [to([past ? S : 0, past ? -S : 0]), to([-S, S])], tone: "gold", dash: true, name: "light" });
  }
  const said = [`A map with place to the right and time upward. Light runs along the slanted line at 45 degrees.`];
  if (v !== undefined) {
    const reach = S / Math.max(1, Math.abs(v)) * 0.98;
    pieces.push({ arrow: [[0, 0], to([v * reach, reach])], tone: "purple", name: "t2", weight: "thin", paint: { w: 3 } }, { hang: to([v * reach, reach]), label: label("t2"), side: "above", tone: "purple", name: "t2" }, { arrow: [[0, 0], to([reach, v * reach])], tone: "purple", name: "x2", weight: "thin", paint: { w: 3 } }, { hang: to([reach, v * reach]), label: label("x2"), side: "right", tone: "purple", name: "x2" });
    said.push(`For someone who moves at ${num(v, 2)} of the speed of light the two axes lean toward the light line, each by the same angle.`);
  }
  p.paths?.forEach(({ through, label: text, tone }, i) => {
    if (through.some(([x, t], j) => j > 0 && Math.abs(x - through[j - 1][0]) > Math.abs(t - through[j - 1][1]) + 1e-9)) problems.push(`the path "${text ?? i}" is faster than light`);
    pieces.push({ line: through.map(to), tone: tone ?? TONES[i % TONES.length], label: text, name: text ?? `path${i}`, free: true, paint: { w: 4 } });
    said.push(`A path${text ? `, ${spoken(text)},` : ""} leads through ${list(through.map(([x, t]) => `place ${num(x, 2)} at time ${num(t, 2)}`))}.`);
  });
  p.events?.forEach(({ x, t, label: text, read }, i) => {
    const at: V = [x, t];
    if (read && v !== undefined) {
      const root = 1 - v * v;
      const [x2, t2] = [(x - v * t) / root, (t - v * x) / root];
      pieces.push({ line: [to([v * t2, t2]), to(at), to([x2, v * x2])], ...CONSTRUCTION, tone: "purple", name: text ?? `event${i}` });
    } else if (read) pieces.push({ line: [to([0, t]), to(at), to([x, 0])], ...CONSTRUCTION, name: text ?? `event${i}` });
    pieces.push({ dot: to(at), size: 1.4, label: text, name: text ?? `event${i}` });
    said.push(`The event${text ? ` ${spoken(text)}` : ""} is at place ${num(x, 2)} and time ${num(t, 2)}${v !== undefined ? `. In the slanted axes it is at place ${num((x - v * t) / Math.sqrt(1 - v * v), 2)} and time ${num((t - v * x) / Math.sqrt(1 - v * v), 2)}` : ""}.`);
  });
  return { pieces, problems, words: said, points: Object.fromEntries((p.events ?? []).flatMap(({ x, t, label: text }): [string, V][] => (text ? [[text.replace(/\s/g, "_"), to([x, t])]] : []))) };
}

export function lightclock(p: Of<"lightclock">): Scene {
  const { one, label } = named(p, { up: "c t₀", slanted: "c t", along: "v t", rest: "" });
  const v = clamp(p.speed, 0.05, 0.92), h = 3, run = (v / Math.sqrt(1 - v * v)) * h;
  const wide = 1.1, start = 2.9;
  const clock = (x: number, faint = false): Piece[] => [0, h].map((y): Piece => ({ line: [[x - wide / 2, y], [x + wide / 2, y]], weight: "thick", paint: { w: 8, line: faint ? "quiet.fill" : "blue.fill" }, name: "clocks" }));
  const [a, b, c]: V[] = [[start, 0], [start + run, h], [start + 2 * run, 0]];
  return {
    problems: p.speed <= 0 || p.speed >= 0.95 ? ["the speed must be between 0 and 0.95 of the speed of light"] : [], points: { a, b, c, foot: [b[0], 0] },
    pieces: [
      ...clock(0), ...clock(a[0]), ...clock(b[0]), ...clock(c[0]),
      ...one("rest", { arrow: [[-0.18, 0.12], [-0.18, h - 0.12]], tone: "gold" }), { arrow: [[0.18, h - 0.12], [0.18, 0.12]], tone: "gold", name: "rest" },
      ...one("along", { arrow: [a, [b[0], 0]], tone: "purple" }), ...one("up", { line: [[b[0], 0], b], tone: "ink", dash: true }),
      ...one("slanted", { arrow: [a, b], tone: "gold" }), { arrow: [b, c], tone: "gold", name: "slanted" },
    ],
    words: [`Two light clocks: light runs up and down between two mirrors. On the left the clock rests and the way is straight up. On the right it flies past at ${num(p.speed, 2)} of the speed of light, drawn at three moments. There the light runs on a slant. The slanted way${label("slanted") ? ` ${spoken(label("slanted"))}` : ""}, the way of the clock${label("along") ? ` ${spoken(label("along"))}` : ""} and the height${label("up") ? ` ${spoken(label("up"))}` : ""} make a right-angled triangle, and the slanted way is ${num(1 / Math.sqrt(1 - v * v), 2)} times the height.`],
  };
}

export function chain(p: Of<"chain">): Scene {
  const n = p.steps.length;
  const problems: string[] = [];
  const longest = Math.max(...p.steps.flatMap((step) => step.split("\n").map((line) => line.length)));
  const pieces: Piece[] = [];
  const tones = ["blue.fill", "gold.fill", "green.fill", "purple.fill", "pink.fill", "orange.fill"];
  const card = ([x, y]: V, w: number, h: number, i: number) => {
    const r = Math.min(0.34, h / 2);
    const corners = ([[x + w / 2 - r, y + h / 2 - r, 0], [x - w / 2 + r, y + h / 2 - r, 90], [x - w / 2 + r, y - h / 2 + r, 180], [x + w / 2 - r, y - h / 2 + r, 270]] as const).flatMap(([cx, cy, from]) => oval([cx, cy], r, r, from, from + 90));
    pieces.push({ line: corners, closed: true, weight: "none", paint: { fill: tones[i % tones.length] }, name: `step${i}` }, { text: p.steps[i], at: [x, y], name: `step${i}`, z: 0.98 });
  };
  const said = `${p.cycle ? "A circle" : "A chain"} of ${n} steps: ${p.steps.map((step, i) => `${spoken(step)}${p.because?.[i] ? ` (then: ${spoken(p.because[i])})` : ""}`).join("; ")}.${p.cycle ? " The last one leads back to the first." : ""}`;
  if (!p.cycle) {
    if (longest > 40) problems.push("a step is too long for its box: cut the line in two");
    let y = 0;
    p.steps.forEach((step, i) => {
      const h = 0.62 + 0.62 * step.split("\n").length;
      card([W / 2, y - h / 2], W, h, i);
      if (i < n - 1) {
        const [from, to] = [y - h - 0.1, y - h - 0.98];
        pieces.push({ arrow: [[W * 0.18, from], [W * 0.18, to]], name: `step${i + 1}`, ...(p.because?.[i] && { label: p.because[i], side: "right" as const }) });
      }
      y -= h + 1.08;
    });
    return { pieces, problems, words: [said], high: 380, room: [0, y + 1.08, W, 0] };
  }
  if (longest > 17) problems.push("a step of a circle has room for 17 letters in each line");
  if (n < 3 || n > 5) problems.push("a circle has 3, 4 or 5 steps");
  const [rx, ry] = [3.05, n === 3 ? 2.2 : 2.55];
  const at = range(n).map((i): V => [rx * Math.cos((90 - (360 * i) / n) * RAD), ry * Math.sin((90 - (360 * i) / n) * RAD)]);
  const rows = p.steps.map((step) => step.split("\n").length);
  const w = Math.max(2.2, 0.55 + longest * 0.245);
  // Arrows run from edge to edge of the cards.
  const edge = (i: number, toward: V): V => {
    const d = sub(toward, at[i]), h = 0.62 + 0.6 * rows[i];
    const t = Math.min((w / 2 + 0.16) / Math.max(1e-9, Math.abs(d[0])), (h / 2 + 0.16) / Math.max(1e-9, Math.abs(d[1])));
    return add(at[i], d, t);
  };
  at.forEach((spot, i) => {
    const next = at[(i + 1) % n];
    const mid = mul(add(spot, next), 0.5), out = add(mid, unit(mid), 0.34 * dist(spot, next) * 0.5);
    const line = [edge(i, out), out, edge((i + 1) % n, out)];
    pieces.push({ arrow: spread(0, 1, 14).map((t): V => add(add(mul(line[0], (1 - t) ** 2), line[1], 2 * t * (1 - t)), line[2], t * t)), name: `step${(i + 1) % n}`, ...(p.because?.[i] && { label: p.because[i] }) });
  });
  at.forEach((spot, i) => card(spot, w, 0.62 + 0.6 * rows[i], i));
  return { pieces, problems, words: [said], high: 330 };
}

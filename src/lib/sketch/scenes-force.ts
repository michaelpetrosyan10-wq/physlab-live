/** Arrows, forces, and things that hang, lean, roll and spin. */

import type { Of, Spot, Tone } from "@/lib/lessons/sketch";
import { add, angleOf, dist, dot, len, mul, polar, RAD, range, spread, sub, turn, wayOf, type V, type V3 } from "./geo";
import { claimOf, spoken } from "./label";
import type { Piece, Scene } from "./board";
import { THINGS } from "./things";

/** The parts of a scene by their names: with the author's label, or left out when only others are wanted. */
export function named<K extends string>(p: { labels?: Partial<Record<K, string>>; show?: K[] }, usual: Record<K, string>, first: readonly K[] = Object.keys(usual) as K[]) {
  const shown = (key: K) => (p.show ?? first).includes(key) || (!p.show && p.labels?.[key] !== undefined);
  const label = (key: K): string => p.labels?.[key] ?? usual[key];
  /** The part, if it is shown. */
  const one = (key: K, piece: Piece, more?: Partial<Piece>): Piece[] => (shown(key) ? [{ name: key, label: label(key), ...piece, ...more } as Piece] : []);
  /** " (r)" for the description. */
  const called = (key: K): string => (shown(key) && label(key) ? `, marked ${spoken(label(key))}` : "");
  return { shown, label, one, called };
}
/** What is wrong when a label tells another number than the one that is drawn. */
export const disagree = (label: string | undefined, value: number): string[] => {
  const claim = claimOf(label);
  return claim && Math.abs(claim.value - value) > 0.02 * Math.abs(value) + 1e-9 ? [`"${spoken(label!)}" is written, but ${Number(value.toPrecision(4))} is drawn`] : [];
};
export const num = (v: number, places = 1): string => String(Number(v.toFixed(places))).replace("-", "minus ");
export const list = (items: string[]): string => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`);
/** A piece of an ellipse that lies flat on the page. */
export const oval = (at: V, rx: number, ry: number, from: number, to: number): V[] => spread(from, to, Math.ceil(Math.abs(to - from) / 8) + 2).map((a) => add(at, [rx * Math.cos(a * RAD), ry * Math.sin(a * RAD)]));
export const CONSTRUCTION = { dash: true, tone: "quiet" } as const;

const MIXED: Tone[] = ["blue", "gold", "green", "purple", "pink"];
const reach = ({ to, size = 1, angle = 0 }: { to?: [number, number]; size?: number; angle?: number }): V => to ?? polar(size, angle);

export function arrows(p: Of<"arrows">): Scene {
  const pieces: Piece[] = [], problems: string[] = [], points: Record<string, Spot> = { start: [0, 0] };
  const specs = p.arrows ?? [];
  const names = specs.map(({ name, label }) => name ?? label);
  const ends: { from: V; to: V }[] = [];
  let at: V = [0, 0];
  specs.forEach((spec) => {
    const from: V = p.chain ? at : [0, 0];
    at = add(from, reach(spec));
    ends.push({ from, to: at });
  });
  const total = p.chain ? at : specs.reduce<V>((sum, spec) => add(sum, reach(spec)), [0, 0]);
  const far = Math.max(1, ...ends.flatMap(({ to }) => [Math.abs(to[0]), Math.abs(to[1])]));

  p.axes?.forEach(({ names: [x, y] = ["", ""], turn: by = 0, tone = "quiet" }, i) => {
    const [u, v] = [polar(1, by), polar(1, by + 90)];
    for (const [way, label, tip] of [[u, x, `x${i}`], [v, y, `y${i}`]] as const) {
      // Along a turned axis an arrow can reach farther than along the page.
      const l = Math.max(far, ...ends.map(({ to }) => dot(to, way))) * 1.18;
      points[tip] = mul(way, l);
      // The axes go back only where an arrow does.
      const back = Math.min(0, ...ends.map(({ to }) => dot(to, way))) * 1.15 - far * 0.08;
      pieces.push({ arrow: [mul(way, back), mul(way, l)], tone, weight: "thin", paint: { w: 2.2 }, name: `axes${i}` });
      if (label) pieces.push({ hang: mul(way, l), away: 2, label, tone, name: `axes${i}`, side: way === u ? "right" : "above" });
    }
  });
  const twoWays = specs.length > 1 && p.both;
  specs.forEach((spec, i) => {
    const { from, to } = ends[i];
    points[names[i]] = to;
    if (twoWays && p.chain) pieces.push({ line: [[0, 0], sub(to, from)], dash: true, tone: spec.tone ?? MIXED[i % 5], name: names[i] }, { line: [sub(to, from), total], ...CONSTRUCTION, ...(specs.length === 2 && { tone: specs[1 - i].tone ?? MIXED[1 - i], name: names[1] }) });
    pieces.push({ arrow: [from, to], label: spec.label, name: names[i], tone: spec.tone ?? (p.sum || p.split || specs.length > 1 ? MIXED[i % 5] : "orange") });
  });
  const words = specs.map((spec) => {
    const way = reach(spec);
    return `arrow ${spoken(spec.label)}, ${num(len(way))} long, ${wayOf(way)}`;
  });
  const said = words.length ? [`${words.length > 1 ? "Arrows" : "An arrow"}${p.chain ? ", each one starting at the tip of the one before" : words.length > 1 ? " from one place" : ""}: ${words.join("; ")}.`] : [];
  if (p.sum !== undefined && !p.row) {
    if (len(total) < 0.03 * far) {
      said.push("They add up to nothing: the last tip is back at the start.");
      points.sum = [0, 0];
    } else {
      points.sum = total;
      if (!p.chain && specs.length === 2) for (const { to } of ends) pieces.push({ line: [to, total], ...CONSTRUCTION, name: "sum" });
      pieces.push({ arrow: [[0, 0], total], label: p.sum, name: "sum", tone: "orange", weight: "thick" });
      said.push(`Their sum${p.sum && p.sum !== "sum" ? `, ${spoken(p.sum)},` : ""} goes from the start to the last tip${p.sum.includes("?") ? ". How long is it?" : `: ${num(len(total))} long, ${wayOf(total)}.`}`);
    }
  }
  if (p.split) {
    const i = names.indexOf(p.split.of);
    if (i < 0) problems.push(`there is no arrow called "${p.split.of}" to split`);
    else {
      const axes = p.axes?.[p.split.axes ?? p.axes.length - 1];
      const { from, to } = ends[i];
      const way = sub(to, from);
      const [u, v] = [polar(1, axes?.turn ?? 0), polar(1, (axes?.turn ?? 0) + 90)];
      const [a, b] = [dot(way, u), dot(way, v)];
      const [along, across] = p.split.labels ?? ["", ""];
      const [endA, endB] = [add(from, u, a), add(from, v, b)];
      // Each dotted line belongs to the part it ends on, so it comes and goes with it.
      if (Math.abs(a) > 1e-6 && Math.abs(b) > 1e-6) pieces.push({ line: [endA, to], ...CONSTRUCTION, name: "along" }, { line: [to, endB], ...CONSTRUCTION, name: "across" });
      if (Math.abs(a) > 1e-6) pieces.push({ arrow: [from, endA], label: along, name: "along", tone: "blue" });
      if (Math.abs(b) > 1e-6) pieces.push({ arrow: [from, endB], label: across, name: "across", tone: "gold" });
      Object.assign(points, { along: endA, across: endB });
      // The arrow itself stays the main thing.
      for (const piece of pieces) if (piece.name === names[i]) piece.tone = specs[i].tone ?? "orange";
      said.push(`It is split into two parts at a right angle: ${num(a)}${along ? ` (${spoken(along)})` : ""} along the ${axes?.names?.[0] ? `${spoken(axes.names[0])} axis` : "first direction"} and ${num(b)}${across ? ` (${spoken(across)})` : ""} across it.`);
    }
  }
  p.between?.forEach(({ of: [a, b], label }) => {
    const find = (name: string): V | undefined => (name === "" ? polar(far, p.axes?.at(-1)?.turn ?? 0) : name === "sum" ? total : /^[xy]\d$/.test(name) ? (points[name] as V) : ends[names.indexOf(name)]?.to);
    const [pa, pb] = [find(a), find(b)];
    if (!pa || !pb) problems.push(`there is no arrow called "${pa ? b : a}" for the angle`);
    else {
      pieces.push({ angle: [pa, [0, 0], pb], label, name: "angle" });
      const open = Math.abs(((angleOf(pb) - angleOf(pa) + 540) % 360) - 180);
      said.push(`The angle ${spoken(label)} between ${a || "the axis"} and ${b || "the axis"} is ${num(open, 0)} degrees.`);
    }
  });
  if (p.axes?.length === 2) said.push(`A second pair of axes is turned by ${num((p.axes[1].turn ?? 0) - (p.axes[0].turn ?? 0), 0)} degrees.`);
  if (p.row) {
    const { count, turn: by, label } = p.row;
    const corners: V[] = [[0, 0]];
    for (const i of range(count)) corners.push(add(corners[i], polar(1, i * by)));
    corners.forEach((corner, i) => (points[`p${i}`] = corner));
    const end = corners[count];
    if (p.circle && by) {
      const out = 0.5 / Math.tan((by * RAD) / 2);
      const center: V = [0.5, out];
      points.center = center;
      pieces.push({ circle: center, r: dist(center, [0, 0]), ...CONSTRUCTION, name: "circle" }, { dot: center, name: "circle", tone: "quiet" });
    }
    for (const i of range(count)) pieces.push({ arrow: [corners[i], corners[i + 1]], name: `row, arrow${i}`, tone: "blue", ...(count > 9 && { weight: "thin" }), ...(i === 0 && label && { label }) });
    if (len(end) > 0.06) pieces.push({ arrow: [[0, 0], end], name: "sum", label: p.sum ?? "", tone: "orange", weight: "thick" });
    said.push(`${count} equal arrows laid tip to tail, each turned by ${num(by)} degrees from the one before. ${len(end) > 0.06 ? `From the first to the last tip it is ${num(len(end), 2)} times one arrow.` : "The chain closes, so the sum is nothing."}`);
    if (p.circle) said.push("All corners lie on one circle.");
  }
  return { pieces, points, words: said, problems };
}

export function crossed(p: Of<"cross">): Scene {
  const { one, label } = named(p, { a: "a", b: "b", c: "a × b", area: "", angle: "" }, ["a", "b", "c", "area"]);
  const [la, lb] = p.size ?? [2.4, 2];
  const open = p.angle ?? 60;
  const big = Math.max(la, lb);
  const a: V3 = [(la / big) * 2.6, 0, 0];
  const b: V3 = [...mul(polar(1, open), (lb / big) * 2.6), 0];
  const area = la * lb * Math.sin(open * RAD);
  const c: V3 = [0, 0, Math.max(0.6, (3.1 * area) / (big * big))];
  return {
    pieces: [
      ...one("area", { line: [[0, 0, 0], a, add3(a, b), b], closed: true, weight: "thin", paint: { fill: "gold.soft", w: 1.8 }, tone: "gold" }),
      { angle: [a, [0, 0, 0], c], name: "c", tone: "quiet" }, ...one("c", { arrow: [[0, 0, 0], c], tone: "orange", weight: "thick" }),
      ...one("a", { arrow: [[0, 0, 0], a], tone: "blue" }), ...one("b", { arrow: [[0, 0, 0], b], tone: "purple" }),
      { arc: [0, 0, 0], r: 0.95, from: 4, to: open - 6, tip: true, around: [0, 0, 1], label: label("angle"), name: "angle" },
      ...(p.hand ? ([{ thing: "hand", at: [-2.3, 0.75], size: 0.95, name: "hand" }] as Piece[]) : []),
    ],
    view: { turn: 20, lift: 34 }, points: { a, b, c },
    words: [`Two arrows, ${spoken(label("a"))} and ${spoken(label("b"))}, lie in one plane with an angle of ${open} degrees between them. The arrow ${spoken(label("c"))} stands straight up from that plane${p.hand ? ". A right hand beside it curls its fingers from the first to the second, and its thumb points up" : ""}.`],
  };
}
export const add3 = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];

export function hand(p: Of<"hand">): Scene {
  const { one, label } = named(p, { thumb: "along", fingers: "around" });
  const way = p.thumb ?? 90;
  const to = (v: V): V => turn(v, way - 90);
  // Behind the arrow, then the arrow, then in front of it.
  const ring = (from: number, end: number) => oval([-0.03, 2.35], 0.85, 0.27, from, end).map(to);
  const upright = Math.abs(Math.sin(way * RAD)) > 0.7;
  return {
    pieces: [
      ...one("fingers", { line: ring(0, 180), tone: "blue", weight: "thick", label: "" }),
      ...one("thumb", { line: [[-0.03, -0.85], [-0.03, -1.35]].map((v) => to(v as V)), tone: "orange", weight: "thick", label: "" }),
      { thing: "hand", at: [0, 0], size: 1.45, turn: way - 90, name: "hand" },
      ...one("thumb", { arrow: [[-0.03, 1.72], [-0.03, 3.5]].map((v) => to(v as V)), tone: "orange", weight: "thick", side: upright ? "right" : "above" }),
      ...one("fingers", { arrow: ring(180, 330), tone: "blue", weight: "thick", side: "above" }, upright ? { label: "" } : {}),
      // Beside the ring, so that a long word does not lie on its far side.
      ...(upright ? one("fingers", { hang: to([way > 0 ? 0.92 : -0.98, 2.35]), tone: "blue", side: "right" }) : []),
    ],
    words: [`A right hand. Its thumb points ${wayOf(polar(1, way))}, along the arrow ${spoken(label("thumb"))}. Its fingers curl the way the arrow ${spoken(label("fingers"))} goes around.`],
  };
}

export function forces(p: Of<"forces">): Scene {
  const thing = THINGS[p.on];
  const [mx, my] = thing.middle, [hx, hy] = thing.half;
  const middle: V = [mx, my];
  const problems: string[] = [];
  const largest = Math.max(...p.forces.map((f) => len(reach(f))));
  const k = 1.75 / largest;
  const starts: Record<string, V> = { top: [mx, my + hy], bottom: [mx, my - hy], left: [mx - hx, my], right: [mx + hx, my] };
  const total = p.forces.reduce<V>((sum, f) => add(sum, reach(f)), [0, 0]);
  const calm = len(total) < 0.03 * largest;
  if (p.balanced && !calm) problems.push(`the forces should cancel, but ${num(len(total), 2)} is left over, ${wayOf(total)}`);
  const pieces: Piece[] = [];
  const wide = Math.max(hx + 0.8, 1.6);
  // What stands, such as a person, stands on 0. Its middle and size are only round numbers.
  const foot = Math.min(0, my - hy);
  if (p.place === "floor") pieces.push({ ground: [[mx - wide, foot], [mx + wide, foot]] });
  if (p.place === "rope") {
    // Long enough for the pull that runs along it.
    const end = Math.max(my + hy + 1.1, ...p.forces.map((f) => my + reach(f)[1] * k + 0.45));
    pieces.push({ line: [[mx, my + hy], [mx, end]], name: "rope", paint: { w: 3 } }, { ground: [[mx + 1, end], [mx - 1, end]] });
  }
  if (p.place === "elevator") pieces.push({ line: [[mx - 1.1, foot - 0.03], [mx + 1.1, foot - 0.03], [mx + 1.1, my + hy + 0.75], [mx - 1.1, my + hy + 0.75]], closed: true, paint: { fill: "quiet.soft", w: 4 }, name: "cabin" }, { line: [[mx, my + hy + 0.75], [mx, my + hy + 1.35]], paint: { w: 4 }, name: "cable" });
  if (p.place === "water") pieces.push({ line: [[mx - wide, my + hy + 0.7], [mx + wide, my + hy + 0.7], [mx + wide, my - hy - 0.9], [mx - wide, my - hy - 0.9]], closed: true, weight: "none", paint: { fill: "blue.soft" } }, { line: [[mx - wide, my + hy + 0.7], [mx + wide, my + hy + 0.7]], tone: "blue" });
  pieces.push({ thing: p.on, at: [0, 0], label: p.name, name: "thing", ...(p.name && !["block", "crate"].includes(p.on) && { side: "left" as const }) });
  p.forces.forEach((force, i) => {
    const from = force.from ? starts[force.from] : middle;
    pieces.push({ arrow: [from, add(from, reach(force), k)], label: force.label, name: force.name ?? force.label, tone: force.tone ?? (["blue", "orange", "purple", "green", "pink"] as const)[i % 5] });
  });
  const beside: V = [mx + Math.max(hx, 1.1) + 1.5, my];
  if (p.sum !== undefined) {
    if (calm) pieces.push({ text: p.sum || "together 0", at: beside, name: "sum" });
    else pieces.push({ arrow: [beside, add(beside, total, k)], label: p.sum, name: "sum", tone: "orange", weight: "thick" });
  }
  if (p.moves) {
    const way = polar(0.7, p.moves.angle);
    // A level motion is shown above the thing, where no force has its label.
    const at: V = Math.abs(way[0]) > Math.abs(way[1]) ? [mx - Math.max(hx, 0.5) - 0.75, my + hy + 0.6] : [mx - Math.max(hx, 1.1) - 0.7, my];
    pieces.push({ arrow: [add(at, way, -0.6), add(at, way, 0.9)], label: p.moves.label, name: "moves", tone: "ink", dash: true, weight: "thin" });
  }
  const all = p.forces.map((f) => `${spoken(f.label || f.name || "a force")} ${wayOf(reach(f))}, ${num(len(reach(f)))} large`);
  return {
    pieces, problems, points: { middle, ...starts, beside },
    words: [
      `Forces on ${p.name ? spoken(p.name) : `a ${p.on.replace("-above", " seen from above")}`}${p.place ? { floor: " on a floor", rope: " that hangs on a rope", elevator: " in an elevator", water: " under water", air: " in the air" }[p.place] : ""}: ${all.join("; ")}.`,
      ...(p.sum !== undefined || p.balanced ? [calm ? "They cancel." : `Together they make ${num(len(total))}, ${wayOf(total)}.`] : []),
      ...(p.moves ? [`It moves ${wayOf(polar(1, p.moves.angle))}.`] : []),
    ],
  };
}

export function ramp(p: Of<"ramp">): Scene {
  const usual = { weight: "m g", down: "m g sin θ", into: "m g cos θ", push: "N", friction: "friction", angle: "θ", sum: "" };
  const { one, shown, label } = named(p, usual, p.friction === undefined ? ["weight", "down", "into", "angle"] : ["weight", "push", "friction", "angle"]);
  const problems = p.angle <= 0 || p.angle >= 75 ? ["the slope must be between 1 and 74 degrees"] : [];
  const [u, n] = [polar(1, p.angle), polar(1, p.angle + 90)];
  const L = 6, W = 2.7;
  const [foot, top]: V[] = [[0, 0], mul(u, L)];
  const thing = p.thing ?? "block";
  const round = thing === "ball";
  const stand = mul(u, L * 0.56);
  const middle = add(stand, n, 0.5);
  const [into, down] = [W * Math.cos(p.angle * RAD), W * Math.sin(p.angle * RAD)];
  const needed = Math.tan(p.angle * RAD), rub = Math.min(p.friction ?? needed, needed) * into;
  const net = down - (shown("friction") ? rub : 0);
  const [endW, endD, endN]: V[] = [add(middle, [0, -W]), add(middle, u, -down), add(middle, n, -into)];
  return {
    problems, points: { foot, top, corner: [top[0], 0], middle, weight: endW, down: endD, into: endN },
    pieces: [
      { line: [foot, [top[0], 0], top], closed: true, weight: "none", paint: { fill: "ink.soft" } }, { line: [foot, top], name: "slope" }, { line: [foot, [top[0], 0]], paint: { w: 2 } },
      ...one("angle", { angle: [[top[0], 0], foot, top], out: 1.15 }),
      { thing, at: round ? middle : stand, turn: round ? 0 : p.angle, name: "thing" },
      ...(shown("down") && shown("into") ? ([{ line: [endD, endW, endN], ...CONSTRUCTION }] as Piece[]) : []),
      ...(shown("angle") && shown("into") ? ([{ angle: [endW, middle, endN], name: "angle", label: label("angle"), out: 0.9 }] as Piece[]) : []),
      ...one("push", { arrow: [middle, add(middle, n, into)], tone: "purple" }),
      ...one("friction", { arrow: [middle, add(middle, u, rub)], tone: "gold" }),
      ...one("down", { arrow: [middle, endD], tone: "blue" }), ...one("into", { arrow: [middle, endN], tone: "gold" }),
      ...one("weight", { arrow: [middle, endW], tone: "orange" }),
      ...(net > 0.02 ? one("sum", { arrow: [add(middle, n, 1.5), add(add(middle, n, 1.5), u, -net)], tone: "green", weight: "thick" }) : []),
    ],
    words: [
      `A ${thing} on a slope of ${num(p.angle)} degrees. Its weight${label("weight") ? `, ${spoken(label("weight"))},` : ""} points straight down.`,
      ...(shown("down") && shown("into") ? [`It is split into a part down along the slope, ${num(Math.sin(p.angle * RAD), 2)} of the weight, and a part straight into the slope, ${num(Math.cos(p.angle * RAD), 2)} of it. The angle between the weight and the line into the slope is the angle of the slope.`] : []),
      ...(shown("push") ? ["The slope pushes back, square to its surface."] : []),
      ...(shown("friction") ? [`Friction points up along the slope, ${num(rub / W, 2)} of the weight${net > 0.02 ? ", which is not enough to hold it" : ", and holds it"}.`] : []),
    ],
  };
}

export function lever(p: Of<"lever">): Scene {
  const places = [...p.loads.map(({ at }) => at), ...(p.supports ?? [0])];
  const [low, high] = [Math.min(...places), Math.max(...places)];
  const span = high - low || 1, k = 8 / span;
  const heavy = Math.max(...p.loads.map(({ weight }) => weight));
  const twist = p.loads.reduce((sum, { at, weight }) => sum + at * weight, 0);
  const most = Math.max(...p.loads.map(({ at, weight }) => Math.abs(at * weight)), 1e-9);
  const tips = p.supports || Math.abs(twist) < 0.02 * most ? 0 : twist > 0 ? -7 : 7;
  const on = (at: number, up = 0): V => turn([at * k, up], tips);
  const total = p.loads.reduce((sum, { weight }) => sum + weight, 0);
  const pieces: Piece[] = [
    { line: [on(low - span * 0.06), on(high + span * 0.06)], weight: "thick", paint: { w: 9, line: "blue.fill" }, name: "beam" },
    ...p.loads.flatMap(({ at, weight, label, arm }, i): Piece[] => [
      { arrow: [on(at, 0), add(on(at, 0), [0, -(2.1 * weight) / heavy])], tone: "orange", name: `load${i}`, label, free: true },
      ...(arm !== undefined && !p.supports ? ([{ line: [on(0, 0.62), on(at, 0.62)], tone: "gold", weight: "thin", paint: { w: 2.4 }, name: `arm${i}`, label: arm, side: "above", free: true }, ...[0, at].map((end): Piece => ({ line: [on(end, 0.3), on(end, 0.8)], tone: "gold", weight: "thin", name: `arm${i}` }))] as Piece[]) : []),
    ]),
  ];
  const said = [`A beam with ${list(p.loads.map(({ at, weight, label }) => `${label ? `${spoken(label)}, ` : ""}a weight of ${num(weight)} at ${num(Math.abs(at), 2)}${p.supports ? "" : at < 0 ? " to the left of the support" : " to the right of the support"}`))}.`];
  if (p.supports) {
    const [a, b] = p.supports;
    const right = p.loads.reduce((sum, { at, weight }) => sum + ((at - a) * weight) / (b - a), 0);
    for (const [at, push, i] of [[a, total - right, 0], [b, right, 1]] as const) {
      pieces.push({ line: [on(at, -0.12), add(on(at, -0.12), [-0.42, -0.75]), add(on(at, -0.12), [0.42, -0.75])], closed: true, weight: "none", paint: { fill: "quiet.fill" }, name: `support${i}` });
      if (push > 0) pieces.push({ arrow: [on(at, 0.12), on(at, 0.12 + (2.1 * push) / heavy)], tone: "purple", name: `push${i}`, label: i === 0 && p.push ? p.push : num(push), free: true });
    }
    said.push(`Its two supports push up with ${num(total - right)} on the left and ${num(right)} on the right.`);
  } else {
    pieces.push({ line: [[0, -0.12], [-0.5, -0.95], [0.5, -0.95]], closed: true, weight: "none", paint: { fill: "quiet.fill" }, name: "support" }, { dot: [0, 0], paint: { fill: "ink" }, name: "support" });
    if (p.push !== undefined) pieces.push({ arrow: [[0, 0.12], [0, 0.12 + (2.1 * total) / heavy]], tone: "purple", name: "push", label: p.push, free: true });
    said.push(tips ? `The twists are ${p.loads.map(({ at, weight }) => num(Math.abs(at * weight), 2)).join(" and ")}, so it tips to the ${twist > 0 ? "right" : "left"}.` : "The twists on the two sides are equal, so it balances.");
  }
  const problems = p.loads.flatMap(({ at, weight, label, arm }) => [...disagree(label, weight), ...disagree(arm, Math.abs(at))]);
  return { pieces, problems, points: { support: [0, 0] }, words: said };
}

export function pulley(p: Of<"pulley">): Scene {
  const n = p.ropes;
  const { one, label } = named(p, { load: "load", pull: "pull", ropes: "" }, ["load", "pull", "ropes"]);
  const gap = 0.9, r = gap / 2, topY = 3, lowY = 0;
  const x = (i: number) => i * gap;
  const pieces: Piece[] = [{ ground: [[x(n) + 0.6, topY + 1], [-0.7, topY + 1]] }];
  const wheels: { at: V; top: boolean }[] = range(n).map((i) => {
    const top = (n - 1 - i) % 2 === 0;
    return { at: [x(i) + r, top ? topY : lowY], top };
  });
  const mid = ((n - 1) * gap) / 2;
  const hook = lowY - (wheels.some(({ top }) => !top) ? 0.75 : 0.2);
  for (const { at, top } of wheels) {
    pieces.push({ line: top ? [at, [at[0], topY + 1]] : [at, [at[0], hook]], paint: { w: 3 }, tone: "quiet" });
    pieces.push({ circle: at, r: r, tone: "blue", paint: { fill: "blue.fill", w: 0 }, weight: "none" }, { dot: at, tone: "ink", size: 0.8 });
    pieces.push({ arc: at, r, from: top ? 0 : 180, to: top ? 180 : 360, tone: "orange", name: "ropes" });
  }
  // The first rope is tied to whatever its wheel does not hang on.
  const firstTop = wheels[0].top;
  pieces.push(...range(n).map((i): Piece => ({ line: [[x(i), i === 0 && !firstTop ? topY + 1 : topY], [x(i), i === 0 && firstTop ? hook : lowY]], tone: "orange", name: `ropes, rope${i}`, ...(i === 0 && { label: label("ropes") }) })));
  if (n > 1 || !firstTop) pieces.push({ line: [[Math.min(mid - 0.3, n > 1 ? x(0) : mid), hook], [Math.max(mid + 0.3, x(n - 1)), hook]], weight: "thick", paint: { line: "quiet.fill", w: 7 } });
  return {
    pieces: [
      ...pieces,
      { thing: "weight", at: [mid, hook - 1.35], size: 1.75, name: "load" }, ...one("load", { hang: [mid - 0.6, hook - 0.95], side: "left" }),
      { line: [[x(n), topY], [x(n), 1.6]], tone: "orange", name: "pull" }, ...one("pull", { arrow: [[x(n), 1.7], [x(n), 0.3]], tone: "purple", side: "right" }),
    ],
    words: [n === 1 ? "A rope runs over one wheel at the ceiling: the load hangs on one end, and the other end is pulled down with the full weight." : `A load hangs on ${n} pieces of one rope that runs over wheels. Each piece carries 1/${n} of the load, so the free end is pulled with 1/${n} of the weight.`],
  };
}

export function springs(p: Of<"spring">): Scene {
  const { one, label, shown } = named(p, { rest: "", shift: "x", pull: "F" });
  const most = Math.max(...p.shifts.map(Math.abs), 1e-9), k = 1.5 / most;
  const natural = 3.4, step = p.hanging ? 2.4 : 2.95;
  const to = (along: number, row: number, off = 0): V => (p.hanging ? [row * step + off, -along] : [along, -row * step + off]);
  const rows = p.shifts.length;
  const pieces: Piece[] = [p.hanging ? { ground: [to(0, rows - 1, 0.9), to(0, 0, -0.9)] } : { ground: [to(0, 0, 0.75), to(0, rows - 1, -0.6)] }];
  if (!p.hanging) pieces[0] = { ground: [to(0, rows - 1, -0.6), to(0, 0, 0.75)].reverse() as V[] };
  pieces.push(...one("rest", { line: [to(natural, 0, p.hanging ? -0.95 : 0.85), to(natural, rows - 1, p.hanging ? 0.95 : -0.7)], ...CONSTRUCTION }));
  p.shifts.forEach((shift, row) => {
    const x = natural + shift * k;
    const at = to(x, row);
    pieces.push({ spring: [to(0, row), at], name: `spring${row}`, tone: "ink" });
    const c = to(x + 0.42, row);
    pieces.push({ line: [[c[0] - 0.42, c[1] - 0.42], [c[0] + 0.42, c[1] - 0.42], [c[0] + 0.42, c[1] + 0.42], [c[0] - 0.42, c[1] + 0.42]], closed: true, weight: "none", paint: { fill: "blue.fill" }, name: `block, block${row}` });
    if (Math.abs(shift) > 1e-9) {
      const off = p.hanging ? -0.8 : 0.72;
      const second = p.hanging ? 0.75 : -0.72;
      // The pull of a squeezed spring reaches over the line of rest, so its name stands behind the tip.
      pieces.push(...one("shift", { line: [to(natural, row, second), to(x, row, second)], tone: "gold", paint: { w: 3.4 } }, { name: `shift, shift${row}`, side: p.hanging ? "right" : "below" }));
      pieces.push(...one("pull", { arrow: [to(x + (shift > 0 ? 0 : 0.84), row, off), to(x + (shift > 0 ? 0 : 0.84) - (1.35 * shift) / most, row, off)], tone: "orange" }, { name: `pull, pull${row}`, side: shift > 0 ? (p.hanging ? "left" : "above") : p.hanging ? "below" : "right" }));
    }
  });
  return {
    pieces, points: { rest: to(natural, 0) },
    words: [`A block on a spring${p.hanging ? " that hangs from the ceiling" : ""}, drawn ${rows} times. ${p.shifts.map((s) => (Math.abs(s) < 1e-9 ? "At its rest place the spring does not pull." : `${num(Math.abs(s), 2)} ${p.hanging ? (s > 0 ? "below" : "above") : s > 0 ? "to the right of" : "to the left of"} the rest place, the spring pulls back with a force of ${num(Math.abs(s) / most, 2)} times the largest one shown.`)).join(" ")}${shown("pull") && label("pull") ? ` The pull is marked ${spoken(label("pull"))}.` : ""}`],
  };
}

export function pendulum(p: Of<"pendulum">): Scene {
  const { one, shown, label } = named(p, { length: "l", angle: "θ", weight: "m g", along: "m g sin θ", across: "", height: "h", pull: "" }, ["length", "angle", "weight", "along", "across"]);
  const L = 4.4, W = 1.9, a = p.angle * RAD;
  const bob: V = [L * Math.sin(a), -L * Math.cos(a)];
  const [out, back]: V[] = [polar(1, -90 + p.angle), polar(1, 180 + p.angle)];
  const [endW, endAlong, endAcross]: V[] = [add(bob, [0, -W]), add(bob, back, W * Math.sin(a)), add(bob, out, W * Math.cos(a))];
  return {
    points: { top: [0, 0], bob, low: [0, -L] }, problems: p.angle <= 0 || p.angle >= 90 ? ["the angle must be between 1 and 89 degrees"] : [],
    pieces: [
      { ground: [[1, 0], [-1, 0]] }, { line: [[0, 0], [0, -L]], ...CONSTRUCTION }, { arc: [0, 0], r: L, from: -90 - Math.min(p.angle, 24), to: -90 + p.angle, ...CONSTRUCTION, name: "path" },
      ...one("length", { line: [[0, 0], bob] }), ...one("angle", { angle: [[0, -1], [0, 0], bob], out: 1.4 }),
      ...(shown("along") && shown("across") ? ([{ line: [endAlong, endW, endAcross], ...CONSTRUCTION }] as Piece[]) : []),
      ...one("height", { line: [[0, bob[1]], [0, -L]], tone: "green", weight: "thick" }), ...(shown("height") ? ([{ line: [[0, bob[1]], bob], ...CONSTRUCTION, name: "height" }] as Piece[]) : []),
      { circle: bob, r: 0.34, weight: "none", paint: { fill: "blue.fill" }, name: "bob" },
      ...one("across", { arrow: [bob, endAcross], tone: "gold" }), ...one("along", { arrow: [bob, endAlong], tone: "orange" }), ...one("weight", { arrow: [bob, endW], tone: "blue" }),
      ...one("pull", { arrow: [bob, add(bob, out, -W * Math.cos(a))], tone: "purple" }),
    ],
    words: [
      `A ball on a string, ${num(p.angle)} degrees away from hanging straight down.`,
      ...(shown("weight") ? ["Its weight points straight down."] : []),
      ...(shown("along") ? [`The part of the weight along the path, back toward the middle, is ${num(Math.sin(a), 2)} of it${label("along") ? ` (${spoken(label("along"))})` : ""}. The rest only stretches the string.`] : []),
      ...(shown("height") ? [`The ball is ${num(1 - Math.cos(a), 2)} of the string's length higher than at the lowest point.`] : []),
    ],
  };
}

export function wheel(p: Of<"wheel">): Scene {
  const { one, label, shown } = named(p, { axis: "L", turning: "", push: "F", radius: "r", twist: "" }, ["axis", "turning"]);
  const way = p.axle ?? "up";
  const n: V3 = { up: [0, 0, 1], side: [1, 0, 0], toward: [0, -1, 0] }[way] as V3;
  const at = (k: number): V3 => [n[0] * k, n[1] * k, n[2] * k];
  const front = way === "toward";
  const spoke = (deg: number): V3 => {
    // The same directions as the rings of the board use.
    if (way === "up") return [Math.cos(deg * RAD) * 1.6, Math.sin(deg * RAD) * 1.6, 0];
    if (way === "side") return [0, Math.cos(deg * RAD) * 1.6, Math.sin(deg * RAD) * 1.6];
    return [Math.cos(deg * RAD) * 1.6, 0, Math.sin(deg * RAD) * 1.6];
  };
  const near = way === "up" ? [200, 320] : way === "side" ? [115, 235] : [25, 145];
  const rim = spoke(way === "up" ? 330 : 0), tangent = (way === "up" ? spoke(60) : spoke(90)).map((c) => c * 0.8) as V3;
  return {
    view: way === "up" ? { turn: 0, lift: 24 } : way === "side" ? { turn: 40, lift: 9 } : { turn: 0, lift: 0 },
    points: { center: [0, 0, 0], rim },
    pieces: [
      ...(front ? [] : ([{ line: [at(-1.1), at(0)], tone: "quiet", weight: "thick" }] as Piece[])),
      { circle: at(-0.14), r: 1.6, around: n, weight: "none", paint: { fill: "blue.fill" }, name: "wheel" }, { circle: at(0.02), r: 1.6, around: n, tone: "blue", paint: { fill: "blue.fill", line: "board", w: 2 }, name: "wheel" },
      { circle: at(0.02), r: 1.28, around: n, weight: "none", paint: { fill: "blue.soft" }, name: "wheel" },
      ...[0, 45, 90, 135].map((d): Piece => ({ line: [spoke(d).map((c) => c * 0.8) as V3, spoke(d + 180).map((c) => c * 0.8) as V3], paint: { line: "board", w: 2.4 }, name: "wheel" })),
      ...(front ? one("axis", { dot: [0, 0, 0], sign: "out", tone: "orange", size: 1.4 }) : one("axis", { arrow: [at(0), at(2.6)], tone: "orange", weight: "thick" })),
      ...one("turning", { arc: at(0), r: 1.95, from: near[0], to: near[1], around: n, tip: true, tone: "gold" }),
      ...one("radius", { arrow: [[0, 0, 0], rim], tone: "ink", weight: "thin" }), ...one("push", { arrow: [rim, add3(rim, tangent)], tone: "purple" }),
      ...one("twist", { arrow: [at(0.05), at(1.6)], tone: "purple" }),
    ],
    words: [`A wheel on an axle that points ${{ up: "straight up", side: "to the side", toward: "toward you" }[way]}. ${way === "up" ? "Seen from above it turns against the clock" : way === "side" ? "Seen from the right end of the axle it turns against the clock" : "It turns against the clock"}, and the arrow${label("axis") ? ` ${spoken(label("axis"))}` : ""} along the axle points ${{ up: "up", side: "to the right", toward: "out of the picture, toward you" }[way]}, as the thumb of the right hand does.${shown("push") ? " A push at the rim, along the rim, makes it turn faster." : ""}`],
  };
}

export function rolling(p: Of<"rolling">): Scene {
  const { one } = named(p, { top: "2 v", middle: "v", bottom: "at rest", path: "" });
  const at = Math.PI;
  const mark = (phi: number): V => [phi - Math.sin(phi), 1 - Math.cos(phi)];
  return {
    points: { top: [at, 2], middle: [at, 1], bottom: [at, 0] }, high: 250,
    pieces: [
      { ground: [[-0.6, 0], [8, 0]] },
      { circle: [0.9, 1], r: 1, ...CONSTRUCTION, paint: { w: 2 } },
      ...one("path", { line: spread(0, 2 * Math.PI, 60).map(mark), tone: "purple", dash: true }),
      { thing: "wheel", at: [at, 1], size: 2, name: "wheel" }, { dot: [at, 2], tone: "purple", size: 1.3, name: "path" },
      ...one("top", { arrow: [[at, 2], [at + 3.2, 2]], tone: "orange" }), ...one("middle", { arrow: [[at, 1], [at + 1.6, 1]], tone: "gold", side: "right" }), ...one("bottom", { dot: [at, 0], tone: "ink", size: 1.3, side: "below" }),
    ],
    words: ["A wheel that rolls to the right. Its middle moves with the speed v, its top with twice that speed, and its lowest point is at rest for a moment. A mark on the rim draws a row of arches that stand on the ground in sharp points."],
  };
}

export function top(p: Of<"top">): Scene {
  const { one, label } = named(p, { spin: "L", change: "ΔL", weight: "m g", circle: "", angle: "" });
  const lean = (p.lean ?? 32) * RAD, h = 4.1;
  const axis: V3 = [Math.sin(lean), 0, Math.cos(lean)];
  const on = (k: number): V3 => [axis[0] * k, 0, axis[2] * k];
  const tip = on(h);
  return {
    view: { turn: 42, lift: 24 }, points: { foot: [0, 0, 0], tip, middle: on(1.9) },
    pieces: [
      { circle: [0, 0, 0], r: 0.9, around: [0, 0, 1], weight: "none", paint: { fill: "ink.soft" } },
      { line: [[0, 0, 0], [0, 0, h * 1.02]], ...CONSTRUCTION },
      ...one("circle", { circle: [0, 0, tip[2]], r: tip[0], around: [0, 0, 1], ...CONSTRUCTION }),
      ...one("angle", { angle: [[0, 0, 1], [0, 0, 0], tip] }),
      { line: [[0, 0, 0], on(1.65)], weight: "thick", name: "top" },
      { circle: on(1.75), r: 0.95, around: axis, weight: "none", paint: { fill: "blue.fill" }, name: "top" }, { circle: on(1.95), r: 0.95, around: axis, paint: { fill: "blue.fill", line: "board", w: 2 }, name: "top" },
      ...one("weight", { arrow: [on(1.9), add3(on(1.9), [0, 0, -1.9])], tone: "purple" }),
      ...one("spin", { arrow: [on(1.95), tip], tone: "orange", weight: "thick" }),
      ...one("change", { arrow: [tip, add3(tip, [0, 1.7, 0])], tone: "gold" }),
    ],
    words: [`A top that spins fast and leans to the right. The arrow ${spoken(label("spin"))} runs along its axle, up and to the right. The weight pulls straight down. The change ${spoken(label("change"))} is level and points along the dotted circle, at a right angle to ${spoken(label("spin"))}, so the tip moves around that circle and does not fall.`],
  };
}

/** One sketch, from its numbers to a drawing, a description, and a list of what is wrong with it. */

import type { Of, PairSketch, Part, Single, Sketch, Spot } from "@/lib/lessons/sketch";
import type { Step } from "@/lib/lessons/types";
import { drawScene, HIGH, listOf, WIDE, type Board, type Label, type Mark, type Scene } from "./board";
import { dist, RAD, sub, wayOf, type V } from "./geo";
import { spoken } from "./label";
import * as field from "./scenes-field";
import * as force from "./scenes-force";
import * as graph from "./scenes-graph";
import * as matter from "./scenes-matter";
import * as motion from "./scenes-motion";
import * as wave from "./scenes-wave";


const SCENES: { [K in Exclude<Single["kind"], "free">]: (p: Of<K>) => Scene } = {
  arrows: force.arrows, cross: force.crossed, hand: force.hand, forces: force.forces, ramp: force.ramp, lever: force.lever, pulley: force.pulley, spring: force.springs, pendulum: force.pendulum, wheel: force.wheel, rolling: force.rolling, top: force.top,
  path: motion.path, throw: motion.throwing, turn: motion.turn, orbit: motion.orbit, triangle: motion.triangle,
  curves: graph.curves, bars: graph.bars, dots: graph.dots, coins: graph.coins, walk: graph.walk, levels: graph.levels, bands: graph.bands, barrier: graph.barrier, sorters: graph.sorters, states: graph.states, spacetime: graph.spacetime, lightclock: graph.lightclock, chain: graph.chain,
  waves: wave.waves, standing: wave.standing, crests: wave.crests, slant: wave.slant, wake: wave.wake, surface: wave.surface, lens: wave.lens, slits: wave.slits, layers: wave.layers, filters: wave.filters,
  charges: field.charges, plates: field.plates, gauss: field.gauss, spread: field.spreading, patch: field.patch, loop: field.loop, shell: field.shell, rings: field.rings, wires: field.wires, wire: field.wire, coil: field.coil, bend: field.bend, frame: field.frame, circuit: field.circuit, ladder: field.ladder,
  row: matter.row, gas: matter.gas, lattice: matter.lattice, cell: matter.cell, dipoles: matter.dipoles, pipe: matter.pipe, around: matter.flowAround, cube: matter.cube,
};
export const KINDS = [...Object.keys(SCENES), "free", "pair"] as Sketch["kind"][];

/** What a part adds to the description. `written` are the words in the picture: only places with one of these names can be spoken of. */
function partWords(part: Part, points: Record<string, Spot>, written: Set<string | undefined>, rough = false): string {
  const called = part.label ? ` marked ${spoken(part.label)}` : "";
  const at = (spot: Spot): V | undefined => {
    const p = typeof spot === "string" ? points[spot] : spot;
    return p !== undefined && typeof p !== "string" && p.length === 2 ? p : undefined;
  };
  const named = (spots: Spot[]) => (spots.every((spot) => typeof spot === "string" && written.has(spot)) ? ` from ${spots.join(" to ")}` : "");
  if ("line" in part) return part.label || part.name ? `${part.closed ? "a shape" : part.dash ? "a dotted line" : "a line"}${named(listOf(part.line))}${called}` : "";
  if ("arrow" in part) {
    const spots = listOf(part.arrow), [a, b] = [at(spots[0]), at(spots.at(-1)!)];
    return `an arrow${named(spots)}${called}${a && b ? `, ${wayOf(sub(b, a))}` : ""}`;
  }
  if ("angle" in part) {
    const [a, b, c] = listOf(part.angle).map(at);
    const only = part.label ? `an angle${called}` : "";
    if (!a || !b || !c) return only;
    const [u, v] = [sub(a, b), sub(c, b)];
    const open = Math.acos(Math.min(1, Math.max(-1, (u[0] * v[0] + u[1] * v[1]) / (dist(a, b) * dist(c, b) || 1)))) / RAD;
    if (Math.abs(open - 90) < 0.05) return `a right angle${named(listOf(part.angle).slice(1, 2)).replace("from", "at")}`;
    // A picture that is not to scale has other degrees than the real thing.
    return rough ? only : `an angle of ${Math.round(open)} degrees${called}`;
  }
  if ("circle" in part) return part.label || part.name ? `a circle${called}` : "";
  if ("dot" in part) return part.sign ? `${{ "+": "a plus charge", "−": "a minus charge", out: "an arrow toward you", into: "an arrow away from you" }[part.sign]}${called}` : part.label ? `a point${called}` : "";
  if ("span" in part) return part.label ? `a distance${called}` : "";
  if ("text" in part) return `the words “${spoken(part.text)}”`;
  if ("curve" in part) return `a curve${called}`;
  if ("wave" in part) return `a wave${called}`;
  if ("spring" in part) return `a spring${called}`;
  if ("thing" in part) return `${part.thing === "eye" ? "an" : "a"} ${part.thing.replace("-above", " seen from above")}${called}`;
  if ("arc" in part) return part.label ? `a bow${called}` : "";
  return "";
}

/** "A line" or "an arrow, up" and nothing else tells no more than `shows` has said already. */
const SAYS_NOTHING = /^(?:|a (?:dotted )?(?:line|shape|circle|curve|wave)|an arrow(?:, [a-z ]+)?)$/;
const FALLBACK: Scene = { pieces: [], words: [""] };

function sceneOf(p: Single): Scene {
  let scene: Scene;
  try {
    scene = p.kind === "free" ? { pieces: p.parts, words: [`${p.shows.replace(/\.$/, "")}.`], ...(p.view && { view: p.view }) } : (SCENES[p.kind] as (p: Single) => Scene)(p);
  } catch (error) {
    return { ...FALLBACK, problems: [`it cannot be drawn: ${(error as Error).message}`] };
  }
  const points = { ...scene.points, ...p.points };
  const written = new Set([...scene.pieces, ...(p.also ?? [])].map((part) => part.label ?? ("text" in part ? part.text : undefined)));
  const more = [...new Set([...(p.kind === "free" ? p.parts : []), ...(p.also ?? [])].map((part) => partWords(part, points, written, !!p.rough)))].filter((text) => !SAYS_NOTHING.test(text));
  return {
    ...scene, points, pieces: [...scene.pieces, ...(p.also ?? [])],
    words: [...scene.words, ...(more.length ? [`${p.kind === "free" ? "Drawn are" : "Also drawn are"} ${more.join("; ")}.`] : [])],
  };
}

/** A label that says how something is drawn. It stands under the picture. */
const finish = (board: Board, p: Sketch): Board => ({
  ...board, drawing: { ...board.drawing, words: p.alt ?? (p.rough ? `${board.drawing.words} (${p.rough})` : board.drawing.words), ...(p.rough && { note: p.rough }) },
});

function pair(p: PairSketch): Board {
  const wide = p.stacked ? WIDE : (WIDE - 10) / 2, head = p.names ? 27 : 0;
  const high = p.stacked ? HIGH * 0.62 : HIGH;
  const draw = (side: Single, scale?: number) => drawScene(sceneOf(side), { rough: side.rough ?? p.rough, wide, high, scale });
  let [a, b] = [draw(p.left), draw(p.right)];
  // Two of a kind are drawn at one scale and on one level, or they could not be compared.
  const alike = p.left.kind === "curves" && p.right.kind === "curves" ? String(p.left.y) === String(p.right.y) : p.left.kind === p.right.kind && p.left.kind !== "bars";
  if (alike && a.scale !== b.scale) [a, b] = a.scale > b.scale ? [draw(p.left, b.scale), b] : [a, draw(p.right, a.scale)];
  const [dropA, dropB] = alike && !p.stacked ? [Math.max(0, b.zero - a.zero), Math.max(0, a.zero - b.zero)] : [0, 0];
  const tall = p.stacked ? a.drawing.h + b.drawing.h + 2 * head + 6 : Math.max(a.drawing.h + dropA, b.drawing.h + dropB) + head;
  const place = ({ drawing: { marks, labels } }: Board, side: "left" | "right"): { marks: Mark[]; labels: Label[] } => {
    const right = side === "right";
    const x = p.stacked || !right ? 0 : wide + 10, y = p.stacked ? (right ? a.drawing.h + head + 6 : 0) + head : head + (right ? dropB : dropA);
    const named = (n?: string[]) => ({ n: [side, ...(n ?? []).map((name) => `${side}.${name}`)] });
    return { marks: marks.map((mark) => ({ ...mark, ...named(mark.n), d: shift(mark.d, x, y) })), labels: labels.map((label) => ({ ...label, ...named(label.n), x: Number((label.x + x).toFixed(1)), y: Number((label.y + y).toFixed(1)) })) };
  };
  const [one, two] = [place(a, "left"), place(b, "right")];
  const titles = (p.names ?? []).map((text, i): Label => ({ x: p.stacked ? WIDE / 2 : i ? wide + 10 + wide / 2 : wide / 2, y: p.stacked && i ? a.drawing.h + head + 6 + 19 : 19, z: 21.5, color: "ink", rim: "board", runs: [{ t: text, s: "word" }], n: [i ? "right" : "left"] }));
  const problems = [...a.problems.map((text) => `left: ${text}`), ...b.problems.map((text) => `right: ${text}`)];
  if (!p.stacked && p.names?.some((name) => name.length > 19)) problems.push("a name above a half has room for 19 letters");
  return {
    drawing: {
      w: WIDE, h: Math.round(tall), marks: [...one.marks, ...two.marks], labels: [...titles, ...one.labels, ...two.labels],
      words: `Two pictures to compare. ${p.names?.[0] ? `${p.names[0]}: ` : "The first: "}${a.drawing.words} ${p.names?.[1] ? `${p.names[1]}: ` : "The second: "}${b.drawing.words}`,
    },
    problems, scale: a.scale, zero: a.zero, names: ["left", "right", ...a.names.map((name) => `left.${name}`), ...b.names.map((name) => `right.${name}`)],
  };
}
/** Moves a path. The bows of whole circles count from where they start. */
const shift = (d: string, dx: number, dy: number): string =>
  d.replace(/([ML]|A[\d.]+ [\d.]+ 0 0 [01] )(-?[\d.]+) (-?[\d.]+)/g, (_, c: string, x: string, y: string) => `${c}${Number((Number(x) + dx).toFixed(1))} ${Number((Number(y) + dy).toFixed(1))}`);

export function drawSketch(p: Sketch): Board {
  if (p.kind === "pair") return finish(pair(p), p);
  return finish(drawScene(sceneOf(p), { rough: p.rough }), p);
}

/** What an author has to repair in the sketch of a step: contradictions, labels in the way, and fingers that point at nothing. */
export function sketchProblems(step: Step): string[] {
  if (step.kind !== "read" && step.kind !== "work") return [];
  const pointed = step.kind === "work" ? step.lines.flatMap(({ point }) => point?.map((name) => name.replace(/^\+/, "")) ?? []) : [];
  if (!step.sketch) return pointed.length ? ["a line points into a sketch, but there is none"] : [];
  const { problems, names, drawing } = drawSketch(step.sketch);
  const missing = pointed.filter((name) => !names.includes(name));
  const waiting = step.kind === "work" ? step.lines.flatMap(({ point = [] }) => point.filter((name) => name.startsWith("+")).map((name) => name.slice(1))) : [];
  const empty = [...drawing.marks, ...drawing.labels].every(({ n }) => n?.some((name) => waiting.includes(name)));
  return [...problems, ...(empty && waiting.length ? ["the board is empty before the first line. Leave out a \"+\", or draw what the lines start from"] : []), ...[...new Set(missing)].map((name) => `nothing in the sketch is called "${name}". There is: ${names.join(", ")}`)];
}

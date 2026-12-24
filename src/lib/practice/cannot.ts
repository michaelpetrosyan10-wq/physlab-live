/** "Which one cannot be right?": the two tests that catch a wrong formula, done by numbers and by units. No screen code here. */
import { num } from "@/lib/coach/write";
import { asUnit, dimOf, type Dim, inBase, inUnits, NO_UNIT, type Node, parse, putIn, sameDim, sayDim, unitOf, type Values, whereItBreaks, work } from "./calc";
import type { Case, Trial } from "./cannot-data";
import { lettersOf } from "./formulas";

/** The first of the cases are about balls, cars and crashes. Whoever has never been here begins with those. */
export const EASY_CASES = 17;

/** Numbers for the letters, without any relation between them, so that nothing agrees by accident. */
const BASE: Values = {
  c: 10.7, v: 3.1, u: 2.3, g: 9.8, G: 1.27, m: 1.9, M: 5.7, "m₁": 3.7, "m₂": 1.3, r: 0.7, R: 1.93, a: 0.83, b: 1.61, d: 2.2, f: 0.9, h: 0.77, k: 1.13, t: 1.21, T: 2.6, "T₁": 5.3, "T₂": 2.9, x: 0.57, z: 0.67, D: 1.37,
  A: 1.71, B: 0.59, C: 0.89, E: 1.4, F: 6.1, I: 2.7, L: 1.53, N: 7, P: 4.3, S: 1.87, V: 1.49, W: 3.3, Y: 8.3, q: 1.09, p: 0.31, n: 1.6, θ: 0.61, φ: 0.93, λ: 0.37, ω: 1.73, "ω₀": 1.31, γ: 0.43, μ: 0.29, η: 0.53, ρ: 2.1, κ: 3.7, ħ: 0.81, "ε₀": 0.23, "μ₀": 0.47,
};
/** Letters without a number of their own get one from here, by their place. */
const SPARE = [1.17, 2.39, 0.71, 3.43, 1.83];
/** As good as nothing and as good as without end. */
const TINY = 1e-12, HUGE = 1e12;
const isAngle = (name: string) => name === "θ" || name === "φ";

interface Ready { names: string[]; dims: Record<string, Dim>; base: Record<string, number>; wanted: Dim }
function ready(one: Case): Ready {
  const dims: Record<string, Dim> = { π: NO_UNIT }, base: Record<string, number> = { π: Math.PI };
  let spare = 0;
  for (const { names, unit } of lettersOf(one.letters)) for (const name of names) { dims[name] = dimOf(unit); base[name] = BASE[name] ?? SPARE[spare++ % SPARE.length]; }
  if (!dims.e) { dims.e = NO_UNIT; base.e = Math.E; }
  return { names: Object.keys(dims), dims, base, wanted: dimOf(one.unit) };
}

function valuesFor({ names, base }: Ready, set: Trial[1]): Record<string, number> {
  const out = { ...base };
  for (const [name, to] of Object.entries(set)) {
    const text = String(to).replace("huge", String(HUGE));
    const value = to === 0 ? TINY : typeof to === "number" ? to : work(parse(text, names), base);
    out[name] = isAngle(name) && typeof to === "number" ? (value * Math.PI) / 180 : value;
  }
  return out;
}

export type Test = "unit" | number;
export interface Verdict {
  /** The test shows that the formula cannot be right. */
  caught: boolean;
  /** What came out, and what had to, in words or as a formula. */
  gives: string;
  wants: string;
}

const small = (x: number, size: number) => Math.abs(x) < 1e-4 * size, large = (x: number, size: number) => Math.abs(x) > 1e4 * size;
const close = (a: number, b: number) => Number.isFinite(a) && Math.abs(a - b) <= 0.01 * Math.max(Math.abs(a), Math.abs(b));

/** Whether it is more or less than it should be hangs on the numbers of this one try, so nothing is said about that. */
const ELSE = "something else";
/** A result in words: nothing, without end, one of the letters, a plain number, or how it compares with what it should be. */
function say(x: number, size: number, target: number, values: Values, { dims, wanted }: Ready): string {
  if (Number.isNaN(x)) return "the root of a number below 0, which does not exist";
  if (small(x, size)) return "0";
  if (large(x, size)) return x > 0 ? "more and more, without end" : "less and less, far below 0";
  const plain = sameDim(wanted, NO_UNIT);
  for (const [name, dim] of Object.entries(dims)) {
    if (name === "e" || name === "π" || !sameDim(dim, wanted) || plain) continue;
    for (const [share, sign] of [[1, ""], [2, "2 "], [0.5, "½ "], [-1, "−"]] as const) if (close(x, share * values[name])) return sign + name;
  }
  if (plain) for (const n of [1, 2, 0.5, -1]) if (close(x, n)) return num(n);
  return x < 0 ? "something below 0" : target === 0 ? "something above 0" : target === Infinity ? "an ordinary number" : ELSE;
}
const MUST: Record<string, string> = { "0": "0", "∞": "more and more, without end", "≤1": "at most 1" };

/** Does this test catch this formula? */
export function judge(one: Case, formula: string, test: Test): Verdict {
  const r = ready(one), node = parse(formula, r.names);
  if (test === "unit") {
    const dim = unitOf(node, r.dims), wants = sameDim(r.wanted, NO_UNIT) ? "a plain number" : one.unit;
    if (typeof dim === "string") return { caught: true, gives: dim, wants };
    const fits = sameDim(dim, r.wanted);
    return { caught: !fits, gives: fits ? wants : sayDim(dim), wants };
  }
  const [, set, must] = one.trials[test], values = valuesFor(r, set), x = work(node, values);
  const size = Math.abs(work(parse(one.formulas[0], r.names), r.base));
  const target = MUST[must] ? null : work(parse(must, r.names), values);
  const ok = must === "0" ? small(x, size) : must === "∞" ? x > 0 && large(x, size) : must === "≤1" ? x <= 1 + 1e-9 : close(x, target!);
  return { caught: !ok, gives: ok ? (MUST[must] ?? must) : say(x, size, target ?? (must === "∞" ? Infinity : 0), values, r), wants: MUST[must] ?? must };
}

export const testsOf = (one: Case): Test[] => ["unit", ...one.trials.map((_, i) => i)];
/** The tests that catch a formula. None means that it has to stay, right or not. */
export const catches = (one: Case, formula: string): Test[] => testsOf(one).filter((test) => judge(one, formula, test).caught);

/* ---- In words ---- */

/** Something enormous as a number that anyone can put in for a try. */
const MUCH = "1,000,000";
/** What a trial puts in the place of a letter, as a learner would write it. */
function written(name: string, to: number | string): { value: string; says: string } {
  const text = String(to), nearly = /^(−?)[01]\.[09]{6,}\d* (.+)$/.exec(text);
  if (nearly) { const near = nearly[1] + nearly[2]; return { value: nearly[1] ? `(${near})` : near, says: `${name} nearly ${near}` }; }
  if (text.includes("huge")) { const much = text.replace("huge", MUCH); return { value: much.startsWith("−") ? `(${much})` : much, says: `${name} = ${much}` }; }
  if (typeof to === "number") { const value = isAngle(name) ? `${to}°` : num(to); return { value, says: `${name} = ${value}` }; }
  return { value: /[ −]/.test(text) ? `(${text})` : text, says: text.includes(name) ? `${text} in the place of ${name}` : `${name} = ${text}` };
}
/** What a test shows about a formula, step by step: what is put in, what comes out, and why that cannot be, or can. Units are marked, see `asUnit`. */
export function explain(one: Case, formula: string, test: Test): string {
  const { caught, gives, wants } = judge(one, formula, test), r = ready(one), node = parse(formula, r.names);
  if (test === "unit") {
    const broken = whereItBreaks(node, r.dims);
    if (broken) return broken;
    const units = Object.fromEntries(lettersOf(one.letters).flatMap(({ names, unit }) => names.map((name) => [name, unit])));
    const walk = inUnits(node, units), plain = gives === "a plain number", put = "Put the unit of each letter in its place";
    const out = plain && walk === null ? (Object.entries(units).some(([name, unit]) => unit && formula.includes(name)) ? `${put}. All of it cancels, and a plain number is left.` : "No letter in it has a unit, so it is a plain number.")
      : walk === null || walk.replace(/[ ()]/g, "") === gives ? `${put}, and it comes out in ${asUnit(gives)}.` : `${put}: ${asUnit(walk)}. ${plain ? "All of it cancels, and a plain number is left" : `That makes ${asUnit(gives)}`}.`;
    // A newton and kg·m/s² look different and are the same. Nobody should have to know that by heart to follow.
    const base = inBase(r.wanted), told = /kg|A|K/.test(gives) && base !== wants && !plain && wants !== "a plain number" && !/[·/]/.test(wants) ? `, and ${asUnit(`1 ${wants}`)} is ${asUnit(`1 ${base}`)}` : "";
    return caught ? `${out} But the ${one.wanted} is ${wants === "a plain number" ? wants : `in ${asUnit(wants)}`}${told}.` : `${out} That is right for the ${one.wanted}. So look for a case where it goes wrong.`;
  }
  const [when, set, , because] = one.trials[test];
  // Nobody can divide by 0, so there something tiny is put in.
  const zeros = Object.fromEntries(Object.entries(set).map(([name, to]) => [name, to === 0 ? 0 : valuesFor(r, set)[name]]));
  const divides = broken0(node, { ...r.base, ...zeros });
  const put = Object.entries(set).map(([name, to]) => ({ name, ...written(name, to === 0 && divides ? TINY_ONE : to) }));
  const values = Object.fromEntries(put.map(({ name, value }) => [name, value])), touched = put.some(({ name }) => putIn(formula, r.names, { [name]: "?" }) !== formula);
  const result = gives === ELSE ? "that is something else" : `that gives ${gives}`;
  const says = !touched ? `this one ${gives === ELSE || gives.startsWith("something") ? `is still ${formula}, and that is ${gives}` : `still gives ${gives}`}` : r.names.includes(formula) ? `this one gives ${gives}` : `this one says ${putIn(formula, r.names, values).replace(/(?<=^|[(^])−0(?![\d.,])/g, "0")}, and ${result}`;
  const start = `ith ${put.map((p) => p.says).join(" and ")} ${says}`;
  return caught ? `When ${when}, it should give ${wants}. ${because} But w${start}.` : `W${start}, just as it should. So this case does not catch it.`;
}
/** Something tiny as a number that anyone can put in for a try. */
const TINY_ONE = 0.001;
/** Whether there is a 0 under a line somewhere. */
function broken0(node: Node, values: Values): boolean {
  switch (node.is) {
    case "number": case "name": return false;
    case "sum": return node.parts.some((p) => broken0(p.node, values));
    case "product": return node.parts.some((p) => broken0(p.node, values) || (p.over && work(p.node, values) === 0));
    case "power": return broken0(node.base, values) || broken0(node.to, values);
    case "call": return broken0(node.of, values);
  }
}

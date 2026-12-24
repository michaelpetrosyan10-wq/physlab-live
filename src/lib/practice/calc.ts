/**
 * Reads a formula as the lessons write it, such as "½ m v²" or "√(2 g h)", and works it out: with numbers, or with units only. So a
 * formula on the screen and the check behind it can never be two different things. No screen code here.
 */

export type Node =
  | { is: "number"; value: number }
  | { is: "name"; name: string }
  /** `text` is the piece as it was written, to speak about it. */
  | { is: "sum"; text: string; parts: { plus: boolean; node: Node; text: string }[] }
  | { is: "product"; parts: { over: boolean; node: Node }[] }
  | { is: "power"; base: Node; to: Node; high: string }
  | { is: "call"; f: string; of: Node };

const FUNCTIONS: Record<string, (x: number) => number> = { sin: Math.sin, cos: Math.cos, tan: Math.tan, tanh: Math.tanh, ln: Math.log, exp: Math.exp, "√": Math.sqrt };
const SHARES: Record<string, number> = { "½": 1 / 2, "¼": 1 / 4, "¾": 3 / 4, "⅓": 1 / 3, "⅔": 2 / 3, "⅛": 1 / 8, "⅕": 1 / 5 };
const HIGH = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const plain = (raised: string) => Number([...raised].map((c) => (c === "⁻" ? "-" : String(HIGH.indexOf(c)))).join(""));

/** `names` are the letters that may stand in it. What belongs to none of them, or could be read in two ways, is an error. */
export function parse(text: string, names: readonly string[]): Node {
  const known = [...names].sort((a, b) => b.length - a.length);
  let at = 0;
  const fail = (what: string): never => { throw new Error(`${text}: ${what} at ${at}`); };
  const space = () => { while (text[at] === " ") at++; };
  const take = (sign: string) => { space(); if (!text.startsWith(sign, at)) return false; at += sign.length; return true; };

  const sum = (): Node => {
    space();
    const from = at, piece = (plus: boolean) => { space(); const start = at, node = product(); return { plus, node, text: text.slice(start, at).trim() }; };
    const parts = [piece(!take("−"))];
    for (;;) {
      if (take("+")) parts.push(piece(true));
      else if (take("−")) parts.push(piece(false));
      else return parts.length === 1 && parts[0].plus ? parts[0].node : { is: "sum", parts, text: text.slice(from, at).trim() };
    }
  };
  const product = (): Node => {
    const parts = [{ over: false, node: power() }];
    for (;;) {
      if (take("×") || take("·")) parts.push({ over: false, node: power() });
      else if (take("/") || take("÷")) {
        parts.push({ over: true, node: power() });
        // "a / b c" means one thing to some readers and another thing to others.
        if (starts()) fail("a product right behind a slash needs brackets");
      } else if (starts()) parts.push({ over: false, node: power() });
      else return parts.length === 1 ? parts[0].node : { is: "product", parts };
    }
  };
  const name = () => known.find((n) => text.startsWith(n, at));
  const func = () => Object.keys(FUNCTIONS).sort((a, b) => b.length - a.length).find((f) => text.startsWith(f, at));
  const starts = (): boolean => { space(); return at < text.length && (/[\d(½¼¾⅓⅔⅛⅕]/.test(text[at]) || name() !== undefined || func() !== undefined); };
  const power = (): Node => {
    const base = one();
    const raised = /^⁻?[⁰¹²³⁴-⁹]+/.exec(text.slice(at))?.[0];
    if (raised) { at += raised.length; return { is: "power", base, to: { is: "number", value: plain(raised) }, high: raised }; }
    if (text[at] !== "^") return base;
    at++;
    const from = at, minus = text[at] === "−" && at++ > 0, start = at, to = one(), high = text.slice(from, at);
    return { is: "power", base, to: minus ? { is: "sum", parts: [{ plus: false, node: to, text: text.slice(start, at) }], text: high } : to, high };
  };
  const one = (): Node => {
    space();
    const share = SHARES[text[at]];
    if (share) { at++; return { is: "number", value: share }; }
    if (text[at] === "(") {
      at++;
      const inner = sum();
      if (!take(")")) fail("a bracket is not closed");
      return inner;
    }
    // Names first: "e" is a letter like any other, and "sin" is only a function when nobody is called that.
    const letter = name();
    if (letter) { at += letter.length; return { is: "name", name: letter }; }
    const f = func();
    if (f) {
      at += f.length;
      const squared = /^[²³]/.exec(text.slice(at))?.[0];
      if (squared) at++;
      const of: Node = f === "√" || text[at] === "(" ? one() : argument();
      const call: Node = { is: "call", f, of };
      return squared ? { is: "power", base: call, to: { is: "number", value: plain(squared) }, high: squared } : call;
    }
    const number = /^\d{1,3}(?:,\d{3})+(?:\.\d+)?|^\d+(?:\.\d+)?/.exec(text.slice(at))?.[0];
    if (!number) return fail("nothing that can be read");
    at += number.length;
    return { is: "number", value: Number(number.replaceAll(",", "")) };
  };
  /** What follows "cos": "θ", or "2 θ", or "ω t", up to the next sign. */
  const argument = (): Node => {
    const parts = [{ over: false, node: power() }];
    while (starts() && !func()) parts.push({ over: false, node: power() });
    return parts.length === 1 ? parts[0].node : { is: "product", parts };
  };

  const whole = sum();
  space();
  return at < text.length ? fail("something is left over") : whole;
}

export type Values = Readonly<Record<string, number>>;
export function work(node: Node, values: Values): number {
  switch (node.is) {
    case "number": return node.value;
    case "name": { const v = values[node.name]; if (v === undefined) throw new Error(`no value for ${node.name}`); return v; }
    case "sum": return node.parts.reduce((n, p) => n + (p.plus ? 1 : -1) * work(p.node, values), 0);
    case "product": return node.parts.reduce((n, p) => (p.over ? n / work(p.node, values) : n * work(p.node, values)), 1);
    case "power": return work(node.base, values) ** work(node.to, values);
    case "call": return FUNCTIONS[node.f](work(node.of, values));
  }
}

/* ---- Units ---- */

/** Powers of kilogram, meter, second, ampere and kelvin. */
export type Dim = readonly [kg: number, m: number, s: number, A: number, K: number];
export const NO_UNIT: Dim = [0, 0, 0, 0, 0];
const UNITS: Record<string, Dim> = {
  kg: [1, 0, 0, 0, 0], m: [0, 1, 0, 0, 0], s: [0, 0, 1, 0, 0], A: [0, 0, 0, 1, 0], K: [0, 0, 0, 0, 1],
  N: [1, 1, -2, 0, 0], J: [1, 2, -2, 0, 0], W: [1, 2, -3, 0, 0], Pa: [1, -1, -2, 0, 0], Hz: [0, 0, -1, 0, 0],
  C: [0, 0, 1, 1, 0], V: [1, 2, -3, -1, 0], Ω: [1, 2, -3, -2, 0], F: [-1, -2, 4, 2, 0], H: [1, 2, -2, -2, 0], T: [1, 0, -2, -1, 0], rad: NO_UNIT,
};
export const times = (a: Dim, b: Dim, share = 1): Dim => a.map((n, i) => n + share * b[i]) as unknown as Dim;
export const sameDim = (a: Dim, b: Dim): boolean => a.every((n, i) => Math.abs(n - b[i]) < 1e-9);

/** Reads a unit such as "N·m²/kg²", "J/(kg·K)" or "1/m³". An empty one stands for a plain number. */
export function dimOf(unit: string): Dim {
  let dim = NO_UNIT;
  const [above, ...below] = unit.split("/");
  const read = (text: string, share: number) => {
    for (const part of text.replace(/[()]/g, "").split("·").filter((p) => p.trim() && p.trim() !== "1")) {
      const [, name, high] = /^\s*([A-Za-zΩ]+)(⁻?[⁰¹²³⁴-⁹]*)\s*$/.exec(part) ?? [];
      if (!name || !Object.hasOwn(UNITS, name)) throw new Error(`no such unit: ${unit}`);
      dim = times(dim, UNITS[name], share * (high ? plain(high) : 1));
    }
  };
  read(above, 1);
  below.forEach((part) => read(part, -1));
  return dim;
}

/** The unit of a formula worked out from its parts, or in words why it has none. */
export function unitOf(node: Node, dims: Readonly<Record<string, Dim>>): Dim | string {
  switch (node.is) {
    case "number": return NO_UNIT;
    case "name": return dims[node.name] ?? `nothing is known about ${node.name}`;
    case "sum": {
      const all = node.parts.map((p) => unitOf(p.node, dims)), bad = all.find((d) => typeof d === "string");
      if (bad !== undefined) return bad;
      return all.every((d) => sameDim(d as Dim, all[0] as Dim)) ? all[0] : "adds things with different units";
    }
    case "product": {
      let dim = NO_UNIT;
      for (const p of node.parts) { const d = unitOf(p.node, dims); if (typeof d === "string") return d; dim = times(dim, d, p.over ? -1 : 1); }
      return dim;
    }
    case "power": {
      const [base, to] = [unitOf(node.base, dims), unitOf(node.to, dims)];
      if (typeof base === "string" || typeof to === "string") return typeof base === "string" ? base : to;
      if (!sameDim(to, NO_UNIT)) return "raises something to a power that has a unit";
      if (sameDim(base, NO_UNIT)) return NO_UNIT;
      try { return times(NO_UNIT, base, work(node.to, {})); } catch { return "raises a unit to a power that can be anything"; }
    }
    case "call": {
      const of = unitOf(node.of, dims);
      if (typeof of === "string") return of;
      if (node.f === "√") return times(NO_UNIT, of, 1 / 2);
      return sameDim(of, NO_UNIT) ? NO_UNIT : `takes the ${node.f} of something with a unit`;
    }
  }
}

const HIGH_OF = (n: number) => (n === 1 ? "" : Number.isInteger(n) ? [...String(n)].map((c) => (c === "-" ? "⁻" : HIGH[Number(c)])).join("") : `^(${n * 2}/2)`);
/** m^(1/2) is easier to read as √m. */
const withHigh = (u: string, n: number) => (n === 1 / 2 ? `√${u}` : u + HIGH_OF(n));
/** A unit in words that a reader knows: "N" and not "kg·m/s²". */
export function sayDim(dim: Dim): string {
  if (sameDim(dim, NO_UNIT)) return "a plain number";
  for (const name of NAMED) if (sameDim(dim, UNITS[name])) return name;
  for (const name of NAMED) if (sameDim(dim, times(UNITS[name], UNITS[name]))) return `${name}²`;
  return inBase(dim);
}
const NAMED = ["N", "J", "W", "Pa", "C", "V", "Ω", "F", "H", "T"];
/** The same in kilograms, meters, seconds, amperes and kelvins: "kg·m/s²" for a newton. */
export function inBase(dim: Dim): string {
  const base = ["kg", "m", "s", "A", "K"], up = base.flatMap((u, i) => (dim[i] > 0 ? [withHigh(u, dim[i])] : [])), down = base.flatMap((u, i) => (dim[i] < 0 ? [withHigh(u, -dim[i])] : []));
  return `${up.join("·") || "1"}${down.length ? `/${down.length > 1 ? `(${down.join("·")})` : down[0]}` : ""}`;
}

/* ---- Showing how it comes about ---- */

/** Marks a unit in the middle of words. Units stand upright and letters lean, so that nobody takes an m for a mass. */
export const asUnit = (unit: string): string => `‹${unit}›`;
/** A text with units in it, in pieces: every second one is a unit. */
export const unitPieces = (text: string): string[] => text.split(/‹([^›]*)›/);

/** Whether a unit needs a bracket before something else is done with it. What stands in brackets already does not count. */
const compound = (text: string) => { let bare = text; while (/\([^()]*\)/.test(bare)) bare = bare.replace(/\([^()]*\)/g, ""); return /[ /·]/.test(bare); };
/**
 * A formula with its units in the place of its letters: "m/s² × kg / m". Plain numbers and angles are left out, for they change no unit,
 * and equal things that are added stand there once. Null when nothing with a unit is left.
 */
export function inUnits(node: Node, units: Readonly<Record<string, string>>): string | null {
  switch (node.is) {
    case "number": return null;
    case "name": return units[node.name] || null;
    case "sum": {
      const dim = unitOf(node, Object.fromEntries(Object.entries(units).map(([name, unit]) => [name, dimOf(unit)])));
      return typeof dim === "string" || sameDim(dim, NO_UNIT) ? null : sayDim(dim);
    }
    case "product": {
      const all = node.parts.map((p) => ({ over: p.over, text: inUnits(p.node, units) })).filter((p) => p.text !== null);
      if (all.length === 0) return null;
      const [above, below] = [false, true].map((over) => all.filter((p) => p.over === over).map((p) => p.text!));
      const wrap = (text: string) => ((all.length > 1 || below.length > 0) && compound(text) ? `(${text})` : text);
      return `${above.map(wrap).join(" × ") || "1"}${below.map((text) => ` / ${wrap(text)}`).join("")}`;
    }
    case "power": {
      const base = inUnits(node.base, units);
      return base === null ? null : `${compound(base) ? `(${base})` : base}${/^[⁻⁰¹²³⁴-⁹]+$/.test(node.high) ? node.high : `^${node.high}`}`;
    }
    case "call": {
      const of = inUnits(node.of, units);
      return node.f === "√" && of !== null ? (compound(of) ? `√(${of})` : `√${of}`) : null;
    }
  }
}

/** The first place where the units make no sense, in words. Null when there is none. */
export function whereItBreaks(node: Node, dims: Readonly<Record<string, Dim>>): string | null {
  const said = (dim: Dim) => (sameDim(dim, NO_UNIT) ? "a plain number" : `in ${asUnit(sayDim(dim))}`);
  const deeper = (nodes: Node[]) => { for (const n of nodes) { const found = whereItBreaks(n, dims); if (found) return found; } return null; };
  switch (node.is) {
    case "number": case "name": return null;
    case "product": return deeper(node.parts.map((p) => p.node));
    case "sum": {
      const inner = deeper(node.parts.map((p) => p.node));
      if (inner) return inner;
      const all = node.parts.map((p) => ({ ...p, dim: unitOf(p.node, dims) as Dim })), other = all.find((p) => !sameDim(p.dim, all[0].dim));
      return other ? `Look at ${node.text}. There ${all[0].text} is ${said(all[0].dim)}, and ${other.text} is ${said(other.dim)}. Things with different units can be neither added nor taken away from each other.` : null;
    }
    case "power": {
      const inner = deeper([node.base, node.to]), to = inner ? NO_UNIT : (unitOf(node.to, dims) as Dim);
      return inner ?? (sameDim(to, NO_UNIT) ? null : `Look at the power, ${node.high.replace(/^\((.*)\)$/, "$1")}. It is ${said(to)}. But a power says how often to multiply, so it has to be a plain number.`);
    }
    case "call": {
      const inner = deeper([node.of]), of = inner ? NO_UNIT : (unitOf(node.of, dims) as Dim);
      return inner ?? (node.f === "√" || sameDim(of, NO_UNIT) ? null : `What stands behind the ${node.f} is ${said(of)}. But it can only take a plain number, such as an angle.`);
    }
  }
}

/** Puts something else in the place of letters, as in "d / (u − v)" with u for v. A sign × is set where two numbers would meet. */
export function putIn(text: string, names: readonly string[], values: Readonly<Record<string, string>>): string {
  const known = [...names].sort((a, b) => b.length - a.length);
  const functions = Object.keys(FUNCTIONS).filter((f) => f.length > 1).sort((a, b) => b.length - a.length);
  let out = "", at = 0, touched = false;
  while (at < text.length) {
    const letter = known.find((n) => text.startsWith(n, at)), f = letter ? undefined : functions.find((x) => text.startsWith(x, at));
    const piece = letter ?? f ?? text[at], own = letter !== undefined && values[letter] !== undefined;
    if (own) {
      if (/[\p{L}\d)²³₀-₉]\s*$/u.test(out) && !/(?:sin|cos|tan|tanh|ln)[²³]?\s*$/.test(out)) out = `${out.trimEnd()} × `;
      out += /\^$/.test(out) && values[letter!].length > 1 ? `(${values[letter!]})` : values[letter!];
    } else {
      // Behind a number that was put in, a letter or another number would run into it.
      if (touched && /[\p{L}\d(√½]/u.test(piece)) out = `${out.trimEnd()} × `;
      out += piece;
    }
    if (own) touched = true; else if (piece !== " ") touched = false;
    at += piece.length;
  }
  return out;
}

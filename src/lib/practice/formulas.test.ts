import { describe, expect, it } from "vitest";
import { clean, words } from "@/lib/coach/check";
import { LESSONS } from "@/lib/lessons";
import * as physics from "@/lib/physics";
import { textsOf } from "@/lib/study/words";
import { dimOf, NO_UNIT, parse, sameDim, sayDim, unitOf, work, type Dim, type Values } from "./calc";
import { COLLECTION, matches, type Formula } from "./formulas";

const spaces = (text: string) => text.replace(/\s+/g, " ");
const TEXT = new Map(LESSONS.map((l) => [l.slug, spaces([...l.steps.flatMap(textsOf), ...l.recap, ...l.steps.flatMap((s) => ("why" in s ? [s.why] : "options" in s ? s.options.map((o) => o.why) : "lines" in s ? s.lines.flatMap((x) => [x.do, x.why]) : []))].join(" \n "))]));

it("covers the whole course", () => {
  expect(COLLECTION.length).toBeGreaterThan(180);
  expect(new Set(COLLECTION.map((f) => f.lesson + f.formula)).size).toBe(COLLECTION.length);
  // Lessons that teach without a formula, or whose formula stands with another lesson.
  const without = ["physics-and-other-sciences", "seeing", "symmetry", "atmosphere", "magnetic-materials", "angular-momentum"];
  expect(LESSONS.map((l) => l.slug).filter((slug) => !COLLECTION.some((f) => f.lesson === slug)).filter((slug) => !without.includes(slug))).toEqual([]);
});

/** Every name of a letter, and what is built from it: a small change, a slope. */
function names(f: Formula): { all: string[]; dims: Record<string, Dim>; unknown: string[] } {
  const dims: Record<string, Dim> = {}, unknown: string[] = [], own = f.letters.flatMap((l) => l.names);
  for (const l of f.letters) for (const n of l.names) {
    const forms = [n, `d${n}`, `Δ${n}`, `∂${n}`, `d²${n}`, `∂²${n}`].filter((x) => x === n || !own.includes(x));
    if (l.unit === "?") unknown.push(...forms); else for (const x of forms) dims[x] = dimOf(l.unit);
  }
  for (const n of ["π", "i", "e"]) if (!own.includes(n) && f.formula.includes(n)) dims[n] = NO_UNIT;
  return { all: [...Object.keys(dims), ...unknown], dims, unknown };
}
/** "kT" is k times T, "/2m" is over all of 2 m, and sizes between bars and other signs keep their units. */
const typed = (formula: string) => formula.replace(/kT/g, "(k T)").replace(/\/2m/g, "/(2 m)").replace(/\|([^|⟩]+)\|/g, "($1)").replace(/±/g, "+").replace(/ \+ …/g, "").replace("(ln V + 3/2 ln T)", "(3/2)");
const sides = (formula: string) => typed(formula).split(/ [=≥] /);
const isWords = (side: string) => /[a-z]{3,}(?! ?\()/.test(side.replace(/\b(?:sin|cos|tan|tanh|ln|exp)\b/g, ""));

describe.each(COLLECTION.map((f) => [`${f.lesson}: ${f.formula}`, f] as const))("%s", (_name, f) => {
  it("stands in its lesson just like this", () => {
    expect(TEXT.has(f.lesson)).toBe(true);
    // A lesson may show a step in between, as in "M = N μ x = N μ² B/kT". Both ends still stand there, joined by equals signs.
    const parts = spaces(f.formula).split(" = ").map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    expect(TEXT.get(f.lesson)!).toMatch(new RegExp(parts.join("(?: = [^=.:;]{1,60}){0,3} = ")));
  });
  it("has clean words, and says when it holds", () => {
    [f.name, f.when, f.says, ...f.letters.map((l) => l.means)].forEach((text) => clean(text, f.name));
    expect(words(f.when)).toBeGreaterThan(5);
    expect(words(f.when)).toBeLessThan(36);
    expect(f.when).toMatch(/\.$/);
    expect(words(f.says)).toBeGreaterThan(6);
    expect(words(f.says)).toBeLessThan(56);
    expect(f.says).toMatch(/\.$/);
    for (const l of f.letters) if (l.unit && l.unit !== "?") expect(() => dimOf(l.unit), l.unit).not.toThrow();
  });
  it("explains every letter", () => {
    const own = f.letters.flatMap((l) => l.names).sort((a, b) => b.length - a.length);
    // Words and functions first, and then the signs that every lesson uses.
    let rest = f.formula.replace(/(?<!_)[A-Za-z]{3,}|\b(?:of|at|on|ln|in|a(?= [a-z]{3}))\b/g, " ");
    for (const n of own) rest = rest.replaceAll(n, " ");
    rest = rest.replace(/[∇∂πΔdie√½⅓⅕·×]/g, " ");
    expect(rest.match(/\p{L}/gu) ?? []).toEqual([]);
    for (const n of own) expect(f.formula.includes(n) || /, /.test(n), `${n} does not stand in ${f.formula}`).toBe(true);
  });
});

/** Units that cannot be read off the text: names of functions, tables, and old news. */
const NOT_BY_UNITS = /q\(t −|C\(n,k\)|P\(θ\)|f\(t\)|_i|_jk|dC_j|C₊|⟨|any lattice|Ax Bx|\* /;
it("has the same unit on both sides, wherever that can be worked out", () => {
  const bad: string[] = [];
  let checked = 0;
  for (const f of COLLECTION) {
    if (NOT_BY_UNITS.test(f.formula) || f.formula.includes("∇")) continue;
    const { all, dims, unknown } = names(f), found: [string, Dim | string][] = [];
    for (const side of sides(f.formula)) {
      if (isWords(side)) continue;
      const uses = unknown.filter((n) => side.includes(n) && !all.some((m) => m.length > n.length && m.includes(n) && side.includes(m)));
      if (uses.length > 0) continue;
      try { found.push([side, unitOf(parse(side, all), dims)]); } catch (e) { bad.push(`${f.formula}: ${(e as Error).message}`); }
    }
    const broken = found.find(([, d]) => typeof d === "string");
    if (broken) { bad.push(`${f.formula}: ${broken[0]} ${broken[1]}`); continue; }
    if (found.length < 2) continue;
    checked++;
    // Zero has every unit.
    if (!found.every(([, d]) => sameDim(d as Dim, found[0][1] as Dim))) bad.push(`${f.formula}: ${found.map(([s, d]) => `${s} is in ${sayDim(d as Dim)}`).join(", ")}`);
  }
  expect(bad).toEqual([]);
  expect(checked).toBeGreaterThan(100);
});

describe("against the experiments of the site", () => {
  /** What stands on one side of a formula of the collection, with numbers in it. */
  const value = (formula: string, values: Values, side = -1) => {
    expect(COLLECTION.some((one) => one.formula === formula), formula).toBe(true);
    return work(parse(sides(formula).at(side)!, [...Object.keys(values), "π"]), { π: Math.PI, ...values });
  };
  const near = (a: number, b: number, share = 1e-6) => expect(Math.abs(a - b)).toBeLessThanOrEqual(share * Math.abs(b) + 1e-12);
  const spring = { springConstant: 20, mass: 0.8, damping: 0, displacement: 0.3 }, ramp = { angle: 30, mass: 4, staticFriction: 0.3, kineticFriction: 0.2, appliedForce: 0, gravity: 9.8 };
  const throwIt = { angle: 90, speed: 12, mass: 0.2, diameter: 0.07, airDensity: 1.2, dragCoefficient: 0.47, gravity: 9.8 };

  it("circles", () => near(3 * value("a = v² / r", { v: 7, r: 2.5 }), physics.centripetalForce({ mass: 3, speed: 7, radius: 2.5 })));
  it("steady acceleration, moved in small steps", () => {
    const last = physics.simulateMotion({ velocity: 3, acceleration: 1.5, time: 4 }).frames.at(-1)!;
    near(value("s = v₀ t + ½ a t²", { "v₀": 3, a: 1.5, t: last.t }), last.x);
    near(value("v = v₀ + a t", { "v₀": 3, a: 1.5, t: last.t }), last.vx);
  });
  it("a throw straight up", () => near(value("h = ½ v × v / g = v² / (2 g)", { v: 12, g: 9.8 }), physics.idealProjectile(throwIt).maxHeight));
  it("drag", () => near(value("F = c v²", { c: physics.dragConstant(throwIt), v: 9 }), Math.abs(physics.dragForce(throwIt, 9, 0).x)));
  it("friction", () => { const f = physics.inclineForces(ramp, -1); near(value("F = μN", { μ: 0.2, N: f.normal }), f.friction); });
  it("a spring: its force, its pace, and how it dies out", () => {
    near(value("F = −k x", { k: 20, x: 0.3 }), -6);
    near(value("ω = √(k/m)", { k: 20, m: 0.8 }), physics.naturalFrequency(spring));
    const free = physics.simulateOscillator(spring).frames, at = free[Math.floor(free.length / 3)];
    near(value("x = A cos(ωt + φ)", { A: 0.3, "ωt": physics.naturalFrequency(spring) * at.t, φ: 0 }), at.x, 1e-4);
    // After whole periods only the width has changed.
    const damped = { ...spring, damping: 0.4 }, period = physics.theoreticalPeriod(damped)!, run = physics.simulateOscillator(damped);
    near(value("A = A₀ e^(−γ t/2)", { "A₀": 0.3, e: Math.E, γ: 0.4 / 0.8, t: 3 * period }), physics.frameAt(run, 3 * period).x, 5e-3);
  });
  it("a pendulum", () => near(value("T = 2π √(L/g)", { L: 1.4, g: 9.8 }), physics.smallAnglePeriod({ length: 1.4, gravity: 9.8, angle: 5 } as physics.PendulumParams)));
  it("a crash keeps the momentum", () => {
    const p = { mass1: 2, mass2: 5, velocity1: 4, velocity2: -1, bounciness: 0.6 }, [a, b] = physics.velocitiesAfter(p);
    const total = (v1: number, v2: number) => value("m₁ v₁ + m₂ v₂ = constant", { "m₁": 2, "m₂": 5, "v₁": v1, "v₂": v2 }, 0);
    near(total(a, b), total(4, -1));
  });
  it("orbits", () => { const p = { starMass: 1, distance: 2, speed: 18 }, a = physics.semiMajorAxis(p)!; near(Math.sqrt(value("T² = a³", { a })) * 12, physics.keplerPeriod(p)!); });
  it("a string", () => { const p = { tension: 80, density: 5, length: 0.65, harmonic: 3 }; near(value("f = n c/(2L)", { n: 3, c: physics.waveSpeed(p), L: 0.65 }), physics.stringFrequency(p)); });
  it("light at a surface, and through a lens", () => {
    const p = { angle: 40, index1: 1, index2: 1.5 }, out = physics.refractedAngle(p)! * (Math.PI / 180), rule = "n₁ sin θ₁ = n₂ sin θ₂";
    near(value(rule, { "n₁": 1, "θ₁": (40 * Math.PI) / 180 }, 0), value(rule, { "n₂": 1.5, "θ₂": out }));
    const image = physics.lensImage({ focalLength: 10, objectDistance: 35, objectHeight: 4, diverging: 0 })!;
    near(value("1/f = 1/object + 1/image", { object: 35, image: image.distance }), 1 / 10);
  });
  it("fast things", () => near(value("p = m v / √(1 − v²/c²)", { m: 2, v: 0.8, c: 1 }), 2 * 0.8 * physics.lorentzFactor(0.8)));
  it("a circuit", () => { const s = physics.solveCircuit({ voltage: 12, resistance1: 4, resistance2: 6, parallel: 0 }); near(value("V = Z I", { Z: s.resistance, I: s.current }), 12); });
});

it("finds formulas by name, by letters and by what they are about", () => {
  const find = (typed: string) => COLLECTION.filter((f) => matches(f, "", typed)).map((f) => f.formula);
  expect(find("F=ma")).toContain("F = m a");
  expect(find("f = m a")).toContain("F = m a");
  expect(find("mc2")).toContain("E = m c²");
  expect(find("coulomb")).toContain("F = q₁ q₂ / (4π ε₀ r²)");
  expect(find("SPRING energy")).toContain("½ k x × x = ½ k x²");
  expect(find("zzz")).toEqual([]);
  expect(find("  ")).toHaveLength(COLLECTION.length);
});

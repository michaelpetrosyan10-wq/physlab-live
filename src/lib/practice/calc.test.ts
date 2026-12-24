import { describe, expect, it } from "vitest";
import { dimOf, inUnits, NO_UNIT, parse, putIn, sameDim, sayDim, unitOf, work, type Dim, type Values } from "./calc";

const value = (text: string, values: Values = {}) => work(parse(text, Object.keys(values)), values);
const unit = (text: string, units: Record<string, string>) => {
  const dims = Object.fromEntries(Object.entries(units).map(([name, u]) => [name, dimOf(u)])), dim = unitOf(parse(text, Object.keys(units)), dims);
  return typeof dim === "string" ? dim : sayDim(dim);
};

describe("reading and working out a formula", () => {
  it.each([
    ["½ m v²", { m: 3, v: 4 }, 24], ["√(2 g h)", { g: 9.8, h: 10 }, 14], ["G m₁ m₂ / r²", { G: 2, "m₁": 3, "m₂": 4, r: 2 }, 6], ["1 / (4 π ε₀) × q / r²", { π: 3, "ε₀": 2, q: 48, r: 2 }, 0.5],
    ["v₀² sin(2 θ) / g", { "v₀": 10, θ: Math.PI / 4, g: 10 }, 10], ["−g sin θ", { g: 10, θ: Math.PI / 6 }, -5], ["A cos ω t", { A: 2, ω: Math.PI, t: 1 }, -2], ["x₀ + v t + ½ a t²", { "x₀": 1, v: 2, a: 4, t: 3 }, 25],
    ["I₀ cos² θ", { "I₀": 8, θ: Math.PI / 3 }, 2], ["n₀ e^(−m g h / (k T))", { "n₀": 5, e: Math.E, m: 1, g: 2, h: 3, k: 2, T: 3 }, 5 / Math.E], ["(3 × 10⁴)² × 1,500 / 2", {}, 6.75e11], ["8^(1/3)", {}, 2], ["m v / √(1 − v² / c²)", { m: 1, v: 0.6, c: 1 }, 0.75],
    ["10⁻³ × 5", {}, 0.005], ["2^−x", { x: 3 }, 0.125], ["a − b − c", { a: 9, b: 3, c: 2 }, 4], ["a / b / c", { a: 12, b: 3, c: 2 }, 2],
  ] as [string, Values, number][])("%s", (text, values, is) => expect(value(text, values)).toBeCloseTo(is, 9));
  it.each(["a / 2 b", "a +", "(a", "a b?", "x", ""])("does not guess at %j", (text) => expect(() => parse(text, ["a", "b"])).toThrow());
});

describe("units", () => {
  const all = { m: "kg", v: "m/s", g: "m/s²", h: "m", t: "s", F: "N", q: "C", E: "N/C", B: "T", k: "J/K", T: "K", θ: "", R: "Ω", I: "A", C: "F", L: "H", ε: "C²/(N·m²)", μ: "T·m/A" };
  it.each([
    ["½ m v²", "J"], ["m g h", "J"], ["√(2 g h)", "m/s"], ["q v B", "N"], ["q E", "N"], ["I² R", "W"], ["½ C (I R)²", "J"], ["½ L I²", "J"], ["R C", "s"], ["√(L C)", "s"], ["1 / √(ε μ)", "m/s"], ["B² / (2 μ)", "Pa"], ["½ ε E²", "Pa"],
    ["m v² / (k T)", "a plain number"], ["g sin θ", "m/s²"], ["m v", "kg·m/s"], ["√h", "√m"], ["1 / h³", "1/m³"],
  ])("%s is in %s", (text, is) => expect(unit(text, all)).toBe(is));
  it("says why a formula has none", () => {
    expect(unit("v + g", all)).toBe("adds things with different units");
    expect(unit("sin t", all)).toMatch(/sin of something with a unit/);
    expect(unit("2^t", all)).toMatch(/power that has a unit/);
    expect(unit("h^θ", all)).toMatch(/power that can be anything/);
  });
  it("knows that one unit can be written in several ways", () => {
    for (const [a, b] of [["V/m", "N/C"], ["J/m³", "Pa"], ["W·s", "J"], ["kg·m²/s²", "J"], ["Hz", "1/s"], ["V·s/A", "H"], ["J/(kg·K)", "m²/(s²·K)"]]) expect(sameDim(dimOf(a), dimOf(b))).toBe(true);
    expect(dimOf("")).toEqual(NO_UNIT as Dim);
    expect(() => dimOf("feet")).toThrow();
  });
});

describe("showing a formula another way", () => {
  it("with units", () => {
    const units = { m: "kg", v: "m/s", g: "m/s²", h: "m", θ: "", G: "N·m²/kg²" }, walk = (text: string) => inUnits(parse(text, Object.keys(units)), units);
    expect(walk("½ m v²")).toBe("kg × (m/s)²");
    expect(walk("√(2 g h)")).toBe("√((m/s²) × m)");
    expect(walk("G m m / h²")).toBe("(N·m²/kg²) × kg × kg / m²");
    expect(walk("m (g h + ½ v²)")).toBe("kg × (m²/s²)");
    expect(walk("sin θ")).toBeNull();
    expect(walk("1 / v")).toBe("1 / (m/s)");
  });
  it("with something in the place of a letter", () => {
    const put = (text: string, values: Record<string, string>) => putIn(text, ["m₁", "m₂", "m", "v", "g", "h", "k", "N", "p", "θ"], values);
    expect(put("m₁ v / (m₁ + m₂)", { "m₂": "0" })).toBe("m₁ v / (m₁ + 0)");
    expect(put("2 g h", { g: "0" })).toBe("2 × 0 × h");
    expect(put("√((g / k) tanh(k h))", { h: "5" })).toBe("√((g / k) tanh(k × 5))");
    expect(put("(1 − p)^N", { N: "1,000" })).toBe("(1 − p)^(1,000)");
    expect(put("g sin² θ", { θ: "90°" })).toBe("g sin² 90°");
    expect(put("m v²", { v: "0" })).toBe("m × 0²");
  });
});

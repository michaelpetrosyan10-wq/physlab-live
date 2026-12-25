import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { Equation } from "./equation-view";

const draw = (text: string) => renderToStaticMarkup(createElement(Equation, { text }));
/** What a reader sees, without the layout. Fractions come out as top then bottom. */
const seen = (text: string) => draw(text).replace(/<[^>]+>/g, "").replace(/[\s\u2009]/g, "");

it.each([
  ["R = e^(−(ε + w)/(k T₁))", "R=e−(ε+w)/(kT1)"],
  ["n = n₀ e^(−q V / k T)", "n=n0e−qV/(kT)"],
  ["x = q E/(m (ω₀² − ω²))", "x=qEm(ω20−ω2)"],
  ["P = |f(θ)|²", "P=|f(θ)|2"],
  // A fraction inside a fraction keeps its slash, and brackets where they are needed.
  ["seen length = L/(1 − v/c)", "seenlength=L1−v/c"],
  ["b = (x/(y + z))/w", "b=x/(y+z)w"],
  ["b = ((1 − x)/2 − y)/√2", "b=(1−x)/2−y2"],
  ["|3/2, ½⟩ = √(1/3) |+1, down⟩", "|3/2,½⟩=13|+1,down⟩"],
  ["Cₙ₊₁ = 2 aₙ", "Cn+1=2an"],
  ["voltage₂ = λₑ log₁₀(p/p₀)", "voltage2=λelog10pp0"],
])("sets %s without changing what it means", (typed, shown) => expect(seen(typed)).toBe(shown));

it("draws a root sign and a fraction bar", () => {
  const drawn = draw("γ = 1/√(1 − v²/c²)");
  expect(drawn.match(/<svg/g)).toHaveLength(1);
  expect(drawn.match(/inline-grid/g)).toHaveLength(1);
  expect(drawn).toContain('aria-label="γ = 1/√(1 − v²/c²)"');
});

it("sets words upright and symbols slanted, also with marks", () => {
  expect(draw("step₁ = x₁")).toMatch(/<span class="font-sans[^>]*>step<\/span><sub[^>]*>1<\/sub>.*<i>x<\/i><sub/);
  expect(draw("log₁₀ x")).not.toContain("<i>log");
  for (const text of ["iħ dc₁/dt = K c₂", "iħ dg_II/dt = g_I", "H₁₂ = −μ(Bx − iBy)", "2 cos At cos Bt"]) expect(draw(text), text).not.toContain("font-sans");
  expect(draw("dc₁/dt = c₂")).toContain("<i>dc</i>");
  expect(draw("V = −0.97 V")).toMatch(/<i>V<\/i>.*<span class="[^"]*font-sans[^>]*>V<\/span>/);
});

it("breaks a long line at ±, but not between bars", () => {
  const lines = (text: string) => draw(text).split('"whitespace-nowrap"').length - 1;
  expect(lines("E = ½(H₁₁ + H₂₂) ± √(¼(H₁₁ − H₂₂)² + H₁₂ H₂₁)")).toBe(3);
  expect(lines("P = |a φ₁ + b φ₂|² + |a φ₂ + b φ₁|²")).toBe(3);
});

it("keeps a short product on one line", () => {
  const lines = (text: string) => [...draw(text).matchAll(/<span class="whitespace-nowrap">(.*?)<\/span>(?= <span class="whitespace-nowrap">|<\/span><\/span>$)/g)].map(([, line]) => line.replace(/<[^>]+>/g, "").replace(/[\s\u2009]/g, ""));
  expect(lines("true acceleration = a + 2 ω × v + ω × (ω × r)")).toEqual(["trueacceleration", "=a", "+2ω×v", "+ω×(ω×r)"]);
  expect(lines("C = sum from 0 to 1 of (1 + s) × [1 − x (1 − 2 s)]² × (bit of s), as we set it up")).toContain("×[1−x(1−2s)]2");
  expect(lines("slope of J₀ = −x/2 + x³/16 − x⁵/384 + x⁷/18432 − …").at(-1)).toBe("+x718432−…");
});

it("leaves a space between a word and a state", () => {
  expect(draw("a = sum over i of ⟨χ | i⟩ ⟨i | φ⟩")).toMatch(/<span class="[^"]*mr-\[0\.36em\][^"]*">of<\/span><span class="">⟨/);
});

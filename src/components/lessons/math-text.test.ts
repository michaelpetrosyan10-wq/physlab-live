import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { MathText, Paragraph } from "./math-text";

const draw = (text: string) => renderToStaticMarkup(createElement(MathText, null, text));
/** The words of a line, with "_" before low marks and "^" before raised ones. */
const read = (html: string) => html.replace(/<sub[^>]*>/g, "_").replace(/<sup[^>]*>/g, "^").replace(/<[^>]+>/g, "").replace(/[\u200a\u2060]/g, "").replace(/\u00a0/g, " ");

it.each([
  ["the parts vx, hz and Lz", "the parts v_x, h_z and L_z"],
  ["It has the parts kx, ky and kz. So k² = kx² + ky² + kz².", "It has the parts k_x, k_y and k_z. So k² = k_x² + k_y² + k_z²."],
  ["the angle kx grows as e^(ikx)", "the angle kx grows as e^ikx"],
  ["cₙ and tⁿ⁻¹ and 2^(1/2)", "cₙ and t^n−1 and 2^1/2"],
  ["We put it after the sign ^. So 5^3 is the same as 5³.", "We put it after the sign ^. So 5^3 is the same as 5³."],
  ["r^(l + 1) f", "r^l+1 f"],
])("shows %s", (typed, shown) => expect(read(draw(typed)).replace("c_n", "cₙ")).toBe(shown));

it("tells e times V from electronvolts", () => {
  expect(draw("swing 2eV/h times")).toMatch(/<i>e<\/i>.*<i>V<\/i>/);
  expect(draw("energies −13.6 eV/n²")).toMatch(/<span class="font-sans[^>]*>eV<\/span>/);
});

it("breaks a long formula only at its signs", () => {
  const open = (text: string) => draw(text).replace(/<[^>]+>/g, "").split(" ");
  expect(open("A = (F/m) ÷ √((ω₀² − ω²)² + γ² ω²)").slice(-3)).toEqual(["√((ω0²\u00a0−\u00a0ω²)²", "+", "γ²\u00a0ω²)"]);
  expect(open("√(2/3) |+1, down⟩ − √(1/3) |0, up⟩")).toHaveLength(3);
  // Plain numbers in brackets stay whole too.
  expect(open("same way: add (3 + 1)² = 16, subtract (3 − 1)² = 4")).toContain("(3\u00a0−\u00a01)²");
  // Browsers end a line behind a slash or a bar, unless a joiner forbids it.
  expect(open("vx ∂vx/∂x + vy ∂vx/∂y + vz ∂vx/∂z")[0]).toContain("/\u2060∂x");
  expect(open("P = |a φ₁ + b φ₂|² + |a φ₂ + b φ₁|²").at(-1)).toContain("|\u2060²");
});

it("shows what belongs to an equation in its box, and a remark in brackets as text", () => {
  const box = (text: string) => renderToStaticMarkup(createElement(Paragraph, { text }));
  expect(box("L = n × λ/2, with n = 1, 2, 3 and so on").match(/role="math"/g)).toHaveLength(1);
  expect(read(box("(The chances |ψ|² add up to 1, as they should.)"))).toBe("(The chances |ψ|² add up to 1, as they should.)");
});

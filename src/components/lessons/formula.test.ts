import { expect, it } from "vitest";
import { LESSONS } from "@/lib/lessons";
import { isWord, parseFormula, plainDigits, readEquationLine, type Term } from "./equation";
import { findFormulas, splitDisplay } from "./formula";

const texts = LESSONS.flatMap(({ recap, steps }) => [
  ...recap,
  ...steps.flatMap((s) => [
    ...("body" in s ? s.body : []), ...("saw" in s ? [s.saw] : []), ...("question" in s ? [s.question] : []),
    ...(s.kind === "number" ? [s.hint, s.why] : []), ...(s.kind === "ask" ? s.options.flatMap((o) => [o.text, o.why]) : []),
  ]),
]);
const found = (text: string) => findFormulas(text).filter((p) => p.math).map((p) => p.text);

it("never changes the text", () => {
  for (const text of texts) expect(findFormulas(text).map((p) => p.text).join("")).toBe(text);
});

it("sets only whole formulas in the course", () => {
  for (const formula of texts.flatMap(found)) {
    expect(formula.split("(").length, formula).toBe(formula.split(")").length);
    expect(formula, "ends on a sign").not.toMatch(/[=×/÷+−√(^ ]$/);
    // Words stand only in brackets, in a state, or beside a sign: "V = L × (rate of change of I)", "|both right⟩", "μ = I × area".
    const bare = formula.replace(/\((?:[^()]|\([^()]*\))*\)|\|[^|⟨⟩]*⟩|⟨[^⟨⟩]*⟩|(?<=[=×/÷+−] ?)(?:a fixed number|(?:the )?(?:average|sum(?: over [a-z](?: and [a-z])?)?) of|the [a-z]+(?: [a-z]+)?|[a-z]{4,}(?: of \p{L})?)/gu, "()");
    expect((bare.match(/(?<![\p{L}_])[A-Za-z]{2,}(?![\p{L}₀-₉_])/gu) ?? []).filter((word) => isWord(word) && !/^[A-Z]t$|^[kMG]?eV$/.test(word)), formula).toEqual([]);
  }
});

it.each([
  ["So E = mc².", ["E = mc²"]],
  ["With g = 9.8 m/s², how fast?", ["g = 9.8"]],
  ["r² = a² + R² − 2 R x, where x is", ["r² = a² + R² − 2 R x"]],
  ["E² = (p c)² + (m c²)².", ["E² = (p c)² + (m c²)²"]],
  ["The mass cancels, so v = √(2 g h).", ["v = √(2 g h)"]],
  ["X = (m₁ x₁ + m₂ x₂ + …)/M, where", ["X = (m₁ x₁ + m₂ x₂ + …)/M"]],
  ["F = q₁ q₂ / 4 π ε₀ r².", ["F = q₁ q₂ / 4 π ε₀ r²"]],
  ["e^(iθ) = cos θ + i sin θ", ["e^(iθ) = cos θ + i sin θ"]],
  ["so P(A) = N_A / N. It", ["P(A) = N_A / N"]],
  ["with F_x = m a_x here", ["F_x = m a_x"]],
  // A letter behind a number is a unit only when nothing else speaks against it.
  ["The push is F = 2 m ω v to the side.", ["F = 2 m ω v"]],
  ["falling: v² = 2 g h/(1 + c), so", ["v² = 2 g h/(1 + c)"]],
  ["it is L²/(2 I) or ¼ M R² here", ["L²/(2 I)", "¼ M R²"]],
  ["becomes 2 m² + 2 E m. The size", ["2 m² + 2 E m"]],
  ["so r = 14 − 4 g. Put it in", ["r = 14 − 4 g"]],
  ["With k = 200 N/m and I = 3 A, or x = 0.5 m and let go", ["k = 200", "I = 3", "x = 0.5"]],
  ["a coil with Z = 6 + 8i Ω here", ["Z = 6 + 8i"]],
  ["S_xx = 2 μ e and Ω = 2 ω and K = 2 Γ/λ", ["S_xx = 2 μ e", "Ω = 2 ω", "K = 2 Γ/λ"]],
  ["the twist x Q − y P, the speed r ω and torque = I α", ["x Q − y P", "r ω", "I α"]],
  ["8πk I/c, μ²ε²T²/(4ħ²), ω₀t and ikb", ["8πk I/c", "μ²ε²T²/(4ħ²)", "ω₀t", "ikb"]],
  ["so H₂₁ = H₁₂*, the conjugate", ["H₂₁ = H₁₂*"]],
  ["What is 10^(i s)? And e^(iθ), 10^√2, e^0.56?", ["10^(i s)", "e^(iθ)", "10^√2", "e^0.56"]],
  ["the bend d²x/dt² of it, m d²x/dt² = −k x", ["d²x/dt²", "m d²x/dt² = −k x"]],
  ["lean over by ∂u_x/∂y, where ∇_μ A_μ = 0", ["∂u_x/∂y", "∇_μ A_μ = 0"]],
  ["the angle k_x x + k_y y grows", ["k_x x + k_y y"]],
  ["2 d sin θ = n λ and cos²(μB t/ħ)", ["2 d sin θ = n λ", "cos²(μB t/ħ)"]],
  ["E₀ − A, 1/√2, |φ|² and Δx Δp ≥ ħ/2.", ["E₀ − A", "1/√2", "|φ|²", "Δx Δp ≥ ħ/2"]],
  ["so ⟨φ | χ⟩ = ⟨χ | φ⟩*, and Q |ψ⟩ = s |ψ⟩.", ["⟨φ | χ⟩ = ⟨χ | φ⟩*", "Q |ψ⟩ = s |ψ⟩"]],
  ["C(n,k) = n! / (k! (n − k)!) ways", ["C(n,k) = n! / (k! (n − k)!)"]],
  ["P(k) = C(n,k) p^k q^(n−k) is", ["P(k) = C(n,k) p^k q^(n−k)"]],
  // Words in brackets stand for a number.
  ["So V = L × (rate of change of I). It", ["V = L × (rate of change of I)"]],
  ["goes as e^(−energy/kT), at √(g × depth)", ["e^(−energy/kT)", "√(g × depth)"]],
  ["By E = m c² (energy is mass)", ["E = m c²"]],
  ["Newton's law F = m a says so, as F = m a.", ["F = m a", "F = m a"]],
  ["In Z = R + iX + y² here", ["Z = R + iX + y²"]],
  // A sum in words belongs to its formula.
  ["Then P = n m × the average of v_x².", ["P = n m × the average of v_x²"]],
  ["terms, u = ½ × the sum over i and j of α_ij E_i E_j, and", ["u = ½ × the sum over i and j of α_ij E_i E_j"]],
  ["The score is S = sum of [½ m v² − V(x)] × (bit of time). It", ["S = sum of [½ m v² − V(x)] × (bit of time)"]],
  ["fit on one line: p = a fixed number × n × T. In", ["p = a fixed number × n × T"]],
  ["Its bending is r² × bending of f + 4r × slope of f + 2f. Take", ["r² × bending of f + 4r × slope of f + 2f"]],
  ["your way must be −(new ω) × cos θ′. Divide", ["−(new ω) × cos θ′"]],
  ["energies −13.6 eV/n² or 13.6 eV × (m*/m)/ε², but 206 MeV/c and 13.6 eV × 2", ["−13.6 eV/n²", "13.6 eV × (m*/m)/ε²"]],
  ["The slope of s³ is 3 s², and of s² it is 2 s.", ["s³", "3 s²", "s²", "2 s"]],
  ["After 3 s it gains 2 m/s², in 5 s² or 4 s.", []],
  ["the current swings 2eV/h times", ["2eV/h"]],
  ["to add up is ε₀ (E₀ across)² over", ["ε₀ (E₀ across)²"]],
  ["the curl as ∂hz/∂y, and a voltage of hf/(2e)", ["∂hz/∂y", "hf/(2e)"]],
])("finds the formula in %s", (text, formulas) => expect(found(text)).toEqual(formulas));

it.each(["I am a teacher.", "1/f = 1/object + 1/image", "4 × 3 = 12 newtons.", "Take a 5 m rope.", "energy = mass × speed", "I'd say it's 3 m/s",
  "A 20 m rope, 3 m/s², 5 N m, 6.6 × 10⁻³⁴ J·s, 2 kg·m²/s and 0.2 A·m².", "It has a Q of about 5, or a B field.", "A Λ and a K come out.", "In 1885 a Swiss teacher sang F A C, C E G and G B D.",
  "Water is H₂O. O C O is in a row.", "The 2p clouds, 3d shells and 2p³.", "9 J × 4 s = 36 joule-seconds", "At 5 A a wire glows. I see v and ω.", "It is over! So was 5!", "F = the push we want",
  "In millionths of a m/s².", "Flux in T·m², or in kg m²/s."])(
  "leaves %s alone", (text) => expect(found(text)).toEqual([]),
);

it("sets whole equations on their own line", () => {
  expect(splitDisplay("The pull is F = m a. So it is.")).toEqual([{ text: "The pull is F = m a. So it is.", math: false }]);
  expect(splitDisplay("Here it is: F = m a. So it is.").map((b) => b.text)).toEqual(["Here it is:", "F = m a", "So it is."]);
});

it.each([
  ["words", "1/f = 1/object + 1/image and F = m × velocity change", []],
  ["what a number divides", "a share m c²/3 % of it", []],
  ["a long sum", "The score is U = ½ × the sum of j·A.", ["U = ½"]],
])("does not set half of %s", (_, text, wrong) => {
  for (const formula of found(text)) expect(wrong).not.toContain(formula);
  expect(found(text).join("")).not.toMatch(/^y²|\)[^(]*\(/);
});

/** Fractions as {top|bottom}, roots as √{}, powers as ^{}, words in quotes. */
const show = (terms: Term[]): string =>
  terms.map((t) => {
    switch (t.kind) {
      case "leaf": return t.text;
      case "word": return `"${t.text}"`;
      case "group": return `${t.open}${show(t.inner)}${t.close}`;
      case "root": return `√{${show(t.inner)}}`;
      case "function": return `${t.name} ${show(t.inner)}`;
      case "power": return `${show([t.base])}^{${show(t.raised)}}`;
      case "fraction": return `{${show(t.top)}|${show(t.bottom)}}`;
    }
  }).join(" ");

it.each([
  ["F = G m₁ m₂ / r²", "F = G {m₁ m₂|r²}"],
  ["X = (x − v t)/√(1 − v²)", "X = {x − v t|√{1 − v²}}"],
  ["r² = a² + R² − 2 R x", "r² = a² + R² − 2 R x"],
  ["U = a + b / c", "U = a + {b|c}"],
  ["E² = (p c)² + (m c²)²", "E² = (p c)^{2} + (m c²)^{2}"],
  ["x = e^(iθ)", "x = e^{iθ}"],
  ["s = (½)^(t/T)", "s = (½)^{{t|T}}"],
  ["½ m v² = 3/2 k T", "½ m v² = {3|2} k T"],
  ["flux = charge inside / ε₀", '"flux" = {"charge inside"|ε₀}'],
  ["v at the time z/c ago", 'v "at the time" {z|c} "ago"'],
  ["f = f₀ (1 + v/c)/√(1 − v²/c²)", "f = {f₀ (1 + {v|c})|√{1 − {v²|c²}}}"],
  ["p = 1 / (σ √(2π)) × e^(−x² / (2σ²))", "p = {1|σ √{2 π}} × e^{− {x²|2 σ²}}"],
  ["d²V/dx² = V / D²", "{d² V|dx²} = {V|D²}"],
  ["m d²x/dt² = −k x", "m {d² x|dt²} = − k x"],
  ["iħ dψ/dt = −(ħ²/2m) d²ψ/dx²", "iħ {dψ|dt} = − ({ħ²|2 m}) {d² ψ|dx²}"],
  ["dω/dk = c/(1 + a/ω²)", "{dω|dk} = {c|1 + {a|ω²}}"],
  ["∂/∂y (∂Ey/∂x − ∂Ex/∂y)", "{∂|∂ y} ({∂ E_y|∂ x} − {∂ E_x|∂ y})"],
  ["A Cₙ₊₁", "A Cₙ₊₁"],
  ["R = sin²(i − r)/sin²(i + r)", "R = {sin² (i − r)|sin² (i + r)}"],
  ["N_k/(ω_k² − ω²)", "{N_k|ω_k² − ω²}"],
  ["G = 6.67 × 10⁻¹¹ N m² / kg²", "G = 6.67 × 10⁻¹¹ \"N m² / kg²\""],
  ["Δx Δp ≥ ħ/2", "Δx Δp ≥ {ħ|2}"],
  ["a × x^3 / 2", "a × {x^{3}|2}"],
  ["L v × Ax By² − iBz", "L v × A_x B_y² − iB_z"],
  ["σxσy = iσz", "σ_x σ_y = iσ_z"],
  ["μe B σez + 2 μ e", "μ_e B σ_ez + 2 μ e"],
  ["C = e^(ikb) − iA t/ħ", "C = e^{ikb} − {iA t|ħ}"],
  ["gx = −G M x / r³", "g_x = − G {M x|r³}"],
  ["k² = kx² + ky² and sin kx", "k² = k_x² + k_y² \"and\" sin kx"],
  // A word below the line is a part of the fraction, unless the fraction stands in a sentence.
  ["1/object + 1/image = 1/focal length", '{1|"object"} + {1|"image"} = {1|"focal length"}'],
  ["S = −m c² × (time shown by the particle's own clock)", 'S = − m c² × ("time shown by the particle\'s own clock")'],
  ["U = −(a fixed number) × M² + (a b + a)", 'U = − ("a fixed number") × M² + (a b + a)'],
  ["p = a fixed number × n", 'p = "a fixed number" × n'],
  // The unit of a measured number is not a product of symbols.
  ["E = 2 × 10⁻⁹ / 0.06 = 600 V/m", 'E = 2 × {10⁻⁹|0.06} = 600 "V/m"'],
  ["φ = −0.97 V", 'φ = − 0.97 "V"'],
  ["3 a = 2 V", "3 a = 2 V"],
  ["2 cos At cos Bt = tanh x", "2 cos At cos Bt = tanh x"],
  ["L λₑ/d", "{L λₑ|d}"],
  ["|both right⟩ − |both left⟩", '| "both\u00a0right" ⟩ − | "both\u00a0left" ⟩'],
  ["F = (−1)^k u^(a + d)/(k!(a − k)!)", "F = {(− 1)^{k} u^{a + d}|k ! (a − k) !}"],
])("takes %s apart", (formula, parts) => expect(show(parseFormula(formula))).toBe(parts));

it.each([
  ["E = ρ r / (3 ε₀)", ["=E = ρ r / (3 ε₀)"]],
  ["share left = (½)^(t/T)", ["=share left = (½)^(t/T)"]],
  ["vx = dx/dt, vy = dy/dt", ["=vx = dx/dt", "=vy = dy/dt"]],
  ["∇ · E = ρ / ε₀ and ∇ × E = 0", ["=∇ · E = ρ / ε₀", "and", "=∇ × E = 0"]],
  ["2 E A = σ A / ε₀, and E = σ / (2 ε₀)", ["=2 E A = σ A / ε₀", "and", "=E = σ / (2 ε₀)"]],
  ["d sin θ = m λ, where m is 0, 1, 2 and so on", ["=d sin θ = m λ", "where m is 0, 1, 2 and so on"]],
  ["on the axis: B = 2 μ/r³", ["on the axis:", "=B = 2 μ/r³"]],
  ["4 π² r₀² ω²/(3 γ)", ["=4 π² r₀² ω²/(3 γ)"]],
  ["What fields do to charges: F = q (E + v × B)", ["What fields do to charges:", "=F = q (E + v × B)"]],
  ["P(k) = C(n,k) p^k", ["=P(k) = C(n,k) p^k"]],
  ["C(n,k) = n! / (k! (n − k)!)", ["=C(n,k) = n! / (k! (n − k)!)"]],
  ["state of the pair = |both right⟩ − |both left⟩", ["=state of the pair = |both right⟩ − |both left⟩"]],
  ["amplitude = √(a! b! c! d!) × (the sum over k of F)", ["=amplitude = √(a! b! c! d!) × (the sum over k of F)"]],
  ["F = (−1)^k u^(a + d − 2k) v^(c − a + 2k)/(k!(a − k)!(c − a + k)!(d − k)!)", ["=F = (−1)^k u^(a + d − 2k) v^(c − a + 2k)/(k!(a − k)!(c − a + k)!(d − k)!)"]],
  ["Lx Ly − Ly Lx = iħ Lz", ["=Lx Ly − Ly Lx = iħ Lz"]],
  ["left and right = cos(ωt), up and down = cos(ωt − φ)", ["=left and right = cos(ωt)", "=up and down = cos(ωt − φ)"]],
  ["true energy, with everything counted = +μ B cos θ", ["=true energy, with everything counted = +μ B cos θ"]],
  ["speed of the ripples = ω/k, speed of the lump = dω/dk", ["=speed of the ripples = ω/k", "=speed of the lump = dω/dk"]],
  ["new A = A + ∇ψ, new φ = φ − (rate of change of ψ)", ["=new A = A + ∇ψ", "=new φ = φ − (rate of change of ψ)"]],
  ["v = √(vx² + vy²) and with all three directions v = √(vx² + vy² + vz²)", ["=v = √(vx² + vy²)", "and with all three directions", "=v = √(vx² + vy² + vz²)"]],
  ["f = n c/(4L), with n = 1, 3, 5 and so on", ["=f = n c/(4L)", "with n = 1, 3, 5 and so on"]],
  ["J_z = j ħ, (j − 1) ħ, ... −j ħ", ["=J_z = j ħ, (j − 1) ħ, ... −j ħ"]],
  ["outside: N = S a³ / (3 D r), inside: N = S a² / (6 D)", ["outside:", "=N = S a³ / (3 D r)", "inside:", "=N = S a² / (6 D)"]],
  ["left: e^(ikx) + r e^(−ikx), right: g e^(ikx)", ["left:", "=e^(ikx) + r e^(−ikx)", "right:", "=g e^(ikx)"]],
])("reads the line %s", (line, parts) => expect(readEquationLine(line)?.map(({ text, math }) => (math ? "=" : "") + text)).toEqual(parts));

it.each([
  "For plates of area A the capacitance is C = ε₀ A / x, and therefore", "We write F = m a.", "The rule: if p = 1 it is certain", "So the right answer is", "1 flip: 1 1 · 2 flips: 1 2 1", "Nothing to see here",
  "(We take it that the chances |ψ|² add up to 1, as they should.)",
])("leaves %s as text", (text) => expect(readEquationLine(text)).toBeNull());

it("can take apart every formula in the course without losing a symbol", () => {
  const lines = texts.flatMap((text) => readEquationLine(text) ?? []).filter(({ math }) => math).map(({ text }) => text);
  // "²" may come back as a raised "2", so compare plain digits.
  const symbols = (s: string) => plainDigits(s).replace(/[^\p{L}\d∇∂∫]/gu, "");
  for (const formula of [...texts.flatMap(found), ...lines]) expect(symbols(show(parseFormula(formula))), formula).toBe(symbols(formula));
});

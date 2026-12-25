/**
 * Reads formulas typed as plain text, such as "F = G m₁ m₂ / r²", so they can be
 * set with real fractions, roots and powers. Nothing is lost on the way: what it
 * does not know is passed on as it was typed.
 */

export type Term =
  | { kind: "leaf" | "word"; text: string }
  | { kind: "group"; open: string; close: string; inner: Term[] }
  | { kind: "root"; inner: Term[] }
  | { kind: "function"; name: string; inner: Term[] }
  | { kind: "power"; base: Term; raised: Term[] }
  | { kind: "fraction"; top: Term[]; bottom: Term[] };

export const RAISED = "[⁰¹²³⁴-⁹⁻ⁿ]*";
export const LOWERED = "[₀-₉₊₋ₙₓₖᵢₘₑ]*";
export const FUNCTIONS = "sin|cos|tanh|tan|ln|exp";
const GREEK = "α-ωħΔΩΣΦΨ";
/** Two or three plain letters side by side that are a product, a small step or a part of a vector, not a word. */
export const PRODUCT = /^(?:d[A-CE-Zk-npqr-z]|i?[vaFEBALPugh][xyz]|d[vaFEB][xyz]|[txyz]{2}|i?k[abxyz]|i[AEXxyk]|ipx|iE[tx]|kT|hf|CV|AB|BA|q[AEVB]|m[acvW])$/;
const PAIR = new RegExp(`${PRODUCT.source}|^[A-Za-z]?[α-ωħΔΩ]+[A-Za-z]*$`, "u");

/** A unit behind a measured number, which ends its side of the equation: "= 600 V/m". But "2 V" may be two times V. */
const UNIT = /(?<=(?:^|[=≈] )[−\d.,⁰¹²³⁴-⁹⁻×+÷/() ]*[\d.]\d[⁰¹²³⁴-⁹⁻]* )((?:[NVACJWK]|k?m|kg)[²³]?(?: ?[ ·/] ?(?:[mCsK]|kg)[²³]?)*)(?=$| =)/u;
/** Put before a unit, to tell "5 m" from five times m. */
const MEASURED = "\u2009";

const TOKEN = new RegExp(
  [
    `(?:${FUNCTIONS})(?![A-Za-z])${RAISED}`,
    "[A-Za-z]+['’][a-z]+",
    "∇_[a-zα-ω]",
    `[A-Za-z${GREEK}]+\\d?\u0304?(?:_[A-Za-zα-ω]+)?${LOWERED}[′″]*${RAISED}`,
    `\\d+(?:[.,]\\d+)*${RAISED}`,
    "\\.{3}",
    `\\S${RAISED}`,
  ].join("|"), "gu",
);
const OPEN: Record<string, string> = { "(": ")", "[": "]" };
/** Marks that end a product. The bar and the bracket are those of ⟨a | b⟩. */
export const SIGN = /^[=×÷+−·,≥≤≈≠<>∝→±|⟨]$/;
const NUMBER = /^\d/;

export const tokens = (formula: string): string[] =>
  formula.split(UNIT).flatMap((part, i) => (i % 2 ? [MEASURED + part] : part.match(TOKEN) ?? []));

/** Parts of a vector are typed "vx" and "σz", and the electron's share "μe". They are shown with a small letter below: "v_x". "kx" alone is k times x, and "day" is a word. */
export const lowerParts = (formula: string): string =>
  formula
    .replace(/(?<![A-Za-z])(?!day(?![A-Za-z]))([di]?)([vaFEBALPugh])([xyz])(?![A-Za-z])/gu, "$1$2_$3")
    .replace(/(?<![A-Za-z])k([yz]|x(?=.*k[yz]))(?![A-Za-z])/gu, "k_$1")
    .replace(/([σμ])([ep]?[xyz]|[ep])(?!\p{L})/gu, "$1_$2")
    .replace(/σ([ep]?[xyz])(?=σ)/gu, "σ_$1 ");

/** Words, as in "flux of E = charge inside / ε₀". In "cos At" the token `before` tells that it is A times t. */
export const isWord = (token = "", before = ""): boolean =>
  token === "day" || /^[A-Za-z]{2,}(?:['’][a-z]+)?$/.test(token) && !PAIR.test(token) && !new RegExp(`^(?:${FUNCTIONS})$`).test(token) && !(/^[A-Z]t$/.test(token) && /^(?:sin|cos)/.test(before));

const unwrap = (terms: Term[]): Term[] => (terms.length === 1 && terms[0].kind === "group" && terms[0].open === "(" ? terms[0].inner : terms);

/** A slash divides everything between the nearest signs: that is how the lessons are written. */
export function parseFormula(formula: string): Term[] {
  const list = tokens(lowerParts(formula));
  let at = 0;
  // A lone "a" counts only between other words, or in front of them: "(a fixed number)" and "p = a fixed number".
  const word = (i: number) => isWord(list[i], list[i - 1]) || (list[i] === "a" && (isWord(list[i - 1]) || /^[(=]$/.test(list[i - 1] ?? "")) && isWord(list[i + 1]));

  /** False for a bracket that is closed on another line. */
  const closes = (from: number) => list.some((token, i) => i > from && token[0] === OPEN[list[from]]);

  const factor = (): Term => {
    const token = list[at++] ?? "";
    let term: Term = { kind: "leaf", text: token };
    if (token.startsWith(MEASURED)) return { kind: "word", text: token.slice(1) };
    if (word(at - 1)) {
      const words = [token];
      while (word(at)) words.push(list[at++]);
      // A state is never cut in two: "|both right⟩".
      return { kind: "word", text: words.join(list[at] === "⟩" ? "\u00a0" : " ") };
    }
    if (token === "√") term = { kind: "root", inner: unwrap([factor()]) };
    else if (new RegExp(`^(?:${FUNCTIONS})${RAISED}$`).test(token)) term = { kind: "function", name: token, inner: at < list.length && !SIGN.test(list[at]) ? [factor()] : [] };
    else if (OPEN[token] && closes(at - 1)) {
      const inner = side();
      const close = list[at++] ?? OPEN[token];
      term = { kind: "group", open: token, close: close[0], inner };
      if (close.length > 1) term = { kind: "power", base: term, raised: [{ kind: "leaf", text: plainDigits(close.slice(1)) }] };
    }
    if (list[at] !== "^") return term;
    at++;
    const sign = SIGN.test(list[at] ?? "") ? [{ kind: "leaf", text: list[at++] } as Term] : [];
    return { kind: "power", base: term, raised: [...sign, ...unwrap([factor()])] };
  };
  const ends = () => at >= list.length || SIGN.test(list[at]) || /^[/)\]]/.test(list[at]);
  /** Below a slash the product also stops at a word, as in "at the time z/c ago", but not in "1/focal length". */
  const product = (below = false): Term[] => {
    if (below && word(at)) return [factor()];
    const factors: Term[] = [];
    while (!ends() && !(below && word(at))) factors.push(factor());
    return factors;
  };
  const side = (): Term[] => {
    const terms: Term[] = [];
    while (at < list.length && !/^[)\]]/.test(list[at])) {
      if (SIGN.test(list[at]) || (OPEN[list[at]] && !closes(at))) {
        terms.push({ kind: "leaf", text: list[at++] });
        continue;
      }
      let top = product();
      while (list[at] === "/") {
        const isNumber = top.length === 1 && NUMBER.test(list[at - 1]) && NUMBER.test(list[at + 1] ?? "");
        at++;
        // "the time z/c" divides only z, but "charge inside / ε₀" divides the words.
        const lastWord = top.at(-1)?.kind === "word" ? -1 : top.findLastIndex(({ kind }) => kind === "word");
        // A constant (G or k), or the power of ten of a measured number, stays in front.
        const constant = lastWord < 0 && top.length > 1 && top[0].kind === "leaf" && /^(?:[Gk]|10[⁰¹²³⁴-⁹⁻]+)$/.test(top[0].text) ? 0 : lastWord;
        // What multiplies a derivative stands in front of it: "m d²x/dt²" is m times d²x/dt².
        const rate = /^(?:∂|d\p{L})/u.test(list[at] ?? "") ? top.findLastIndex((term) => term.kind === "leaf" && /^(?:∂[²³]?|d[²³]?|d\p{L}.*)$/u.test(term.text)) : -1;
        const before = top.slice(0, Math.max(constant, rate - 1) + 1);
        // "3/2 k T" is three halves of k T.
        // "∂/∂y (…)" works on the bracket, which is not below the line.
        const bottom = rate >= 0 ? (list[at] === "∂" ? [factor(), factor()] : [factor()]) : isNumber ? [factor()] : product(true);
        top = [...before, { kind: "fraction", top: unwrap(top.slice(before.length)), bottom: unwrap(bottom) }];
      }
      terms.push(...top);
    }
    // A stray closing bracket at the outermost level is kept as it is.
    return terms;
  };
  const all = side();
  while (at < list.length) all.push({ kind: "leaf", text: list[at++] }, ...side());
  return all;
}

const LOW = "₀₁₂₃₄₅₆₇₈₉₊₋ₙₓₖᵢₘₑ";
const HIGH = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿ";
/** "2" from "²" and "0" from "₀". */
export const plainDigits = (marks: string): string =>
  [...marks].map((c) => "0123456789+−nxkime"[LOW.indexOf(c)] ?? "0123456789−n"[HIGH.indexOf(c)] ?? c).join("");

/** A stretch of an equation that stands on its own line: math, or a few words with it. */
export interface Stretch {
  text: string;
  math: boolean;
}

/** States and sizes: "⟨x | s⟩", "|+1, −1⟩" and "|a + b|". */
const BETWEEN_BARS = /⟨[^⟩]*⟩|\|[^|⟨⟩]*[|⟩]/g;

/** Cuts at a mark that is not inside brackets or bars. The mark stays at the start of what follows it. */
export function cutOutside(text: string, mark: RegExp, brackets = "(["): string[] {
  const cuts = [0];
  const closed = new Set([...text.matchAll(BETWEEN_BARS)].flatMap((bars) => [...bars[0]].map((_, i) => bars.index + i)));
  let depth = 0;
  for (let i = 0; i < text.length; i++) {
    if (closed.has(i)) continue;
    if (brackets.includes(text[i])) depth++;
    else if ([...brackets].some((open) => OPEN[open] === text[i])) depth--;
    else if (depth === 0 && i > 0 && mark.test(text.slice(i))) cuts.push(i);
  }
  return cuts.map((cut, i) => text.slice(cut, cuts[i + 1]).trim());
}

/** The words in front of an equation: "and with all three directions v = …". Not those that are a part of it: "and new φ = …", "speed of the lump = …". */
function leadingWords(text: string): string {
  const words = text.split(" ");
  const end = words.findIndex((word) => !isWord(word));
  const first = /^(?:and|with|where)$/.test(words[0]) ? 1 : 0;
  const lead = words[end] === "=" ? first : words[end - 1] === "new" ? end - 1 : end;
  return words.slice(0, Math.max(lead, 0)).map((word) => `${word} `).join("");
}

/** The words that name an equation in the middle of a line: "left: …, right: …". */
const NAMED = /^(?:, )?[a-z]+: /;

/** Puts a piece back to the one before it where a comma or "and" does not start a new equation: "left and right = …", "J = j, j − 1, … −j". */
const joinPieces = (pieces: string[]): string[] =>
  pieces.reduce<string[]>((all, piece) => {
    const last = all.at(-1);
    const goesOn = last !== undefined && !NAMED.test(piece) && (!last.includes("=") || (!piece.includes("=") && !/[A-Za-z]{2}/.test(piece) && !/^, \d/.test(piece)));
    return goesOn ? [...all.slice(0, -1), last + (piece.startsWith(",") ? "" : " ") + piece] : [...all, piece];
  }, []);

/** Not a sentence: no capital word at the start, no end mark, and something only a formula has. */
const isLine = (text: string) =>
  text.length < 170 && !/[.?!:;,”]$|[a-z]{2}[.?!]\)$|[.?!] [A-Z]|[.?] \(/.test(text) && !/^(?![A-Z][xyz] )[A-Z][a-z]+ [A-Za-z]|^\d+ [a-z]+:/.test(text) &&
  (text.includes("=") || (text.length < 80 && /[²³⁴₀-₉^/√∂∇⟨½θ]/.test(text)));

/**
 * Lessons put important equations in a paragraph of their own, with no full stop.
 * Returns its parts, or null when the paragraph is ordinary text.
 */
export function readEquationLine(paragraph: string): Stretch[] | null {
  const label = /^([A-Za-z][^=:.²]*:) (.*)$/.exec(paragraph);
  if (!isLine(label?.[2] ?? paragraph) || (label && /^[A-Z]/.test(label[1]) && isWord(label[2].split(" ")[0]))) return null;
  const parts: Stretch[] = [];
  const add = (text: string, math: boolean) => text && parts.push({ text, math });
  if (label) add(label[1], false);
  const pieces = joinPieces(cutOutside(label?.[2] ?? paragraph, /^(?:, | and (?=.*=))/).filter((piece) => piece !== ","));
  for (let i = 0; i < pieces.length; i++) {
    const piece = pieces[i].replace(/^, /, "");
    // Also "with n = 1, 3, 5 and so on".
    if (i > 0 && !NAMED.test(piece) && (!piece.includes("=") || /^where\b/.test(piece) || (/= \d+$/.test(piece) && /^, \d/.test(pieces[i + 1] ?? "")))) {
      // From here on it is a remark, commas and all.
      add(pieces.slice(i).reduce((all, next) => all + (next.startsWith(",") ? "" : " ") + next).replace(/^, /, ""), false);
      break;
    }
    const lead = i > 0 ? NAMED.exec(piece)?.[0] ?? leadingWords(piece) : "";
    add(lead.trim(), false);
    add(piece.slice(lead.length), true);
  }
  return parts;
}

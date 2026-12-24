/**
 * Finds formulas inside lesson text, so they can be set in math type. It reads
 * them by their grammar, marks only whole ones, and never changes a character.
 * What it is unsure of stays as plain text.
 */

import { FUNCTIONS, isWord, LOWERED, PRODUCT, RAISED } from "./equation";

export interface Piece {
  text: string;
  math: boolean;
}

const PARTS_OF_ONE = "½¼¾⅓⅔⅛⅕";
/** "n!", but not the end of an excited sentence. */
const FACTORIAL = "!(?! [A-Z]|$)";
const MARKS = `(?:_[A-Za-zα-ω]+)?${LOWERED}[′″]*(?:${FACTORIAL}|\\*)?${RAISED}`;
/** Letters side by side with their marks: one symbol, or a product typed without spaces such as "μ²B²". */
const LETTERS = new RegExp(`[∂∇]?[²³]?(?:[A-Za-zα-ωħΓΔΛΣΦΨΩ]\u0304?${MARKS})+(?![\\p{L}\\p{N}_\u0304'’-])`, "uy");
const NUMBER = new RegExp(`(?:\\d+(?:[.,]\\d+)*[${PARTS_OF_ONE}]?|[${PARTS_OF_ONE}])${RAISED}°?(?![\\d%⁻-])`, "uy");
const FUNCTION = new RegExp(`(?:${FUNCTIONS})${RAISED}(?!\\p{L})`, "uy");
/** States and averages, as in "|ψ⟩", "⟨x | s⟩" and "⟨χ|". They may hold words. */
const STATE = new RegExp(`(?:⟨[^|⟨⟩]{1,16}(?:\\|[^|⟨⟩]{1,16})*(?:⟩|\\|)|\\|[^|⟨⟩]{1,16}⟩|\\|(?= = \\|))\\*?${LOWERED}`, "uy");
const NABLA = /[∇∂][²³]?(?= ?[·×(/)√])|□²(?= \p{L})/uy;
const OPERATOR = / ?[=×÷+−·/±≥≤≈≠<>∝→] ?/uy;
const RELATION = /[=≈≥≤<>→]/;
/** What may stand behind a closing bracket. */
const CLOSED = new RegExp(`(?:${FACTORIAL})?\\*?${LOWERED}${RAISED}`, "uy");
/** Words that stand for a number, as in "V = L × (rate of change of I)" and "μ = I × area". */
const WORDS = /(?:constant|a fixed number|share|wavelength|(?:slope|bending)(?: of [A-Za-zα-ω](?!\p{L})\*?)?|(?<=[×÷] )(?:the [a-z]+(?: [a-z]+)?|[a-z]{4,})(?=[,.;:)/]|$| [=×÷+−/(]| (?:is|and|or|has|as) ))(?!\p{L}| of)|\(new [A-Za-zα-ω]\)|\((?=[^()]*[a-z]{2} ?[A-Za-z]{2})(?:[^().;:?!“”]|\([^().;:?!“”]*\)){4,90}\)/uy;

/** Words that go on in symbols, as in "½ × the sum of j·A" and "= sum over k of a_k b_k". */
const SUM_OF = /(?<=[=×÷+−] )(?:the )?(?:average|sum(?: over [a-z](?: and [a-z])?)?) of (?![a-z]{2})/uy;

/** A part of an arrow, as in "ε₀ (E₀ across)²". */
const PART = /\([A-Z][₀-₉]* (?:across|along|away|around)\)²?/uy;

/** What follows the "a" of "a push", and never that of "F = m a says". */
const ARTICLE = new RegExp(`^ (?!(?:${FUNCTIONS}|and|or|is|are|was|has|that|which|when|where|while|if|but|so|as|on|at|for|to|in|of|by|with|from|you|we|it|then|holds|says|gives|turns|must|does|do|plays|comes?|works?|along|above|below|between|times|goes|stays|again|both|each|all|also|now|only|can|will|may|there|here|since|because|than|until|into)(?![a-z]))[A-Za-z][a-z]+`);
const MOLECULE = /^(?:(?:[HCNOS]|Fe|Cl|Na|CO)[₂-₉]*){2,}$/;

/** False for words and molecules. */
function isSymbols(letters: string): boolean {
  // Next to a Greek letter or a mark two plain letters are never a word: "σex", "ik₁x", "dg_I".
  const plain = letters.replace(/_[A-Za-zα-ω]+/gu, "₀"), marked = /[₀-₉α-ωħΔΦΩ]/u.test(plain);
  const runs = plain.match(/[A-Za-z]{2,}/g) ?? [];
  return !MOLECULE.test(letters) && runs.every((run) => PRODUCT.test(run) || (marked && run.length === 2));
}

/** "dx", "Δx" and "vx" count as one symbol, "kT" as two. */
const count = (letters: string): number =>
  (letters.replace(/_[A-Za-zα-ω]+/gu, "").match(/(?:d(?=\p{L})|Δ)?(?:[vaFEBALPuh][xyz](?!\p{L})|\p{L})/gu) ?? []).length;

const UNITS = /[µμ]?[A-Za-zμΩ]{1,3}[²³]?(?:(?: ?[/·] ?| )[A-Za-zΩ]{1,3}[²³]?)?(?![\p{L}\p{N}_'’*])/uy;
const UNIT = /^(?:[msNJWVAKCTgFHhΩ]|[mµμkcnMGp](?:[msNJWVACgF]|Hz|Pa|eV)|[kM]Ω|K|kg|eV|Hz|Pa)$/u;
const UNIT_OF_TWO = /^(?:[mk]?m[²³]?\/(?:s²?|h)|[kmµ]?[VNACJW]\/k?m[²³]?|[kM]?[JN]\/(?:K|C|kg|s)|C\/s|kg\/.*|[NVAJWTC][ ·]m[²³]?|[JVANWC][ ·]s|kg[ ·]m.*)$/u;

/** Is what follows a number a unit, as in "5 N m", or perhaps one, as in "2 m"? */
function unitAt(text: string, at: number): "sure" | "perhaps" | "no" {
  UNITS.lastIndex = at;
  const found = UNITS.exec(text)?.[0];
  if (!found) return "no";
  // In "2 m ω v" more symbols follow.
  if (UNIT_OF_TWO.test(found) && !/^(?:[(^]| [\p{L}√|⟨(∂](?![\p{L}'’]))/u.test(text.slice(at + found.length))) return "sure";
  const [first] = found.split(/[²³ /·]/);
  if (!UNIT.test(first) || /^[^ms][²³]/.test(found)) return "no";
  return first.length > 1 ? "sure" : "perhaps";
}

/** Where "s³" or "s ds" stands by itself, s is a symbol, and "3 s²" are not seconds. */
const S_IS_SYMBOL = /(?<![\p{L}\d/·]|[\d²³⁰-⁹] )s(?:[²³⁴]| ds)(?!\p{L})/u;

interface Run {
  end: number;
  /** How many symbols and functions it holds, and how many signs, powers and roots. */
  symbols: number;
  signs: number;
}

/** Reads the longest formula that starts at `start`. Each part says whether it could be read, and moves `at` only if so. */
function read(text: string, start: number): Run {
  let at = start;
  let signs = 0;
  /** `unless` is where the formula ends if the symbol, one behind a number, is a unit after all. */
  const symbols: { at: number; count: number; unless?: number }[] = [];

  const take = (what: RegExp): string => {
    what.lastIndex = at;
    const found = what.exec(text)?.[0] ?? "";
    at += found.length;
    return found;
  };
  const attempt = (part: () => boolean): boolean => {
    const before = [at, signs, symbols.length];
    if (part()) return true;
    [at, signs, symbols.length] = before;
    return false;
  };
  const sign = () => ++signs > 0;
  const symbol = (count: number) => symbols.push({ at, count }) > 0;

  const expression = (): boolean => {
    if (!term()) return false;
    while (attempt(() => !!take(OPERATOR) && term() && sign()));
    return true;
  };
  const term = (): boolean => quantity() || words() || attempt(() => at > start && !!take(SUM_OF) && factors() > 0);
  const quantity = (): boolean => attempt(() => {
    take(/[−+±](?=[^ ])/y);
    if (take(/…/y)) return true;
    if (!number()) return factors() > 0;
    // Letters joined to a number are never units: "2m" is twice m.
    if (/[\p{L}∂]/u.test(text[at] ?? "")) return factors() > 0;
    const end = at;
    const isTimes = /(?<!\d)[½¼¾⅓⅔⅛⅕]$/.test(text.slice(start, at)) || (/^ s(?![\p{L}/·])/u.test(text.slice(at)) && S_IS_SYMBOL.test(text));
    const [unit, held] = [text[at] === " " && !isTimes ? unitAt(text, at + 1) : "no", symbols.length];
    take(/ /y);
    const found = factors();
    if (!found || unit === "sure") {
      [at, symbols.length] = [end, held];
      // "−13.6 eV/n²" is one formula, since "eV" cannot be taken for symbols. But "MeV/c" is a unit.
      take(/ [kMG]?eV(?!\/c(?!\p{L}))(?= ?[÷×/] ?[\p{L}(])/uy);
    }
    else if (unit === "perhaps" && found === 1 && !/^\/[^ ]|^ \/ /.test(text.slice(at))) symbols[held].unless = end;
    return true;
  });
  const words = (): boolean => attempt(() => {
    take(/[−+](?=[^ ])/y);
    const first = at === start;
    const found = take(WORDS);
    // In front they are often a remark, as in "ω (omega) = 2".
    if (!found || (first && (found[0] !== "(" || /(?<!\p{L})\p{L} $/u.test(text.slice(0, start))))) return false;
    if (found[0] === "(") take(CLOSED);
    symbol(0);
    attempt(() => !!take(/ /y) && factors() > 0);
    return !first || /^ ?[=×÷+−·/]/.test(text.slice(at));
  });
  const factors = (): number => {
    let found = 0;
    while (attempt(() => (found > 0 && take(/ /y), factor()))) found++;
    return found;
  };
  const factor = (): boolean =>
    call() || root() || state() || size() || group() || (!!take(PART) && symbol(1)) || (!!take(NABLA) && sign()) || (!!take(/∇_[a-zα-ω]/uy) && symbol(1) && sign()) || attempt(() => !!take(/∫ ?/y) && factor() && sign()) || letters();
  const number = (): boolean => attempt(() => !!take(NUMBER) && power());
  const letters = (): boolean => attempt(() => {
    const found = take(LETTERS);
    const [before, after] = [text.slice(start, at - found.length), text.slice(at)];
    // "2eV/h" is a frequency: twice e times V.
    if (!found || !(isSymbols(found) || (found === "eV" && /\d$/.test(before) && /^\/h(?!\p{L})/u.test(after)))) return false;
    if (found === "a" && ARTICLE.test(after) && !/(?: [mπ] |[/\d])$/.test(before)) return false;
    // "By symmetry", and the ohms of "8i Ω".
    if ((found === "By" && !before && /^ \p{L}/u.test(after)) || (found === "Ω" && /\di $/.test(before))) return false;
    symbol(count(found));
    if (/[∂∇]/.test(found)) sign();
    power();
    if (text[at] === "(" && (group() || take(/\([a-z]{3,}\)/y))) sign();
    return true;
  });
  /** What "^" raises. It may hold words, as in "e^(−energy/kT)". */
  const power = (): boolean => attempt(() => {
    if (!take(/\^[−-]?/y)) return true;
    return (group() || !!take(/\((?:[^()]|\([^()]*\))*\)/y) || root() || !!take(NUMBER) || (!!take(LETTERS) && symbol(1))) && sign();
  });
  const group = (): boolean => attempt(() => {
    const close = { "(": ")", "[": "]" }[text[at]];
    if (!close) return false;
    at++;
    take(/ /y);
    do if (!expression()) return false;
    while (take(/, ?/y));
    take(/ /y);
    if (text[at++] !== close) return false;
    take(CLOSED);
    return power();
  });
  const size = (): boolean => attempt(() => !!take(/\|/y) && expression() && !!take(/\|/y) && (take(CLOSED), sign()));
  const root = (): boolean => attempt(() => !!take(/√/y) && (group() || words() || !!take(NUMBER) || letters()) && sign());
  const state = (): boolean => !!take(STATE) && symbol(2);
  const call = (): boolean => attempt(() => {
    const name = take(FUNCTION);
    if (!name) return false;
    symbol(1);
    return attempt(() => (take(/ ?−?(?=\S)/y), !!take(/[A-Z]t(?!\p{L})/uy) || (number() ? (factors(), true) : factor() || words())) && sign())
      // "sin² and cos²" stand for any angle.
      || /[²³⁴]$/.test(name);
  });

  expression();
  for (const doubt of symbols) {
    const { at: place, unless } = doubt;
    if (!unless) continue;
    // It is a symbol if its side of the equation holds another one, as in "2 m² + 2 E m", or a bare number, as in "14 − 4 g".
    let [from, to] = [place - 1, place];
    while (from > start && !RELATION.test(text[from - 1])) from--;
    while (to < at && !RELATION.test(text[to])) to++;
    if (symbols.some((other) => !other.unless && other.at > from && other.at <= to) || /(?:^|= )[\d.]+ [+−] [\d.]+$/.test(text.slice(start, unless))) doubt.unless = undefined;
    else return read(text.slice(0, unless), start);
  }
  return { end: at, symbols: symbols.reduce((sum, { count }) => sum + count, 0), signs };
}

/** A sign after a symbol, such as the end of "Z = R + iX + ": what follows is the rest of a formula that was not understood.
 *  Not after a name, as in "ω (omega) = " and "width² = ". */
const MIDWAY = /(?:[^\p{L}\s](?<!\p{L}{3}[²³]|\([a-z]{2,8}\))|(?<!\p{L})(?!it|is|us)\p{L}{1,2}|\d \p{L}{3}) ?[=×÷+−·/^±≥≤≈≠<>]\s?$|[×÷+−·/^±] ?\($|(?<!\p{L})[b-zA-HJ-Z] [a-z]+ × $/u;
/** Atoms or notes in a row, as in "O C O" and "F A C". */
const IN_A_ROW = /^(?:[CHNOS](?: [CHNOS])+|[A-G](?: [A-G]){2,})$/;
/** Units, symbols in brackets, and the shells of an atom, as in "2p³". */
const NO_FORMULA = /^(?:a )?(?:[VNACJWT][/·][mCKs][²³]?|m[²³]?\/s²?|\(\p{L}\)|\d[spdf][⁰¹²³⁴-⁹]*)$/u;

function isFormula(run: string, { symbols, signs }: Run, before: string, after: string): boolean {
  if ((symbols === 0 && !run.includes("√")) || NO_FORMULA.test(run)) return false;
  // "a Λ" and "A p wave" hold a word, but "a φ₁" and "the speed A ω" do not.
  if (/^a [^ ]+$/.test(run) && !signs && !/[²³⁴]|^a [A-Za-gi-zα-ω][₀-₉]$/.test(run)) return false;
  if (/^A [^ ²]+$/.test(run) && !signs && /(?:^|[.?!:“(] ?)$/.test(before)) return false;
  if (symbols < 2 && !signs && !new RegExp(`^[−+±]?(?:[\\d.,]*[${PARTS_OF_ONE}]|[\\d.,]+) \\S|[²³⁴-⁹ⁿ\u0304⁻]`).test(run)) return false;
  // "1/f = 1/object" goes on in words, and half a formula in math type is worse than none.
  // A sum with a word tied to its first or last part, as in "r² × bending of f + 2 f" and "cos θ − E around × sin θ".
  if (/ [+−] /.test(run) && (/[×÷·/] (?:the )?[a-z]+ of $/.test(before) || (/[+−] \S+$/.test(run) && /^ [a-z]+ [×÷]/.test(after)))) return false;
  return !/^(?! = [a-z]{3})(?:[(²³]| ?[=×÷+−·/^±≥≤≈≠<>∝→])/u.test(after) && !(run.includes("=") && before.endsWith("times "));
}

const WORD = /[A-Za-z]+(?![\p{L}\p{N}_^(])/uy;

export function findFormulas(text: string): Piece[] {
  const pieces: Piece[] = [];
  let plain = 0;
  for (let i = 0; i < text.length; i++) {
    const before = text.slice(Math.max(0, i - 24), i);
    // Not in the middle of a word or number, not at a unit, and not at a sign that needs something in front.
    if (/[\p{L}\p{N}'’./·°_]$|\d[⁰¹²³⁴-⁹⁻]* $/u.test(before) || /^(?:[ =×/÷)^·,.]|[−+±] )/.test(text.slice(i, i + 2))) continue;
    // Most of the text is words.
    WORD.lastIndex = i;
    const word = WORD.exec(text)?.[0] ?? "";
    if (isWord(word)) {
      i += word.length - 1;
      continue;
    }
    const found = read(text, i);
    const run = text.slice(i, found.end);
    if (!run) continue;
    if (MIDWAY.test(before) || IN_A_ROW.test(run)) i = found.end - 1;
    // Brackets around a whole equation belong to the sentence.
    else if (!/^\((?:[^()=≈<>≥≤→]|\([^()]*\))*[=≈<>≥≤→].*\)$/.test(run) && isFormula(run, found, text.slice(0, i), text.slice(found.end))) {
      if (plain < i) pieces.push({ text: text.slice(plain, i), math: false });
      pieces.push({ text: run, math: true });
      plain = found.end;
      i = plain - 1;
    }
  }
  if (plain < text.length) pieces.push({ text: text.slice(plain), math: false });
  return pieces;
}

/** Cuts a paragraph where a sentence is an equation, or ends in one after a colon, so that it can stand on its own line. */
export function splitDisplay(paragraph: string): Piece[] {
  const blocks: Piece[] = [];
  const say = (text: string) => {
    const last = blocks.at(-1);
    if (last && !last.math) last.text += ` ${text}`;
    else blocks.push({ text, math: false });
  };
  for (const sentence of paragraph.split(/(?<=\.) /)) {
    const pieces = findFormulas(sentence);
    const formula = pieces.at(-2);
    const lead = pieces.slice(0, -2).map(({ text }) => text).join("");
    if (formula?.math && formula.text.includes("=") && pieces.at(-1)?.text === "." && (!lead || lead.endsWith(": "))) {
      if (lead) say(lead.trimEnd());
      blocks.push(formula);
    } else say(sentence);
  }
  return blocks;
}

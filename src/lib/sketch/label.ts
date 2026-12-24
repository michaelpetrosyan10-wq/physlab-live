/** Sets the labels of a sketch like the formulas in the lessons, and knows how wide they get. No browser is needed. */

import { FUNCTIONS, isWord, lowerParts, plainDigits } from "@/components/lessons/equation";

/** Words in the type of the text, numbers and signs of a formula, and its leaning letters. */
export type Style = "word" | "math" | "lean";
export interface Run {
  t: string;
  s: Style;
  /** A small mark below (−1) or above (1). */
  v?: -1 | 1;
}

/** Words are a little smaller than math letters, as in the lessons. Small marks are smaller still. */
export const WORD_SIZE = 0.87;
export const SMALL_SIZE = 0.7;

/** How wide the characters of the three types are, in hundredths of their size. Measured in a browser with the fonts of the site. */
const WIDTHS: Record<Style, string[]> = {
  word: ["18’", "23'", "26 ", "29.,:;!·", "30′", "31ijl", "32-", "33J[]", "34()", "36₊", "38²³", "39If⟨⟩", "41”/ι", "42“", "43t°", "45r", "48?", "49z", "50s–ζξ", "51c", "52∂″∫", "53T", "54τ", "55FS|*", "56EεΓ", "57Lvy0123456789+=×<>±γ", "58Zx", "59YeχΣ", "60aν", "62koδθκλρ", "63Pbdgpq", "64CV√", "65ασΛ", "66KRhnuβημΔħ", "67BX∇", "69AÅ", "72G", "74Dπ", "76U", "77H", "79φΩ", "80OQΘ", "81N", "83¼∞", "84−≈≤≥→←↑↓ψ", "86w…ωΦ", "87½", "88Ψ", "89⅓⅛", "90%★", "94M", "96W", "98m"],
  math: ["16'", "20’", "24 ", "25.,:;", "27ι", "28j|", "29·", "30il!′", "31-", "32f", "34t", "36()[]", "37I²", "38³", "39⟨⟩εζτ*₊", "40”/ξ", "41rs°", "42J“", "43?", "46cν", "47z″", "48evγδχ", "49ay245679", "50gx0138–", "51Sηκλ", "52oθρ∂∫", "53qβ", "54b", "55dpσ", "56αμ", "58kΓ", "59FPTYhπ", "60Znuφħ", "61LΣ", "63Bψ", "64E√", "67V×ω∇", "68CR", "69X", "70Δ", "71<>%", "72+=±", "73GK−", "74ADOQΛΦÅ", "75Θ", "76NwΨ", "77U", "80HΩ", "83∞", "84≈≤≥→←↑↓⅛", "86⅓", "88m", "89¼", "90½★", "91…", "93M", "95W"],
  lean: ["18'", "19’", "23 ", "25.,:;", "28|ι′", "29ijl!·", "31ft-", "35ζ", "36I()[]", "37ε*", "38s”²³", "39⟨⟩ξ₊", "40r/°τ", "42Jc?“", "43e", "44z", "45v", "46g″", "47xyδ", "48γνχ", "50o012345789–κ6", "51βηρ", "52bkθλ∂∫", "53q", "54Spσ", "55ad", "56μ", "57Yhuαħ", "58Fn", "59LPπΓ", "60Tφ", "61B", "62EZΣ", "63V", "64RX√ψ", "65Δ", "67C×ω∇", "68K", "69AΛÅ", "71G<>%", "72DOQw", "73N+−=±Θ", "74UΦ", "76Ψ", "78H", "81Ω", "83∞", "84m≈≤≥→←↑↓", "87⅓⅛", "88…", "90M★", "91W", "94¼"],
};
const TABLE = Object.fromEntries(Object.entries(WIDTHS).map(([style, groups]) => [style, new Map(groups.flatMap((group) => [...group.slice(2)].map((c): [string, number] => [c, Number(group.slice(0, 2)) / 100])))])) as Record<Style, Map<string, number>>;

const sizeOf = ({ s, v }: Run, size: number) => size * (s === "word" ? WORD_SIZE : 1) * (v ? SMALL_SIZE : 1);
export const widthOf = (runs: readonly Run[], size: number): number =>
  runs.reduce((sum, run) => sum + [...run.t].reduce((w, c) => w + (TABLE[run.s].get(c) ?? 0.6), 0) * sizeOf(run, size), 0);

const UNIT = "(?:[kcmnμMG]?(?:Hz|eV|Pa|m|s|g|N|J|W|V|A|T|K|C|F|H|Ω)|°C|h|min|u|c)[²³]?(?:\\/(?:s²?|m[²³]?|kg|h|C|K|A)|\u00a0?[ ·](?:m|s)(?![a-z]))?";
/** A number with its unit, which is set like the words: "5 m/s". But in "2 m g" the m is a mass. */
const MEASURE = new RegExp(`[−+±]?\\d[\\d.,]*(?: × 10[⁻⁰¹²³⁴-⁹]+)? ${UNIT}(?![\\p{L}\\p{N}₀-₉²³])(?! [A-Za-zα-ω](?![a-z]))`, "gu");
const SMALL = /([₀-₉₊₋ₙₓₖᵢₘₑ]+|_\([^)]*\)|_[A-Za-zα-ω0-9]+)|([⁰¹²³⁴-⁹⁻ⁿ]+|\^\([^)]*\)|\^[−-]?(?:[\d.]+|.))/u;
const FUNCTION = new RegExp(`^(?:${FUNCTIONS}|log)$`);

/** Letters lean, digits and signs stand. */
const letters = (text: string, v?: -1 | 1): Run[] =>
  text.split(/([A-Za-zα-ωħ]+)/u).filter(Boolean).map((t) => ({ t, s: /^[A-Za-zα-ωħ]/u.test(t) && !FUNCTION.test(t) ? "lean" : "math", ...(v && { v }) }));

function formula(text: string): Run[] {
  return text.split(SMALL).flatMap((part, i): Run[] => {
    if (!part) return [];
    if (i % 3 === 0) return letters(part);
    const mark = plainDigits(part.replace(/^[_^]\(?/, "").replace(/\)$/, ""));
    const v = i % 3 === 1 ? -1 : 1;
    return isWord(mark) && !FUNCTION.test(mark) ? [{ t: mark, s: "word", v }] : letters(mark, v);
  });
}

/** A single letter in front of a word is an article or "I", not a symbol. */
const ARTICLE = /^(?:a|A|I)$/;
/** The words and formulas of one line, in their type. */
export function typeset(line: string): Run[] {
  const runs: Run[] = [];
  const add = (run: Run) => {
    const last = runs.at(-1);
    if (last && last.s === run.s && last.v === run.v) last.t += run.t;
    else runs.push({ ...run });
  };
  const measures = [...line.matchAll(MEASURE)];
  let from = 0;
  const rest = (text: string) => {
    if (!text) return;
    const parts = lowerParts(text).split(/((?<![\p{L}_^₀-₉])[A-Za-z]+(?:['’-][A-Za-z]+)*(?![\p{L}\p{N}₀-₉_^²³′]))/u);
    const words = parts.map((part, i) => i % 2 === 1 && !FUNCTION.test(part) && (isWord(part.replace(/-.*/, "")) || (ARTICLE.test(part) && /^ ?$/.test(parts[i + 1] ?? "x") && isWord(parts[i + 2]))));
    // Signs and numbers belong to the formula beside them, or else to the words.
    const isFormula = parts.some((part, i) => !words[i] && /[A-Za-zα-ωħΓ-Ω∇∂√=]/u.test(part));
    parts.forEach((part, i) => {
      if (!part) return;
      if (words[i] || !isFormula) add({ t: part, s: "word" });
      else for (const run of formula(part)) add(run);
    });
  };
  for (const found of measures) {
    rest(line.slice(from, found.index));
    add({ t: found[0], s: "word" });
    from = found.index + found[0].length;
  }
  rest(line.slice(from));
  return runs;
}

/** A label for the description: without marks that only the eye needs. */
export const spoken = (label: string): string => label.replace(/\n/g, " ").replace(/_\(([^)]*)\)/g, " $1").replace(/_/g, " ").trim();

/** The size that a label claims: "10 m" is 10, "r = 2.5" is 2.5. Null when it claims none, or only roughly, as "0.7 × F" and "2 r" do. */
export function claimOf(label = ""): { value: number; unit: string } | null {
  const last = (label.split(/[=≈]/).at(-1) ?? "").trim();
  const found = new RegExp(`^([−-]?[\\d,]*\\.?\\d+) ?(°|${UNIT}|%)?$`, "u").exec(last);
  if (!found) return null;
  return { value: Number(found[1].replace(/,/g, "").replace("−", "-")), unit: found[2] ?? "" };
}

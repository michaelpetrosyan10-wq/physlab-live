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
  word: ["20'", "25.,:;|", "26’", "28·ij", "29l", "30 !′", "31/", "32()", "33[", "34]", "36₊ft", "37-", "38°r", "39⟨⟩", "40²³", "41ι", "42I", "431", "45”“", "49zc*", "50s–ζξ", "52?∂″∫y", "53v", "54τ×xak", "55JL", "56FεΓ7<>eu", "572γohn", "589g", "59E3Σbdpq", "60TS5+±ν−", "61χ", "6268=ZδθκλρP", "634B", "64CV√R", "65ασΛK", "660YβημΔħ", "67X∇", "68AÅD", "69U", "70H", "71GN", "74πOw", "75Q…", "79φΩ", "80Θ", "83∞", "84¼≈≤≥→←↑↓ψ½", "85M", "86ωΦ", "87m", "88ΨW", "89⅓⅛", "90★", "95%"],
  math: ["16'", "20’", "24 ", "25.,:;", "27ι", "28j|", "29·", "30il!′", "31-", "32f", "34t", "36()[]", "37I²", "38³", "39⟨⟩εζτ*₊", "40”/ξ", "41rs°", "42J“", "43?", "46cν", "47z″", "48evγδχ", "49ay245679", "50gx0138–", "51Sηκλ", "52oθρ∂∫", "53qβ", "54b", "55dpσ", "56αμ", "58kΓ", "59FPTYhπ", "60Znuφħ", "61LΣ", "63Bψ", "64E√", "67V×ω∇", "68CR", "69X", "70Δ", "71<>%", "72+=±", "73GK−", "74ADOQΛΦÅ", "75Θ", "76NwΨ", "77U", "80HΩ", "83∞", "84≈≤≥→←↑↓⅛", "86⅓", "88m", "89¼", "90½★", "91…", "93M", "95W"],
  lean: ["18'", "19’", "23 ", "25.,:;", "28|ι′", "29ijl!·", "31ft-", "35ζ", "36I()[]", "37ε*", "38s”²³", "39⟨⟩ξ₊", "40r/°τ", "42Jc?“", "43e", "44z", "45v", "46g″", "47xyδ", "48γνχ", "50o012345789–κ6", "51βηρ", "52bkθλ∂∫", "53q", "54Spσ", "55ad", "56μ", "57Yhuαħ", "58Fn", "59LPπΓ", "60Tφ", "61B", "62EZΣ", "63V", "64RX√ψ", "65Δ", "67C×ω∇", "68K", "69AΛÅ", "71G<>%", "72DOQw", "73N+−=±Θ", "74UΦ", "76Ψ", "78H", "81Ω", "83∞", "84m≈≤≥→←↑↓", "87⅓⅛", "88…", "90M★", "91W", "94¼"],
};
const TABLE = Object.fromEntries(Object.entries(WIDTHS).map(([style, groups]) => [style, new Map(groups.flatMap((group) => [...group.slice(2)].map((c): [string, number] => [c, Number(group.slice(0, 2)) / 100])))])) as Record<Style, Map<string, number>>;

const sizeOf = ({ s, v }: Run, size: number) => size * (s === "word" ? WORD_SIZE : 1) * (v ? SMALL_SIZE : 1);
/** The leaning f hangs over its own width by 0.15 on each side, into the line beside "h f", and the tail of a y by half as much to the left. A label is centered, so this room counts twice. */
const has = (run: Run | undefined, at: 0 | -1, letter: string) => run?.s === "lean" && !run.v && run.t.at(at) === letter;
export const widthOf = (runs: readonly Run[], size: number): number =>
  runs.reduce((sum, run) => sum + [...run.t].reduce((w, c) => w + (TABLE[run.s].get(c) ?? 0.6), 0) * sizeOf(run, size), 0) + (has(runs[0], 0, "f") || has(runs.at(-1), -1, "f") ? 0.3 * size : has(runs[0], 0, "y") ? 0.15 * size : 0);

const UNIT = "(?:[kcmnμMG]?(?:Hz|eV|Pa|m|s|g|N|J|W|V|A|T|K|C|F|H|Ω)|°C|h(?!\\/)|min|rad|u|c)[²³]?(?:\\/(?:s²?|m[²³]?|kg|h|C|K|A)|\u00a0?[ ·](?:m|s)(?![a-z]))?";
/** A number with its unit, which is set like the words: "5 m/s". But in "2 m g" the m is a mass, and in "2 h/t" the h is a height. */
const MEASURE = new RegExp(`[−+±]?\\d[\\d.,]*(?: × 10[⁻⁰¹²³⁴-⁹]+| [mb]illion)? ${UNIT}(?![\\p{L}\\p{N}₀-₉²³])(?! [A-Za-zα-ω](?![a-z]))`, "gu");
/** The unit behind the name of an axis: "speed, km/s". */
const UNIT_OF_AXIS = new RegExp(`(?<=[a-z]{3}, )${UNIT}$`, "u");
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
    // "e^(ikx)" is no word: the i of a turning number and what stands beside it.
    // The marks of σ_ex and μ_pz are two letters, not a word: which spin, and which direction.
    return isWord(mark) && !FUNCTION.test(mark) && !/^[ep][xyz]$/.test(mark) && !(v === 1 && /^i[a-z]{1,2}$/.test(mark)) ? [{ t: mark, s: "word", v }] : letters(mark, v);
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
  const ofAxis = UNIT_OF_AXIS.exec(line);
  const measures = [...line.matchAll(MEASURE), ...(ofAxis ? [ofAxis] : [])];
  let from = 0;
  const rest = (text: string) => {
    if (!text) return;
    const parts = lowerParts(text).split(/((?<![\p{L}_^₀-₉]|\^\([^()]*)[A-Za-z]+(?:['’-][A-Za-z]+)*(?![\p{L}\p{N}₀-₉_^²³′]))/u);
    const words = parts.map((part, i) => i % 2 === 1 && !FUNCTION.test(part) && (isWord(part.replace(/-.*/, "")) || /^X-rays?$/.test(part) || (ARTICLE.test(part) && /^ ?$/.test(parts[i + 1] ?? "x") && isWord(parts[i + 2]))));
    // Signs and numbers belong to the formula beside them, or else to the words. ⟨3 | 1⟩ is an amplitude, and a × on its own stands between arrows, like a lone =.
    const isFormula = parts.some((part, i) => !words[i] && /[A-Za-zα-ωħΓ-Ω∇∂√=⟨]|^×$/u.test(part));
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

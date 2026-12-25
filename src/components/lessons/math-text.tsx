import { Fragment, type ReactNode } from "react";
import { FUNCTIONS, isWord, lowerParts, plainDigits, readEquationLine, type Stretch } from "./equation";
import { Equation } from "./equation-view";
import { findFormulas, splitDisplay } from "./formula";

/** Longer formulas than this may break across lines, so that they never leave a phone's screen. */
const UNBROKEN = 26;

/** A symbol with a name under it, typed "T_c". */
const NAMED = /([A-Za-zα-ωħΔΩ∇])_([A-Za-zα-ω]+)/u;

/** Letters lean, numbers and signs stand, and words stay in the type of the text. */
const lean = (text: string): ReactNode =>
  lowerParts(text).split(new RegExp(NAMED, "gu")).map((part, i) =>
    i % 3 === 0 ? <Fragment key={i}>{leanLetters(part)}</Fragment> : i % 3 === 1 ? <i key={i}>{part}</i> : <sub key={i} className="text-[0.7em] leading-none"><i>{part}</i></sub>);

const UPRIGHT = new RegExp(`^(?:${FUNCTIONS})$`);

/** Small marks that the math font lacks: every low one, and powers other than ¹, ² and ³. They are made of its own digits instead. */
const SMALL = /([⁰¹²³⁴-⁹⁻ⁿ]*[⁰⁴-⁹⁻ⁿ][⁰¹²³⁴-⁹⁻ⁿ]*)|([₀-₉₊₋ₙₓₖᵢₘₑ]+)/u;
const digits = (marks: string): ReactNode => plainDigits(marks).split(/([a-z]+)/).map((part, i) => (i % 2 ? <i key={i}>{part}</i> : part));
const upright = (text: string): ReactNode =>
  text.split(SMALL).map((part, i) =>
    !part || i % 3 === 0 ? part : i % 3 === 1 ? <sup key={i} className="text-[0.66em] leading-none">{digits(part)}</sup> : <sub key={i} className="text-[0.66em] leading-none">{digits(part)}</sub>);

const leanLetters = (text: string) =>
  text.split(/([A-Za-zα-ωħΓΔΛΣΦΨΩ\u0304]+)/u).map((part, i, all) =>
    i % 2 === 0 ? <Fragment key={i}>{upright(part)}</Fragment> : UPRIGHT.test(part) ? part :
      isWord(part, all[i - 2]) || (part === "a" && all[i + 1] === " " && isWord(all[i + 2])) ? <span key={i} className="font-sans text-[0.91em]">{part}</span> : <i key={i} className={part === "χ" ? "mx-[0.12em]" : undefined}>{part}</i>);

/** What "^" raises: a whole bracket, or one letter or number. Powers inside powers are raised again. */
function Raised({ text }: { text: string }): ReactNode {
  const mark = text.indexOf("^");
  if (mark < 0) return lean(text);
  let end = mark + 1;
  if (text[end] === "(") {
    let depth = 0;
    do depth += text[end] === "(" ? 1 : text[end] === ")" ? -1 : 0;
    while (++end < text.length && depth > 0);
  } else end += /^[−-]?√?(?:\d+(?:\.\d+)?|.)/u.exec(text.slice(end))?.[0].length ?? 0;
  const power = text.slice(mark + 1, end).replace(/^\((.*)\)$/, "$1").replace(/[ \u00a0]([+−])[ \u00a0]/g, "\u200a$1\u200a");
  return <>{lean(text.slice(0, mark))}<sup className="text-[0.75em]"><Raised text={power} /></sup><Raised text={text.slice(end)} /></>;
}

/** States and short brackets without words, which are never cut in two, and the spaces between factors, where no line ends either. */
const CLOSED = /\|[^|⟨⟩]*⟩|\((?![^()]*[a-z]{3})[^()]{1,24}\)/g;
const BETWEEN_FACTORS = /(?<![=≈≠<>≥≤→×÷+−±·,/…]|[a-z]{3}) (?![=≈≠<>≥≤→×÷+−±·/…]|[a-z]{3})/g;
/** A slash or bar with something right behind it, as in "∂v/∂x" and "|a + b|²". Browsers would end a line there. */
const TIED = /[/|](?=\S)/g;
/** Makes a formula break only at its signs. "2eV/h" holds e times V, and no electronvolts. */
const prepare = (text: string) =>
  text.replace(CLOSED, (part) => part.replaceAll(" ", "\u00a0")).replace(BETWEEN_FACTORS, "\u00a0").replace(/(?<=\d)eV(?=\/h)/, "e\u200aV").replace(TIED, "$&\u2060");

/** Beside "ky" and "kz" the letters "kx" are a part of the arrow k. Alone they are k times x. */
const PART_OF_K = /(?<!\p{L})kx(?!\p{L})/gu;

/** Lesson text with its formulas in math type. */
export function MathText({ children }: { children: string }) {
  const hasParts = /(?<!\p{L})k[yz](?!\p{L})/u.test(children);
  return findFormulas(children).map(({ text, math }, i) =>
    math ? (
      <span key={i} className={`font-math text-[1.1em] leading-none ${text.length > UNBROKEN ? "" : "whitespace-nowrap"}`}><Raised text={prepare(hasParts ? text.replace(PART_OF_K, "k_x") : text)} /></span>
    ) : <Fragment key={i}>{plain(text)}</Fragment>);
}

/** A symbol with a name under it, a part of a vector ("vx"), or a power, in the middle of words. */
const MARKED = /((?<!\p{L})\p{L}_[A-Za-zα-ω]+|(?<!\p{L})(?:[vaFEALPgh][xyz]|B[xz]|(?<=[a-z,(] )By)(?!\p{L})′?|(?:(?<!\p{L})\p{L}|\d+(?:\.\d+)?)?\^(?:\((?:[^()]|\([^()]*\))*\)|[−-]?(?:\d+(?:\.\d+)?|\p{L})))/u;

/** The space between a number and its unit, and the ones in "6 × 10⁸". A line never ends there. */
const UNIT_SPACE = /(?<=[\d⁰-⁹]|^) (?=(?:°C|[kcmnμMG]?(?:m|s|g|N|J|W|V|A|T|K|C|F|Hz|eV|Pa|Ω))(?!\p{L}))/gu;
const POWER_OF_TEN = /(?<=\d) × (?=10[⁰¹²³⁴-⁹⁻])/g;
/** A short sum in brackets with a power, such as "(1 + 0.1)²". */
const RAISED_SUM = /\([\d.]+(?: [+−×] [\d.]+)+\)(?=[²³])/g;
const keepTogether = (text: string) => text.replace(UNIT_SPACE, "\u00a0").replace(POWER_OF_TEN, "\u00a0×\u00a0").replace(RAISED_SUM, (part) => part.replaceAll(" ", "\u00a0"));

/** Words, in which only marked symbols are set in math type. Numbers stay in the type of the text. */
const plain = (text: string): ReactNode =>
  keepTogether(text).split(MARKED).map((part, i, all) =>
    // Where the sign itself is explained, "5^3" stays as it is typed.
    i % 2 && !all[i - 1].includes("sign ^") ? <span key={i} className={`whitespace-nowrap ${/^\d/.test(part) ? "" : "font-math text-[1.1em] leading-none"}`}><Raised text={part} /></span> : part);

/** Three sizes for long and short equations, a little smaller on the narrowest phones. */
const sizes = (length: number) =>
  length > 44 ? "text-[19px] max-[379px]:text-[18px] min-[740px]:text-[23px]" :
    length > UNBROKEN ? "text-[23px] max-[379px]:text-[21px] min-[740px]:text-[27px]" : "text-[28px] max-[379px]:text-[26px] min-[740px]:text-[31px]";

/** Words longer than this get a line of their own. */
const SHORT_WORDS = 14;
const ROW = "flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5";

/** Equations on a line of their own, with the few words that belong to them. What is still too wide for a phone scrolls. */
function Display({ parts }: { parts: Stretch[] }) {
  const size = sizes(Math.max(...parts.map(({ text, math }) => (math ? text.length : 0))));
  const show = ({ text, math }: Stretch, key: number) =>
    <span key={key} className={`max-w-full ${math ? `leading-[1.5] ${size}` : text.length > SHORT_WORDS ? "basis-full" : ""}`}>{math ? <Equation text={text} /> : <MathText>{text}</MathText>}</span>;
  const leads = (part?: Stretch) => part && !part.math && part.text.length <= SHORT_WORDS;
  return (
    <div className={`my-4 ${ROW} overflow-x-auto rounded-2xl bg-raised px-4 py-3.5 text-center`}>
      {parts.map((part, i) =>
        // "and" goes to the next line together with its equation.
        leads(part) && parts[i + 1] ? <span key={i} className={`max-w-full ${ROW}`}>{show(part, i)}{show(parts[i + 1], i + 1)}</span> : !leads(parts[i - 1]) && show(part, i))}
    </div>
  );
}

/** A paragraph of a lesson. Equations that stand alone are set apart from the text. */
export function Paragraph({ text }: { text: string }) {
  const line = readEquationLine(text);
  if (line) return <Display parts={line} />;
  return splitDisplay(text).map((block) =>
    block.math ? <Display key={block.text} parts={[block]} /> : <p key={block.text}><MathText>{block.text}</MathText></p>);
}

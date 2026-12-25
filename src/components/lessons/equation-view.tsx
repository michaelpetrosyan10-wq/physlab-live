import { Fragment, type ReactNode } from "react";
import { cutOutside, isWord, parseFormula, plainDigits, SIGN, type Term } from "./equation";

/*
 * Equations are drawn with HTML and a few strokes instead of MathML. MathML
 * needs a font with a math table for its roots and tall brackets, and without
 * one browsers leave the root sign out, which would change the physics.
 */

const PARTS = /^(\d[\d.,]*|(?:(?![ₙₓₖᵢₘₑ])[\p{L}\u0304])+|[^\p{L}\d]?)(\d?)(?:_([A-Za-zα-ω]+))?([₀-₉₊₋ₙₓₖᵢₘₑ]*)([′″]*)([⁰¹²³⁴-⁹⁻ⁿ]*)$/u;

const lean = (text: string) => (/\p{L}/u.test(text) ? <i>{text}</i> : text);

const SPACES: Record<string, string> = { "·": "mx-[0.14em]", "|": "mx-[0.14em]", ",": "mr-[0.2em]", "⟨": "" };

type Place = "between" | "leading" | "goes on";
/** Where a term stands: free, in a fraction or a state, where inner fractions keep their slash, or in a power, which is small as well. */
type Room = "free" | "line" | "power";

/** A leading minus sticks to what follows. A sign that starts a new line has its space from the text around it. In a power there is little space. */
function Sign({ text, place, room }: { text: string; place: Place; room: Room }) {
  const space = place === "goes on" ? "mr-[0.26em]" : place === "leading" && /[−+]/.test(text) ? "" : SPACES[text] ?? (room === "power" ? "mx-[0.1em]" : "mx-[0.26em]");
  return <span className={space}>{text}</span>;
}

const WORD = "font-sans text-[0.76em]";
/** Units such as "V/m" are mostly capitals, which look too small at that size. */
const wordClass = (text: string) => (isWord(text.split(" ")[0]) || text.startsWith("a ") ? WORD : "font-sans text-[0.84em]");
/** Inside a power the marks are not made much smaller again, so that they can be read on a phone. */
const small = (room: Room) => (room === "power" ? "text-[0.84em] leading-none" : "text-[0.66em] leading-none");

/** One symbol or number, with its small and raised marks. A word may have them too, as in "step₁", but "dc₁", "iB_y" and "At" are symbols. */
function Leaf({ text, room }: { text: string; room: Room }) {
  const [, base = text, digit = "", name = "", low = "", primes = "", high = ""] = PARTS.exec(text) ?? [];
  const under = name || digit || plainDigits(low);
  const over = plainDigits(high);
  return (
    <>
      {base === "log" ? base : base.length > 2 && isWord(base) ? <span className={WORD}>{base}</span> : lean(base)}{primes}
      {under && over ? (
        <span className={`ml-[0.06em] inline-flex flex-col align-middle ${room === "power" ? "text-[0.76em]" : "text-[0.62em]"} leading-[1.06]`}><span>{lean(over)}</span><span>{lean(under)}</span></span>
      ) : under ? <sub className={small(room)}>{lean(under)}</sub> : over && <Raised room={room}>{lean(over)}</Raised>}
    </>
  );
}

const Raised = ({ children, room }: { children: ReactNode; room: Room }) => <sup className={`ml-[0.04em] ${small(room)}`}>{children}</sup>;

/** True for terms with a fraction in them, whose brackets have to grow. */
const isTall = (terms: Term[]): boolean =>
  terms.some((term) => term.kind === "fraction" || ("inner" in term && isTall(term.inner)) || (term.kind === "power" && isTall([term.base])));

/** Long words in brackets go on to the next line, and then leave room for the sign in front. */
const isWordy = (terms: Term[]) => terms.some((term) => term.kind === "word" && term.text.length > 24);

/** A stroke that is stretched to the height of its parent but keeps its thickness. */
const Stroke = ({ path, side }: { path: string; side: string }) => (
  <svg viewBox="0 0 10 20" preserveAspectRatio="none" className={`absolute inset-y-0 h-full ${side}`} aria-hidden>
    <path d={path} fill="none" stroke="currentColor" strokeWidth="0.062em" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
  </svg>
);

function Group({ term: { open, close, inner }, room }: { term: Extract<Term, { kind: "group" }>; room: Room }) {
  if (room !== "free" || !isTall(inner)) return <>{open}<Row terms={inner} room={room} />{close}</>;
  const [left, right] = open === "(" ? ["M8 0.5C1.5 5 1.5 15 8 19.5", "M2 0.5C8.5 5 8.5 15 2 19.5"] : ["M8 0.5H3V19.5H8", "M2 0.5H7V19.5H2"];
  return (
    <span className={`relative inline-block ${isWordy(inner) ? "max-w-[calc(100%-2em)]" : "max-w-full"} pl-[0.38em] pr-[0.44em]`}>
      <Stroke path={left} side="left-0 w-[0.36em]" />
      <Row terms={inner} />
      <Stroke path={right} side="right-0 w-[0.36em]" />
    </span>
  );
}

const mark = (term?: Term): string => (term?.kind === "leaf" ? term.text : "");
const isSign = (term?: Term) => SIGN.test(mark(term));
/** A small step at the end of a product, as in "cos ω t dt". It stands a little apart. */
const isStep = (term: Term) => /^d[a-zθφ]$/.test(mark(term));
/** The terms of a state such as "|3/2, ½⟩" stay on one line. */
const inState = (terms: Term[], i: number) => {
  const isBar = (text: string) => /^[|⟨⟩]$/.test(text);
  return terms.slice(0, i).map(mark).findLast(isBar) === "|" && terms.slice(i + 1).map(mark).find(isBar) === "⟩";
};

function Row({ terms, room = "free", goesOn = false }: { terms: Term[]; room?: Room; goesOn?: boolean }) {
  return terms.map((term, i) => {
    // In "j, j − 1, ... −j" the minus belongs to the last one.
    const place = i === 0 ? (goesOn ? "goes on" : "leading") : isSign(terms[i - 1]) || mark(terms[i - 1]) === "..." ? "leading" : "between";
    const next = terms[i + 1];
    if (term.kind === "leaf" && isSign(term)) return <Sign key={i} text={term.text} place={place} room={room} />;
    if (term.kind === "word") return <span key={i} className={`whitespace-normal ${wordClass(term.text)} ${place === "between" ? "ml-[0.36em]" : ""} ${next && (mark(next) === "⟨" || (!isSign(next) && mark(next) !== "⟩")) ? "mr-[0.36em]" : ""}`}>{term.text}</span>;
    const space = mark(term) === "..." ? "mr-[0.26em]" : place !== "between" ? "" : isStep(term) ? "ml-[0.16em]" : term.kind === "function" ? "ml-[0.14em]" : "";
    const part = <Part term={term} room={room === "free" && inState(terms, i) ? "line" : room} />;
    return space ? <span key={i} className={space}>{part}</span> : <Fragment key={i}>{part}</Fragment>;
  });
}

const Bracketed = ({ terms, room, when }: { terms: Term[]; room: Room; when: boolean }) => <>{when && "("}<Row terms={terms} room={room} />{when && ")"}</>;

function Part({ term, room }: { term: Term; room: Room }): ReactNode {
  switch (term.kind) {
    case "leaf": return /^[[\]]$/.test(term.text) ? <span className="align-middle text-[2.1em] font-light leading-none">{term.text}</span> : <Leaf text={term.text} room={room} />;
    case "word": return term.text;
    case "group": return <Group term={term} room={room} />;
    case "root":
      return (
        <span className="relative ml-[0.08em] inline-block border-t-[0.062em] border-current pl-[0.62em] pr-[0.1em] pt-[0.06em] leading-[1.15]">
          <Stroke path="M0.4 12L2.6 10.8L5.6 19.4L9.9 0" side="left-0 w-[0.6em] overflow-visible" />
          <Row terms={term.inner} room={room} />
        </span>
      );
    case "function": {
      const [, name, power] = /^([a-z]+)(.*)$/.exec(term.name) ?? [];
      return <>{name}{power && <Raised room={room}>{plainDigits(power)}</Raised>}{term.inner[0]?.kind !== "group" && "\u2009"}<Row terms={term.inner} room={room} /></>;
    }
    case "power": {
      const raised = <Row terms={term.raised} room="power" />;
      if (room !== "free" || !isTall([term.base])) return <><Part term={term.base} room={room} /><Raised room={room}>{raised}</Raised></>;
      return <span className="inline-flex items-start"><span><Part term={term.base} room={room} /></span><span className="text-[0.66em] leading-none">{raised}</span></span>;
    }
    case "fraction":
      // On one line, brackets do the work of the bar.
      if (room !== "free") return <><Bracketed terms={term.top} room={room} when={term.top.some(isSign)} />/<Bracketed terms={term.bottom} room={room} when={term.bottom.length > 1} /></>;
      return (
        // Two rows of equal height, so that the bar lies on the middle of the line.
        <span className="mx-[0.12em] inline-grid grid-rows-[1fr_1fr] justify-items-center align-middle text-[0.86em] leading-[1.24]">
          <span className="self-end px-[0.2em]"><Row terms={term.top} room="line" /></span>
          <span className="w-full border-t-[0.07em] border-current px-[0.2em] pt-[0.18em] text-center"><Row terms={term.bottom} room="line" /></span>
        </span>
      );
  }
}

/** Sides longer than this may also break before a plus, minus or times sign. */
const LONG_SIDE = 26;
/** Beyond this length square brackets may be broken open too, but only long ones: "[1 − x (1 − 2 s)]²" stays whole. */
const VERY_LONG = 56;
const LONG_BRACKET = new RegExp(`\\[[^\\]]{${LONG_SIDE},}\\]`);
/** Products up to this length stay on one line, so that "+ ω × r" is not cut into "+ ω" and "× r". */
const SHORT_TERM = 24;
/** Where an equation may go on to the next line. The "+ …" at the end of a series never stands there alone. */
const pieces = (formula: string): string[] =>
  cutOutside(formula, /^=/).flatMap((side) => {
    if (side.length <= LONG_SIDE) return [side];
    const closed = side.length > VERY_LONG && LONG_BRACKET.test(side) ? "(" : "([";
    return cutOutside(side, /^ (?:[+−±] (?!…|\.{3})|\])/, closed).flatMap((term) => (term.length > SHORT_TERM ? cutOutside(term, /^ × /, closed) : [term]));
  }).filter(Boolean);

/** A whole equation. It is read out as it was typed. */
export function Equation({ text }: { text: string }) {
  return (
    <span role="math" aria-label={text}>
      <span aria-hidden className="font-math">
        {pieces(text).map((piece, i) => <Fragment key={i}>{i > 0 && " "}<span className="whitespace-nowrap"><Row terms={parseFormula(piece)} goesOn={i > 0} /></span></Fragment>)}
      </span>
    </span>
  );
}

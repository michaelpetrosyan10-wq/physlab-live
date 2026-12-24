import type { Drawing, Label } from "@/lib/sketch/board";
import { SMALL_SIZE, WORD_SIZE, type Run } from "@/lib/sketch/label";
import "./sketch.css";

/** "blue.fill" is a color of the board. sketch.css holds them for both themes. */
const color = (paint: string) => `var(--sk-${paint.replace(".", "-")})`;

const TYPE: Record<Run["s"], string> = { word: "font-sans font-semibold", math: "font-math", lean: "font-math italic" };

/** Small marks stand lower or higher, and what follows goes back to the line. */
function Text({ x, y, z, color: paint, runs, rim }: Label & { rim: string }) {
  const drop = ({ v }: Run) => (v === -1 ? z * 0.2 : v === 1 ? -z * 0.36 : 0);
  return (
    <text x={x} y={y} fontSize={z} textAnchor="middle" fontWeight={500} fill={`var(--sk-${paint}-text, var(--sk-${paint}))`} stroke={rim} strokeWidth={z * 0.24} strokeLinejoin="round" paintOrder="stroke" xmlSpace="preserve">
      {runs.map((run, i) => {
        const dy = drop(run) - (i ? drop(runs[i - 1]) : 0);
        const size = z * (run.s === "word" ? WORD_SIZE : 1) * (run.v ? SMALL_SIZE : 1);
        return <tspan key={i} className={TYPE[run.s]} fontSize={size === z ? undefined : Number(size.toFixed(1))} dy={dy ? Number(dy.toFixed(1)) : undefined}>{run.t}</tspan>;
      })}
    </text>
  );
}

/** What the finger of a line does to a sketch. */
export interface Finger {
  /** These parts come out strongly, and the others step back. */
  lit: readonly string[];
  /** These are not on the board yet. */
  waiting: readonly string[];
}
export const NO_FINGER: Finger = { lit: [], waiting: [] };

/** A drawing on the board. */
export function SketchPicture({ drawing: { w, h, marks, labels, words }, finger: { lit, waiting } = NO_FINGER, className }: { drawing: Drawing; finger?: Finger; className?: string }) {
  const points = lit.length > 0;
  const isLit = (names?: string[]) => points && !!names?.some((name) => lit.includes(name));
  const part = (names?: string[]) => (names?.some((name) => waiting.includes(name)) ? "waiting" : points ? (isLit(names) ? "lit" : "back") : "");
  // The rim of a label is as pale as the area it stands on. A label that has stepped back needs none.
  const bold = new Set(marks.flatMap(({ fill, n }) => (fill && isLit(n) ? [fill] : [])));
  const rimOf = ({ rim, n }: Label) => (rim === "none" || (points && rim !== "board" && !isLit(n)) ? "none" : points && rim !== "board" && !bold.has(rim) ? `color-mix(in srgb, ${color(rim)} 24%, var(--sk-board))` : color(rim));
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={words} className={className}>
      <g>
        {marks.map(({ d, fill, line, w: wide = 0, dash, n }, i) => (
          <path
            key={i} d={d} data-part={part(n)} fill={fill ? color(fill) : "none"}
            // A finger makes lines and arrows a little bolder.
            stroke={line ? color(line) : isLit(n) && fill && !/[.]|board|light|dark|skin/.test(fill) ? color(fill) : undefined}
            strokeWidth={line ? wide * (isLit(n) && !dash ? 1.3 : 1) : 1.6}
            strokeDasharray={dash} strokeLinecap={line ? "round" : undefined} strokeLinejoin="round"
          />
        ))}
        {labels.map((label, i) => <g key={i} data-part={part(label.n)}><Text {...label} rim={rimOf(label)} /></g>)}
      </g>
    </svg>
  );
}

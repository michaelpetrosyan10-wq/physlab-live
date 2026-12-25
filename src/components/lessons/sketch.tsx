import type { Drawing, Label } from "@/lib/sketch/board";
import { SMALL_SIZE, WORD_SIZE, type Run } from "@/lib/sketch/label";
import "./sketch.css";

/** "blue.fill" is a color of the board. sketch.css holds them for both themes. "shade.30" is a gray that is 30 percent light, the same in both. */
const color = (paint: string) => (paint.startsWith("shade.") ? `color-mix(in srgb, var(--sk-light) ${paint.slice(6)}%, var(--sk-dark))` : `var(--sk-${paint.replace(".", "-")})`);

const TYPE: Record<Run["s"], string> = { word: "font-sans font-semibold", math: "font-math", lean: "font-math italic" };

/** Small marks stand lower or higher, and what follows goes back to the line. */
function Text({ x, y, z, color: paint, runs, rim }: Label & { rim: string }) {
  const drop = ({ v }: Run) => (v === -1 ? z * 0.2 : v === 1 ? -z * 0.36 : 0);
  const place = { x, y, fontSize: z, textAnchor: "middle", fontWeight: 500, xmlSpace: "preserve" } as const;
  const around = { stroke: rim, strokeWidth: z * 0.24, strokeLinejoin: "round" } as const;
  const letters = runs.map((run, i) => {
    const dy = drop(run) - (i ? drop(runs[i - 1]) : 0);
    const size = z * (run.s === "word" ? WORD_SIZE : 1) * (run.v ? SMALL_SIZE : 1);
    return <tspan key={i} className={TYPE[run.s]} fontSize={size === z ? undefined : Number(size.toFixed(1))} dy={dy ? Number(dy.toFixed(1)) : undefined}>{run.t}</tspan>;
  });
  // The rim of a small mark would cut into the letter before it, so with more than one run all rims lie under all letters.
  const apart = runs.length > 1 && rim !== "none";
  return (
    <>
      {apart && <text {...place} {...around} fill="none">{letters}</text>}
      <text {...place} {...(!apart && { ...around, paintOrder: "stroke" })} fill={`var(--sk-${paint}-text, var(--sk-${paint}))`}>{letters}</text>
    </>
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
  const bold = new Set(marks.flatMap(({ fill, line, n }) => (isLit(n) ? [fill, line] : [])));
  // An area that is still to come leaves no rim of its color around the labels on it.
  const absent = (rim: string) => { const areas = waiting.length ? marks.filter(({ fill }) => fill === rim) : []; return areas.length > 0 && areas.every(({ n }) => part(n) === "waiting"); };
  const rimOf = ({ rim: under, n }: Label, rim = absent(under) ? "board" : under) => (rim === "none" || (points && rim !== "board" && !isLit(n)) ? "none" : points && rim !== "board" && !bold.has(rim) ? `color-mix(in srgb, ${color(rim)} 24%, var(--sk-board))` : color(rim));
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

"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/controls";
import type { Step } from "@/lib/lessons/types";
import { MathText, Paragraph } from "./math-text";
import type { Finger } from "./sketch";

type StepOf<K extends Step["kind"]> = Extract<Step, { kind: K }>;

export const Heading = ({ children }: { children: ReactNode }) => (
  <h2 className="text-[26px] font-extrabold min-[740px]:text-[29px]">{/* A title with a small letter in it, such as s_w. */ typeof children === "string" && children.includes("_") ? <MathText>{children}</MathText> : children}</h2>
);
/** `sketch` stands behind the paragraph with the number `after`. */
export const Text = ({ body, sketch, after = 1 }: { body: string[]; sketch?: ReactNode; after?: number }) =>
  sketch ? <><Text body={body.slice(0, after)} />{sketch}<Text body={body.slice(after)} /></> : body.length > 0 && (
    <div className="mt-2.5 space-y-3 text-lg">{body.map((text) => <Paragraph key={text} text={text} />)}</div>
  );

/**
 * A calculation the way a teacher does it at the board: one line, then the
 * reason for it, then the next. Whoever has been past it before sees all of it.
 * A line can point into the sketch of the step. Its parts come out strongly
 * while the line is the newest one, and whenever the mouse or a finger is on it.
 * Parts with a plus in front are drawn only when their line comes.
 */
export function Work({ step, seen, next, sketch, after, onPoint }: { step: StepOf<"work">; seen: boolean; next: ReactNode; sketch?: ReactNode; after?: number; onPoint?: (finger: Finger) => void }) {
  /** How many lines are there, and which of them came last. */
  const [{ count, first }, setLines] = useState({ count: 0, first: 0 });
  const newest = useRef<HTMLLIElement>(null);
  /** The line under the mouse, or the one that was touched last. */
  const [touched, setTouched] = useState<number | null>(null);
  const total = step.lines.length;
  /** On a phone the sketch then stays at the top, and every line has to stop below it, also those that point nowhere. */
  const stays = step.lines.some(({ point }) => point);
  const shown = seen ? total : count;
  const coming = step.lines.at(shown === total ? total : shown);
  useEffect(() => {
    if (count === 0) return;
    // The new line and the buttons under it stay in sight, and the screen reader goes on at the line.
    newest.current?.focus({ preventScroll: true });
    newest.current?.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [count, first]);
  // Whoever asked for all lines at once sees the whole sketch first.
  const current = touched ?? (seen || first < count - 1 ? -1 : count - 1);
  const finger = useMemo((): Finger => ({
    lit: step.lines[current]?.point?.map((name) => name.replace(/^\+/, "")) ?? [],
    waiting: step.lines.slice(shown).flatMap(({ point }) => point?.filter((name) => name.startsWith("+")).map((name) => name.slice(1)) ?? []),
  }), [step, current, shown]);
  useEffect(() => onPoint?.(finger), [finger, onPoint]);
  return (
    <>
      <Heading>{step.title}</Heading>
      <Text body={step.body} sketch={sketch} after={after} />
      <ol className="mt-4" onPointerLeave={(e) => e.pointerType === "mouse" && setTouched(null)}>
        {step.lines.slice(0, shown).map((line, i) => (
          <li
            key={i} ref={i === first ? newest : undefined} tabIndex={-1} className={`flex gap-3.5 border-t-2 border-line py-3.5 outline-none last:border-b-2 ${stays ? "max-[739px]:[@media(min-height:600px)]:scroll-mt-[calc(54px+36svh)]" : ""}`}
            // A line that points nowhere leaves the finger where it is.
            onPointerEnter={(e) => e.pointerType === "mouse" && line.point && setTouched(i)} onClick={() => line.point && setTouched(i)}
          >
            <span aria-hidden className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full font-display text-base font-bold tabular-nums ${line.point && i === current ? "bg-ink text-inverse" : "bg-raised"}`}>{i + 1}</span>
            <div className="min-w-0 flex-1">
              <p className="text-[20px] font-semibold leading-snug"><MathText>{line.do}</MathText></p>
              <p className="mt-1.5 text-lg"><MathText>{line.why}</MathText></p>
            </div>
          </li>
        ))}
      </ol>
      {coming ? (
        <div className="mt-4">
          {coming.ask && <p className="mb-3.5 text-lg"><strong>Think first: </strong><MathText>{coming.ask}</MathText></p>}
          <div className="flex flex-wrap gap-2.5">
            <Button variant="primary" className="btn-large" onClick={() => { setLines({ count: shown + 1, first: shown }); setTouched(null); }}>{shown === 0 ? "Show the first line" : coming.ask ? "Show me" : "Next line"}</Button>
            <Button variant="quiet" className="btn-large" onClick={() => setLines({ count: total, first: shown })}>Show all lines</Button>
          </div>
        </div>
      ) : (
        <>
          {step.end && <p className="mt-4 rounded-2xl bg-raised px-4 py-3.5 text-lg"><MathText>{step.end}</MathText></p>}
          {next && <div className="mt-5">{next}</div>}
        </>
      )}
    </>
  );
}

/** `children` is the demo itself on narrow screens, or a way back to it on wide ones. */
export function Try({ step, next, children }: { step: StepOf<"try">; next: ReactNode; children: ReactNode }) {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Heading>{step.title}</Heading>
      <Text body={step.body} />
      {children}
      {shown && <p className="mt-4 rounded-2xl bg-raised px-4 py-3.5 text-lg"><MathText>{step.saw}</MathText></p>}
      <div className="mt-5 flex flex-wrap gap-2.5">
        {!shown && <Button className="btn-large" onClick={() => setShown(true)}>What should I have seen?</Button>}
        {next}
      </div>
    </>
  );
}

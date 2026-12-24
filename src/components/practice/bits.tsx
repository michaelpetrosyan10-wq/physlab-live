"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { MathText } from "@/components/lessons/math-text";
import { Button } from "@/components/ui/controls";
import { LINK } from "./link";

/** A way to a lesson that does not take this page away. */
export const ToLesson = ({ slug, at, children }: { slug: string; at?: string; children: ReactNode }) => (
  <Link href={`/lessons/${slug}${at ? `#at-${at}` : ""}`} prefetch={false} className={LINK}>{children}</Link>
);

/** The full stop behind the title of a lesson, unless it ends in a question mark of its own. */
export const stop = (title: string): string => (/[?!]$/.test(title) ? "" : ".");

export const Box = ({ children, className = "" }: { children: ReactNode; className?: string }) => <div className={`rounded-[18px] bg-raised px-4 py-4 min-[740px]:px-5 min-[740px]:py-5 ${className}`}>{children}</div>;
export const Title = ({ children }: { children: ReactNode }) => <h2 data-title tabIndex={-1} className="text-[26px] font-extrabold outline-none min-[740px]:text-[29px]">{children}</h2>;

/** Lines of a calculation, numbered as in the lessons, each on its own. A line can bring its reason along, which then stands under it. */
export function Lines({ lines, sense }: { lines: readonly (string | { do: string; why?: string })[]; sense?: string }) {
  return (
    <>
      <ol>
        {lines.map((line, i) => (
          <li key={i} className="flex gap-3.5 border-t-2 border-line py-3 last:border-b-2">
            <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-raised font-display text-base font-bold tabular-nums">{i + 1}</span>
            {typeof line === "string" ? <p className="min-w-0 flex-1 text-lg"><MathText>{line}</MathText></p> : (
              <div className="min-w-0 flex-1 text-lg"><p className="font-semibold"><MathText>{line.do}</MathText></p>{line.why && <p className="mt-1"><MathText>{line.why}</MathText></p>}</div>
            )}
          </li>
        ))}
      </ol>
      {sense && <p className="mt-3.5 text-lg"><strong>Does it make sense? </strong><MathText>{sense}</MathText></p>}
    </>
  );
}

/** How far a round has come: a mark for each thing in it, as at the top of a lesson. */
export function Steps({ at, of, name }: { at: number; of: number; name: string }) {
  return (
    <div className="flex items-center gap-3.5 text-base text-muted">
      <span className="whitespace-nowrap">{name} {Math.min(at + 1, of)} of {of}</span>
      <div className="flex flex-1 gap-[5px]" aria-hidden>
        {Array.from({ length: of }, (_, i) => <span key={i} className={`h-2 flex-1 rounded ${i < at ? "bg-flare" : "bg-line"}`} />)}
      </div>
    </div>
  );
}

/** Puts the top of the next thing in sight and tells screen readers where they are. */
export function toTop(box: HTMLElement | null) {
  if (!box) return;
  (box.querySelector<HTMLElement>("[data-title]") ?? box).focus({ preventScroll: true });
  if (box.getBoundingClientRect().top < 0 || box.getBoundingClientRect().top > innerHeight * 0.6) box.scrollIntoView({ block: "start" });
}

/** Moves the keyboard to an answer that has just appeared, and the page only as far as it takes to see its beginning. What was answered stays in sight. */
export function showAnswer(answer: HTMLElement | null) {
  if (!answer) return;
  answer.focus({ preventScroll: true });
  const { top } = answer.getBoundingClientRect();
  if (top > innerHeight * 0.72) scrollBy({ top: top - innerHeight * 0.55, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

interface PickProps<T> {
  label: string;
  value: T;
  options: readonly (readonly [value: T, name: string, note?: string])[];
  onPick: (value: T) => void;
}
/** One of a few. The chosen one is filled. */
export function Pick<T extends string | number | null>({ label, value, options, onPick }: PickProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2.5">
      {options.map(([v, name, note]) => (
        <Button key={String(v)} aria-pressed={v === value} onClick={() => onPick(v)} className="!whitespace-normal py-1.5 text-left">
          <span>{name}{note && <span className="block text-[15px] font-normal opacity-85 [font-family:var(--font-sans)]">{note}</span>}</span>
        </Button>
      ))}
    </div>
  );
}

export const Failed = ({ children, onAgain }: { children: ReactNode; onAgain: () => void }) => (
  <Box><p role="alert" className="text-lg">{children}</p><Button variant="primary" className="btn-large mt-5" onClick={onAgain}>Try again</Button></Box>
);

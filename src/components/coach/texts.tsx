"use client";

import { Check, X } from "lucide-react";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { findFormulas } from "@/components/lessons/formula";
import { MathText, Paragraph } from "@/components/lessons/math-text";
import { answerText, isRight } from "@/lib/study/coach-lines";
import type { Question } from "@/lib/study/questions";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/**
 * Moves the reader along when something new appears: the keyboard and the
 * screen reader go to it, and it comes into sight with the button below it.
 * Not on the first look at a page.
 */
export function useNewest<E extends HTMLElement>(count: number): RefObject<E | null> {
  const newest = useRef<E>(null), before = useRef(count);
  useEffect(() => {
    if (before.current === count) return;
    before.current = count;
    newest.current?.focus({ preventScroll: true });
    newest.current?.scrollIntoView({ block: "center", behavior: calm() ? "auto" : "smooth" });
  }, [count]);
  return newest;
}

/** Paragraphs that a teacher would say one after another. `shown` of them are there. */
export function Told({ texts, shown }: { texts: readonly string[]; shown: number }) {
  const newest = useNewest<HTMLDivElement>(shown);
  return (
    <div className="mt-3 space-y-4 text-[19px] leading-[1.6]">
      {texts.slice(0, shown).map((text, i) => <div key={i} ref={i === shown - 1 ? newest : undefined} tabIndex={-1} className="outline-none"><Paragraph text={text} /></div>)}
    </div>
  );
}

/** "50 − 20 = 30": a short sum in the middle of words. If it broke after the 50, that would look like the result. */
const SUM = /(?<![\d.,] ?|[×/÷·+−=≈] ?)[−√]?\d[\d.,]*(?: [×/÷·+−=≈] [−√]?\d[\d.,]*)+/g;
const TOGETHER = 24;
/** One line of a calculation. */
export const Line = ({ children }: { children: string }) => (
  <MathText>{findFormulas(children).map(({ text, math }) => (math ? text : text.replace(SUM, (sum) => (sum.length > TOGETHER ? sum : sum.replaceAll(" ", "\u00a0"))))).join("")}</MathText>
);

/** Lines of a calculation, each on its own, as the lessons show them. A single line needs no number, unless `from` says which one it is. */
export function Lines({ lines, newest, from }: { lines: readonly ReactNode[]; newest?: RefObject<HTMLLIElement | null>; from?: number }) {
  return (
    <ol className="mt-4">
      {lines.map((line, i) => (
        <li key={i} ref={i === lines.length - 1 ? newest : undefined} tabIndex={-1} className="flex gap-3.5 border-t-2 border-line py-3 outline-none last:border-b-2">
          {(from !== undefined || lines.length > 1) && <span aria-hidden className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-raised font-display text-base font-bold tabular-nums">{i + (from ?? 1)}</span>}
          <div className="min-w-0 flex-1 text-[19px] leading-snug max-[359px]:text-[17px]">{line}</div>
        </li>
      ))}
    </ol>
  );
}

const Mark = ({ right }: { right: boolean }) => {
  const Icon = right ? Check : X;
  return <span className={`mt-px grid size-6 shrink-0 place-items-center rounded-full ${right ? "bg-success text-success-soft" : "bg-danger text-danger-soft"}`}><Icon className="size-4" strokeWidth={3.6} aria-hidden /></span>;
};

/** The question this is about and what they answered, always in sight. The right answer joins them once we have worked it out together. */
export function QuestionCard({ step, given, solved }: { step: Question; given: number; solved: boolean }) {
  const right = isRight(step, given);
  return (
    <div className="max-w-[600px] rounded-[18px] bg-surface px-4 py-3.5 text-ink min-[740px]:px-5">
      <p className="font-display text-lg font-bold leading-snug"><MathText>{step.question}</MathText></p>
      <p className="mt-2.5 flex gap-2.5"><Mark right={right} /><span>You answered: <strong><MathText>{answerText(step, given)}</MathText></strong></span></p>
      {solved && !right && <p className="mt-1.5 flex gap-2.5"><Mark right /><span>The answer: <strong><MathText>{answerText(step, step.answer)}</MathText></strong></span></p>}
    </div>
  );
}

/** The plan for this kind of question, as a list to follow. */
export const Plan = ({ plan }: { plan: readonly string[] }) => (
  <ol className="mt-1.5 space-y-1.5 text-lg">
    {plan.map((line, i) => <li key={line} className="flex gap-3"><span aria-hidden className="w-4 shrink-0 text-right font-display font-bold tabular-nums">{i + 1}</span><span className="min-w-0"><MathText>{line}</MathText></span></li>)}
  </ol>
);

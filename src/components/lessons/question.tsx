"use client";

import { Check, X } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { AfterAnswer, Hint } from "@/components/coach/after";
import { noteMiss } from "@/components/coach/notes";
import { Button } from "@/components/ui/controls";
import { isClose } from "@/lib/lessons/types";
import { answerText } from "@/lib/study/coach-lines";
import { readNumber } from "@/lib/study/number";
import type { Question as AnyQuestion } from "@/lib/study/questions";
import { MathText } from "./math-text";

type Of<K extends AnyQuestion["kind"]> = Extract<AnyQuestion, { kind: K }>;
interface Props<Q extends AnyQuestion> {
  step: Q;
  id: string;
  /** Beside the lesson's own way on, so its button is not the main one. */
  extra?: boolean;
  /** The first answer that can be read, right or wrong. Only this one tells what the learner knew. */
  onFirst: (right: boolean, how: { given: number; /** They had read a hint. */ help: boolean }) => void;
  /** Answered at last, or shown. */
  onDone: () => void;
  /** Where the question belongs: its lesson, and its key there or the id of a new problem. With it come hints, reviews of an answer, and new problems. */
  from?: { lesson: string; key: string };
  /** It is one of the new problems already. */
  climbing?: boolean;
  /** The latest answer and the latest wrong one, when someone comes back to a question they had begun. The first one has been counted then. */
  before?: { latest: number; wrong?: number };
  /** Every answer after the first, with the latest wrong one. */
  onAnswer?: (latest: number, wrong: number | undefined) => void;
  /** They were right and say that it was a guess. */
  onGuess?: () => void;
}

const CARD = "rounded-[18px] bg-raised px-3.5 pb-4 pt-4 min-[740px]:px-5 min-[740px]:pt-[18px]";
const QUESTION = "font-display text-[21px] font-bold leading-[1.25]";

/** A question that explains every answer, in a lesson, in a warm-up and in a review. */
export function Question({ step, ...props }: Props<AnyQuestion>) {
  return step.kind === "ask" ? <Choice step={step} {...props} /> : <Value step={step} {...props} />;
}

/**
 * Keeps the answers to one question, and tells everyone about them once. The
 * short reply and the next try belong to the question; `below` is what stands
 * under them: a hint before the first answer, and the coach after it.
 */
function useAnswers({ step, from, before, climbing = false, onFirst, onDone, onAnswer, onGuess }: Props<AnyQuestion>) {
  const isRight = (given: number) => (step.kind === "ask" ? given === step.answer : isClose(given, step.answer, step.within));
  const [{ latest, wrong }, setAnswers] = useState<{ latest?: number; wrong?: number }>(before ?? {});
  const [help, setHelp] = useState(false);
  const [shown, setShown] = useState(false);
  const asked = from && { id: from.key, lesson: from.lesson, step };
  const answered = latest !== undefined, done = answered && isRight(latest);
  const answer = (given: number) => {
    const right = isRight(given), last = right ? wrong : given;
    if (!answered) {
      onFirst(right, { given, help });
      if (asked && !right) void noteMiss(asked, given);
    } else onAnswer?.(given, last);
    setAnswers({ latest: given, wrong: last });
    if (right) onDone();
  };
  return {
    latest, done, answer,
    /** The page gives the answer. */
    show: () => {
      setShown(true);
      onDone();
    },
    below: asked && (
      <>
        {answered && <AfterAnswer asked={asked} first={wrong === undefined} given={wrong ?? latest} climbing={climbing} onGuess={() => onGuess?.()} />}
        {!done && !shown && <Hint asked={asked} late={answered} onUse={() => setHelp(true)} />}
      </>
    ),
  };
}

/** What the lesson says back. Shape and words tell right from wrong, not only color. */
function Feedback({ right, children }: { right: boolean; children: ReactNode }) {
  const Icon = right ? Check : X;
  return (
    <p className="flex gap-3 pt-3.5 text-[17.5px]">
      <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${right ? "bg-success text-success-soft" : "bg-danger text-danger-soft"}`}>
        <Icon className="size-4" strokeWidth={3.6} aria-hidden />
      </span>
      <span>{children}</span>
    </p>
  );
}

const ROW = {
  open: "border-line bg-surface enabled:hover:border-line-strong",
  right: "border-success bg-success-soft text-success",
  wrong: "border-danger bg-danger-soft text-danger",
};
const DOT = {
  open: "border-line-strong",
  right: "border-success bg-success text-success-soft",
  wrong: "border-danger bg-danger text-danger-soft",
};

function Choice(props: Props<Of<"ask">>) {
  const { step, id } = props;
  const { latest: picked, done: right, answer, below } = useAnswers(props);
  return (
    <div role="group" aria-labelledby={id} className={CARD}>
      <h2 id={id} className={QUESTION}><MathText>{step.question}</MathText></h2>
      <div className="mt-3 space-y-2">
        {step.options.map((option, i) => {
          const state = picked !== i ? "open" : right ? "right" : "wrong";
          return (
            <button
              key={option.text}
              type="button"
              aria-pressed={picked === i}
              disabled={right && picked !== i}
              onClick={() => !right && answer(i)}
              className={`flex min-h-12 w-full items-center gap-3 rounded-xl border-2 px-3.5 py-2 text-left font-semibold leading-snug transition-colors disabled:text-muted ${ROW[state]}`}
            >
              <span aria-hidden className={`grid size-[22px] shrink-0 place-items-center rounded-full border-2 ${DOT[state]}`}>
                {state === "right" && <Check className="size-3.5" strokeWidth={4.5} />}
                {state === "wrong" && <X className="size-3.5" strokeWidth={4.5} />}
              </span>
              <span><MathText>{option.text}</MathText></span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {picked !== undefined && (
          <Feedback right={right}>
            {!right && <strong>Not quite. </strong>}<MathText>{step.options[picked].why}</MathText>{!right && " Try another."}
          </Feedback>
        )}
      </div>
      {below}
    </div>
  );
}

function Value(props: Props<Of<"number">>) {
  const { step, id, extra } = props;
  const { latest, done, answer, show, below } = useAnswers(props);
  // Someone who comes back finds the number they typed.
  const [text, setText] = useState(() => (latest === undefined ? "" : answerText({ ...step, unit: "" }, latest)));
  const [state, setState] = useState<"shown" | "unreadable" | null>(null);
  const [tries, setTries] = useState(latest === undefined ? 0 : 1);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const value = readNumber(text, step.unit);
    if (value === null) return setState("unreadable");
    setState(null);
    setTries(tries + 1);
    answer(value);
  };
  const result = state ?? (latest === undefined ? null : done ? "right" : "wrong");
  const right = result === "right" || result === "shown";
  return (
    <form onSubmit={submit} noValidate className={CARD}>
      <label htmlFor={id} className={`block ${QUESTION}`}><MathText>{step.question}</MathText></label>
      <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-2.5">
        <input
          id={id} type="text" inputMode="decimal" autoComplete="off" value={text} disabled={right} aria-invalid={result === "wrong" || result === "unreadable"}
          onChange={(e) => setText(e.target.value)}
          className={`field h-[52px] w-[136px] text-xl font-bold tabular-nums ${right ? "!border-success !bg-success-soft text-success" : ""}`}
        />
        <span className="text-lg">{step.unit}</span>
        {!right && <Button type="submit" variant={extra ? "secondary" : "primary"} className="btn-large">Check</Button>}
      </div>
      <div aria-live="polite">
        {result && (
          <Feedback right={right}>
            {/* Nobody is told that they were right when the page gave the answer. */}
            {right && <>{result === "shown" ? <strong>This is how it goes. </strong> : "Right. "}<MathText>{step.why}</MathText></>}
            {result === "unreadable" && "Enter a number, such as 12.5."}
            {result === "wrong" && <><strong>Not quite. </strong><MathText>{step.hint}</MathText></>}
          </Feedback>
        )}
      </div>
      {/* Nobody should be stuck here for good. */}
      {result === "wrong" && tries >= 2 && (
        <Button className="mt-3" onClick={() => { setText(String(step.answer)); setState("shown"); show(); }}>Show me</Button>
      )}
      {below}
    </form>
  );
}

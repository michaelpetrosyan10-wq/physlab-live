"use client";

import { Check, X } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/controls";
import { isClose, type Step } from "@/lib/lessons/types";
import { MathText, Paragraph } from "./math-text";

type StepOf<K extends Step["kind"]> = Extract<Step, { kind: K }>;
interface QuestionProps<K extends Step["kind"]> {
  step: StepOf<K>;
  id: string;
  onDone: () => void;
}

export const Heading = ({ children }: { children: ReactNode }) => (
  <h2 className="text-[26px] font-extrabold min-[740px]:text-[29px]">{children}</h2>
);
export const Text = ({ body }: { body: string[] }) => (
  <div className="mt-2.5 space-y-3 text-lg">{body.map((text) => <Paragraph key={text} text={text} />)}</div>
);

const CARD = "rounded-[18px] bg-raised px-3.5 pb-4 pt-4 min-[740px]:px-5 min-[740px]:pt-[18px]";
const QUESTION = "font-display text-[21px] font-bold leading-[1.25]";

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

export function Ask({ step, id, onDone }: QuestionProps<"ask">) {
  const [picked, setPicked] = useState<number | null>(null);
  const right = picked === step.answer;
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
              onClick={() => {
                setPicked(i);
                if (i === step.answer) onDone();
              }}
              className={`flex min-h-12 w-full items-center gap-3 rounded-xl border-2 px-3.5 py-2 text-left font-semibold leading-snug transition-colors disabled:text-muted ${
                { open: "border-line bg-surface enabled:hover:border-line-strong", right: "border-success bg-success-soft text-success", wrong: "border-danger bg-danger-soft text-danger" }[state]
              }`}
            >
              <span
                aria-hidden
                className={`grid size-[22px] shrink-0 place-items-center rounded-full border-2 ${
                  { open: "border-line-strong", right: "border-success bg-success text-success-soft", wrong: "border-danger bg-danger text-danger-soft" }[state]
                }`}
              >
                {state === "right" && <Check className="size-3.5" strokeWidth={4.5} />}
                {state === "wrong" && <X className="size-3.5" strokeWidth={4.5} />}
              </span>
              <span><MathText>{option.text}</MathText></span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {picked !== null && (
          <Feedback right={right}>
            {!right && <strong>Not quite. </strong>}<MathText>{step.options[picked].why}</MathText>{!right && " Try another."}
          </Feedback>
        )}
      </div>
    </div>
  );
}

export function NumberQuestion({ step, id, onDone }: QuestionProps<"number">) {
  const [text, setText] = useState("");
  const [result, setResult] = useState<"right" | "wrong" | "unreadable" | null>(null);
  const [tries, setTries] = useState(0);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    // "11,400" is eleven thousand; "0,5" is a half.
    const plain = text.trim().replace(/,(?=\d{3}(\D|$))/g, "").replace(",", ".");
    const value = Number(plain);
    if (plain === "" || !Number.isFinite(value)) return setResult("unreadable");
    if (isClose(value, step.answer)) {
      setResult("right");
      onDone();
    } else {
      setResult("wrong");
      setTries((n) => n + 1);
    }
  };
  const right = result === "right";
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
        {!right && <Button type="submit" variant="primary" className="btn-large">Check</Button>}
      </div>
      <div aria-live="polite">
        {result && (
          <Feedback right={right}>
            {right && <MathText>{`Right. ${step.why}`}</MathText>}
            {result === "unreadable" && "Enter a number, such as 12.5."}
            {result === "wrong" && <><strong>Not quite. </strong><MathText>{step.hint}</MathText></>}
          </Feedback>
        )}
      </div>
      {/* Nobody should be stuck here for good. */}
      {result === "wrong" && tries >= 2 && (
        <Button className="mt-3" onClick={() => { setText(String(step.answer)); setResult("right"); onDone(); }}>Show me</Button>
      )}
    </form>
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

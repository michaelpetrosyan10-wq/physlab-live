"use client";

import { Check } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/controls";
import { isClose, type Lesson, type Step } from "@/lib/lessons/types";
import { LessonDemo } from "./demo";

interface StepProps<K extends Step["kind"]> {
  step: Extract<Step, { kind: K }>;
  id: string;
  onDone: () => void;
}

const Heading = ({ children }: { children: ReactNode }) => (
  <h2 className="text-balance text-2xl font-semibold tracking-tight">{children}</h2>
);
const Text = ({ body }: { body: string[] }) => (
  <div className="mt-3 space-y-3 text-pretty text-[17px]">{body.map((text) => <p key={text}>{text}</p>)}</div>
);

function Ask({ step, id, onDone }: StepProps<"ask">) {
  const [picked, setPicked] = useState<number | null>(null);
  const right = picked === step.answer;
  return (
    <div role="group" aria-labelledby={id} className="rounded-xl border border-line bg-surface p-5">
      <h2 id={id} className="text-lg font-semibold">{step.question}</h2>
      <div className="mt-4 space-y-2">
        {step.options.map((option, i) => (
          <button
            key={option.text}
            type="button"
            aria-pressed={picked === i}
            disabled={right && picked !== i}
            onClick={() => {
              setPicked(i);
              if (i === step.answer) onDone();
            }}
            className={`block min-h-11 w-full rounded-md border px-4 py-2.5 text-left transition-colors disabled:opacity-50 ${
              picked !== i ? "border-line hover:border-line-strong" : right ? "border-accent bg-accent-soft" : "border-danger"
            }`}
          >
            {option.text}
          </button>
        ))}
      </div>
      <p className="mt-3 min-h-6" aria-live="polite">
        {picked !== null && <>{!right && <strong className="font-semibold text-danger">Not quite. </strong>}{step.options[picked].why}{!right && " Try another."}</>}
      </p>
    </div>
  );
}

function NumberQuestion({ step, id, onDone }: StepProps<"number">) {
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
  return (
    <form onSubmit={submit} noValidate className="rounded-xl border border-line bg-surface p-5">
      <label htmlFor={id} className="text-lg font-semibold">{step.question}</label>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <input
          id={id} type="text" inputMode="decimal" autoComplete="off" value={text} disabled={result === "right"}
          onChange={(e) => setText(e.target.value)}
          className="h-11 w-32 rounded-md border border-line-strong bg-surface px-3 text-lg tabular-nums"
        />
        <span className="text-muted">{step.unit}</span>
        {result !== "right" && <Button type="submit" variant="primary" className="ml-2 min-h-11">Check</Button>}
      </div>
      <p className="mt-3 min-h-6" aria-live="polite">
        {result === "right" && `Right. ${step.why}`}
        {result === "unreadable" && "Enter a number, such as 12.5."}
        {result === "wrong" && <><strong className="font-semibold text-danger">Not quite. </strong>{step.hint}</>}
      </p>
      {/* Nobody should be stuck here for good. */}
      {result === "wrong" && tries >= 2 && (
        <Button className="mt-2" onClick={() => { setText(String(step.answer)); setResult("right"); onDone(); }}>Show me</Button>
      )}
    </form>
  );
}

function Try({ step, started }: { step: Extract<Step, { kind: "try" }>; started: boolean }) {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Heading>{step.title}</Heading>
      <Text body={step.body} />
      {started && <LessonDemo demo={step.demo} />}
      {shown ? <p className="mt-4 border-l-2 border-accent pl-4 text-[17px]">{step.saw}</p>
        : <Button className="mr-2 mt-5 min-h-12" onClick={() => setShown(true)}>What should I have seen?</Button>}
    </>
  );
}

export const DONE_KEY = "physlab:lessons-done";

export function LessonView({ lesson, children }: { lesson: Lesson; children: ReactNode }) {
  const [reached, setReached] = useState(0);
  const [answered, setAnswered] = useState<ReadonlySet<number>>(new Set());
  const total = lesson.steps.length;
  const finished = reached >= total;
  const current = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reached > 0) current.current?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [reached]);
  useEffect(() => {
    if (!finished) return;
    try {
      const done = new Set<string>(JSON.parse(localStorage.getItem(DONE_KEY) ?? "[]"));
      localStorage.setItem(DONE_KEY, JSON.stringify([...done.add(lesson.slug)]));
    } catch {
      // Without storage the tick on the lesson list is simply not remembered.
    }
  }, [finished, lesson.slug]);

  return (
    <>
      <div className="sticky top-0 z-10 -mx-4 bg-page px-4 py-3" role="progressbar" aria-label="Lesson progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={reached}>
        <div className="h-1.5 rounded-full bg-line"><div className="h-full rounded-full bg-accent transition-[width]" style={{ width: `${(reached / total) * 100}%` }} /></div>
      </div>
      {lesson.steps.map((step, i) => {
        const id = `step-${i}`;
        const waiting = (step.kind === "ask" || step.kind === "number") && !answered.has(i);
        const onDone = () => setAnswered((old) => new Set(old).add(i));
        return (
          // Later steps are in the page but hidden, so search engines can read the whole lesson.
          <section key={id} ref={i === reached ? current : undefined} hidden={i > reached} className="scroll-mt-12 py-6">
            {step.kind === "read" && <><Heading>{step.title}</Heading><Text body={step.body} /></>}
            {step.kind === "try" && <Try step={step} started={i <= reached} />}
            {step.kind === "ask" && <Ask step={step} id={id} onDone={onDone} />}
            {step.kind === "number" && <NumberQuestion step={step} id={id} onDone={onDone} />}
            {i === reached && !waiting && (
              <Button variant="primary" className="mt-5 min-h-12 px-6 text-base" onClick={() => setReached(i + 1)}>
                {i === total - 1 ? "Finish" : "Continue"}
              </Button>
            )}
          </section>
        );
      })}
      <section ref={finished ? current : undefined} hidden={!finished} className="scroll-mt-12 py-6">
        <Heading>What you learned</Heading>
        <ul className="mt-4 space-y-2 text-[17px]">
          {lesson.recap.map((point) => (
            <li key={point} className="flex gap-3"><Check className="mt-1 size-5 shrink-0 text-accent" aria-hidden />{point}</li>
          ))}
        </ul>
        {children}
      </section>
    </>
  );
}

"use client";

import { Check, X } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { MathText } from "@/components/lessons/math-text";
import { Button } from "@/components/ui/controls";
import { isClose } from "@/lib/lessons/types";
import { answerText, askBefore, isRight, type LineAsk } from "@/lib/study/coach-lines";
import { readNumber } from "@/lib/study/number";
import type { Question } from "@/lib/study/questions";
import { Box, Row, Title } from "./frame";
import { Before, type Room } from "./part";
import { Line, Lines, useNewest } from "./texts";

/** The result of a line, worked out before the line is shown. */
function NumberLine({ ask, onRight, onShow }: { ask: Extract<LineAsk, { how: "number" }>; onRight: () => void; onShow: () => void }) {
  const id = useId();
  const [text, setText] = useState("");
  const [state, setState] = useState<"open" | "unreadable" | number>("open");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const value = readNumber(text, ask.unit);
    if (value === null) setState("unreadable");
    else if (isClose(value, ask.key)) onRight();
    else setState(typeof state === "number" ? state + 1 : 1);
  };
  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor={id} className="block text-[19px] leading-snug"><MathText>{ask.lead}</MathText></label>
      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2.5">
        <input id={id} type="text" inputMode="decimal" autoComplete="off" value={text} aria-invalid={state !== "open"} onChange={(e) => setText(e.target.value)} className="field h-[52px] w-[128px] text-xl font-bold tabular-nums" />
        {ask.unit && <span className="text-lg"><MathText>{ask.unit}</MathText></span>}
        <Button type="submit" variant="primary" className="btn-large">Check</Button>
        <Button variant="quiet" className="btn-large -mx-1 !px-3" onClick={onShow}>Show me the line</Button>
      </div>
      <p aria-live="polite" className={state === "open" ? "" : "mt-3 text-lg"}>
        {state === "unreadable" ? "Enter a number, such as 12.5." : state === "open" ? "" : <>Not this number yet. {ask.lead.includes(ask.sum) ? "Work it out once more" : <>Work out <strong className="whitespace-nowrap"><MathText>{ask.sum}</MathText></strong></>}{state > 1 && ", or let us show you the line"}.</>}
      </p>
    </form>
  );
}

/** The last line of a question with choices is the choice itself. */
function ChoiceLine({ step, onRight }: { step: Extract<Question, { kind: "ask" }>; onRight: () => void }) {
  const [tried, setTried] = useState<number[]>([]);
  return (
    <ul className="mt-1 space-y-2">
      {step.options.map(({ text, why }, i) => {
        const wrong = tried.includes(i);
        return (
          <li key={text} className={`rounded-xl border-2 ${wrong ? "border-danger bg-danger-soft" : "border-line bg-surface"}`}>
            <button type="button" aria-disabled={wrong || undefined} onClick={() => (i === step.answer ? onRight() : setTried([...tried, i]))} className="flex min-h-12 w-full items-center gap-3 rounded-xl px-3.5 py-2 text-left font-semibold leading-snug">
              <span aria-hidden className={`grid size-[22px] shrink-0 place-items-center rounded-full border-2 ${wrong ? "border-danger bg-danger text-danger-soft" : "border-line-strong"}`}>{wrong && <X className="size-3.5" strokeWidth={4.5} />}</span>
              <span><MathText>{text}</MathText></span>
            </button>
            <div aria-live="polite">{wrong && <p className="px-3.5 pb-3 pl-[49px]"><MathText>{why}</MathText></p>}</div>
          </li>
        );
      })}
    </ul>
  );
}

/** Part five: the whole way to the answer, one line at a time. Wherever it can be checked, the learner says the next thing first. */
export function TheWay({ room: { known: { step, about }, talk, shown, show, onward, before }, lead }: { room: Room; /** What we know already about how far they had come. */ lead?: string }) {
  const lines = about.solution, total = lines.length, done = shown >= total;
  /** Lines that the learner found without help. */
  const [found, setFound] = useState<number[]>([]);
  const newest = useNewest<HTMLLIElement>(Math.min(shown, total));
  const asked = done ? null : askBefore(step, lines, shown);
  // Whoever was right by a guess has the answer in sight. To be asked for it would be a joke, so the reason is what counts.
  const known = asked && isRight(step, talk.given) && (asked.how === "choice" || (asked.how === "number" && step.kind === "number" && isRight(step, asked.key)));
  const ask: LineAsk | null = known ? { how: "think" } : asked;
  const next = () => show(shown + 1);
  const foundIt = () => {
    setFound([...found, shown]);
    next();
  };
  const sense = about.sense;
  return (
    <>
      <Title over="The way to the answer">Now step by step</Title>
      {(shown === 0 || lead) && <p className="mt-3 text-[19px] leading-[1.6]">{lead ?? "Here is the question again, one line at a time."}{shown === 0 && " Try to say the next line before you see it."}</p>}
      {shown > 0 && (
        <Lines newest={newest} from={1} lines={lines.slice(0, shown).map((line, i) => (
          <span key={i}>{found.includes(i) && <strong className="whitespace-nowrap text-success"><Check className="-mt-1 mr-1 inline size-[18px]" strokeWidth={4} aria-hidden />Yes. </strong>}<Line>{line}</Line></span>
        ))} />
      )}
      {ask && (
        <Box key={shown} className="mt-4 bg-raised print:hidden">
          <h3 className="mb-2 text-xl font-bold">{ask.how === "choice" ? "So which answer is it?" : shown === 0 ? "How would you begin?" : ask.how === "number" ? "What comes out here?" : "What comes next?"}</h3>
          {ask.how === "number" ? <NumberLine ask={ask} onRight={foundIt} onShow={next} />
            : ask.how === "choice" && step.kind === "ask" ? <ChoiceLine step={step} onRight={foundIt} />
            : <><p>Say it to yourself, then compare.</p><Button variant="primary" className="btn-large mt-3.5" onClick={next}>Show the line</Button></>}
        </Box>
      )}
      {done && (
        <Box className="mt-5 bg-success-soft"><p className="text-success">The answer: <strong><MathText>{answerText(step, step.answer)}</MathText></strong></p></Box>
      )}
      {done && sense && shown > total && <p className="mt-5 text-[19px] leading-[1.6]"><strong>Does it make sense? </strong><MathText>{sense}</MathText></p>}
      <Row>
        {done && (sense && shown === total ? <Button variant="primary" className="btn-large" onClick={next}>Check that it makes sense</Button> : <Button variant="primary" className="btn-large" onClick={onward}>Continue</Button>)}
        <Before before={before} />
        {!done && ask?.how !== "number" && ask?.how !== "think" && <Button variant="quiet" className="btn-large" onClick={next}>Show me</Button>}
      </Row>
    </>
  );
}

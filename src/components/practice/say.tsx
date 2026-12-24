"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { changeMemory, useMemory } from "@/components/coach/store";
import { MathText } from "@/components/lessons/math-text";
import { onProgress, parseDone, readDone } from "@/components/lessons/progress";
import { Button, buttonClass } from "@/components/ui/controls";
import { hasCoach } from "@/lib/coach";
import type { CoursePart } from "@/lib/practice/course";
import { noteSaid } from "@/lib/practice/log";
import { newSeed } from "@/lib/practice/mix";
import { lessonsInTurn, pickAsk, type Ask, type SayFile } from "@/lib/practice/says";
import { updateLog, useLoaded, useLog } from "@/lib/practice/store";
import { ideaKey, MOST, saveSaid } from "@/lib/study/coach-memory";
import { Box, Failed, Title, ToLesson, showAnswer, stop, toTop } from "./bits";
import { useFile } from "./use-file";

/** Ideas from finished lessons, said in one's own words. Whoever has finished none can choose any lesson. */
export function Say({ parts }: { parts: CoursePart[] }) {
  const loaded = useLoaded();
  const done = parseDone(useSyncExternalStore(onProgress, readDone, () => ""));
  if (!loaded) return null;
  return <Turns parts={parts} done={done.filter(hasCoach)} />;
}

function Turns({ parts, done }: { parts: CoursePart[]; done: string[] }) {
  const log = useLog(), select = useId();
  const [seed] = useState(newSeed);
  const [chosen, setChosen] = useState("");
  const [turn, setTurn] = useState(0);
  // The order is made once. What is said now must not change which question is on the page.
  const [order] = useState(() => lessonsInTurn(done, log, seed));
  const lesson = chosen || order[turn % Math.max(1, order.length)] || "";
  const { file, failed, again } = useFile<SayFile>(lesson ? `/practice/says/${lesson}.json` : "");
  const box = useRef<HTMLDivElement>(null);
  const choice = (
    <div className={lesson ? "mt-10 border-t-2 border-line pt-5" : "mt-5"}>
      <label htmlFor={select} className="block font-bold">{lesson ? "Rather another lesson?" : "Which lesson?"}</label>
      <select id={select} value={chosen} onChange={(e) => { setChosen(e.target.value); setTurn(turn + 1); }} className="field mt-1.5 h-[52px] w-full max-w-[460px] text-lg">
        <option value="">{done.length > 0 ? "Any that I have finished" : "Choose a lesson"}</option>
        {parts.map(({ title, lessons }) => <optgroup key={title} label={title}>{lessons.filter(({ slug }) => hasCoach(slug)).map(({ slug, title: name }) => <option key={slug} value={slug}>{name}</option>)}</optgroup>)}
      </select>
    </div>
  );
  if (!lesson) {
    return (
      <>
        <Title>Which idea could you explain?</Title>
        <p className="mt-2.5 text-lg">Here you will be asked about the lessons you have finished. You have not finished one yet, but you can try any lesson that you know something about.</p>
        {choice}
        <p className="mt-6"><Link href="/lessons" className={buttonClass("primary", "btn-large")}>Go to the lessons</Link></p>
      </>
    );
  }
  return (
    <div ref={box} tabIndex={-1} className="scroll-mt-4 outline-none">
      {failed ? <Failed onAgain={again}>The question could not be loaded. Check the connection and try again.</Failed>
        : !file ? <p role="status" className="min-h-[40vh] text-lg text-muted">Your friend is thinking of a question</p>
          : <Question key={turn} file={file} seed={seed + turn} onNext={() => { setTurn(turn + 1); requestAnimationFrame(() => toTop(box.current)); }} />}
      {choice}
    </div>
  );
}

function Question({ file, seed, onNext }: { file: SayFile; seed: number; onNext: () => void }) {
  const log = useLog(), id = useId();
  const [ask] = useState<Ask>(() => pickAsk(file, log, seed));
  const key = ideaKey(file.lesson, ask.idea), before = useMemory().said[key]?.text;
  const [old] = useState(before);
  const [text, setText] = useState("");
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const [ticks, setTicks] = useState<number[]>([]);
  const next = useRef<HTMLDivElement>(null);
  useEffect(() => { if (stage > 0) showAnswer(next.current); }, [stage]);
  const left = ask.points.filter((_, i) => !ticks.includes(i));
  const compare = () => {
    setStage(1);
    // The coach asks the same question after a wrong answer. There the words should be found again.
    if (text.trim()) changeMemory((m) => saveSaid(m, key, { text, ticks: [], stage: 1, when: Date.now() }));
  };
  const finish = () => {
    setStage(2);
    updateLog((now) => noteSaid(now, key, { points: ticks.length, of: ask.points.length, when: Date.now() }));
    if (text.trim()) changeMemory((m) => saveSaid(m, key, { text, ticks, stage: 2, when: Date.now() }));
  };
  return (
    <>
      <p className="text-lg text-muted">A friend asks you:</p>
      <h2 id={`${id}-ask`} data-title tabIndex={-1} className="mt-1 font-display text-[26px] font-bold leading-[1.22] outline-none min-[740px]:text-[30px]"><MathText>{ask.ask}</MathText></h2>
      <textarea
        aria-labelledby={`${id}-ask`} rows={5} maxLength={MOST.words} value={text} readOnly={stage > 0} onChange={(e) => setText(e.target.value)}
        placeholder="Two or three sentences, as you would say them. Or say it aloud." className="field mt-4 block w-full py-2.5 text-lg leading-normal"
      />
      {stage === 0 && (
        <>
          <p className="mt-1.5 text-base text-muted">It stays on this device. No hard words are needed. If one slips in, explain it too.</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button variant="primary" className="btn-large" onClick={compare}>{text.trim() ? "Compare with a good answer" : "I have said it aloud"}</Button>
            <Button variant="quiet" className="btn-large" onClick={onNext}>Another question</Button>
          </div>
          {old && <details className="mt-5 text-lg"><summary className="min-h-11 content-center font-bold">What you said last time</summary><p className="mt-1 whitespace-pre-wrap rounded-2xl bg-raised px-4 py-3.5">{old}</p></details>}
        </>
      )}
      <div ref={next} tabIndex={-1} className="scroll-mt-4 outline-none">
        {stage > 0 && (
          <fieldset className="mt-6" disabled={stage === 2}>
            <legend className="font-display text-[22px] font-bold">Which of these did you say?</legend>
            <p className="text-lg text-muted">Other words count too. Be honest, it is only for you.</p>
            <div className="mt-3 space-y-2">
              {ask.points.map((point, i) => {
                const on = ticks.includes(i);
                return (
                  <label key={point} className={`flex min-h-12 items-center gap-3 rounded-xl border-2 px-3.5 py-2 text-lg leading-snug has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--focus) ${stage === 1 ? "cursor-pointer" : ""} ${on ? "border-success bg-success-soft" : "border-line bg-surface"}`}>
                    <input type="checkbox" className="sr-only" checked={on} onChange={() => setTicks(on ? ticks.filter((t) => t !== i) : [...ticks, i])} />
                    <span aria-hidden className={`grid size-6 shrink-0 place-items-center rounded-md border-2 ${on ? "border-success bg-success text-success-soft" : "border-line-strong"}`}>{on && <Check className="size-4" strokeWidth={4} />}</span>
                    <span><MathText>{point}</MathText></span>
                  </label>
                );
              })}
            </div>
            {stage === 1 && <Button variant="primary" className="btn-large mt-5" onClick={finish}>Show me a good answer</Button>}
          </fieldset>
        )}
        {stage === 2 && (
          <>
            <Box className="mt-6"><h3 className="text-[22px] font-bold">One good answer</h3><p className="mt-1.5 text-lg"><MathText>{ask.model}</MathText></p></Box>
            <p className="mt-4 text-lg">
              {left.length === 0 ? "You said everything that matters. That is real understanding."
                : <>{ticks.length === 0 ? "This is one to read again." : `You had ${ticks.length} of ${ask.points.length}. What you left out is the piece to read again.`} It is in the lesson <ToLesson slug={file.lesson} at={ask.step}>{file.title}</ToLesson>{stop(file.title)}</>}
            </p>
            <Button variant="primary" className="btn-large mt-5" onClick={onNext}>Another question</Button>
          </>
        )}
      </div>
    </>
  );
}

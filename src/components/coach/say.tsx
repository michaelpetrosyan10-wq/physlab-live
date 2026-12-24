"use client";

import { Check } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { MathText } from "@/components/lessons/math-text";
import { Button } from "@/components/ui/controls";
import { ideaKey, MOST, saveSaid, type Said } from "@/lib/study/coach-memory";
import { Box, Row, Title } from "./frame";
import { Before, type Room } from "./part";
import { changeMemory, useMemory } from "./store";
import { useNewest } from "./texts";

const BLANK: Said = { text: "", ticks: [], stage: 0, when: 0 };

/** Part six: the idea in their own words, for a friend. It is the best test there is, and nobody has to take it. */
export function Say({ room: { known: { idea, lesson }, onward, before } }: { room: Room }) {
  const id = useId(), key = ideaKey(lesson, idea.id);
  const { ask, points, model } = idea.say;
  const said = useMemory().said[key] ?? BLANK;
  const [text, setText] = useState(said.text);
  const keep = (change: Partial<Said>) => changeMemory((m) => saveSaid(m, key, { ...(m.said[key] ?? BLANK), ...change, when: Date.now() }));
  // Writing down every letter at once would be a lot of work for a slow phone.
  const later = useRef<ReturnType<typeof setTimeout>>(undefined), unsaved = useRef<string | null>(null);
  const save = () => {
    clearTimeout(later.current);
    if (unsaved.current !== null) keep({ text: unsaved.current });
    unsaved.current = null;
  };
  const latest = useRef(save);
  useEffect(() => {
    latest.current = save;
  });
  useEffect(() => () => latest.current(), []);
  const write = (words: string) => {
    setText(words);
    unsaved.current = words;
    clearTimeout(later.current);
    later.current = setTimeout(() => latest.current(), 600);
  };
  const { stage } = said, ticks = said.ticks.filter((i) => i < points.length), left = points.length - ticks.length;
  const newest = useNewest<HTMLDivElement>(stage);
  return (
    <>
      <Title over="If you can say it, you have it">Say it in your own words</Title>
      {/* Some of these questions tell themselves who is speaking. */}
      {!/^(?:A friend|Some(?:body|one))\b/.test(ask) && <p className="mt-3 text-lg text-muted">A friend asks you:</p>}
      <p id={`${id}-ask`} className="mt-1.5 font-display text-[22px] font-bold leading-snug"><MathText>{ask}</MathText></p>
      <textarea
        aria-labelledby={`${id}-ask`} rows={4} maxLength={MOST.words} value={text} onChange={(e) => write(e.target.value)} onBlur={save}
        placeholder="Two or three sentences are enough" className="field mt-4 block w-full py-2.5 text-lg leading-normal"
      />
      <p className="mt-1.5 text-base text-muted">It stays on this device. You can also say it aloud.</p>
      <div ref={newest} tabIndex={-1} className="outline-none">
        {stage > 0 && (
          <fieldset className="mt-6">
            <legend className="font-display text-xl font-bold">Which of these did you say?</legend>
            <p className="text-lg text-muted">Other words count too. Be honest, it is only for you.</p>
            <div className="mt-3 space-y-2">
              {points.map((point, i) => {
                const on = ticks.includes(i);
                return (
                  <label key={point} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border-2 px-3.5 py-2 text-lg leading-snug has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--focus) ${on ? "border-success bg-success-soft" : "border-line bg-surface"}`}>
                    <input type="checkbox" className="sr-only" checked={on} onChange={() => keep({ ticks: on ? ticks.filter((t) => t !== i) : [...ticks, i] })} />
                    <span aria-hidden className={`grid size-6 shrink-0 place-items-center rounded-md border-2 ${on ? "border-success bg-success text-success-soft" : "border-line-strong"}`}>{on && <Check className="size-4" strokeWidth={4} />}</span>
                    <span><MathText>{point}</MathText></span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}
        {stage > 1 && (
          <>
            <Box className="mt-6 bg-raised"><h3 className="text-xl font-bold">One good answer</h3><p className="mt-1"><MathText>{model}</MathText></p></Box>
            <p className="mt-4 text-lg">{left === 0 ? "You said everything that matters. That is real understanding." : ticks.length === 0 ? "Read it once more, close your eyes, and try to say it again. That is how it sticks." : `You had ${ticks.length} of ${points.length}. Find the ${left === 1 ? "missing one" : "missing ones"} in this answer. That is what to look at once more.`}</p>
          </>
        )}
      </div>
      <Row>
        <Button variant="primary" className="btn-large" onClick={() => { save(); if (stage < 2) keep({ stage: (stage + 1) as 1 | 2 }); else onward(); }}>{stage === 0 ? "Compare with a good answer" : stage === 1 ? "Show me a good answer" : "Continue"}</Button>
        {stage < 2 && <Button className="btn-large" onClick={() => { save(); onward(); }}>Skip this</Button>}
        <Before before={before} />
      </Row>
      {stage === 2 && <p className="mt-4"><Button variant="quiet" className="-ml-3 !px-3 underline underline-offset-4" onClick={() => { write(""); keep({ text: "", ticks: [], stage: 0 }); }}>Say it once more from the start</Button></p>}
    </>
  );
}

"use client";

import { Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MathText } from "@/components/lessons/math-text";
import { Button } from "@/components/ui/controls";
import { draw, ROUND, type Belief } from "@/lib/practice/beliefs";
import { noteBelief } from "@/lib/practice/log";
import { newSeed } from "@/lib/practice/mix";
import { updateLog, useLoaded, useLog } from "@/lib/practice/store";
import { Failed, Steps, Title, ToLesson, showAnswer, stop, toTop } from "./bits";
import { useFile } from "./use-file";

/** Statements to believe or not, ten at a time. */
export function Believe() {
  const loaded = useLoaded();
  const { file, failed, again } = useFile<Belief[]>("/practice/beliefs.json");
  const [round, setRound] = useState(0);
  if (failed) return <Failed onAgain={again}>The statements could not be loaded. Check the connection and try again.</Failed>;
  if (!loaded || !file) return <p role="status" className="min-h-[50vh] text-lg text-muted">One moment</p>;
  return <Round key={round} all={file} onAgain={() => setRound(round + 1)} />;
}

function Round({ all, onAgain }: { all: Belief[]; onAgain: () => void }) {
  const log = useLog();
  const [list] = useState(() => draw(all, log, newSeed()));
  const [at, setAt] = useState(0);
  const [wrong, setWrong] = useState<Belief[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const next = () => { setAt(at + 1); requestAnimationFrame(() => toTop(box.current)); };
  return (
    <div ref={box} tabIndex={-1} className="scroll-mt-4 outline-none">
      {at < list.length ? (
        <One key={at} belief={list[at]} at={at} onNext={next} onSaid={(ok) => {
          if (!ok) setWrong([...wrong, list[at]]);
          updateLog((now) => noteBelief(now, list[at].id, ok, Date.now()));
        }} />
      ) : (
        <>
          <Title>{list.length - wrong.length} of {list.length} seen through</Title>
          {wrong.length === 0 ? <p className="mt-2.5 text-lg">Nothing fooled you. Now ask somebody else a few of these. Explaining why is harder than knowing.</p> : (
            <>
              <p className="mt-2.5 text-lg">{wrong.length === 1 ? "This is the one" : "These are the ones"} to look at again. Daily life seems to say something else, and it fools nearly everybody.</p>
              <ul className="mt-4">
                {wrong.map((b) => (
                  <li key={b.id} className="border-t-2 border-line py-3 text-lg last:border-b-2">
                    <strong className="block leading-snug"><MathText>{b.says}</MathText></strong>
                    <p className="mt-1">{b.true ? "It is so." : "It is not so."} <MathText>{`${b.name}.`}</MathText> It is in the lesson <ToLesson slug={b.lesson}>{b.title}</ToLesson>{stop(b.title)}</p>
                    <details><summary className="min-h-11 content-center font-bold">What shows it</summary><div className="space-y-2.5 pb-2">{b.why.map((text) => <p key={text}><MathText>{text}</MathText></p>)}</div></details>
                  </li>
                ))}
              </ul>
            </>
          )}
          <Button variant="primary" className="btn-large mt-6" onClick={onAgain}>Ten more</Button>
          <p className="mt-4 text-base text-muted">You have met {Object.keys(log.beliefs ?? {}).filter((id) => all.some((b) => b.id === id)).length} of {all.length} so far.</p>
        </>
      )}
    </div>
  );
}

function One({ belief, at, onSaid, onNext }: { belief: Belief; at: number; onSaid: (ok: boolean) => void; onNext: () => void }) {
  const [said, setSaid] = useState<boolean | null>(null);
  const answer = useRef<HTMLDivElement>(null);
  useEffect(() => { if (said !== null) showAnswer(answer.current); }, [said]);
  const say = (yes: boolean) => { if (said === null) { setSaid(yes); onSaid(yes === belief.true); } };
  const ok = said === belief.true;
  return (
    <>
      <Steps at={at} of={ROUND} name="Statement" />
      <h2 data-title tabIndex={-1} className="mt-5 font-display text-[26px] font-bold leading-[1.22] outline-none min-[740px]:text-[31px]"><MathText>{belief.says}</MathText></h2>
      <div role="group" aria-label="Do you believe it?" className="mt-6 grid grid-cols-2 gap-3">
        {([[true, "Yes, it is so"], [false, "No, it is not"]] as const).map(([yes, words]) => (
          <button
            key={words} type="button" aria-pressed={said === yes} disabled={said !== null && said !== yes} onClick={() => say(yes)}
            className={`flex min-h-16 items-center justify-center gap-2.5 rounded-2xl border-2 px-3 font-display text-[19px] font-bold disabled:text-muted ${said === yes ? (ok ? "border-success bg-success-soft text-success" : "border-danger bg-danger-soft text-danger") : "border-line-strong enabled:hover:bg-raised"}`}
          >
            {said === yes && (ok ? <Check className="size-5" strokeWidth={4} aria-hidden /> : <X className="size-5" strokeWidth={4} aria-hidden />)}{words}
          </button>
        ))}
      </div>
      {said !== null && (
        <div ref={answer} tabIndex={-1} className="scroll-mt-4 outline-none">
          <p className="mt-6 text-[21px] font-bold leading-snug">{belief.true ? (ok ? "It is so. You were right." : "It is so, strange as it sounds.") : ok ? "It is not so. You were right." : "It is not so, though it sounds right."}</p>
          <div className="mt-2.5 space-y-3 text-lg">{belief.why.map((text) => <p key={text}><MathText>{text}</MathText></p>)}</div>
          <p className="mt-4 text-lg">More about it in the lesson <ToLesson slug={belief.lesson}>{belief.title}</ToLesson>{stop(belief.title)}</p>
          <Button variant="primary" className="btn-large mt-5" onClick={onNext}>{at + 1 < ROUND ? "Next one" : "See how it went"}</Button>
        </div>
      )}
    </>
  );
}

"use client";

import { Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Equation } from "@/components/lessons/equation-view";
import { MathText } from "@/components/lessons/math-text";
import { Button } from "@/components/ui/controls";
import { random } from "@/lib/coach/random";
import { unitPieces } from "@/lib/practice/calc";
import { catches, EASY_CASES, explain, judge, testsOf, type Test } from "@/lib/practice/cannot";
import { CASES, type Case } from "@/lib/practice/cannot-data";
import { lettersOf } from "@/lib/practice/formulas";
import { noteCannot, type Log } from "@/lib/practice/log";
import { newSeed } from "@/lib/practice/mix";
import { updateLog, useLoaded, useLog } from "@/lib/practice/store";
import { Box, Steps, Title, ToLesson, showAnswer, stop, toTop } from "./bits";

const ROUND = 5;

/** Those never met first, then those with a slip, from different lessons. */
function draw(log: Log, seed: number): Case[] {
  const r = random(seed), known = log.cannot ?? {}, order = ({ id }: Case) => (!known[id] ? 0 : !known[id].ok ? 1 : 2);
  const out: Case[] = [];
  for (const one of r.shuffle(log.cannot ? CASES : CASES.slice(0, EASY_CASES)).sort((a, b) => order(a) - order(b))) if (out.length < ROUND && !out.some(({ lesson }) => lesson === one.lesson)) out.push(one);
  return out;
}

/** Four formulas for one thing. Which of them cannot be right, and what shows it? */
export function Cannot({ titles }: { titles: Record<string, string> }) {
  const loaded = useLoaded();
  const [round, setRound] = useState(0);
  return loaded && <Round key={round} titles={titles} onAgain={() => setRound(round + 1)} />;
}

function Round({ titles, onAgain }: { titles: Record<string, string>; onAgain: () => void }) {
  const log = useLog();
  const [seed] = useState(newSeed);
  const [list] = useState(() => draw(log, seed));
  const [isNew] = useState(() => !log.cannot);
  const [at, setAt] = useState(0);
  const [clean, setClean] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  return (
    <div ref={box} tabIndex={-1} className="scroll-mt-4 outline-none">
      {at < list.length ? (
        <One key={at} one={list[at]} seed={seed + at} at={at} isNew={isNew} title={titles[list[at].lesson]}
          onDone={(ok) => { if (ok) setClean(clean + 1); updateLog((now) => noteCannot(now, list[at].id, ok, Date.now())); }}
          onNext={() => { setAt(at + 1); requestAnimationFrame(() => toTop(box.current)); }} />
      ) : (
        <>
          <Title>{clean} of {list.length} without a slip</Title>
          <p className="mt-2.5 text-lg">Do this with every formula you write down, and with every one you read. First the units. Then make something nothing, or enormous, and ask whether the answer still makes sense. It takes half a minute, and it catches most mistakes there are.</p>
          <p className="mt-2.5 text-lg">What it can never do is prove that a formula is right. A lost factor of 2 slips through every time.</p>
          <Button variant="primary" className="btn-large mt-6" onClick={onAgain}>Five more</Button>
          <p className="mt-4 text-base text-muted">You have met {Object.keys(log.cannot ?? {}).length} of {CASES.length} so far.</p>
        </>
      )}
    </div>
  );
}

const testName = (one: Case, test: Test) => (test === "unit" ? "Its units are wrong" : `It goes wrong when ${one.trials[test][0]}`);
/** What a test has shown. Units stay upright, letters lean. */
const Shown = ({ children }: { children: string }) => unitPieces(children).map((part, i) => (i % 2 ? <span key={i}>{part}</span> : <MathText key={i}>{part}</MathText>));

/** The two tests, for someone who has never done this. */
function How({ open }: { open: boolean }) {
  return (
    <details open={open} className="mt-4 rounded-[18px] bg-raised px-4 py-1.5 text-lg min-[740px]:px-5">
      <summary className="min-h-11 content-center font-display font-bold">How can you tell without knowing the answer?</summary>
      <div className="space-y-2.5 pb-3 pt-1">
        <p><strong>By the units.</strong> Write the unit of each letter in its place and see what is left. A speed times a time is m/s times s. The seconds cancel, and meters are left. So it can be a distance, and never a speed. And only things with the same unit can be added.</p>
        <p><strong>By an extreme case.</strong> Make one thing nothing, or enormous, so that you know what must happen. Then see whether the formula says so too. A car that does not move needs no way to stop. A formula that gives it one is wrong.</p>
      </div>
    </details>
  );
}

interface OneProps { one: Case; seed: number; at: number; isNew: boolean; title: string; onDone: (ok: boolean) => void; onNext: () => void }

function One({ one, seed, at, isNew, title, onDone, onNext }: OneProps) {
  const [formulas] = useState(() => random(seed).shuffle(one.formulas));
  const [struck, setStruck] = useState<Record<string, string>>({});
  /** The latest one that was struck. The keyboard goes on from its reason, because the button that was pressed is gone. */
  const [latest, setLatest] = useState<string | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [slips, setSlips] = useState(0);
  const [done, setDone] = useState(false);
  const why = useRef<HTMLDivElement>(null), end = useRef<HTMLDivElement>(null), reason = useRef<HTMLParagraphElement>(null);
  const open = formulas.filter((f) => !struck[f]);
  useEffect(() => { if (picked) why.current?.scrollIntoView({ block: "nearest" }); }, [picked]);
  useEffect(() => { if (latest) reason.current?.focus({ preventScroll: true }); }, [latest]);
  useEffect(() => { if (done) showAnswer(end.current); }, [done]);

  const finish = (more: number) => { setDone(true); setPicked(null); setNote(""); onDone(slips + more === 0); };
  const say = (test: Test) => {
    if (!picked) return;
    const text = explain(one, picked, test);
    if (!judge(one, picked, test).caught) { setSlips(slips + 1); return setNote(text); }
    setStruck({ ...struck, [picked]: text });
    setLatest(picked);
    setPicked(null);
    setNote("");
    if (open.length === 2) finish(0);
  };
  const rest = () => {
    const left = open.find((f) => catches(one, f).length > 0);
    if (!left) return finish(0);
    setSlips(slips + 1);
    setPicked(null);
    setNote(`One of these can still be caught. ${catches(one, left)[0] === "unit" ? "Work out the units of each." : `Think of the case that ${one.trials[catches(one, left)[0] as number][0]}.`}`);
  };
  const letters = lettersOf(one.letters);
  return (
    <>
      <Steps at={at} of={ROUND} name="Case" />
      <h2 data-title tabIndex={-1} className="mt-4 font-display text-[22px] font-bold leading-[1.28] outline-none min-[740px]:text-[25px]"><MathText>{one.ask}</MathText></h2>
      <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-base text-muted">
        {letters.map((l) => <div key={l.names.join()} className="flex gap-1.5"><dt className="shrink-0 font-bold text-ink"><Equation text={l.names.join(", ")} /></dt><dd><MathText>{l.means.split(",")[0]}</MathText>{l.unit && `, in ${l.unit}`}</dd></div>)}
      </dl>
      {at === 0 && !done && <How open={isNew} />}
      <p className="mt-4 text-lg"><strong>{done ? "What the tests have shown:" : `Four formulas for the ${one.wanted}. Tap one that cannot be right.`}</strong></p>
      <ul className="mt-3 space-y-2.5">
        {formulas.map((f) => {
          const gone = struck[f], right = done && f === one.formulas[0], on = picked === f;
          return (
            <li key={f} className={`rounded-2xl border-2 ${gone ? "border-line bg-raised" : right ? "border-success bg-success-soft" : on ? "border-ink" : "border-line-strong"}`}>
              <button type="button" aria-pressed={on} disabled={!!gone || done} onClick={() => { setPicked(on ? null : f); setNote(""); }} className={`flex min-h-16 w-full items-center gap-3.5 rounded-2xl px-4 py-2 text-left ${gone || done ? "" : "hover:bg-raised"}`}>
                <span aria-hidden className={`grid size-7 shrink-0 place-items-center rounded-full border-2 ${gone ? "border-danger bg-danger text-danger-soft" : right ? "border-success bg-success text-success-soft" : "border-line-strong"}`}>{gone ? <X className="size-4" strokeWidth={4} /> : right ? <Check className="size-4" strokeWidth={4} /> : null}</span>
                <span className={`min-w-0 overflow-x-auto text-[24px] leading-[1.5] ${gone ? "text-muted" : ""}`}><Equation text={f} /></span>
                {gone && <span className="sr-only">, cannot be right</span>}
              </button>
              {gone && <p ref={f === latest ? reason : undefined} tabIndex={-1} className="px-4 pb-3 text-[17px] leading-normal outline-none"><Shown>{gone}</Shown></p>}
              {on && (
                <div ref={why} className="px-4 pb-4">
                  <p className="font-bold">What shows it?</p>
                  <div className="mt-2 flex flex-col items-start gap-2">
                    {testsOf(one).map((test) => <Button key={test} onClick={() => say(test)} className="!whitespace-normal py-1.5 text-left"><MathText>{testName(one, test)}</MathText></Button>)}
                  </div>
                  <div role="status">{note && <p className="mt-3 text-lg"><strong>Not this way. </strong><Shown>{note}</Shown></p>}</div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {!done && (
        <>
          <div role="status">{note && !picked && <p className="mt-4 text-lg"><MathText>{note}</MathText></p>}</div>
          <Button className="btn-large mt-5 max-w-full !whitespace-normal py-2" onClick={rest}>{open.length === 4 ? "None of them can be ruled out" : "The others can stay"}</Button>
        </>
      )}
      {done && (
        <div ref={end} tabIndex={-1} className="scroll-mt-4 outline-none">
          <p className="mt-5 text-[21px] font-bold leading-snug">{open.length === 1 ? "One is left, and it is the right one." : `${open.length === 2 ? "Two" : "Three"} are left. The right one is marked, but these tests cannot tell.`}</p>
          <Box className="mt-3"><p className="text-lg"><MathText>{one.why}</MathText></p></Box>
          <p className="mt-4 text-lg">From the lesson <ToLesson slug={one.lesson}>{title}</ToLesson>{stop(title)}</p>
          <Button variant="primary" className="btn-large mt-5" onClick={onNext}>{at + 1 < ROUND ? "Next case" : "See how it went"}</Button>
        </div>
      )}
    </>
  );
}

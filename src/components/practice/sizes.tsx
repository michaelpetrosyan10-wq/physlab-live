"use client";

import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { MathText } from "@/components/lessons/math-text";
import { Button } from "@/components/ui/controls";
import { random } from "@/lib/coach/random";
import { raised, round } from "@/lib/coach/write";
import { noteSize, type Log } from "@/lib/practice/log";
import { newSeed } from "@/lib/practice/mix";
import { EASY_SIZES, equals, estimate, inHead, inWords, LADDERS, marksFor, measured, off, partText, plainly, roughly, rungText, UNIT_SAYS, verdict, written } from "@/lib/practice/sizes";
import { SIZES, type Size } from "@/lib/practice/sizes-data";
import { updateLog, useLoaded, useLog } from "@/lib/practice/store";
import { Box, Lines, Steps, Title, ToLesson, showAnswer, stop, toTop } from "./bits";

/** Things in one round: about ten minutes. */
const ROUND = 6;

/** Those never met first, then those that were far off, each time from different corners of physics. */
function draw(log: Log, seed: number): Size[] {
  const r = random(seed), known = log.sizes ?? {};
  const order = (s: Size) => (!known[s.id] ? 0 : known[s.id].off > 1 ? 1 : 2);
  const out: Size[] = [];
  for (const s of r.shuffle(log.sizes ? SIZES : SIZES.slice(0, EASY_SIZES)).sort((a, b) => order(a) - order(b))) {
    if (out.length < ROUND && !out.some(({ lesson, unit }) => lesson === s.lesson || (unit === s.unit && out.filter((o) => o.unit === unit).length > 1))) out.push(s);
  }
  return out;
}

export function Sizes({ titles }: { titles: Record<string, string> }) {
  const loaded = useLoaded();
  const [round, setRound] = useState(0);
  return loaded && <Round key={round} titles={titles} onAgain={() => setRound(round + 1)} />;
}

function Round({ titles, onAgain }: { titles: Record<string, string>; onAgain: () => void }) {
  const log = useLog();
  const [list] = useState(() => draw(log, newSeed()));
  const [offs, setOffs] = useState<number[]>([]);
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const good = offs.filter((n) => n <= 1).length;
  const next = () => { setAt(at + 1); requestAnimationFrame(() => toTop(box.current)); };
  return (
    <div ref={box} tabIndex={-1} className="scroll-mt-4 outline-none">
      {at < list.length ? (
        <Guess key={at} size={list[at]} at={at} title={titles[list[at].lesson]} early={!offs.some((n) => n > 3)} onNext={next} onGuess={(distance) => {
          setOffs([...offs, distance]);
          updateLog((now) => noteSize(now, list[at].id, distance <= 1.0001 ? 1 : Math.round(distance), Date.now()));
        }} />
      ) : (
        <>
          <Title>{good} of {list.length} within a factor of ten</Title>
          <p className="mt-2.5 text-lg">{good >= 4 ? "That is the feeling for sizes that physicists carry around with them." : "Nobody is born with this feeling. It grows with every guess, also with the bad ones."} You have met {Object.keys(log.sizes ?? {}).length} of {SIZES.length} so far.</p>
          <p className="mt-2.5 text-lg">Try it outside too. How much water does your street use in a day? How many leaves are on that tree? Break it into parts you know, round each one, and multiply.</p>
          <Button variant="primary" className="btn-large mt-6" onClick={onAgain}>{ROUND} more</Button>
        </>
      )}
    </div>
  );
}

interface GuessProps { size: Size; at: number; title: string; /** No guess of this round has been far off yet. */ early: boolean; onGuess: (distance: number) => void; onNext: () => void }

function Guess({ size, at, title, early, onGuess, onNext }: GuessProps) {
  const { low, high } = LADDERS[size.unit];
  // It begins at an everyday rung, never near the answer on purpose.
  const [power, setPower] = useState(() => Math.max(low, Math.min(high, 0)));
  const [help, setHelp] = useState(0);
  const [done, setDone] = useState(false);
  const answer = useRef<HTMLDivElement>(null), hints = useRef<HTMLUListElement>(null);
  const distance = off(power, size.range), how = verdict(distance), value = estimate(size);
  useEffect(() => { if (done) showAnswer(answer.current); }, [done]);
  // With the last hint its button goes away, so the keyboard moves to the hints.
  useEffect(() => { if (help === size.parts.length) hints.current?.focus({ preventScroll: true }); }, [help, size]);
  const check = () => { setDone(true); onGuess(distance); };
  const miss = Math.abs(Math.log10(size.value) - power), way = power < Math.log10(size.value) ? "small" : "large", steps = Math.max(4, Math.round(miss));
  // Said once in a round. Read six times, a comfort is none.
  const [comfort] = useState(early);
  const head = inHead(size);
  const said = { exact: "Right on the rung.", good: "Good. You are within a factor of ten, and that is what a physicist calls right.", near: `Your guess is ${["more than ten", "more than ten", "about a hundred", "about a thousand", "about ten thousand"][Math.min(4, Math.round(miss))]} times too ${way}.`, far: `Your guess is about 10${raised(steps)} times too ${way}, so ${steps} rungs of the ladder.${comfort ? " Nobody has a feeling for this at first. Here is how to get one." : ""}` }[how];
  return (
    <>
      <Steps at={at} of={ROUND} name="Guess" />
      <h2 data-title tabIndex={-1} className="mt-4 font-display text-[24px] font-bold leading-[1.2] outline-none min-[740px]:text-[27px]"><MathText>{size.ask}</MathText></h2>
      {UNIT_SAYS[size.unit] && <p className="mt-1.5 text-base text-muted"><MathText>{UNIT_SAYS[size.unit]!}</MathText></p>}
      <LadderView size={size} power={power} done={done} onMove={setPower} />
      {at === 0 && !done && <p className="mt-3 text-base text-muted">Each rung is ten times the one below it. Pull the ladder, or use the arrows, until your guess stands in the frame.</p>}
      {!done && (
        <>
          {help > 0 && <ul ref={hints} tabIndex={-1} className="mt-4 space-y-1.5 text-lg outline-none" aria-live="polite">{size.parts.slice(0, help).map((part) => <li key={part[0]} className="flex gap-2.5"><span aria-hidden className="mt-[11px] size-2 shrink-0 rounded-full bg-flare" /><span><MathText>{partText(part)}</MathText>.</span></li>)}</ul>}
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button variant="primary" className="btn-large" onClick={check}>That is my guess</Button>
            {help < size.parts.length && <Button className="btn-large" onClick={() => setHelp(help + 1)}>{help === 0 ? "Help me think" : "One more thing"}</Button>}
          </div>
          {help === size.parts.length && <p className="mt-4 text-lg">That is all you need. Put them together with round numbers.</p>}
        </>
      )}
      {done && (
        <div ref={answer} tabIndex={-1} className="scroll-mt-4 outline-none">
          <p className="mt-5 flex gap-3 text-[19px]">
            {how !== "far" && how !== "near" && <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-success text-success-soft"><Check className="size-5" strokeWidth={3.6} aria-hidden /></span>}
            <span><strong><MathText>{said}</MathText></strong> It is about <strong className="whitespace-nowrap"><MathText>{measured(size.value, size.unit)}</MathText></strong>{plainly(size.value, size.unit) && `, or ${plainly(size.value, size.unit)}`}{size.range[1] / size.range[0] > 1.6 && <>, and honest answers lie between <MathText>{measured(size.range[0], size.unit)}</MathText> and <MathText>{measured(size.range[1], size.unit)}</MathText></>}.</span>
          </p>
          <h3 className="mt-6 text-[22px] font-bold">How to get there from things you know</h3>
          <div className="mt-2.5"><Lines lines={[...size.parts.map((part) => `${partText(part)}.`), { do: `${written(size)} ${equals(value, round(value, 2))} ${roughly(value, size.unit)}`, why: size.so }]} /></div>
          {head.length > 0 && <><h3 className="mt-6 text-[22px] font-bold">Working it out without a calculator</h3><div className="mt-2.5"><Lines lines={head} /></div></>}
          <Box className="mt-5"><p className="text-lg"><MathText>{size.note}</MathText></p></Box>
          <p className="mt-4 text-lg">From the lesson <ToLesson slug={size.lesson}>{title}</ToLesson>{stop(title)}</p>
          <Button variant="primary" className="btn-large mt-5" onClick={onNext}>{at + 1 < ROUND ? "Next one" : "See how it went"}</Button>
        </div>
      )}
    </>
  );
}

/** Height of a rung on the screen, and how many of them are in sight. */
const RUNG = 44, SEEN = 7;

/** A ladder of powers of ten that slides past a pointer. By finger, by mouse, with the two buttons, or with the arrow keys. */
function LadderView({ size, power, done, onMove }: { size: Size; power: number; done: boolean; onMove: (power: number) => void }) {
  const { low, high } = LADDERS[size.unit], marks = marksFor(size);
  const grab = useRef<{ y: number; power: number } | null>(null);
  const to = (p: number) => onMove(Math.max(low, Math.min(high, Math.round(p))));
  const move = (e: PointerEvent) => { if (grab.current) to(grab.current.power + (e.clientY - grab.current.y) / RUNG); };
  const words = inWords(power, size.unit), truth = Math.log10(size.value);
  // Afterwards the view moves to the middle between the guess and the truth, if both fit.
  const middle = done ? (Math.abs(truth - power) < SEEN - 1 ? (truth + power) / 2 : truth) : power;
  const rungs = Array.from({ length: high - low + 1 }, (_, i) => high - i);
  const [from, until] = [Math.log10(size.range[0]), Math.log10(size.range[1])];
  return (
    <div className="mt-4 flex gap-3 max-[559px]:flex-col">
      <div
        role="slider" tabIndex={done ? -1 : 0} aria-label="Your guess, on a ladder of powers of ten" aria-valuemin={low} aria-valuemax={high} aria-valuenow={power} aria-disabled={done} aria-orientation="vertical"
        aria-valuetext={`${rungText(power, size.unit)}${words ? `, ${words}` : ""}${marks[power] ? `, about ${marks[power]}` : ""}`}
        onKeyDown={(e) => {
          const step = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 }[e.key];
          if (done || (step === undefined && e.key !== "Home" && e.key !== "End")) return;
          e.preventDefault();
          to(e.key === "Home" ? low : e.key === "End" ? high : power + step!);
        }}
        onPointerDown={(e) => { if (done) return; e.currentTarget.setPointerCapture(e.pointerId); grab.current = { y: e.clientY, power }; }}
        onPointerMove={move} onPointerUp={() => { grab.current = null; }} onPointerCancel={() => { grab.current = null; }}
        className={`relative min-w-0 shrink-0 touch-none min-[560px]:flex-1 select-none overflow-hidden rounded-[18px] text-white [--focus:var(--accent)] ${done ? "" : "cursor-grab active:cursor-grabbing"}`}
        style={{ height: RUNG * SEEN, background: "linear-gradient(#231a5c, #4a3a9e 62%, #8d4f86)" } as CSSProperties}
      >
        <div className="absolute inset-x-0 transition-transform duration-200 ease-out" style={{ transform: `translateY(${((SEEN - 1) / 2 - (high - middle)) * RUNG}px)` }}>
          {/* The two poles of the ladder. */}
          <span aria-hidden className="absolute inset-y-0 left-[18px] w-[6px] bg-[#c98a4b]" /><span aria-hidden className="absolute inset-y-0 left-[128px] w-[6px] bg-[#a96f35]" />
          {done && <span aria-hidden className="absolute inset-x-0 border-y-2 border-[#b9f2d0] bg-[#b9f2d0]/45" style={{ top: (high - until + 0.5) * RUNG - 9, height: (until - from) * RUNG + 18 }} />}
          {rungs.map((p) => (
            <div key={p} className="relative flex items-center" style={{ height: RUNG }}>
              <span aria-hidden className="absolute left-[18px] h-[5px] w-[116px] rounded bg-[#f6dda6]" />
              <span className="relative ml-[34px] w-[84px] shrink-0 rounded-md bg-[#17113f] text-center text-[17px] font-bold"><MathText>{rungText(p, "")}</MathText></span>
              {marks[p] && <span className={`ml-8 min-w-0 text-[15.5px] leading-[1.2] text-white/90 ${done && (p === power || Math.abs(p - truth) < 0.8) ? "pr-[104px]" : "pr-2"}`}>{marks[p]}</span>}
            </div>
          ))}
          {done && <span aria-hidden className="absolute inset-x-1 rounded-xl border-[3px] border-flare" style={{ top: (high - power) * RUNG, height: RUNG }} />}
          {done && <span className="absolute right-2 rounded-md bg-[#b9f2d0] px-2 text-[15px] font-bold leading-6 text-[#0c5b38]" style={{ top: (high - truth + 0.5) * RUNG - (Math.abs(truth - power) < 0.6 ? (truth >= power ? 30 : -6) : 12) }}>here it is</span>}
          {done && <span className="absolute right-2 rounded-md bg-flare px-2 text-[15px] font-bold leading-6 text-plate" style={{ top: (high - power + 0.5) * RUNG - (Math.abs(truth - power) < 0.6 ? (truth >= power ? -4 : 28) : 12) }}>your guess</span>}
        </div>
        {!done && <span aria-hidden className="pointer-events-none absolute left-1 right-1 rounded-xl border-[3px] border-flare" style={{ top: ((SEEN - 1) / 2) * RUNG, height: RUNG }} />}
      </div>
      <div className="flex shrink-0 items-center justify-between gap-3 text-center min-[560px]:w-[168px] min-[560px]:flex-col min-[560px]:justify-center">
        {!done && <Button aria-label="Larger" onClick={() => to(power + 1)} disabled={power >= high} className="size-14 !px-0"><ChevronUp className="size-7" strokeWidth={3} aria-hidden /></Button>}
        <p className={`content-center min-[560px]:min-h-[92px] ${done ? "max-[559px]:text-left" : ""}`} aria-hidden>
          {done && <span className="block text-base text-muted">Your guess</span>}
          <span className="block font-display text-[25px] font-extrabold leading-tight min-[740px]:text-[30px]"><MathText>{rungText(power, size.unit)}</MathText></span>
          <span className="block text-base leading-snug text-muted">{words}</span>
        </p>
        {!done && <Button aria-label="Smaller" onClick={() => to(power - 1)} disabled={power <= low} className="size-14 !px-0"><ChevronDown className="size-7" strokeWidth={3} aria-hidden /></Button>}
      </div>
    </div>
  );
}

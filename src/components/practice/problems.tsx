"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { CoachLayer } from "@/components/coach/layer";
import { bringBackMissed } from "@/components/coach/notes";
import { MathText } from "@/components/lessons/math-text";
import { onProgress, parseDone, readDone } from "@/components/lessons/progress";
import { Question } from "@/components/lessons/question";
import { Button, buttonClass } from "@/components/ui/controls";
import { hasCoach } from "@/lib/coach";
import { readMade } from "@/lib/coach/id";
import { random } from "@/lib/coach/random";
import type { LessonCoach, Level, MadeQuestion } from "@/lib/coach/types";
import type { CoursePart } from "@/lib/practice/course";
import { noteAsked, type Open, type Run, type Turn } from "@/lib/practice/log";
import { handful, isUnderWay, lessonsOf, levelAfter, markOf, newSeed, nextProblem, readWant, remake, ROUND, wantHref, wantQuery, type Want } from "@/lib/practice/mix";
import { updateLog, useLoaded, useLog } from "@/lib/practice/store";
import { isRight } from "@/lib/study/coach-lines";
import { Box, Failed, Lines, Pick, Steps, Title, ToLesson, stop, toTop } from "./bits";
import { LINK } from "./link";
import { useCoaches } from "./use-coaches";

const nothing = () => "";
export const LEVELS: readonly (readonly [Level | null, string])[] = [[null, "What fits me"], [1, "First steps"], [2, "Like the lessons"], [3, "Harder"]];

/** New problems without end. The address says from which lessons, so it can be opened again. */
export function Problems({ parts }: { parts: CoursePart[] }) {
  const loaded = useLoaded();
  // The coach lies over this page as a layer with an address of its own. This page keeps the one it had.
  const here = usePathname() === "/practice/problems", query = useSearchParams().toString();
  const [mine, setMine] = useState(query);
  if (here && mine !== query) setMine(query);
  const want = readWant(new URLSearchParams(mine));
  const done = parseDone(useSyncExternalStore(onProgress, readDone, nothing));
  if (!loaded) return null;
  const lessons = lessonsOf(want.from, parts.map((p) => p.lessons.map((l) => l.slug)), done, hasCoach);
  if (lessons.length === 0) return <Choose parts={parts} done={done} want={want} />;
  return <><Round key={wantQuery(want)} parts={parts} want={want} lessons={lessons} /><CoachLayer /></>;
}

/* ---- What to practice ---- */

/** So many lessons count as the beginning of the course. */
const BEGINNING = 9;

function Choose({ parts, done, want }: { parts: CoursePart[]; done: string[]; want: Want }) {
  const router = useRouter();
  const mine = done.filter(hasCoach).length;
  // The parts of the course go all the way up. Someone new should not meet an electron before a falling stone.
  const first = parts[0].lessons.slice(0, BEGINNING).map(({ slug }) => slug).filter(hasCoach);
  const [from, setFrom] = useState<string>(mine > 0 ? "done" : first.join(","));
  const [lesson, setLesson] = useState("");
  const [idea, setIdea] = useState("");
  // Someone who has finished nothing yet should be able to win the first ones.
  const [level, setLevel] = useState<Level | null>(want.level ?? (mine > 0 || want.from ? null : 1));
  const { coaches, failed, again } = useCoaches(lesson ? [lesson] : []);
  const ideas = coaches[0]?.lesson === lesson ? coaches[0].ideas : [];
  const select = useId(), about = useId();
  const count = (n: number) => `${n} ${n === 1 ? "lesson" : "lessons"}`;
  const sources: [string, string, string?][] = [
    ...(mine > 0 ? [["done", "Lessons I have finished", count(mine)] as [string, string, string]] : [[first.join(","), "The first lessons", "where everyone begins"] as [string, string, string]]),
    ...parts.map(({ title, lessons }, i): [string, string, string] => [`part-${i + 1}`, title, count(lessons.filter(({ slug }) => hasCoach(slug)).length)]).filter(([, , n]) => n !== count(0)),
    ["one", "One lesson"],
  ];
  const ready = from !== "one" || lesson !== "";
  /** A round that was left in the middle. The door of this room promises that it goes on. */
  const { run } = useLog(), open = isUnderWay(run) && !want.from ? run : undefined;
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (ready) router.push(wantHref({ from: from === "one" ? lesson : from, idea: from === "one" ? idea : "", level })); }}>
      {want.from && <p role="alert" className="mb-4 text-lg">{want.from === "done" ? "There are no problems from finished lessons yet. Finish a lesson first, or choose something else." : "There are no new problems for that yet. Choose something else."}</p>}
      {open && (
        <Box className="mb-8">
          <Title>You are in the middle of a round</Title>
          <p className="mt-1.5 text-lg">Problem {open.done.length + 1} of {ROUND} is waiting for you, just as you left it.</p>
          <Link href={`/practice/problems?${open.want}`} className={buttonClass("primary", "btn-large mt-4")}>Go on with it</Link>
        </Box>
      )}
      {open ? <h2 className="text-[26px] font-extrabold min-[740px]:text-[29px]">Or begin a new one. What should it be about?</h2> : <Title>What should they be about?</Title>}
      {mine === 0 && <p className="mt-2 text-lg">Every problem needs an idea from one of the lessons. You have not finished a lesson here yet, so these begin with one clear step, and each has a hint. If it feels like guessing, read <ToLesson slug={parts[0].lessons[0].slug}>the first lesson</ToLesson> before you go on.</p>}
      <div className="mt-3.5"><Pick label="What the problems are about" value={from} options={sources} onPick={setFrom} /></div>
      {from === "one" && (
        <div className="mt-5 grid gap-4">
          <div>
            <label htmlFor={select} className="block font-bold">Which lesson?</label>
            <select id={select} value={lesson} onChange={(e) => { setLesson(e.target.value); setIdea(""); }} className="field mt-1.5 h-[52px] w-full max-w-[460px] text-lg">
              <option value="">Choose a lesson</option>
              {parts.map(({ title, lessons }) => (
                <optgroup key={title} label={title}>{lessons.filter(({ slug }) => hasCoach(slug)).map(({ slug, title: name }) => <option key={slug} value={slug}>{name}</option>)}</optgroup>
              ))}
            </select>
          </div>
          {ideas.length > 0 && (
            <div>
              <label htmlFor={about} className="block font-bold">Which idea?</label>
              <select id={about} value={idea} onChange={(e) => setIdea(e.target.value)} className="field mt-1.5 h-[52px] w-full max-w-[460px] text-lg">
                <option value="">All of them, mixed</option>
                {ideas.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
              </select>
            </div>
          )}
          {failed && <Failed onAgain={again}>This lesson could not be loaded. Check the connection.</Failed>}
        </div>
      )}
      <h2 className="mt-8 text-[22px] font-bold">How hard?</h2>
      <div className="mt-3"><Pick label="How hard" value={level} options={LEVELS} onPick={setLevel} /></div>
      <p className="mt-3 text-base text-muted">{level === null ? "It begins in the middle. It gets harder when you are right, and easier when you are not." : level === 1 ? "One clear step at a time." : level === 2 ? "As hard as the questions in the lessons." : "Two ideas together, or an idea in a new place."}</p>
      <Button type="submit" variant={open ? "secondary" : "primary"} className="btn-large mt-7" disabled={!ready}>Give me a problem</Button>
    </form>
  );
}

/* ---- One round ---- */

interface RoundProps { parts: CoursePart[]; want: Want; lessons: string[] }

function Round({ parts, want, lessons }: RoundProps) {
  const key = wantQuery(want);
  const { asked = [], run: stored } = useLog();
  // Read once. Two pages that are open side by side with different wishes would otherwise take the round from each other, back and forth.
  const [run, setRun] = useState(() => (stored?.want === key ? stored : undefined));
  /** Where a second round begins. */
  const [reached, setReached] = useState<Level>(2);
  /** The lessons of this round, with that of the open problem first, because it is waited for. */
  const [chosen, setChosen] = useState(() => {
    const open = run && readMade(run.id)?.lesson, kept = run?.lessons.filter((slug) => lessons.includes(slug)) ?? [];
    return open && kept.includes(open) ? [open, ...kept.filter((slug) => slug !== open)] : handful(lessons, [], random(newSeed()));
  });
  const { coaches, settled, failed, again } = useCoaches(chosen);
  const question = useMemo(() => (run ? remake(coaches, run.id) : null), [coaches, run]);
  const box = useRef<HTMLDivElement>(null);

  const keep = (next: Run, question?: string) => {
    setRun(next);
    updateLog((now) => (question ? noteAsked({ ...now, run: next }, markOf(question)) : { ...now, run: next }));
  };
  /** Puts a new problem on the table. */
  const put = (level: Level, done: Turn[]) => {
    // An idea that is no longer there, or was typed wrong, is left out.
    const idea = coaches.some((c) => c.ideas.some(({ id }) => id === want.idea)) ? want.idea : "";
    const made = nextProblem(coaches, { idea }, level, done, asked, newSeed());
    if (made) keep({ want: key, lessons: chosen, id: made.id, level, done }, made.step.question);
  };
  const waiting = coaches.length > 0 && !question && (!run || settled || coaches.some(({ lesson }) => lesson === readMade(run.id)?.lesson));
  useEffect(() => {
    // A round begins with the first lesson that has arrived. An open one goes on where it was.
    if (!waiting) return;
    const soon = setTimeout(() => put(want.level ?? run?.level ?? reached, run?.done ?? []));
    return () => clearTimeout(soon);
  });

  if (coaches.length === 0 && failed && settled) return <Failed onAgain={again}>The problems could not be loaded. Check the connection and try again.</Failed>;
  if (!run || !question) return <p className="min-h-[50vh] text-lg text-muted" role="status">Making a problem</p>;

  const next = () => {
    const done = run.now ? [...run.done, { id: run.now.id, ok: run.now.ok, ...(run.now.help && { help: true as const }) }] : run.done;
    const level = want.level ?? levelAfter(run.level, done);
    if (done.length >= ROUND) keep({ ...run, done, level, now: undefined });
    else put(level, done);
    requestAnimationFrame(() => toTop(box.current));
  };
  const anew = () => {
    const more = handful(lessons, chosen, random(newSeed()));
    // The last problem of a finished round is gone, so the new round starts with whatever lesson arrives first.
    setReached(run.level);
    setRun(undefined);
    setChosen(more);
    requestAnimationFrame(() => toTop(box.current));
  };
  const over = run.done.length >= ROUND;
  return (
    <div ref={box} tabIndex={-1} className="scroll-mt-4 outline-none">
      {over ? <Over run={run} coaches={coaches} parts={parts} onMore={anew} /> : (
        <Problem
          key={run.id} question={question} coach={coaches.find(({ lesson }) => lesson === readMade(run.id)?.lesson)!} parts={parts} at={run.done.length} open={run.now}
          onChange={(open) => keep({ ...run, now: open })} onNext={next}
        />
      )}
    </div>
  );
}

const nameOf = (parts: CoursePart[], slug: string) => parts.flatMap((p) => p.lessons).find((l) => l.slug === slug)?.title ?? slug;

interface ProblemProps {
  question: MadeQuestion;
  coach: LessonCoach;
  parts: CoursePart[];
  /** How many came before it in this round. */
  at: number;
  /** How far it was answered, when someone comes back to it. */
  open?: Open;
  onChange: (open: Open) => void;
  onNext: () => void;
}

function Problem({ question: { id, step, about }, coach, parts, at, open, onChange, onNext }: ProblemProps) {
  // Read once: what is answered now must not change how the question began.
  const [before] = useState(() => (open ? { latest: open.given, wrong: open.wrong } : undefined));
  const [answered, setAnswered] = useState(() => open !== undefined && isRight(step, open.given));
  const [whole, setWhole] = useState(false);
  const way = useRef<HTMLDivElement>(null);
  // Its button goes away, so the keyboard moves on to what has just appeared.
  useEffect(() => { if (whole) way.current?.focus({ preventScroll: true }); }, [whole]);
  const idea = coach.ideas.find((i) => i.id === about.idea)!;
  return (
    <>
      <Steps at={at} of={ROUND} name="Problem" />
      <div className="mt-4">
        <Question
          step={step} id={`made-${id}`} from={{ lesson: coach.lesson, key: id }} before={before}
          onFirst={(right, { given, help }) => {
            onChange({ id, ok: right && !help, ...(right && help && { help: true as const }), given, ...(!right && { wrong: given }) });
            // What was missed comes back tomorrow in the review, as another problem on the same idea.
            if (!right) bringBackMissed(id);
          }}
          onAnswer={(given, wrong) => open && onChange({ ...open, given, ...(wrong !== undefined && { wrong }) })}
          onGuess={() => open && onChange({ ...open, ok: false, help: true })}
          onDone={() => setAnswered(true)}
        />
      </div>
      {open && (
        <>
          {/* Told only now: finding out which idea a problem needs is half of the work. */}
          <p className="mt-5 text-lg">The idea in it: <strong><MathText>{idea.name}</MathText></strong>. It is from the lesson <ToLesson slug={coach.lesson}>{nameOf(parts, coach.lesson)}</ToLesson>{stop(nameOf(parts, coach.lesson))}</p>
          {whole && <div ref={way} tabIndex={-1} className="mt-4 outline-none"><Lines lines={about.solution} sense={about.sense} /></div>}
        </>
      )}
      <div className="mt-5 flex flex-wrap gap-2.5">
        <Button variant={answered ? "primary" : open ? "secondary" : "quiet"} className={`btn-large ${open ? "" : "-ml-3"}`} onClick={onNext}>{open ? (at + 1 < ROUND ? "Next problem" : "See how it went") : "Give me another one"}</Button>
        {open && !whole && <Button variant={answered ? "secondary" : "quiet"} className="btn-large" onClick={() => setWhole(true)}>Show the full way</Button>}
      </div>
    </>
  );
}
/** More ideas than this at once would only discourage. */
const LISTED = 4;
/** So many repaired ideas a review brings on one day. */
const AT_ONCE = 3;

/** After ten: what went well, what to look at again, and one button. */
function Over({ run, coaches, parts, onMore }: { run: Run; coaches: LessonCoach[]; parts: CoursePart[]; onMore: () => void }) {
  const right = run.done.filter(({ ok }) => ok).length;
  const missed = [...new Map(run.done.filter(({ ok, help }) => !ok && !help).map(({ id }) => readMade(id)!).map((m) => [`${m.lesson}.${m.idea}`, m])).values()];
  return (
    <>
      <Title>{right} of {run.done.length} right at the first try</Title>
      {missed.length === 0 ? <p className="mt-2.5 text-lg">{right === run.done.length ? "That is as good as it gets. Harder ones, or another part of the course, would teach you more than the same again." : "You needed a hint now and then, and then you had it. Next time, try to say which idea it is before you look."}</p> : (
        <>
          <p className="mt-2.5 text-lg">
            {right < run.done.length / 3 && "That was a hard mix, and a hard mix shows best what to work on. "}
            {missed.length === 1 ? "One idea wants" : "Some ideas want"} another look. A few problems on one of them alone are the quickest way.
          </p>
          <ul className="mt-4">
            {missed.slice(0, LISTED).map(({ lesson, idea }) => (
              <li key={`${lesson}.${idea}`} className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1.5 border-t-2 border-line py-3 last:border-b-2">
                <span className="min-w-0 text-lg"><strong className="block leading-snug"><MathText>{coaches.find((c) => c.lesson === lesson)?.ideas.find((i) => i.id === idea)?.name ?? idea}</MathText></strong><ToLesson slug={lesson}>{nameOf(parts, lesson)}</ToLesson></span>
                <Link href={wantHref({ from: lesson, idea, level: null })} className={buttonClass()}>Only this idea</Link>
              </li>
            ))}
          </ul>
          <p className="mt-3.5 text-lg">{missed.length === 1 ? "It comes back by itself tomorrow, as a new problem" : missed.length <= AT_ONCE ? "They come back by themselves tomorrow, as new problems" : `${missed.length > LISTED ? "These and the others come" : "They come"} back by themselves from tomorrow on, a few each day, as new problems`} in your <Link href="/lessons/review" prefetch={false} className={LINK}>review</Link>.</p>
        </>
      )}
      <div className="mt-6 flex flex-wrap gap-2.5">
        <Button variant="primary" className="btn-large" onClick={onMore}>Ten more</Button>
        <Link href="/practice/problems" className={buttonClass("secondary", "btn-large")}>Something else</Link>
      </div>
      <Box className="mt-7"><p className="text-lg">Enough for now? Stopping here is fine. What you practiced today sits better after a night of sleep.</p></Box>
    </>
  );
}

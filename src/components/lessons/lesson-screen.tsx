"use client";

import { BookOpen, Check } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { CoachLayer } from "@/components/coach/layer";
import { Button, buttonClass } from "@/components/ui/controls";
import { Header } from "@/components/ui/header";
import { TOPICS, type Topic } from "@/lib/art/lessons/topics";
import { hasCoach } from "@/lib/coach";
import type { Demo, Lesson, Step } from "@/lib/lessons/types";
import type { StepSketch } from "@/lib/sketch/lesson";
import { deeperTitle } from "@/lib/study/deeper";
import { findPlace } from "@/lib/study/place";
import type { Plan } from "@/lib/study/plan";
import { reminder } from "@/lib/study/reminder";
import { finished as finishedCard, missed, remembered, warmUp } from "@/lib/study/review";
import { sittingAt } from "@/lib/study/sittings";
import { sceneFor } from "@/lib/worlds/looks";
import { DeeperClosed, DeeperLeft, DeeperOffer, DoneBefore, Rest, SameIdea } from "./breaks";
import type { LessonDemo } from "./demo";
import { LessonArt } from "./lesson-art";
import { MathText } from "./math-text";
import { OnStage } from "./parts";
import { cardsNow, changeCards, markDeeper, markDone, onProgress, parseDeeper, parseDone, readDeeper, readDone, readPlace, readRoad, readToday, savePlace } from "./progress";
import { Question } from "./question";
import type { Finger } from "./sketch";
import { StageSketch, TextSketch, useReading } from "./sketch-stage";
import { Before, WarmUp, WelcomeBack } from "./start";
import { Heading, Text, Try, Work } from "./steps";
import { Waits } from "./waits";
import { forgetOrigin, lookedUpFrom, lookUpFrom, stepAddress, touchedWord, useDottedWords, WordsPanel, WordStyle, type Shown } from "./words-panel";

/** From this width the picture stands beside the text. The classes below use the same number. */
const WIDE = "(min-width: 740px)";
/** Parts with more steps than this get thinner gaps between their progress marks. */
const MANY = 12;
const subscribe = (changed: () => void) => {
  const query = matchMedia(WIDE);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
};
const never = () => () => {};
const useWide = () => useSyncExternalStore(subscribe, () => matchMedia(WIDE).matches, () => false);

/**
 * The experiments, graphs and widgets are half of a lesson's code, and nobody
 * needs them to start reading. They are fetched once the page works, and again
 * at the next step if that failed. Null until then.
 */
function useDemos(step: number) {
  const [demos, setDemos] = useState<{ LessonDemo: typeof LessonDemo } | null>(null);
  useEffect(() => {
    if (!demos) import("./demo").then(setDemos, () => {});
  }, [demos, step]);
  return demos;
}

/** The color of the title over a demo: experiments bring their own sky. */
const titleColor = (demo: Demo | null, topic: Topic) =>
  demo && "module" in demo ? sceneFor(demo.module, demo.params).palette.title : TOPICS[topic].title;

/** The step asked for in the address, as in "#at-1x2y". On the way here from another page it changes only after the first render. */
const readHash = () => location.hash;
const onHash = (changed: () => void) => {
  addEventListener("hashchange", changed);
  return () => removeEventListener("hashchange", changed);
};

/** Moves the keyboard to the picture and leaves the address alone, for that may hold the step someone came for. */
const toStage = (e: { preventDefault: () => void }) => {
  e.preventDefault();
  document.getElementById("stage")?.focus();
};

/** How this browser meets the lesson. */
interface Arrival {
  /** The step where the learner stopped, or 0. */
  left: number;
  done: boolean;
  /** Earlier lessons to ask about first. */
  warmUp: string[];
  /** Deeper parts that were opened before, by their first step. */
  opened: ReadonlySet<number>;
}
const NEW: Arrival = { left: 0, done: false, warmUp: [], opened: new Set() };

function arrive(slug: string, { keys, part, sittings, before }: Plan): Arrival {
  const opened = new Set((parseDeeper(readDeeper())[slug] ?? []).map((key) => keys.indexOf(key)));
  const place = readPlace(slug);
  let left = place ? findPlace(place, keys, sittings.map(({ from }) => from)) : 0;
  // An old place can fall inside a part that is still closed. Then it is at its door.
  if (part[left] >= 0 && !opened.has(part[left])) left = part[left];
  const done = parseDone(readDone()).includes(slug);
  return { left, done, opened, warmUp: done || left > 0 ? [] : warmUp(before, cardsNow(), readToday()) };
}

interface Props {
  lesson: Lesson;
  /** Drawings on the board, by step. */
  sketches: Record<number, StepSketch>;
  plan: Plan;
  topic: Topic;
  /** The name of the part of the course. */
  part: string;
  /** The lesson's number within its part. */
  place: number;
  /** The way on for someone who keeps to the main road, when that skips lessons. */
  onRoad: ReactNode;
  /** Shown after the last step, such as the way to the next lesson. */
  children: ReactNode;
}

const add = (set: ReadonlySet<number>, i: number): ReadonlySet<number> => new Set(set).add(i);

/**
 * A lesson: a picture beside a calm column of text. When there is something to
 * try, it takes over the picture's place on wide screens, and on phones it runs
 * from edge to edge between the paragraphs. The same goes for a sketch, but only
 * while its step is the one being read. Then what was there before comes back.
 */
export function LessonScreen({ lesson, sketches, plan, topic, part: coursePart, place, onRoad, children }: Props) {
  const { slug, title: name, steps, recap } = lesson;
  const { keys, part, sittings, words } = plan;
  const total = steps.length;

  // Read once: what this visit changes in the store must not change how it began.
  const [read] = useState(() => {
    let known: Arrival | undefined;
    return () => (known ??= arrive(slug, plan));
  });
  const arrival = useSyncExternalStore(never, read, () => NEW);
  /** The step that was asked for, or -1. It can be the first one. */
  const asked = keys.indexOf(useSyncExternalStore(onHash, readHash, () => "").replace(/^#at-/, ""));
  const at = Math.max(0, asked);
  const road = useSyncExternalStore(onProgress, readRoad, () => "all");

  /** The step the learner is at, once they have moved. */
  const [moved, setMoved] = useState<number | null>(null);
  const reached = moved ?? at;
  /** Where the learner came from, if they only want to look something up here. */
  const address = stepAddress(slug, keys[at]);
  const origin = asked >= 0 && moved === null ? lookedUpFrom(address) : undefined;
  /** The place that is kept. It never moves back, unless the learner starts again. */
  const [restarted, setRestarted] = useState(false);
  const kept = restarted ? 0 : arrival.left;
  /** True between two parts, before the step that was reached is shown. */
  const [resting, setResting] = useState(false);
  const [answered, setAnswered] = useState<ReadonlySet<number>>(new Set());
  /** Questions whose first answer was wrong. */
  const [stumbled, setStumbled] = useState<ReadonlySet<number>>(new Set());
  const [openedNow, setOpened] = useState<ReadonlySet<number> | null>(null);
  // Whoever asks for a step inside a deeper part wants to see it.
  const opened = openedNow ?? (part[at] >= 0 ? add(arrival.opened, part[at]) : arrival.opened);
  /** A deeper part that was opened after it had been passed by. */
  const [visiting, setVisiting] = useState<number | null>(null);
  /** An earlier demo the student has asked to see again. */
  const [recalled, setRecalled] = useState<number | null>(null);
  const [shown, setShown] = useState<Shown>(null);
  /** Where a line points in each sketch just now. */
  const [fingers, setFingers] = useState<Record<number, Finger>>({});
  /** The learner wants to keep the experiment on the stage, and the sketches in the text. */
  const [aside, setAside] = useState(false);
  const ids = useMemo(() => [...keys.map((key) => `at-${key}`), "rest", "end"], [keys]);
  const [reading, setReading] = useReading(ids, resting);
  /** Where to scroll next. A new object each time, so that the same place can be asked for twice. */
  const [target, setTarget] = useState<{ id: string } | null>(null);

  const wide = useWide();
  const demos = useDemos(reached);
  const text = useRef<HTMLElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const wordsButton = useRef<HTMLButtonElement>(null);

  const finished = reached >= total;
  const greeting = moved !== null || asked >= 0 ? null : arrival.left > 0 ? "back" : arrival.warmUp.length > 0 ? "warm-up" : null;
  /** The last step that may be seen, or -1 while the learner is being greeted. */
  const last = greeting ? -1 : resting ? reached - 1 : reached;
  const closed = (i: number) => part[i] >= 0 && !opened.has(part[i]);
  const visible = (i: number) => i <= last && (!closed(i) || part[i] === i);
  /** The next step for this learner: past what they left closed, but never past its door. */
  const after = (i: number) => {
    const next = steps.findIndex((_, j) => j > i && (!closed(j) || part[j] === j));
    return next < 0 ? total : next;
  };

  /** Where the bar at the top says we are. A returning learner is told the part they will go on with. */
  const here = greeting === "back" ? arrival.left : reached;
  const sitting = sittingAt(sittings, resting ? here - 1 : here);
  const { from, to, minutes } = sittings[sitting];
  const marks = steps.map((_, i) => i).filter((i) => i >= from && i < to && !closed(i));

  const demoAt = (i: number | null) => {
    const step = i === null ? undefined : steps[i];
    return step?.kind === "try" ? step.demo : null;
  };
  const latest = finished ? null : steps.findLastIndex((step, i) => i <= last && step.kind === "try");
  const showing = recalled ?? latest;
  const demo = wide && demos ? demoAt(showing) : null;
  const inWorld = demo !== null && "module" in demo;
  const readNow = reading ?? last;
  const board = wide && !aside && visible(readNow) && !closed(readNow) ? sketches[readNow] : undefined;
  const thing = demo && "plot" in demo ? "graph" : "experiment";

  useDottedWords(text, words, `${last} ${opened.size}`);
  const scrollTo = (id: string) => {
    const place = document.getElementById(id);
    place?.focus({ preventScroll: true });
    place?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  useEffect(() => {
    if (target) scrollTo(target.id);
  }, [target]);
  useEffect(() => {
    if (asked >= 0) document.getElementById(`at-${keys[asked]}`)?.scrollIntoView();
  }, [asked, keys]);

  const goTo = (step: number, rest = false) => {
    // From here on the address must not lead back to a step that was once looked up.
    setOpened(opened);
    if (location.hash) history.replaceState(null, "", location.pathname);
    setMoved(step);
    setResting(rest);
    setRecalled(null);
    setVisiting(null);
    setTarget({ id: step >= total ? "end" : rest ? "rest" : `at-${keys[step]}` });
    setReading(step >= total ? total + 1 : rest ? total : step);
  };
  const goOn = (next: number) => {
    // Someone who only came to look something up keeps their old place.
    if (next > kept) savePlace(slug, next, keys);
    if (next >= total) {
      markDone(slug);
      changeCards((cards, today) => finishedCard(cards, slug, today));
    }
    goTo(next, next < total && sittingAt(sittings, next) !== sittingAt(sittings, reached));
  };
  const open = (head: number, from = reached) => {
    markDeeper(slug, keys[head]);
    setOpened(add(opened, head));
    if (head < from) setVisiting(head);
    setTarget({ id: `at-${keys[head]}` });
    setReading(head);
  };
  const firstAnswer = (i: number, right: boolean, help: boolean) => {
    if (!right) setStumbled((old) => add(old, i));
    note(i, right && !help);
  };
  /** A question that went wrong, or right only with a hint or by a guess, is asked first in the next review. */
  const note = (i: number, right: boolean) => {
    if (plan.spare.includes(keys[i])) changeCards((cards, today) => (right ? remembered(cards, slug, keys[i], today, false) : missed(cards, slug, keys[i], today)));
  };

  const pointers = useMemo(() => steps.map((_, i) => (finger: Finger) => setFingers((old) => ({ ...old, [i]: finger }))), [steps]);
  const keepAside = useCallback(() => setAside(true), []);

  const deeperRow = (head: number) => ({ head, title: deeperTitle(steps[head]), minutes: plan.deeper[head] });
  const leftClosed = Object.keys(plan.deeper).map(Number).filter(closed);
  const size = name.length > 24 ? "min-[740px]:text-[clamp(30px,4vw,36px)]" : name.length > 16 ? "min-[740px]:text-[clamp(32px,4.6vw,42px)]" : "min-[740px]:text-[clamp(36px,4vw,54px)]";

  const content = (step: Step, i: number) => {
    const id = `step-${i}`;
    const waiting = (step.kind === "ask" || step.kind === "number") && !answered.has(i);
    // Whoever only looked something up wants to go back, not on.
    const back = origin && i === at && (
      <Link href={stepAddress(origin.slug, origin.key)} onClick={() => forgetOrigin(address)} className={buttonClass("primary", "btn-large max-w-full !whitespace-normal py-2 text-left")}>Back to “{origin.title}”</Link>
    );
    const on = i === reached && !waiting && (
      <Button variant={back ? "secondary" : "primary"} className="btn-large" onClick={() => goOn(after(i))}>{after(i) === total ? "Finish" : "Continue"}</Button>
    );
    const next = (back || on) && <div className="flex flex-wrap gap-2.5">{back}{on}</div>;
    if (step.kind === "try") {
      return (
        <Try step={step} next={next}>
          {i <= last && !wide && (
            <div className="-mx-4 mt-4">
              {demos ? <demos.LessonDemo demo={step.demo} topic={topic} title={title} /> : <div className="h-[540px]" style={{ background: TOPICS[topic].ground }} />}
            </div>
          )}
          {i <= last && wide && showing !== i && <Button className="mt-4" onClick={() => setRecalled(i)}>Show this again</Button>}
          {wide && showing === i && <a href="#stage" onClick={toStage} className="sr-only focus:not-sr-only focus:mt-3 focus:inline-block focus:font-bold focus:text-accent focus:underline">Go to the experiment</a>}
        </Try>
      );
    }
    const sketch = sketches[i];
    // On the stage the drawing is out of the way of a screen reader, so its description stands in the text.
    const drawn = sketch && (i <= last && (!wide || aside) ? (
      <TextSketch sketch={sketch} finger={fingers[i]} hides={!wide} stays={step.kind === "work" && step.lines.some(({ point }) => point)}>
        {wide && <Button variant="quiet" onClick={() => setAside(false)}>Show it large on the left</Button>}
      </TextSketch>
    ) : <div className="sr-only">Sketch: {sketch.drawing.words}</div>);
    // Where the coach makes new problems, nobody needs a second offer of old ones.
    const same = hasCoach(slug) ? undefined : plan.sameIdea[keys[i]];
    return (
      <>
        {step.kind === "read" ? <><Heading>{step.title}</Heading><Text body={step.body} sketch={drawn} after={sketch?.after} /></> : step.kind === "work" ? (
          <Work step={step} seen={i < reached && part[i] !== visiting} next={next} sketch={drawn} after={sketch?.after} onPoint={sketch && pointers[i]} />
        ) : (
          <Question step={step} id={id} extra={i < reached} from={{ lesson: slug, key: keys[i] }} onFirst={(right, { help }) => firstAnswer(i, right, help)} onGuess={() => note(i, false)} onDone={() => setAnswered((old) => add(old, i))} />
        )}
        {same && stumbled.has(i) && answered.has(i) && <SameIdea links={same} id={id} here={slug} />}
        {next && step.kind !== "work" && <div className="mt-5">{next}</div>}
        {visiting === part[i] && visiting >= 0 && part.lastIndexOf(visiting) === i && (
          <Button className="btn-large mt-5" onClick={() => setTarget({ id: finished ? "end" : resting ? "rest" : `at-${keys[reached]}` })}>Back to where I was</Button>
        )}
      </>
    );
  };

  return (
    <div className="min-[740px]:grid min-[740px]:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
      <WordStyle />
      <Waits slug={slug} />
      <CoachLayer />
      <div
        id="stage"
        tabIndex={-1}
        className={`${board ? "sketch" : ""} transition-colors duration-300 relative outline-none grid grid-rows-[auto_76vw] overflow-hidden min-[740px]:sticky min-[740px]:top-0 min-[740px]:h-svh min-[740px]:grid-rows-[auto_minmax(200px,1fr)_auto] min-[740px]:overflow-y-auto max-[1100px]:min-[740px]:[&_header_a>span]:hidden max-[899px]:min-[740px]:[&_header]:px-4 max-[899px]:min-[740px]:[&_header_nav_a]:px-1.5`}
        style={{ background: board ? undefined : TOPICS[topic].sky, "--art-ink": board ? "var(--sk-ink)" : titleColor(demo, topic) } as CSSProperties}
      >
        <Header art nav />
        {/* What a sketch covers stays as it was left, and comes back when the sketch goes. */}
        <div className={`contents ${board ? "invisible" : ""}`}>
          {demo && demos ? (
            <OnStage value={true}>
              <demos.LessonDemo key={showing} demo={demo} topic={topic} title={title} />
            </OnStage>
          ) : (
            <div className="absolute inset-0"><LessonArt topic={topic} first /></div>
          )}
        </div>
        {board && (
          <StageSketch key={readNow} sketch={board} finger={fingers[readNow]}>
            {demo && <Button variant="secondary" onClick={keepAside}>Back to the {thing}</Button>}
          </StageSketch>
        )}
        <div ref={title} className="on-art pointer-events-none z-10 col-start-1 row-start-1 self-start px-4 pb-5 pt-[58px] min-[900px]:px-7 min-[740px]:pb-7 min-[740px]:pt-[72px]">
          <p className="font-semibold max-[739px]:sr-only">{coursePart}, lesson {place}</p>
          {/* Narrower than the picture, so it stays clear of the small thing at the top right. */}
          <h1 className={`max-w-[82%] max-[1100px]:min-[740px]:max-w-[72%] text-[30px] leading-[1.08] font-extrabold tracking-[-0.01em] ${size}`}>{name}</h1>
          {/* An experiment needs the room, and its own sky has things in it that would cross the words. */}
          <p className={`mt-1 max-w-[82%] max-[1100px]:min-[740px]:max-w-[72%] text-[17px] leading-snug min-[740px]:text-[19px] ${inWorld || board ? "min-[740px]:sr-only" : ""}`}>{lesson.question}</p>
        </div>
      </div>

      {/* A tap on a word of the text shows what it means. The button above does the same for the keyboard. */}
      <main
        ref={text}
        data-known
        className="mx-auto w-full max-w-[720px] px-4 pb-[38svh] pt-1.5 min-[740px]:mx-0 min-[740px]:px-[clamp(22px,4vw,60px)] min-[740px]:pt-3.5"
        onClick={(e: MouseEvent) => {
          const word = touchedWord(e, words);
          if (word) setShown(word);
        }}
      >
        <div className="sticky top-0 z-10 -mx-4 flex min-h-[54px] flex-wrap items-center gap-x-3.5 bg-page px-4 text-base text-muted min-[740px]:mx-0 min-[740px]:px-0">
          <span className="whitespace-nowrap">Part {sitting + 1} of {sittings.length}<span className="max-[1100px]:hidden">, about {minutes} minutes</span></span>
          <div className={`flex flex-1 ${marks.length > MANY ? "gap-0.5 min-[1100px]:gap-[3px]" : "gap-[5px]"}`} role="progressbar" aria-label="Progress in this part" aria-valuemin={0} aria-valuemax={marks.length} aria-valuenow={marks.filter((i) => i < here).length}>
            {marks.map((i) => <span key={i} className={`h-2 flex-1 rounded ${i < here ? "bg-flare" : "bg-line"}`} />)}
          </div>
          {words.length > 0 && (
            <button ref={wordsButton} type="button" className={buttonClass("quiet", "-mr-2 !px-2.5")} aria-expanded={shown !== null} onClick={() => setShown(shown === null ? "all" : null)}><BookOpen className="size-5" aria-hidden /> Words</button>
          )}
        </div>

        {greeting !== "back" && reached === 0 && <Before minutes={lesson.minutes} parts={sittings.length} deeper={Object.keys(plan.deeper).length} needs={plan.buildsOn} helps={plan.helpedBy} gap={plan.roadGap} />}
        {greeting === "back" && (
          <div className="pt-[18px]">
            <WelcomeBack lines={reminder(steps, arrival.left)} part={sittingAt(sittings, arrival.left) + 1} of={sittings.length} onGo={() => goTo(arrival.left)} onRestart={() => { setRestarted(true); goTo(0); }} />
          </div>
        )}
        {greeting === "warm-up" && <div className="pt-[18px]"><WarmUp from={arrival.warmUp} onEnd={() => goTo(0)} /></div>}
        {arrival.done && !greeting && !origin && reached === 0 && <div className="pt-[18px]"><DoneBefore deeper={leftClosed.map(deeperRow)} onShow={() => setMoved(total)} onOpen={(head) => { setMoved(total); open(head, total); }} /></div>}

        {steps.map((step, i) => (
          // Later steps are in the page but hidden, so search engines can read the whole lesson.
          <section key={keys[i]} id={`at-${keys[i]}`} tabIndex={-1} hidden={!visible(i)} className="scroll-mt-14 pb-3.5 pt-[18px] outline-none">
            {part[i] === i && closed(i) && (i === reached ? <DeeperOffer part={deeperRow(i)} onPass={() => goOn(after(i))} onOpen={open} /> : <DeeperClosed part={deeperRow(i)} onOpen={open} />)}
            {closed(i) ? <div hidden>{content(step, i)}</div> : content(step, i)}
          </section>
        ))}

        {resting && (
          <section id="rest" tabIndex={-1} className="scroll-mt-14 pb-3.5 pt-[18px] outline-none">
            <Rest
              part={sitting + 1} next={sittings[sitting + 1].minutes} onGo={() => goTo(reached)}
              titles={steps.slice(from, to).filter((step, j): step is Extract<Step, { title: string }> => part[from + j] < 0 && "title" in step).map((step) => step.title)}
            />
          </section>
        )}
        <section id="end" tabIndex={-1} hidden={!finished} className="scroll-mt-14 pb-3.5 pt-[18px] outline-none">
          <Heading>What you learned</Heading>
          <ul className="mt-3.5 space-y-2.5 text-lg">
            {recap.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-success-soft text-success"><Check className="size-4" strokeWidth={3.6} aria-hidden /></span>
                <span><MathText>{point}</MathText></span>
              </li>
            ))}
          </ul>
          {leftClosed.length > 0 && <DeeperLeft parts={leftClosed.map(deeperRow)} onOpen={open} />}
          <p className="mt-6 text-lg">
            Tomorrow a few of these questions come back in your <Link href="/lessons/review" prefetch={false} className="font-bold text-accent underline underline-offset-2">review</Link>, then after three days, a week and three weeks. That is how they stay with you.
          </p>
          {road === "main" && onRoad ? onRoad : children}
        </section>
        {shown && (
          <WordsPanel
            words={words} shown={shown} here={slug} onClose={() => { setShown(null); wordsButton.current?.focus({ preventScroll: true }); }}
            // Going back in the browser then returns to this very step.
            onLeave={(address) => {
              lookUpFrom(address, { slug, title: name, key: greeting ? undefined : keys[reached] });
              if (!greeting && !finished) history.replaceState(null, "", `#at-${keys[reached]}`);
            }}
          />
        )}
      </main>
    </div>
  );
}

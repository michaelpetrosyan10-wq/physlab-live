"use client";

import { Check } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { Button } from "@/components/ui/controls";
import { Header } from "@/components/ui/header";
import { TOPICS, type Topic } from "@/lib/art/lessons/topics";
import type { Demo, Lesson } from "@/lib/lessons/types";
import { sceneFor } from "@/lib/worlds/looks";
import type { LessonDemo } from "./demo";
import { LessonArt } from "./lesson-art";
import { MathText } from "./math-text";
import { OnStage } from "./parts";
import { markDone, readStep, saveStep } from "./progress";
import { Ask, Heading, NumberQuestion, Text, Try } from "./steps";

/** From this width the picture stands beside the text. The classes below use the same number. */
const WIDE = "(min-width: 740px)";
/** Lessons with more steps than this get thinner gaps between their progress marks. */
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

interface Props {
  lesson: Lesson;
  topic: Topic;
  part: string;
  /** The lesson's number within its part. */
  place: number;
  /** Shown after the last step, such as the way to the next lesson. */
  children: ReactNode;
}

/**
 * A lesson: a picture beside a calm column of text. When there is something to
 * try, it takes over the picture's place on wide screens, and on phones it runs
 * from edge to edge between the paragraphs.
 */
export function LessonView({ lesson, topic, part, place, children }: Props) {
  const { steps, minutes, recap } = lesson;
  const [reached, setReached] = useState(0);
  const [answered, setAnswered] = useState<ReadonlySet<number>>(new Set());
  /** An earlier demo the student has asked to see again. */
  const [recalled, setRecalled] = useState<number | null>(null);
  const wide = useWide();
  const demos = useDemos(reached);
  const total = steps.length;
  const finished = reached >= total;
  /** Where this browser left the lesson last time, offered until the student moves on. */
  const left = useSyncExternalStore(never, () => readStep(lesson.slug, total), () => 0);
  const current = useRef<HTMLElement>(null);
  const title = useRef<HTMLDivElement>(null);

  const demoAt = (i: number | null) => {
    const step = i === null ? undefined : steps[i];
    return step?.kind === "try" ? step.demo : null;
  };
  const latest = finished ? null : steps.findLastIndex((step, i) => i <= reached && step.kind === "try");
  const showing = recalled ?? latest;
  const demo = wide && demos ? demoAt(showing) : null;
  const inWorld = demo !== null && "module" in demo;

  useEffect(() => {
    if (reached === 0) return;
    current.current?.focus({ preventScroll: true });
    current.current?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [reached]);
  useEffect(() => {
    if (reached > 0) saveStep(lesson.slug, reached, total);
    if (finished) markDone(lesson.slug);
  }, [reached, finished, total, lesson.slug]);

  const goTo = (step: number) => {
    setReached(step);
    setRecalled(null);
  };
  const size = lesson.title.length > 24 ? "min-[740px]:text-[clamp(30px,4vw,36px)]" : lesson.title.length > 16 ? "min-[740px]:text-[clamp(32px,4.6vw,42px)]" : "min-[740px]:text-[clamp(36px,4vw,54px)]";

  return (
    <div className="min-[740px]:grid min-[740px]:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
      <div
        id="stage"
        className="relative grid grid-rows-[auto_76vw] overflow-hidden min-[740px]:sticky min-[740px]:top-0 min-[740px]:h-svh min-[740px]:grid-rows-[auto_minmax(200px,1fr)_auto] min-[740px]:overflow-y-auto max-[1100px]:min-[740px]:[&_header_a>span]:hidden max-[899px]:min-[740px]:[&_header]:px-4 max-[899px]:min-[740px]:[&_header_nav_a]:px-1.5"
        style={{ background: TOPICS[topic].sky, "--art-ink": titleColor(demo, topic) } as CSSProperties}
      >
        <Header art nav />
        {demo && demos ? (
          <OnStage value={true}>
            <demos.LessonDemo key={showing} demo={demo} topic={topic} title={title} />
          </OnStage>
        ) : (
          <div className="absolute inset-0"><LessonArt topic={topic} first /></div>
        )}
        <div ref={title} className="on-art pointer-events-none z-10 col-start-1 row-start-1 self-start px-4 pb-5 pt-[58px] min-[900px]:px-7 min-[740px]:pb-7 min-[740px]:pt-[72px]">
          <p className="font-semibold max-[739px]:sr-only">{part}</p>
          {/* Narrower than the picture, so it stays clear of the small thing at the top right. */}
          <h1 className={`max-w-[82%] max-[1100px]:min-[740px]:max-w-[72%] text-[30px] leading-[1.08] font-extrabold tracking-[-0.01em] ${size}`}>{lesson.title}</h1>
          {/* An experiment needs the room, and its own sky has things in it that would cross the words. */}
          <p className={`mt-1 max-w-[82%] max-[1100px]:min-[740px]:max-w-[72%] text-[17px] leading-snug min-[740px]:text-[19px] ${inWorld ? "min-[740px]:sr-only" : ""}`}>{lesson.question}</p>
        </div>
      </div>

      <main className="mx-auto w-full max-w-[720px] px-4 pb-[38svh] pt-1.5 min-[740px]:mx-0 min-[740px]:px-[clamp(22px,4vw,60px)] min-[740px]:pt-5">
        <div className="sticky top-0 z-10 -mx-4 flex items-center gap-3.5 bg-page px-4 py-2.5 text-base text-muted min-[740px]:mx-0 min-[740px]:px-0">
          <span className="whitespace-nowrap">Lesson {place}, <span className="max-[739px]:hidden">about {minutes} minutes</span><span className="min-[740px]:hidden">{minutes} min</span></span>
          <div className={`flex flex-1 ${total > MANY ? "gap-0.5 min-[1100px]:gap-[3px]" : "gap-[5px]"}`} role="progressbar" aria-label="Lesson progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={reached}>
            {steps.map((_, i) => <span key={i} className={`h-2 flex-1 rounded ${i < reached ? "bg-flare" : "bg-line"}`} />)}
          </div>
        </div>
        {reached === 0 && left > 0 && (
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 rounded-[18px] bg-raised px-3.5 py-3.5 min-[740px]:px-5">
            <p className="text-lg">You stopped at step {left + 1} of {total}.</p>
            <Button onClick={() => goTo(left)}>Continue from there</Button>
          </div>
        )}
        {steps.map((step, i) => {
          const id = `step-${i}`;
          const waiting = (step.kind === "ask" || step.kind === "number") && !answered.has(i);
          const onDone = () => setAnswered((old) => new Set(old).add(i));
          const next = i === reached && !waiting && (
            <Button variant="primary" className="btn-large" onClick={() => goTo(reached + 1)}>{i === total - 1 ? "Finish" : "Continue"}</Button>
          );
          return (
            // Later steps are in the page but hidden, so search engines can read the whole lesson.
            <section key={id} ref={i === reached ? current : undefined} tabIndex={-1} hidden={i > reached} className="scroll-mt-12 pb-3.5 pt-[18px] outline-none">
              {step.kind === "read" && <><Heading>{step.title}</Heading><Text body={step.body} /></>}
              {step.kind === "ask" && <Ask step={step} id={id} onDone={onDone} />}
              {step.kind === "number" && <NumberQuestion step={step} id={id} onDone={onDone} />}
              {step.kind === "try" ? (
                <Try step={step} next={next}>
                  {i <= reached && !wide && (
                    <div className="-mx-4 mt-4">
                      {demos ? <demos.LessonDemo demo={step.demo} topic={topic} title={title} /> : <div className="h-[540px]" style={{ background: TOPICS[topic].ground }} />}
                    </div>
                  )}
                  {i <= reached && wide && showing !== i && <Button className="mt-4" onClick={() => setRecalled(i)}>Show this again</Button>}
                  {wide && showing === i && <a href="#stage" className="sr-only focus:not-sr-only focus:mt-3 focus:inline-block focus:font-bold focus:text-accent focus:underline">Go to the experiment</a>}
                </Try>
              ) : next && <div className="mt-5">{next}</div>}
            </section>
          );
        })}
        <section ref={finished ? current : undefined} tabIndex={-1} hidden={!finished} className="scroll-mt-12 pb-3.5 pt-[18px] outline-none">
          <Heading>What you learned</Heading>
          <ul className="mt-3.5 space-y-2.5 text-lg">
            {recap.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-success-soft text-success"><Check className="size-4" strokeWidth={3.6} aria-hidden /></span>
                <span><MathText>{point}</MathText></span>
              </li>
            ))}
          </ul>
          {children}
        </section>
      </main>
    </div>
  );
}

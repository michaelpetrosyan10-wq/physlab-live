"use client";

import { Check, RotateCcw } from "lucide-react";
import Link from "next/link";
import { createContext, use, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { Button, buttonClass } from "@/components/ui/controls";
import { dayInWords, dueLessons, nextDue, parseCards, readIdeaCard, share, withFinished } from "@/lib/study/review";
import { standingOf, tally, type Known, type Standing } from "@/lib/study/standing";
import { Waits } from "./waits";
import { goOnAlong, onProgress, parseDeeper, parseDone, parseFresh, parseStarted, readCards, readDeeper, readDone, readRoad, readStarted, readToday, saveRoad, type Road } from "./progress";

interface Stop {
  slug: string;
  title: string;
  /** On the main road. */
  main: boolean;
  /** How many parts called "Going deeper" it has. */
  deeper: number;
}
interface Journey extends Known {
  stops: Stop[];
  road: Road;
  /** The lesson for the main button, or undefined when all are done. */
  next: Stop | undefined;
  /** The deeper parts that were opened, by lesson. */
  opened: Record<string, string[]>;
}
const Journey = createContext<Journey>({ stops: [], road: "all", next: undefined, opened: {}, done: [], started: [], cards: {}, today: 0 });
const nothing = () => "";

/** Tells everything inside it what this browser remembers. */
export function JourneyProgress({ stops, children }: { stops: Stop[]; children: ReactNode }) {
  const doneText = useSyncExternalStore(onProgress, readDone, nothing);
  const startedText = useSyncExternalStore(onProgress, readStarted, nothing);
  const cardsText = useSyncExternalStore(onProgress, readCards, nothing);
  const deeperText = useSyncExternalStore(onProgress, readDeeper, nothing);
  const road = useSyncExternalStore(onProgress, readRoad, () => "all" as const);
  const today = useSyncExternalStore(onProgress, readToday, () => 0);
  const value = useMemo(() => {
    const known = new Set(stops.map(({ slug }) => slug));
    const done = parseDone(doneText).filter((slug) => known.has(slug)), started = parseStarted(startedText);
    const cards = Object.fromEntries(Object.entries(withFinished(parseCards(cardsText), done, today)).filter(([name]) => known.has(readIdeaCard(name)?.lesson ?? name)));
    const slugs = (list: Stop[]) => list.map(({ slug }) => slug);
    const next = goOnAlong(slugs(stops.filter(({ main }) => main || road === "all")), slugs(stops), done, started, parseFresh(startedText));
    return { stops, road, opened: parseDeeper(deeperText), done, started, cards, today, next: stops.find(({ slug }) => slug === next) };
  }, [stops, road, doneText, startedText, cardsText, deeperText, today]);
  // Lessons beside the main road hide themselves with this mark, without any script of their own.
  return <Journey value={value}><Waits /><div className="group/way" data-way={road}>{children}</div></Journey>;
}
export const useJourney = () => use(Journey);

/** The one main button: start, go on, or begin again. */
export function ContinueButton() {
  const { stops, done, started, next } = use(Journey);
  const { slug, title } = next ?? stops[0];
  return (
    <Link href={`/lessons/${slug}`} className={buttonClass("primary", "btn-large max-w-full !whitespace-normal py-2 text-left max-md:w-full")}>
      {!next ? "Start again" : done.length + started.length === 0 ? "Start with lesson 1" : `Continue: ${title}`}
    </Link>
  );
}

const count = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;

/** The way to today's review, once there is something to review. */
export function ReviewLink() {
  const { cards, today } = use(Journey);
  const due = dueLessons(cards, today);
  const next = nextDue(cards);
  if (next === null) return null;
  if (due.length === 0) return <p className="text-base">Next review {dayInWords(next, today)}.</p>;
  const questions = share(due).reduce((sum, [, n]) => sum + n, 0);
  return <Link href="/lessons/review" className={buttonClass("dark", "btn-large max-md:w-full")}>Review {count(questions, "question")}</Link>;
}

const WAYS: [road: Road, name: string][] = [["all", "All lessons"], ["main", "The main road"]];

/** Every lesson, or only those that the rest of physics stands on. */
export function RoadChoice({ all, main }: { all: { lessons: number; hours: number }; main: { lessons: number; hours: number } }) {
  const { road } = use(Journey);
  return (
    <div>
      <div role="group" aria-label="Which lessons" className="flex flex-wrap gap-2.5">
        {WAYS.map(([way, name]) => (
          <Button key={way} variant={road === way ? "white" : "secondary"} aria-pressed={road === way} onClick={() => saveRoad(way)}>{name}, {{ all, main }[way].lessons}</Button>
        ))}
      </div>
      <p className="mt-3 max-w-[38em] text-lg">
        {road === "all"
          ? `In this order each lesson uses only what came before. All of them take about ${all.hours} hours, a little at a time. Short of time? The main road is the ${main.lessons} lessons that the rest stands on.`
          : `The ${main.lessons} lessons that the rest of physics stands on, about ${main.hours} hours. None of them needs a lesson beside the road. You can turn off to the others whenever you like.`}
      </p>
    </div>
  );
}

const LOOK: Record<Standing, string> = {
  new: "border-2 border-line-strong text-ink",
  begun: "border-2 border-line-strong text-ink [background:linear-gradient(to_top,rgb(255_255_255/0.34)_50%,transparent_50%)]",
  done: "border-2 border-[#b9f2d0] text-[#b9f2d0]",
  due: "bg-gold text-plate",
  firm: "bg-[#b9f2d0] text-[#0c5b38]",
};
const SAID: Record<Standing, string> = { new: "", begun: "Begun, ", done: "Done, ", due: "Ready for review, ", firm: "Firm, " };
const ROUND = "grid shrink-0 place-items-center rounded-full font-display font-bold tabular-nums";
const Sign = ({ standing, className }: { standing: Standing; className: string }) =>
  standing === "due" ? <RotateCcw className={className} strokeWidth={3} aria-hidden /> : standing === "done" || standing === "firm" ? <Check className={className} strokeWidth={3.4} aria-hidden /> : null;

/** An honest account of what is learned, which also explains the marks on the map. Nothing before the first lesson. */
export function MapKey() {
  const { stops, ...known } = use(Journey);
  const n = tally(stops.map(({ slug }) => slug), known);
  const rows: [Standing, string][] = [
    ["done", "done, not yet firm"], ["due", "ready for review"], ["firm", "firm: still right a week later"], ["begun", "begun"],
  ];
  // "Not yet firm" needs the line that says what firm is, also while there is none.
  const shown = rows.filter(([standing]) => n[standing] > 0 || (standing === "firm" && n.done > 0));
  if (shown.length === 0) return null;
  return (
    <ul aria-label="What you have learned" className="mt-7 flex flex-wrap gap-x-7 gap-y-2.5 text-lg">
      {shown.map(([standing, words]) => (
        <li key={standing} className="flex items-center gap-2.5">
          <span aria-hidden className={`${ROUND} size-7 ${LOOK[standing]}`}><Sign standing={standing} className="size-4" /></span>
          <span><strong className="tabular-nums">{n[standing]}</strong> {words}</span>
        </li>
      ))}
    </ul>
  );
}

/** How far along one part of the course is. */
export function PartCount({ from, to }: { from: number; to: number }) {
  const { stops, done, road } = use(Journey);
  const here = stops.slice(from, to).filter(({ main }) => main || road === "all");
  const finished = here.filter(({ slug }) => done.includes(slug)).length;
  return <>{finished > 0 ? `${finished} of ${here.length} lessons done` : count(here.length, "lesson")}</>;
}

/** Under a finished lesson: that it has deeper parts which were never opened. */
export function DeeperNote({ slug }: { slug: string }) {
  const { stops, done, opened } = use(Journey);
  const left = (stops.find((stop) => stop.slug === slug)?.deeper ?? 0) - (opened[slug]?.length ?? 0);
  if (left <= 0 || !done.includes(slug)) return null;
  return <span className="block text-base leading-snug text-[#b9f2d0]">{count(left, "deeper part")} to open</span>;
}

/** Beside a lesson that has only its name here: a tick once it is finished, and a word while it is not. */
export function DoneTick({ slug }: { slug: string }) {
  const { done, started } = use(Journey);
  if (!done.includes(slug)) return started.includes(slug) && " (begun)";
  return <><Check className="ml-1 inline size-4 text-[#b9f2d0]" strokeWidth={3.6} aria-hidden /><span className="sr-only"> (done)</span></>;
}

/** A lesson's number on the trail, with what is known about it. Orange is where to go on. */
export function StopMark({ slug, place }: { slug: string; place: number }) {
  const journey = use(Journey);
  const here = journey.next?.slug === slug;
  const standing = standingOf(slug, journey);
  return (
    <span className={`${ROUND} size-9 text-base ${here ? "bg-flare text-plate" : LOOK[standing]}`}>
      <Sign standing={standing} className="size-5" />
      <span className={standing === "new" || standing === "begun" ? "" : "sr-only"}>
        <span className="sr-only">{SAID[standing]}lesson </span>{place}
      </span>
      {here && <span className="sr-only">, {journey.done.length + journey.started.length ? "next for you" : "start here"}</span>}
    </span>
  );
}

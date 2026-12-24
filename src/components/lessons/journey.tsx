"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { createContext, use, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { buttonClass } from "@/components/ui/controls";
import { nextUp, parseDone, readDone } from "./progress";

interface Stop {
  slug: string;
  title: string;
}
const Journey = createContext<{ stops: Stop[]; done: string[]; next: number }>({ stops: [], done: [], next: 0 });
const subscribe = () => () => {};

/** Tells everything inside it which lessons this browser has finished. */
export function JourneyProgress({ stops, children }: { stops: Stop[]; children: ReactNode }) {
  const stored = useSyncExternalStore(subscribe, readDone, () => "");
  const value = useMemo(() => {
    const done = parseDone(stored);
    return { stops, done, next: nextUp(stops.map(({ slug }) => slug), done) };
  }, [stops, stored]);
  return <Journey value={value}>{children}</Journey>;
}

/** The one main button: start, go on, or begin again. */
export function ContinueButton() {
  const { stops, done, next } = use(Journey);
  const { slug, title } = stops[Math.max(0, next)];
  return (
    <Link href={`/lessons/${slug}`} className={buttonClass("primary", "btn-large max-w-full !whitespace-normal py-2 text-left max-md:w-full")}>
      {done.length === 0 ? "Start with lesson 1" : next < 0 ? "Start again" : `Continue: ${title}`}
    </Link>
  );
}

/** How far along one part of the course is. */
export function PartCount({ from, to }: { from: number; to: number }) {
  const { stops, done } = use(Journey);
  const finished = stops.slice(from, to).filter(({ slug }) => done.includes(slug)).length;
  return <>{finished > 0 ? `${finished} of ${to - from} lessons done` : `${to - from} lessons`}</>;
}

/** A lesson's number on the trail: a tick once it is done, orange where to go on. */
export function StopMark({ slug, place }: { slug: string; place: number }) {
  const { stops, done, next } = use(Journey);
  const finished = done.includes(slug);
  const here = stops[next]?.slug === slug;
  return (
    <span
      className={`grid size-9 shrink-0 place-items-center rounded-full font-display text-base font-bold tabular-nums ${
        finished ? "bg-[#b9f2d0] text-[#0c5b38]" : here ? "bg-flare text-plate" : "border-2 border-line-strong text-ink"
      }`}
    >
      {finished ? <><Check className="size-5" strokeWidth={3.4} aria-hidden /><span className="sr-only">Done, lesson {place}</span></> : place}
      {here && <span className="sr-only">, {done.length ? "next for you" : "start here"}</span>}
    </span>
  );
}

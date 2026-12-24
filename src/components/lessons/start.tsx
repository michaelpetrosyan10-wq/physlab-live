"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { Button } from "@/components/ui/controls";
import type { LessonLink, Plan } from "@/lib/study/plan";
import { cardsNow, onProgress, parseDone, readDone, readRoad } from "./progress";
import { Quiz } from "./quiz";
import { spareItems, type Item } from "./spare";
import { Heading } from "./steps";

/** A quiet block in the lesson that is not part of its text: a greeting, a pause, a way deeper. */
export const Aside = ({ children }: { children: ReactNode }) => <div data-aside className="rounded-[18px] bg-raised px-4 py-4 min-[740px]:px-5 min-[740px]:py-5">{children}</div>;

/** For someone who comes back: where they were, in two lines, and one button. */
export function WelcomeBack({ lines, part, of, onGo, onRestart }: { lines: [string, string]; part: number; of: number; onGo: () => void; onRestart: () => void }) {
  return (
    <Aside>
      <Heading>Welcome back</Heading>
      <p className="mt-2.5 text-lg">{lines[0]}</p>
      <p className="text-lg">{lines[1]}</p>
      <div className="mt-5 flex flex-wrap gap-2.5">
        <Button variant="primary" className="btn-large" onClick={onGo}>Go on with part {part} of {of}</Button>
        <Button variant="quiet" className="btn-large" onClick={onRestart}>Start from the beginning</Button>
      </div>
    </Aside>
  );
}

/** Two or three questions from earlier lessons before a new one. */
export function WarmUp({ from, onEnd }: { from: string[]; onEnd: () => void }) {
  const [items, setItems] = useState<Item[] | "loading" | null>(null);
  const begin = async () => {
    setItems("loading");
    const loaded = await spareItems(from, cardsNow(), from.length === 1 ? 2 : 3);
    // Without a connection the lesson simply begins.
    if (loaded) setItems(loaded);
    else onEnd();
  };
  if (Array.isArray(items)) {
    return (
      <>
        <Heading>Warm-up</Heading>
        <div className="mt-3">
          <Quiz items={items}>
            {(wrong) => (
              <Aside>
                <p className="text-lg">{wrong.length === 0 ? "All right. You are ready." : "Good that we checked. What you missed comes back in your next review."}</p>
                <Button variant="primary" className="btn-large mt-5" onClick={onEnd}>Begin the lesson</Button>
              </Aside>
            )}
          </Quiz>
        </div>
      </>
    );
  }
  return (
    <Aside>
      <Heading>First, a short warm-up</Heading>
      <p className="mt-2.5 text-lg">{from.length === 1 ? "Two" : "Three"} questions from earlier lessons, to wake up what you need today. About two minutes.</p>
      <div className="mt-5 flex flex-wrap gap-2.5">
        <Button variant="primary" className="btn-large" onClick={begin} disabled={items === "loading"}>Warm up</Button>
        <Button variant="quiet" className="btn-large" onClick={onEnd}>Skip it</Button>
      </div>
    </Aside>
  );
}

/** What to know before starting: how the lesson is divided, and the lessons it stands on, with a tick for each that is done. */
export function Before({ minutes, parts, deeper, needs, helps, gap }: { minutes: number; parts: number; deeper: number; needs: LessonLink[]; helps: LessonLink[]; gap: Plan["roadGap"] }) {
  const done = parseDone(useSyncExternalStore(onProgress, readDone, () => ""));
  const road = useSyncExternalStore(onProgress, readRoad, () => "all");
  const list = (links: LessonLink[]) => links.map(({ slug, title }, i) => (
    <span key={slug}>
      {i > 0 && (i === links.length - 1 ? " and " : ", ")}
      <Link href={`/lessons/${slug}`} prefetch={false} className="font-bold text-accent underline underline-offset-2">{title}</Link>
      {done.includes(slug) && <><Check className="ml-1 inline size-4 text-success" strokeWidth={3.6} aria-hidden /><span className="sr-only"> (done)</span></>}
    </span>
  ));
  return (
    <div className="space-y-1 pt-3 text-base text-muted">
      <p>
        About {minutes} minutes, in {parts} parts with breaks between them.
        {deeper > 0 && ` This includes ${deeper === 1 ? "one deeper part" : `${deeper} deeper parts`}, which you can leave for later.`}
      </p>
      {needs.length > 0 && <p>Builds on {list(needs)}.</p>}
      {helps.length > 0 && <p>{needs.length > 0 ? "Also helpful:" : "Helpful to know:"} {list(helps)}.</p>}
      {gap && road === "main" && !done.includes(gap.slug) && <p>When the text says “{gap.says}”, it means {list([gap])}. That one lies beside the main road, and you can do without it.</p>}
    </div>
  );
}

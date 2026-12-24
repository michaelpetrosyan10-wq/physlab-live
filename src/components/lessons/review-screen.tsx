"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, buttonClass } from "@/components/ui/controls";
import { dayInWords, dueLessons, nextDue, share } from "@/lib/study/review";
import { ContinueButton, useJourney } from "./journey";
import { cardsNow } from "./progress";
import { Quiz } from "./quiz";
import { spareItems, type Item } from "./spare";
import { Aside } from "./start";
import { Heading } from "./steps";

const AllLessons = () => <Link href="/lessons" className={buttonClass("secondary", "btn-large")}>All lessons</Link>;

/** Questions from finished lessons on the day they are due, mixed. One page, one button. */
export function ReviewScreen() {
  const { cards, today } = useJourney();
  const [state, setState] = useState<readonly Item[] | "ready" | "loading" | "failed">("ready");
  const due = dueLessons(cards, today);
  const next = nextDue(cards);
  const begin = async () => {
    setState("loading");
    setState((await spareItems(due, cardsNow())) ?? "failed");
  };

  if (typeof state !== "string") {
    return (
      // A second round is a new quiz.
      <Quiz key={state[0].slug + state[0].key} items={state} repeat>
        {(wrong) => <Result all={state.length} wrong={wrong} more={due.length} next={next} today={today} onMore={begin} />}
      </Quiz>
    );
  }
  if (next === null) {
    return (
      <Aside>
        <Heading>Nothing to review yet</Heading>
        <p className="mt-2.5 text-lg">Finish a lesson first. The next day a few of its questions will wait for you here.</p>
        <div className="mt-5"><ContinueButton /></div>
      </Aside>
    );
  }
  if (due.length === 0) {
    return (
      <Aside>
        <Heading>All done for today</Heading>
        <p className="mt-2.5 text-lg">Your next review is {dayInWords(next, today)}. Waiting a little is what makes it work.</p>
        <div className="mt-5 flex flex-wrap gap-2.5"><ContinueButton /><AllLessons /></div>
      </Aside>
    );
  }
  const taken = share(due);
  const questions = taken.reduce((sum, [, n]) => sum + n, 0);
  return (
    <Aside>
      <Heading>{questions} questions for today</Heading>
      <p className="mt-2.5 text-lg">
        From {taken.length === 1 ? "one lesson" : `${taken.length} lessons, mixed`}. About {questions > 5 ? "five" : "three"} minutes. Try to remember before you look at the choices.
      </p>
      {state === "failed" && <p role="alert" className="mt-2.5 text-lg text-danger">The questions could not be loaded. Check the connection and try again.</p>}
      <Button variant="primary" className="btn-large mt-5" disabled={state === "loading"} onClick={begin}>Start the review</Button>
    </Aside>
  );
}

interface ResultProps {
  all: number;
  wrong: readonly Item[];
  /** Lessons that still wait today. */
  more: number;
  next: number | null;
  today: number;
  onMore: () => void;
}

function Result({ all, wrong, more, next, today, onMore }: ResultProps) {
  // One link for each lesson, to the first question that went wrong there.
  const lessons = [...new Map(wrong.toReversed().map((item) => [item.slug, item])).values()].toReversed();
  return (
    <Aside>
      <Heading>{all - wrong.length} of {all} right at the first try</Heading>
      {lessons.length > 0 && (
        <p className="mt-2.5 text-lg">
          What you missed comes back tomorrow. If it still feels strange, read again:{" "}
          {lessons.map(({ slug, key, title }, i) => (
            <span key={slug}>
              {i > 0 && (i === lessons.length - 1 ? " and " : ", ")}
              <Link href={`/lessons/${slug}#at-${key}`} prefetch={false} className="font-bold text-accent underline underline-offset-2">{title}</Link>
            </span>
          ))}.
        </p>
      )}
      <p className="mt-2.5 text-lg">
        {more > 0 ? `${more} more ${more === 1 ? "lesson waits" : "lessons wait"} for review today. You can take them now or later.`
          : next !== null ? `The next review is ${dayInWords(next, today)}.` : "You have passed every review. This is yours now."}
      </p>
      <div className="mt-5 flex flex-wrap gap-2.5">
        <ContinueButton />
        {more > 0 ? <Button className="btn-large" onClick={onMore}>Another round</Button> : <AllLessons />}
      </div>
    </Aside>
  );
}

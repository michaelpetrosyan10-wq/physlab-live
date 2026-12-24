"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { returningItems } from "@/components/coach/back";
import { CoachLayer } from "@/components/coach/layer";
import { Pattern } from "@/components/coach/pattern";
import { Button, buttonClass } from "@/components/ui/controls";
import { dayInWords, dueLessons, GAPS, mix, nextDue, readIdeaCard, REVIEW_SIZE, share } from "@/lib/study/review";
import { ContinueButton, useJourney } from "./journey";
import { cardsNow } from "./progress";
import { Quiz } from "./quiz";
import { spareItems, type Item } from "./spare";
import { Aside } from "./start";
import { Heading } from "./steps";

const AllLessons = () => <Link href="/lessons" className={buttonClass("secondary", "btn-large")}>All lessons</Link>;

/** Today's review, and below it what the misses of the last weeks have in common. */
export function ReviewScreen() {
  const { stops } = useJourney();
  const [busy, setBusy] = useState(false);
  return (
    <>
      <Today onBusy={setBusy} />
      {/* Not beside the questions: it would name the traps. */}
      {!busy && <Pattern titleOf={(lesson) => stops.find(({ slug }) => slug === lesson)?.title} />}
      <CoachLayer />
    </>
  );
}

/** The questions for today: from the lessons that are due, and a new problem for each repaired idea. */
async function questionsFor(due: readonly string[]): Promise<Item[] | null> {
  const ideas = share(due).map(([name]) => name).filter(readIdeaCard), lessons = due.filter((name) => !readIdeaCard(name));
  const [old, made] = await Promise.all([lessons.length > 0 ? spareItems(lessons, cardsNow(), REVIEW_SIZE - ideas.length) : [], returningItems(ideas)]);
  const all = mix([old ?? [], made].filter((group) => group.length > 0));
  return all.length > 0 ? all : null;
}

/** Questions from finished lessons on the day they are due, mixed. One page, one button. */
function Today({ onBusy }: { onBusy: (busy: boolean) => void }) {
  const { cards, today } = useJourney();
  const [state, setState] = useState<readonly Item[] | "ready" | "loading" | "failed">("ready");
  const due = dueLessons(cards, today);
  const next = nextDue(cards);
  const begin = async () => {
    setState("loading");
    const items = await questionsFor(due);
    onBusy(items !== null);
    setState(items ?? "failed");
  };

  if (typeof state !== "string") {
    return (
      // A second round is a new quiz.
      <Quiz key={state[0].slug + state[0].key} items={state} repeat>
        {(wrong) => <Result all={state.length} wrong={wrong} more={due.length} next={next} today={today} onMore={begin} onShown={onBusy} />}
      </Quiz>
    );
  }
  if (next === null && Object.values(cards).some(({ level }) => level === GAPS.length)) {
    return (
      <Aside>
        <Heading>Nothing is waiting</Heading>
        <p className="mt-2.5 text-lg">You have passed every review so far. What you finish next comes here the day after.</p>
        <div className="mt-5 flex flex-wrap gap-2.5"><ContinueButton /><AllLessons /></div>
      </Aside>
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
  const ideas = taken.filter(([name]) => readIdeaCard(name)).length, lessons = taken.length - ideas;
  return (
    <Aside>
      <Heading>{questions === 1 ? "One question" : `${questions} questions`} for today</Heading>
      <p className="mt-2.5 text-lg">
        {lessons > 0 && <>From {lessons === 1 ? "one lesson" : `${lessons} lessons, mixed`}{ideas > 0 && (ideas === 1 ? ", and one new problem on an idea you worked on" : `, and ${ideas} new problems on ideas you worked on`)}. </>}
        {lessons === 0 && (ideas === 1 ? "A new problem on an idea you worked on, to see whether it has stayed. " : "New problems on ideas you worked on, to see whether they have stayed. ")}
        About {questions > 5 ? "five" : questions > 2 ? "three" : "two"} minutes. Try to remember before you look at the choices.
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
  /** Called with false once it is there: the questions are over. */
  onShown: (busy: boolean) => void;
}

function Result({ all, wrong, more, next, today, onMore, onShown }: ResultProps) {
  useEffect(() => onShown(false), [onShown]);
  // One link for each lesson, to the first question that went wrong there. A new problem stands in no lesson.
  const lessons = [...new Map(wrong.filter(({ slug }) => !readIdeaCard(slug)).toReversed().map((item) => [item.slug, item])).values()].toReversed();
  return (
    <Aside>
      <Heading>{wrong.length === all ? "Good that we checked" : `${all - wrong.length} of ${all} right at the first try`}</Heading>
      {wrong.length > 0 && <p className="mt-2.5 text-lg">What you missed comes back tomorrow.</p>}
      {lessons.length > 0 && (
        <p className="mt-2.5 text-lg">
          If it still feels strange, read again:{" "}
          {lessons.map(({ slug, key, title }, i) => (
            <span key={slug}>
              {i > 0 && (i === lessons.length - 1 ? " and " : ", ")}
              <Link href={`/lessons/${slug}#at-${key}`} prefetch={false} className="font-bold text-accent underline underline-offset-2">{title}</Link>
            </span>
          ))}.
        </p>
      )}
      {/* With something missed, "tomorrow" was said already. */}
      {(more > 0 || wrong.length === 0) && <p className="mt-2.5 text-lg">
        {more > 0 ? `${more} more ${more === 1 ? "thing waits" : "things wait"} for review today. You can take them now or later.`
          : next !== null ? `The next review is ${dayInWords(next, today)}.` : "You have passed every review. This is yours now."}
      </p>}
      <div className="mt-5 flex flex-wrap gap-2.5">
        <ContinueButton />
        {more > 0 ? <Button className="btn-large" onClick={onMore}>Another round</Button> : <AllLessons />}
      </div>
    </Aside>
  );
}

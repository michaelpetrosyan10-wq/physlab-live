"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, buttonClass } from "@/components/ui/controls";
import type { Link as Spare } from "@/lib/study/questions";
import { practiced } from "@/lib/study/review";
import { changeCards } from "./progress";
import { Question } from "./question";
import { spareItem, type Item } from "./spare";
import { Aside } from "./start";
import { Heading } from "./steps";

/** Between two parts of a lesson: what was covered, and a good moment to stop. */
export function Rest({ part, titles, next, onGo }: {
  part: number;
  /** What the part was about, by its headings. */
  titles: string[];
  /** Minutes the next part takes. */
  next: number;
  onGo: () => void;
}) {
  return (
    <Aside>
      <Heading>Part {part} is done</Heading>
      <p className="mt-2.5 text-lg">This is a good place for a break. Your place is kept on this device.</p>
      {titles.length > 0 && (
        <>
          <p className="mt-3 text-lg">Before you go on, say in your own words what you learned here:</p>
          <ul className="mt-1.5 list-disc space-y-0.5 pl-6 text-lg">{titles.map((title) => <li key={title}>{title}</li>)}</ul>
        </>
      )}
      <div className="mt-5 flex flex-wrap gap-2.5">
        <Button variant="primary" className="btn-large" onClick={onGo}>Go on with part {part + 1}, {next} min</Button>
        <Link href="/lessons" className={buttonClass("secondary", "btn-large")}>Stop for today</Link>
      </div>
    </Aside>
  );
}

/** A part of the lesson that climbs higher than the rest needs. */
interface Deeper {
  /** Its first step. */
  head: number;
  title: string;
  minutes: number;
}
interface DeeperProps {
  part: Deeper;
  onOpen: (head: number) => void;
}

/** The door to a deeper part, when the learner comes to it. */
export function DeeperOffer({ part: { head, title, minutes }, onPass, onOpen }: DeeperProps & { onPass: () => void }) {
  return (
    <Aside>
      <p className="mb-1 text-base font-bold text-muted">Going deeper, about {minutes} {minutes === 1 ? "minute" : "minutes"}</p>
      <Heading>{title}</Heading>
      <p className="mt-2.5 text-lg">This part climbs higher. The lesson goes on without it, and you can come back to it whenever you like.</p>
      <div className="mt-5 flex flex-wrap gap-2.5">
        <Button variant="primary" className="btn-large" onClick={onPass}>Go on without it</Button>
        <Button className="btn-large" onClick={() => onOpen(head)}>Go deeper now</Button>
      </div>
    </Aside>
  );
}

const Row = ({ part: { head, title, minutes }, onOpen }: DeeperProps) => (
  <div className="flex items-center justify-between gap-4">
    <p className="min-w-0 text-lg leading-snug"><strong>{title}</strong> <span className="whitespace-nowrap text-base text-muted">{minutes} min</span></p>
    <Button aria-label={`Open “${title}”`} onClick={() => onOpen(head)}>Open</Button>
  </div>
);

/** Where a deeper part was passed by. It stays in the lesson, closed. */
export const DeeperClosed = (props: DeeperProps) => (
  <Aside>
    <p className="text-base font-bold text-muted">Going deeper</p>
    <Row {...props} />
  </Aside>
);

const Rows = ({ parts, onOpen }: { parts: Deeper[]; onOpen: (head: number) => void }) => (
  <div className="mt-3 space-y-2.5">{parts.map((part) => <Row key={part.head} part={part} onOpen={onOpen} />)}</div>
);

/** At the end: the deeper parts that were passed by, now that they are easier. */
export function DeeperLeft({ parts, onOpen }: { parts: Deeper[]; onOpen: (head: number) => void }) {
  const one = parts.length === 1;
  return (
    <div className="mt-7">
      <Aside>
        <h3 className="text-[22px] font-bold">Ready to go deeper?</h3>
        <p className="mt-1.5 text-lg">You passed {one ? "this part" : "these parts"} by. Now that you know the whole lesson, {one ? "it is" : "they are"} easier. You can also come back another day.</p>
        <Rows parts={parts} onOpen={onOpen} />
      </Aside>
    </div>
  );
}

/** For someone who opens a lesson they have finished: all of it at once, or the deeper parts that are still closed. */
export function DoneBefore({ deeper, onShow, onOpen }: { deeper: Deeper[]; onShow: () => void; onOpen: (head: number) => void }) {
  return (
    <Aside>
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
        <p className="text-lg">You have finished this lesson. Go through it again, or open all of it at once.</p>
        <Button onClick={onShow}>Show the whole lesson</Button>
      </div>
      {deeper.length > 0 && (
        <>
          <p className="mt-5 text-lg">{deeper.length === 1 ? "One deeper part is" : `${deeper.length} deeper parts are`} still waiting for you:</p>
          <Rows parts={deeper} onOpen={onOpen} />
        </>
      )}
    </Aside>
  );
}

/** Moves the keyboard along when a button makes way for something new. It stays the same function, so it runs once. */
const focusFirst = (box: HTMLElement | null) => box?.focus({ preventScroll: true });

/**
 * After a question went wrong at first: others on the same idea, one at a time.
 * Nobody has to take them, so they never hold up the lesson.
 */
export function SameIdea({ links, id, here }: { links: readonly Spare[]; id: string; here: string }) {
  const [items, setItems] = useState<readonly Item[]>([]);
  const [state, setState] = useState<"offer" | "loading" | "open" | "failed" | "enough">("offer");
  const more = links[items.length];
  const load = async () => {
    setState("loading");
    const item = await spareItem(...more);
    if (item) setItems([...items, item]);
    setState(item ? "open" : "failed");
  };
  return (
    <div className="mt-4 space-y-4">
      {items.map((item, i) => (
        <div key={item.slug + item.key} ref={focusFirst} tabIndex={-1} className="outline-none">
          <p className="mb-2 text-base text-muted">The same idea, {item.slug === here ? "from earlier in this lesson" : `from the lesson “${item.title}”`}</p>
          <Question
            step={item.step}
            id={`${id}-again-${i}`}
            extra
            onFirst={(right) => {
              changeCards((cards, today) => practiced(cards, item.slug, item.key, right, today));
              if (right) setState("enough");
            }}
            onDone={() => setState((now) => (now === "enough" ? now : "offer"))}
          />
        </div>
      ))}
      {more && (state === "offer" || state === "loading" || state === "failed") && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
          <Button className="btn-large" disabled={state === "loading"} onClick={load}>{items.length === 0 ? "Try another on this idea" : "Try one more"}</Button>
          {state === "failed" && <p className="text-base text-muted">It could not be loaded. Check the connection, or just go on.</p>}
        </div>
      )}
    </div>
  );
}

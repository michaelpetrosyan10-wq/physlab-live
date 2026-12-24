"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { moveIdea } from "@/components/coach/notes";
import { Button } from "@/components/ui/controls";
import { readMade } from "@/lib/coach/id";
import { missed, readIdeaCard, remembered, repaired } from "@/lib/study/review";
import { changeCards } from "./progress";
import { Question } from "./question";
import type { Item } from "./spare";

/**
 * Writes down a first answer: a lesson moves on when its last question here was right, and comes back tomorrow after a wrong one. So does
 * an idea that was repaired. Whoever needed a hint, or guessed, was not sure yet, and gets it again tomorrow too.
 */
function record(items: readonly Item[], i: number, right: boolean) {
  const { slug, key } = items[i];
  if (readIdeaCard(slug)) {
    moveIdea(key, right);
    return changeCards((cards, today) => (right ? remembered(cards, slug, key, today) : repaired(cards, slug, today)));
  }
  const last = !items.slice(i + 1).some((item) => item.slug === slug);
  changeCards((cards, today) => (right ? remembered(cards, slug, key, today, last) : missed(cards, slug, key, today)));
}

/** An idea that comes back brings a new problem, whose id says which lesson it belongs to. */
const lessonOf = ({ slug, key }: Item) => readMade(key)?.lesson ?? slug;

interface Props {
  items: readonly Item[];
  /** Ask a question that went wrong once more at the end. Only the first answer counts. */
  repeat?: boolean;
  /** Shown at the end. `wrong` are the questions whose first answer was wrong. */
  children: (wrong: readonly Item[]) => ReactNode;
}

/** Questions one after another, with one button. */
export function Quiz({ items, repeat = false, children }: Props) {
  const [at, setAt] = useState(0);
  const [wrong, setWrong] = useState<readonly Item[]>([]);
  const [state, setState] = useState<"open" | "tried" | "answered">("open");
  const box = useRef<HTMLDivElement>(null);
  const queue = repeat ? [...items, ...wrong] : items;
  const item = queue[at];

  useEffect(() => {
    if (at === 0) return;
    box.current?.focus({ preventScroll: true });
    box.current?.scrollIntoView({ block: "nearest" });
  }, [at]);

  if (!item) return <div ref={box} tabIndex={-1} className="outline-none">{children(wrong)}</div>;
  const second = at >= items.length;
  return (
    <div ref={box} tabIndex={-1} className="scroll-mt-14 outline-none">
      <p className="mb-2.5 text-base text-muted">{second ? "Once more, one that went wrong" : `Question ${at + 1} of ${items.length}`}</p>
      <Question
        key={at}
        step={item.step}
        id={`quiz-${at}`}
        from={{ lesson: lessonOf(item), key: item.key }}
        onFirst={(right, { help }) => {
          setState("tried");
          if (second) return;
          record(items, at, right && !help);
          if (!right) setWrong([...wrong, item]);
        }}
        onGuess={() => !second && record(items, at, false)}
        onDone={() => setState("answered")}
      />
      {/* Told only now: finding out which idea a question is about is half of the work. */}
      {state !== "open" && (
        <p className="mt-3 text-base text-muted">
          {readIdeaCard(item.slug) ? "A new problem on an idea you worked on, from" : "From"} the lesson <Link href={readIdeaCard(item.slug) ? `/lessons/${lessonOf(item)}` : `/lessons/${item.slug}#at-${item.key}`} target="_blank" prefetch={false} className="font-bold text-accent underline underline-offset-2">{item.title}</Link>
        </p>
      )}
      {state === "answered" && (
        <Button variant="primary" className="btn-large mt-5" onClick={() => { setAt(at + 1); setState("open"); }}>
          {at + 1 < queue.length ? "Next question" : "Go on"}
        </Button>
      )}
    </div>
  );
}

"use client";

import { Lightbulb } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MathText } from "@/components/lessons/math-text";
import { Button, buttonClass } from "@/components/ui/controls";
import { hasCoach } from "@/lib/coach";
import { moreHref, whyHref } from "@/lib/study/coach-address";
import type { Asked } from "@/lib/study/coach-lines";
import { knownFrom, useCoach } from "./load";
import { CoachLink, here } from "./way";

interface AfterProps {
  asked: Asked;
  /** Whether the first answer was right. */
  first: boolean;
  /** The answer to look at: the latest wrong one, or the right one when there was no wrong one. */
  given: number;
  /** It is one of the new problems already, so there is no need to offer them. */
  climbing: boolean;
  onGuess: () => void;
}

/** After an answer: the way to the review of it, and to new problems like it. Quiet, and always in the same place. */
export function AfterAnswer({ asked: { id, lesson }, first, given, climbing, onGuess }: AfterProps) {
  if (!hasCoach(lesson)) return null;
  const back = here(lesson, id);
  const look = first ? buttonClass("quiet", "!px-3 underline decoration-2 underline-offset-4") : buttonClass("secondary", "!px-3.5 min-[740px]:!px-[18px]");
  return (
    <div className={`flex flex-wrap ${first ? "-mx-3 mt-2 gap-x-1" : "mt-4 gap-2.5"}`}>
      {!first && <CoachLink href={whyHref({ lesson, id, given }, back)} className={look}>Why did I miss this?</CoachLink>}
      {!climbing && <CoachLink href={moreHref({ lesson, from: id }, back)} className={look}>More like this</CoachLink>}
      {first && <CoachLink href={whyHref({ lesson, id, given }, back)} onClick={onGuess} className={look}>Right, but I guessed</CoachLink>}
    </div>
  );
}

/** Before an answer: how to spot this kind of question, then the plan, and never the answer. */
export function Hint({ asked, late, onUse }: { asked: Asked; /** After an answer there is better help than a hint, unless one is open already. */ late: boolean; onUse: () => void }) {
  const [shown, setShown] = useState<0 | 1 | 2>(0);
  const { coach, failed, again } = useCoach(shown ? asked.lesson : undefined);
  const known = coach && knownFrom(coach, { title: "", questions: [{ key: asked.id, step: asked.step }], steps: {}, before: {} }, asked.id);
  const idea = known?.idea, ready = idea !== undefined;
  const newest = useRef<HTMLHeadingElement>(null);
  // The button that was pressed goes away or changes, so the keyboard moves on to the hint.
  useEffect(() => {
    if (ready) newest.current?.focus({ preventScroll: true });
  }, [ready, shown]);
  const use = useRef(onUse);
  useEffect(() => {
    use.current = onUse;
  });
  useEffect(() => {
    if (ready) use.current();
  }, [ready]);
  if (!hasCoach(asked.lesson) || (late && shown === 0)) return null;
  if (shown === 0) {
    return (
      <Button variant="quiet" className="-mx-3 mt-2 !px-3" onClick={() => setShown(1)}>
        <Lightbulb className="size-5" aria-hidden /> <span className="underline decoration-2 underline-offset-4">Give me a hint</span>
      </Button>
    );
  }
  return (
    <section aria-label="Hint" className="mt-4 rounded-xl border-2 border-line bg-surface px-3.5 py-3">
      {idea ? (
        <>
          <h3 ref={shown === 1 ? newest : undefined} tabIndex={-1} className="text-lg font-bold outline-none">How to spot this kind of question</h3>
          <p className="mt-0.5"><MathText>{idea.spot}</MathText></p>
          {shown === 2 ? (
            <>
              <h3 ref={newest} tabIndex={-1} className="mt-3.5 text-lg font-bold outline-none">The plan</h3>
              <ol className="mt-0.5 list-decimal space-y-1 pl-6 marker:font-bold">{idea.plan.map((line) => <li key={line}><MathText>{line}</MathText></li>)}</ol>
            </>
          ) : <Button className="mt-3" onClick={() => setShown(2)}>Show me the plan</Button>}
        </>
      ) : failed ? <p>The hint could not be loaded. <Button className="ml-1" onClick={again}>Try again</Button></p>
        : <p role="status" className="text-muted">{coach ? "There is no hint for this one." : "Getting the hint"}</p>}
    </section>
  );
}

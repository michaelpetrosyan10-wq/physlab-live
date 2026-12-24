"use client";

import { useId } from "react";
import { MathText } from "@/components/lessons/math-text";
import { Button } from "@/components/ui/controls";
import { TOPICS } from "@/lib/art/lessons/topics";
import { topicOf } from "@/lib/art/lessons/map";
import type { Demo } from "@/lib/lessons/types";
import { Box, Cover, Row, Title, type Demos } from "./frame";
import { Before, type Room } from "./part";
import { useNewest } from "./texts";

const NOWHERE = { current: null };
/** The stages of this part: the graph is open, and what there was to notice is shown. */
const OPEN = 1, NOTICED = 2;

/** A graph often stands at the answer when it comes, so it waits for the guess. An experiment says nothing before it is run. */
export const isCovered = (demo: Demo, shown = 0): boolean => "plot" in demo && shown < OPEN;

/**
 * Part three: first a guess, then the experiment, and last what there was to
 * notice. The experiment is in sight from the start, because the text speaks of
 * its ball and its sliders, and nobody can guess about something that is not there.
 */
export function See({ room: { known: { idea, lesson }, talk, shown, show, keep, onward, before }, demos: { demos, failed, again }, wide }: { room: Room; demos: Demos; wide: boolean }) {
  const covered = idea.see !== undefined && isCovered(idea.see.demo, shown), done = shown >= NOTICED;
  const id = useId(), newest = useNewest<HTMLDivElement>(done ? 1 : 0), opened = useNewest<HTMLDivElement>(covered ? 0 : 1);
  if (!idea.see) return null;
  const { demo, guess, saw } = idea.see, { ground } = TOPICS[topicOf(lesson)];
  return (
    <>
      <Title>See it for yourself</Title>
      <p className="mt-3 text-[19px] leading-[1.6]"><MathText>{guess}</MathText></p>
      {!done ? (
        <>
          <label htmlFor={id} className="mt-5 block text-lg font-bold">What is your guess?</label>
          <p className="text-base text-muted">A few words are enough. A wrong guess teaches just as much as a right one.</p>
          <input id={id} type="text" autoComplete="off" maxLength={300} defaultValue={talk.guess} onChange={(e) => keep({ guess: e.target.value || undefined })} className="field mt-2 h-[52px] w-full text-lg" />
        </>
      ) : talk.guess && <p className="mt-4 text-lg"><strong>Your guess: </strong>{talk.guess}</p>}
      {covered && <Row className="mt-4"><Button variant="primary" className="btn-large" onClick={() => show(OPEN)}>Now try it</Button><Before before={before} /></Row>}
      <div ref={opened} tabIndex={-1} className="outline-none">
        {failed ? (
          <p role="alert" className="mt-5 text-lg">The experiment could not be loaded. <Button className="ml-1" onClick={again}>Try again</Button></p>
        ) : !wide ? (
          <div className="relative -mx-4 mt-5">
            <div inert={covered}>{demos ? <demos.LessonDemo demo={demo} topic={topicOf(lesson)} title={NOWHERE} /> : <div className="h-[540px]" style={{ background: ground }} />}</div>
            {covered && <Cover ground={ground} className="absolute inset-0" />}
          </div>
        ) : !done && !covered && <p role="status" className="mt-4 text-lg text-muted">{demos ? "Then try it. It is ready beside this text." : "Getting the experiment"}</p>}
      </div>
      <div ref={newest} tabIndex={-1} className="outline-none">
        {done && <Box className="mt-5 bg-raised"><h3 className="text-xl font-bold">What there was to notice</h3><p className="mt-1"><MathText>{saw}</MathText></p></Box>}
      </div>
      {!covered && (
        <Row>
          <Button variant="primary" className="btn-large" onClick={done ? onward : () => show(NOTICED)}>{done ? "Continue" : "What was there to notice?"}</Button>
          <Before before={before} />
        </Row>
      )}
    </>
  );
}

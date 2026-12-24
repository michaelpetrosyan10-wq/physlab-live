"use client";

import { useEffect, useState } from "react";
import { Question } from "@/components/lessons/question";
import { Button, buttonClass } from "@/components/ui/controls";
import { hasCoach } from "@/lib/coach";
import { HABITS } from "@/lib/coach/habits";
import { readMade } from "@/lib/coach/id";
import type { Habit } from "@/lib/coach/types";
import { backName } from "@/lib/study/coach-address";
import { isRight } from "@/lib/study/coach-lines";
import { habitSet, remade, SET, tempts, type Spot } from "@/lib/study/coach-make";
import type { HabitRound } from "@/lib/study/coach-memory";
import { whereItBit } from "@/lib/study/coach-pattern";
import { Box, Frame, Quiet, Row, Title } from "./frame";
import { useCoaches } from "./load";
import { bringBackMissed } from "./notes";
import { changeMemory, memoryNow, useMemory, useToday } from "./store";
import { BackLink } from "./way";

const NAME = "New problems against one habit";

/** A short set of new problems from the ideas where one habit bit, made so that the same slip is easy to make again. */
export function HabitSet({ habit, back }: { habit: Habit; back: string }) {
  const today = useToday();
  const kept = useMemory().round;
  // Chosen once: a miss in this set must not change the set.
  const [spots] = useState(() => whereItBit(memoryNow().slips, habit, hasCoach));
  const begun = kept?.habit === habit && kept.day === today && kept.ids.every((id) => hasCoach(readMade(id)!.lesson)) ? kept : undefined;
  const lessons = [...new Set([...spots.map(({ lesson }) => lesson), ...(begun?.ids.map((id) => readMade(id)!.lesson) ?? [])])];
  const { coaches, failed, again } = useCoaches(lessons);
  const ready = lessons.every((lesson) => coaches[lesson]);
  // A set with a problem that the course no longer has is made anew.
  const questions = ready && begun ? begun.ids.flatMap((id) => remade(coaches[readMade(id)!.lesson], id) ?? []) : [];
  const round = begun && (!ready || questions.length === begun.ids.length) ? begun : undefined;
  const where: Spot[] = ready ? spots.flatMap(({ lesson, idea, level }) => (coaches[lesson].ideas.some((i) => i.id === idea) ? [{ coach: coaches[lesson], idea, level }] : [])) : [];
  const start = () => {
    const ids = habitSet(where, habit).map(({ id }) => id);
    changeMemory((m) => ({ ...m, round: { habit, day: today, ids, at: 0, answers: ids.map(() => null) } }));
  };
  const missing = ready && where.length > 0 && !round;
  useEffect(() => {
    if (missing) start();
  });
  const { name, cure } = HABITS[habit];
  if (!round && (spots.length === 0 || (ready && where.length === 0))) return <Quiet title={NAME} back={back}><p>We have not seen “{name}” in your latest answers, so there is nothing to work on here. That is good news.</p></Quiet>;
  if (failed) return <Quiet title={NAME} back={back}><p role="alert">The problems could not be loaded. Check the connection and try again.</p><Row><Button variant="primary" className="btn-large" onClick={again}>Try again</Button></Row></Quiet>;
  if (!ready || !round) return <Quiet title={NAME} back={back}><p role="status">Making your problems</p></Quiet>;

  const change = (next: Partial<HabitRound>) => changeMemory((m) => (m.round ? { ...m, round: { ...m.round, ...next } } : m));
  const question = questions[round.at], answer = round.answers[round.at];
  const of = questions.length;
  const answered = (latest: number, wrong: number | undefined, ok: boolean) => change({ answers: round.answers.map((a, i) => (i === round.at ? { latest, ok: a ? a.ok : ok, ...(wrong !== undefined && { wrong }) } : a)) });
  if (!question) {
    const right = round.answers.filter((a) => a?.ok).length;
    const traps = questions.filter((q) => tempts(coaches[readMade(q.id)!.lesson], q, habit)).length;
    return (
      <Frame topic="slopes" title={name} back={back} page="end" line="New problems against one habit">
        <Title>{right === of ? `All ${of} right at the first try` : `${right} of ${of} right at the first try`}</Title>
        <p className="mt-3 text-[19px] leading-[1.6]">
          {traps > 1 ? `${traps === of ? "Every one" : `${traps} of them`} had a trap for this habit. ` : ""}
          {right === of ? "You walked past all of them. Do it the same way in the lessons that come next." : "Seeing the trap before you step into it takes a few rounds. What you missed comes back tomorrow in your review."}
        </p>
        <Box className="mt-5 bg-raised"><h3 className="text-xl font-bold">To do every time</h3><p className="mt-1">{cure}</p></Box>
        <Row><BackLink to={back} className={buttonClass("primary", "btn-large")}>Back to {backName(back)}</BackLink><Button className="btn-large" onClick={start}>{SET} new ones</Button></Row>
      </Frame>
    );
  }
  const solved = answer !== null && answer !== undefined && isRight(question.step, answer.latest);
  return (
    <Frame topic="slopes" title={name} back={back} page={question.id} line="New problems against one habit" marks={{ at: round.at, of, name: "Problems" }}>
      <Title over={`Watch for this: ${HABITS[habit].looks}`}>Problem {round.at + 1}</Title>
      <div className="mt-4">
        <Question
          key={question.id} step={question.step} id={`made-${question.id}`} from={{ lesson: readMade(question.id)!.lesson, key: question.id }} climbing before={answer ?? undefined}
          onFirst={(right, { given, help }) => {
            answered(given, right ? undefined : given, right && !help);
            if (!right) bringBackMissed(question.id);
          }}
          onAnswer={(latest, wrong) => answered(latest, wrong, false)}
          onDone={() => {}}
        />
      </div>
      {answer && <Row><Button variant={solved ? "primary" : "secondary"} className="btn-large" onClick={() => change({ at: round.at + 1 })}>{round.at + 1 < of ? "Next problem" : "Go on"}</Button></Row>}
    </Frame>
  );
}

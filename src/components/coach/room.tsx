"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { MathText } from "@/components/lessons/math-text";
import { Button, buttonClass } from "@/components/ui/controls";
import { hasCoach } from "@/lib/coach";
import { HABITS } from "@/lib/coach/habits";
import type { Habit, LessonCoach, Level } from "@/lib/coach/types";
import { moreHref, MORE, safeBack } from "@/lib/study/coach-address";
import { readGiven } from "@/lib/study/coach-lines";
import { Climbing } from "./climb";
import { LINK, Quiet, Row, Title } from "./frame";
import { HabitSet } from "./habit-set";
import { knownFrom, useAsked, useCoach } from "./load";
import { Review } from "./review";
import { useLoaded } from "./store";
import { CoachLink } from "./way";

const WAITING = "One moment";

/** The coach's two pages. The address says everything: which question and which answer, or which idea. */
export function CoachRoom() {
  const loaded = useLoaded(), more = usePathname() === MORE, query = useSearchParams();
  const lesson = query.get("lesson") ?? "", back = safeBack(query.get("back")) ?? (hasCoach(lesson) ? `/lessons/${lesson}` : "/lessons");
  const habit = query.get("habit"), title = more ? "New problems" : "Looking back";
  const wanted = hasCoach(lesson) ? lesson : undefined;
  const { coach, failed: noCoach, again: coachAgain } = useCoach(loaded ? wanted : undefined);
  const { file, failed: noFile, again: fileAgain } = useAsked(loaded ? wanted : undefined);
  if (!loaded) return <Quiet title={title} back={back}><p role="status">{WAITING}</p></Quiet>;
  if (more && habit !== null && Object.hasOwn(HABITS, habit)) return <HabitSet key={habit} habit={habit as Habit} back={back} />;
  if (!wanted) return <Quiet title={title} back={back}><p>This address does not say what it is about. Open this page from a question in a lesson or in your review.</p><Row><Link href="/lessons" className={buttonClass("primary", "btn-large")}>See all lessons</Link></Row></Quiet>;
  if (noCoach || noFile) {
    return (
      <Quiet title={title} back={back}>
        <p role="alert">This page could not be loaded. Check the connection and try again.</p>
        <Row><Button variant="primary" className="btn-large" onClick={() => { if (noCoach) coachAgain(); if (noFile) fileAgain(); }}>Try again</Button></Row>
      </Quiet>
    );
  }
  if (!coach || !file) return <Quiet title={title} back={back}><p role="status">{WAITING}</p></Quiet>;

  if (more) {
    const from = query.get("from") ?? undefined, asked = Number(query.get("level"));
    const about = from === undefined ? undefined : knownFrom(coach, file, from)?.about;
    const idea = coach.ideas.find((i) => i.id === (query.get("idea") ?? about?.idea));
    if (!idea) return <Ideas coach={coach} title={file.title} back={back} />;
    const goal = (asked === 1 || asked === 2 || asked === 3 ? asked : about?.level ?? 2) as Level;
    return <Climbing key={`${idea.id} ${from ?? ""}`} coach={coach} file={file} idea={idea} goal={goal} from={from} back={back} />;
  }

  const known = knownFrom(coach, file, query.get("q") ?? "");
  const given = known && readGiven(known.step, query.get("a"));
  if (!known || given === null) {
    return <Quiet title={title} back={back}><p>We could not find this question any more. It may have changed since then.</p><Row><Link href={`/lessons/${lesson}`} className={buttonClass("primary", "btn-large")}>Go to the lesson</Link></Row></Quiet>;
  }
  return <Review key={`${known.id} ${given}`} known={known} file={file} given={given} back={back} />;
}

/** When the address names no idea: all of this lesson, to choose from. */
function Ideas({ coach, title, back }: { coach: LessonCoach; title: string; back: string }) {
  return (
    <Quiet title="New problems" back={back}>
      <Title over={title}>What should they be about?</Title>
      <ul className="mt-4 divide-y-2 divide-line border-y-2 border-line">
        {coach.ideas.map(({ id, name, spot }) => (
          <li key={id} className="py-3"><CoachLink href={moreHref({ lesson: coach.lesson, idea: id }, back)} className={`${LINK} inline-flex min-h-9 items-center text-[19px]`}>{name}</CoachLink><p className="text-muted"><MathText>{spot}</MathText></p></li>
        ))}
      </ul>
    </Quiet>
  );
}

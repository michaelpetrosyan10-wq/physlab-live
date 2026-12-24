"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { MathText } from "@/components/lessons/math-text";
import { Question } from "@/components/lessons/question";
import { Button, buttonClass } from "@/components/ui/controls";
import { ENOUGH, missesInARow } from "@/lib/coach/ladder";
import type { Idea, LessonCoach, Level } from "@/lib/coach/types";
import { backName } from "@/lib/study/coach-address";
import type { AskedFile } from "@/lib/study/coach-file";
import { isRight } from "@/lib/study/coach-lines";
import { begin, put, remade, sameTwice } from "@/lib/study/coach-make";
import { answerClimb, goOn, ideaKey, keepAnswer, onward, talkOf, unsureClimb, wayUp, type Climb, type Memory } from "@/lib/study/coach-memory";
import { knewHow } from "@/lib/study/coach-talk";
import { ClimbPicture, LEVELS } from "./climb-picture";
import { Box, Frame, LINK, Quiet, Row, Title } from "./frame";
import { bringBack, bringBackMissed } from "./notes";
import { changeMemory, memoryNow, useMemory, useToday } from "./store";
import { Line, Lines, Plan, QuestionCard } from "./texts";
import { BackLink, LessonLink, useAhead } from "./way";

interface Props {
  coach: LessonCoach;
  file: AskedFile;
  idea: Idea;
  goal: Level;
  /** The question that led here. */
  from?: string;
  back: string;
}

/** New problems on one idea, from where they can be won back up to the level that was missed. The place is kept on the device. */
export function Climbing({ coach, file, idea, goal, from, back }: Props) {
  // Midnight does not take the open problem away.
  const [today] = useState(useToday());
  const memory = useMemory(), key = ideaKey(coach.lesson, idea.id), climb: Climb | undefined = memory.climbs[key];
  const question = useMemo(() => remade(coach, climb?.now?.id), [coach, climb?.now?.id]);
  useEffect(() => {
    changeMemory((m) => {
      const slip = from ? m.slips.findLast((s) => s.id === from && s.lesson === coach.lesson) : undefined;
      return begin(m, coach, key, { goal, knew: from === undefined || knewHow(slip && talkOf(m, slip, Date.now()), slip), ...(from && { from }) }, today);
    });
  }, [coach, key, goal, from, today]);

  const step: string | undefined = file.steps[idea.step], ahead = useAhead(step);
  /** The step of the lesson that explains it, unless the lesson below has not come to it yet. */
  const read = step && !ahead ? { lesson: coach.lesson, step } : undefined;
  if (!climb || (climb.stage === "work" && climb.now && !question)) return <Quiet title={idea.name} back={back}><p role="status">Making a new problem</p></Quiet>;
  // Beginning and making the first problem is one step, so a climb without a problem means that none could be made.
  if (climb.stage === "work" && !climb.now) {
    return <Quiet title={idea.name} back={back}><p>We could not make a new problem on this idea just now.</p>{read && <p className="mt-4">The lesson has questions of its own: <LessonLink {...read} className={LINK}>{idea.step}</LessonLink></p>}</Quiet>;
  }

  const goingOn = (m: Memory) => {
    const { memory: after, level } = onward(m, key, today);
    return level ? put(after, coach, key, level) : after;
  };
  const next = () => {
    changeMemory(goingOn);
    // Won, or tired: either way the idea comes back tomorrow, at the level where it can be won.
    const now = memoryNow().climbs[key];
    if (now && (now.stage === "won" || now.stage === "rest")) bringBack(coach.lesson, idea.id, now.done.at(-1)?.level ?? now.goal, now.goal);
  };
  const on = (how: Parameters<typeof goOn>[2]) => changeMemory((m) => {
    const { memory: after, level } = goOn(m, key, how, today);
    return put(after, coach, key, level);
  });
  const { stage, now, done } = climb, answered = now?.latest !== undefined;
  const place = done.length + (answered ? 0 : 1);
  const solved = question !== null && now?.latest !== undefined && isRight(question.step, now.latest);
  return (
    <Frame
      topic="swing" title={idea.name} back={back} page={`${stage} ${now?.id ?? ""}`} line="New problems, until it sits. Two right in a row where the flags stand, and you have it."
      picture={<ClimbPicture way={wayUp(climb)} goal={climb.goal} />} aside={stage === "work" ? `Problem ${place}` : undefined}
    >
      {stage === "work" && question ? (
        <>
          <Title over={<><span className="min-[740px]:hidden">{idea.name}. </span>{LEVELS[question.about.level]}</>}>{place === 1 ? "A new problem" : place === 2 && done.length === 1 ? "The next one" : `Problem ${place}`}</Title>
          <div className="mt-4">
            <Question
              key={question.id} step={question.step} id={`made-${question.id}`} from={{ lesson: coach.lesson, key: question.id }} climbing
              before={now?.latest === undefined ? undefined : { latest: now.latest, wrong: now.wrong }}
              onFirst={(right, { given, help }) => {
                changeMemory((m) => answerClimb(m, key, given, right && help ? { ok: false, help: true } : { ok: right }, today));
                // Also when they stop in the middle.
                if (!right) bringBackMissed(question.id, climb.goal);
              }}
              onAnswer={(latest, wrong) => changeMemory((m) => keepAnswer(m, key, latest, wrong))}
              onGuess={() => changeMemory((m) => unsureClimb(m, key))}
              onDone={() => {}}
            />
          </div>
          {solved && done.at(-1)?.help && <p className="mt-4 text-lg text-muted">This one is practice and does not count for the flags. Try the next one all by yourself.</p>}
          <Row>
            {answered ? <Button variant={solved ? "primary" : "secondary"} className="btn-large" onClick={next}>Next problem</Button>
              : <Button variant="quiet" className="btn-large" onClick={() => changeMemory((m) => put(m, coach, key, question.about.level))}>Another one instead</Button>}
          </Row>
        </>
      ) : stage === "teach" ? <Short coach={coach} idea={idea} slipKey={key} last={climb.last.at(-1)} stuck={missesInARow(done) > 2} read={read} onGo={() => on("after teaching")} />
        : <End climb={climb} back={back} read={read} onMore={() => on("more")} onHarder={() => on("harder")} />}
    </Frame>
  );
}

type Read = { lesson: string; step: string };
interface ShortProps {
  coach: LessonCoach;
  idea: Idea;
  slipKey: string;
  /** The problem they missed just now. */
  last?: string;
  /** They have read this page once already today. */
  stuck: boolean;
  /** The step of the lesson that explains it. */
  read?: Read;
  onGo: () => void;
}

/** Two misses in a row: the idea in short, what happened both times when it was the same, and the last problem worked out. */
function Short({ coach, idea, slipKey, last, stuck, read, onGo }: ShortProps) {
  const memory = useMemory(), same = sameTwice(memory, coach, slipKey);
  const missed = remade(coach, last), given = memory.slips.findLast(({ id }) => id === last)?.given;
  return (
    <>
      <Title over="Before the next one">Let us look at the idea again</Title>
      {same && <Box className="mt-4 bg-raised"><h3 className="text-xl font-bold">The same thing happened both times</h3><p className="mt-1">{same.name}. <MathText>{same.fix}</MathText></p></Box>}
      {stuck && read && <Box className="mt-4 bg-raised"><p>You have been here before, so more of the same words may not be what you need. The lesson shows it another way, with something to try. Your place here stays open.</p><LessonLink {...read} className={buttonClass("secondary", "mt-3.5")}>Go to that step of the lesson</LessonLink></Box>}
      <h3 className="mt-6 text-xl font-bold leading-snug"><MathText>{idea.say.ask}</MathText></h3>
      <p className="mt-1.5 text-[19px] leading-[1.6]"><MathText>{idea.say.model}</MathText></p>
      <h3 className="mt-5 text-xl font-bold">The plan</h3>
      <Plan plan={idea.plan} />
      {/* Whoever went on without a look back has not seen yet how it goes. */}
      {missed && (
        <details className="group mt-5 rounded-[18px] bg-raised p-1.5">
          <summary className="flex min-h-11 items-center justify-between gap-3 rounded-xl px-3 text-lg font-bold">The last problem, line by line <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden /></summary>
          <div className="rounded-[14px] bg-surface pb-4">
            {given !== undefined && <QuestionCard step={missed.step} given={given} solved />}
            <div className="px-4 min-[740px]:px-5"><Lines from={1} lines={missed.about.solution.map((line, i) => <Line key={i}>{line}</Line>)} /></div>
          </div>
        </details>
      )}
      <Row>
        <Button variant="primary" className="btn-large" onClick={onGo}>Try the next one</Button>
        {read && !stuck && <LessonLink {...read} className={buttonClass("quiet", "btn-large")}>Read that step of the lesson again</LessonLink>}
      </Row>
    </>
  );
}

/** Won, or enough for one day. Both are good places to stop. */
function End({ climb, back, read, onMore, onHarder }: { climb: Climb; back: string; read?: Read; onMore: () => void; onHarder: () => void }) {
  const won = climb.stage === "won", last = climb.done.at(-1)?.level ?? climb.goal, harder = won && last < 3;
  return (
    <>
      <Title over={won ? "Both flags are up" : `${ENOUGH} problems on one idea`}>{won ? "You have it" : "That is enough for today"}</Title>
      <p className="mt-3 text-[19px] leading-[1.6]">
        {won ? `Two right in a row, ${last === 1 ? "on problems" : last === 2 ? "as hard as those of the lesson, on problems" : "on hard problems"} you had never seen before.` : "That is a lot. A tired head learns little, and sleep does a part of the work for you."}
      </p>
      <p className="mt-3 text-lg">Tomorrow a new problem on this idea waits in your review. Then again after three days, a week and three weeks. That is how it stays with you.</p>
      {harder && <h3 className="mt-6 text-[22px] font-bold">One harder?</h3>}
      <Row className={harder ? "mt-3" : "mt-6"}>
        {harder && <Button variant="primary" className="btn-large" onClick={onHarder}>Yes, a harder one</Button>}
        <BackLink to={back} className={buttonClass(harder ? "secondary" : "primary", "btn-large")}>Back to {backName(back)}</BackLink>
        <Button variant="quiet" className="btn-large" onClick={onMore}>{won ? "A few more like these" : "A few more anyway"}</Button>
      </Row>
      {!won && read && <p className="mt-5 text-lg text-muted">Tomorrow, before you go on, it may help to <LessonLink {...read} className={LINK}>read that step of the lesson</LessonLink> again.</p>}
    </>
  );
}

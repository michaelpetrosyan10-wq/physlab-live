"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { MathText } from "@/components/lessons/math-text";
import { Button, buttonClass } from "@/components/ui/controls";
import { topicOf } from "@/lib/art/lessons/map";
import { HABITS } from "@/lib/coach/habits";
import { isMade } from "@/lib/coach/id";
import type { Mistake } from "@/lib/coach/types";
import { backName, moreHref, MORE } from "@/lib/study/coach-address";
import type { AskedFile } from "@/lib/study/coach-file";
import { beginning, mistakeOf } from "@/lib/study/coach-lines";
import { confirmSlip, explainSlip, noteSlip, saveTalk, talkOf, type Part, type Talk } from "@/lib/study/coach-memory";
import { breakTitle, comfort, GUESS, isSlip, keepInMind, OTHER, read, reasonOf, saysTheSame, straight, type Reading } from "@/lib/study/coach-talk";
import { Box, Frame, LINK, Row, Title, useDemos } from "./frame";
import type { Known } from "./load";
import { Before, type Room } from "./part";
import { Say } from "./say";
import { isCovered, See } from "./see";
import { changeMemory, useMemory } from "./store";
import { Line, Lines, Plan, QuestionCard, Told, useNewest } from "./texts";
import { TheWay } from "./the-way";
import { BackLink, CoachLink, LessonLink, useAhead } from "./way";
import { useWide } from "./wide";

const HEAD = { wrong: "Why did I miss this?", guessed: "Why is this right?" };

interface Props {
  known: Known;
  file: AskedFile;
  given: number;
  back: string;
}

/**
 * The in-depth review of one answer, the way a teacher would do it who sits
 * beside you: one thing at a time, with one button that leads on.
 */
export function Review({ known, file, given, back }: Props) {
  const { step, about, coach, idea, id, lesson } = known;
  const memory = useMemory(), wide = useWide(), demos = useDemos(idea.see !== undefined);
  const [opened] = useState(() => Date.now());
  const talk: Talk = talkOf(memory, { id, lesson, given }, opened) ?? { id, lesson, given, when: opened, at: "think", shown: {} };
  const now = read(step, about, coach, idea, given, talk);
  const { kind, parts } = now;
  const part: Part = parts.includes(talk.at) ? talk.at : parts[0], at = parts.indexOf(part);

  // Someone may come here by an address kept from another day, so the miss is noted here as well. Once is enough.
  useEffect(() => {
    if (kind !== "wrong") return;
    const of = { id, lesson, given };
    changeMemory((m) => explainSlip(m.slips.some((s) => s.id === id && s.lesson === lesson) ? m : noteSlip(m, { ...of, asked: beginning(step.question) }, Date.now()), of, reasonOf(step, about, coach, given)));
  }, [kind, id, lesson, given, step, about, coach]);

  const keep = (change: Partial<Talk>) => changeMemory((m) => saveTalk(m, { ...talk, ...change, when: Date.now() }));
  const go = (to: Part) => keep({ at: to });
  const room: Room = {
    known, talk, shown: talk.shown[part] ?? 0,
    show: (count) => keep({ shown: { ...talk.shown, [part]: count } }),
    keep, onward: () => go(parts[at + 1]), ...(at > 0 && { before: () => go(parts[at - 1]) }),
  };
  const solved = (talk.shown.way ?? 0) >= about.solution.length, way = parts.indexOf("way");
  const seeing = part === "see" && idea.see && demos.demos ? { demo: idea.see.demo, demos: demos.demos, covered: isCovered(idea.see.demo, talk.shown.see) } : null;
  const card = <QuestionCard step={step} given={given} solved={solved} />;
  return (
    <Frame
      topic={topicOf(lesson)} title={part === "see" && seeing && wide ? idea.name : HEAD[kind]} line={file.title} back={back} demo={seeing} card={card}
      marks={{ at, of: parts.length, name: "Parts of this review" }} page={part === "think" ? `think ${now.choose ? "choose" : ""}` : part}
    >
      {/* On a phone the question is one tap away. It is open where they look at their answer, and where it is worked out. */}
      {!wide && part !== "next" && (
        <details key={part} open={at === 0 || part === "way" || undefined} className="group mb-5 rounded-[18px] bg-raised p-1.5 print:hidden">
          <summary className="flex min-h-10 items-center justify-between gap-3 rounded-xl px-3 font-bold">The question and your answer <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden /></summary>
          {card}
        </details>
      )}
      {kind === "guessed" && at === 0 && <p className="mb-5 rounded-[18px] bg-raised px-4 py-3.5 text-lg min-[740px]:px-5">Good that you say so. What you can only guess today may be gone tomorrow. So let us make this answer yours.</p>}
      {part === "think" ? <Thinking room={room} now={now} given={given} />
        : part === "break" ? <Breaks room={room} now={now} />
        : part === "see" ? <See room={room} demos={demos} wide={wide} />
        : part === "idea" ? <TheIdea room={room} file={file} />
        : part === "way" ? <TheWay room={room} lead={talk.was === "yes" ? straight(step, now.finding, given) : undefined} />
        : part === "say" ? <Say room={room} />
        : <NextTime room={room} now={now} file={file} back={back} />}
      {/* For someone in a hurry. Everything they pass by stays there, one step back. */}
      {at < way && <p className="mt-5"><Button variant="quiet" className="-ml-3 !px-3 text-base underline decoration-1 underline-offset-4" onClick={() => go("way")}>Go straight to the way to the answer</Button></p>}
    </Frame>
  );
}

/** Part one: their own thinking, when the answer tells it. When it does not, we ask, and never pretend. */
function Thinking({ room, now, given }: { room: Room; now: Reading; given: number }) {
  const { known: { step, coach, id, lesson, idea, about }, talk, keep, onward } = room;
  const { finding, choose, settled } = now;
  const of = { id, lesson, given };
  if (choose) return <Choose room={room} now={now} choose={choose} given={given} />;
  if (finding.found === "unclear") return null;
  const mistake = finding.found === "known" ? mistakeOf(coach, finding.miss.mistake) : undefined;
  const told = finding.found === "known" ? finding.miss.work : undefined;
  const work = told && !(step.kind === "ask" && mistake && saysTheSame(told, mistake.thinking)) ? told : undefined;
  const said = (was: "yes" | "no") => changeMemory((m) => {
    // Told in full, because an earlier "no" may have taken the reason away.
    const slip = mistake ? { mistake: mistake.id, name: mistake.name, habit: mistake.habit } : finding.found === "shape" ? { habit: finding.habit } : { habit: "reading" as const, name: "Stopped before the end" };
    return confirmSlip(m, of, was, was === "yes" ? slip : undefined);
  });
  const yes = () => {
    said("yes");
    if (finding.found === "way") return keep({ was: "yes", at: "way", shown: { ...talk.shown, way: Math.max(finding.line + 1, talk.shown.way ?? 0) } });
    // The part about where this thinking breaks comes next, when there is one. A slip in the calculation is looked for in the calculation.
    keep({ was: "yes", at: mistake ? "break" : straight(step, finding, given) ? "way" : idea.see ? "see" : "idea" });
  };
  const no = () => {
    said("no");
    keep({ was: "no" });
  };
  if (finding.found === "way") {
    return (
      <>
        <Title>Your number comes up on the way</Title>
        <p className="mt-3 text-[19px] leading-[1.6]">It is not the answer yet, but it is a true number. Here it is, in a line of the right way:</p>
        <Lines from={finding.line + 1} lines={[<Line key="line">{about.solution[finding.line]}</Line>]} />
        <h3 className="mt-7 text-[22px] font-bold">Did you stop there?</h3>
        <Row className="mt-3">
          <Button variant="primary" className="btn-large" onClick={yes}>{settled ? "Continue" : "Yes, I stopped there"}</Button>
          <Button className="btn-large" onClick={no}>No, I got it another way</Button>
        </Row>
      </>
    );
  }
  return (
    <>
      <Title>{mistake ? "How you were probably thinking" : "Your number gives a hint"}</Title>
      {/* Their own work comes first: it is about this answer and no other. Then the thought behind it. */}
      {work && (
        <>
          <p className="mt-3 text-[19px]">{step.kind === "number" ? "Your number comes out like this:" : "You may have said to yourself:"}</p>
          <Lines lines={work.map((line, i) => <Line key={i}>{line}</Line>)} />
        </>
      )}
      <div className={`${work ? "mt-5" : "mt-3"} space-y-3.5 text-[19px] leading-[1.6]`}>
        {mistake ? <p><MathText>{mistake.thinking}</MathText></p> : finding.found === "shape" && <p><MathText>{finding.text}</MathText></p>}
        {mistake && <p>{comfort(mistake)}</p>}
      </div>
      <h3 className="mt-7 text-[22px] font-bold">{mistake ? "Was that it?" : "Does that help you find it?"}</h3>
      <Row className="mt-3">
        <Button variant="primary" className="btn-large" onClick={settled ? onward : yes}>{settled ? "Continue" : mistake ? "Yes, that was it" : "Yes, now I see it"}</Button>
        <Button className="btn-large" onClick={no}>No, something else</Button>
      </Row>
      {!mistake && talk.was === undefined && <p className="mt-4 text-base text-muted">It is only a guess from the size of your number. You know best.</p>}
    </>
  );
}

/** The likely thoughts to choose from. */
function Choose({ room: { known: { id, lesson }, talk, keep, onward }, now: { finding, choose = [], settled }, given }: { room: Room; now: Reading; choose: NonNullable<Reading["choose"]>; given: number }) {
  const of = { id, lesson, given };
  const pick = (choice: string) => {
    const mistake = choose.find((m) => m.id === choice);
    changeMemory((m) => confirmSlip(m, of, mistake ? "yes" : "no", mistake ? { mistake: mistake.id, name: mistake.name, habit: mistake.habit } : {}));
    keep({ mistake: choice });
  };
  const rows = [
    ...choose.map(({ id: key, name, thinking }) => ({ key, name, more: <MathText>{thinking}</MathText> })),
    {
      key: OTHER, name: "Something else",
      more: (
        <label className="block">
          If you like, write down what you thought. It stays on this device.
          <textarea rows={2} maxLength={300} defaultValue={talk.note} onBlur={(e) => keep({ note: e.target.value.trim() || undefined })} className="field mt-2 block w-full py-2 text-lg" />
        </label>
      ),
    },
    { key: GUESS, name: "I was guessing", more: "That is good to know, and nothing to be sorry about. Then we begin with the idea itself, from the ground up." },
  ];
  return (
    <>
      <Title>{finding.found === "unclear" ? "How did you get there?" : "Then it was something else"}</Title>
      <p className="mt-3 text-[19px] leading-[1.6]">
        {finding.found === "unclear" ? "Your answer alone does not show it, so we would rather ask. " : "Good that you say so. "}
        {choose.length > 1 ? "These are thoughts that many people have here. Is one of them close to yours?" : choose.length === 1 ? "Here is a thought that many people have. Is it close to yours?" : "How was it?"}
      </p>
      <ul className="mt-4 space-y-2.5">
        {rows.map(({ key, name, more }) => {
          const on = talk.mistake === key;
          return (
            <li key={key} className={`rounded-xl border-2 ${on ? "border-ink bg-raised" : "border-line bg-surface"}`}>
              <button type="button" aria-pressed={on} onClick={() => pick(key)} className="flex min-h-12 w-full items-center gap-3 rounded-xl px-3.5 py-2 text-left font-semibold leading-snug">
                <span aria-hidden className={`grid size-[22px] shrink-0 place-items-center rounded-full border-2 ${on ? "border-ink" : "border-line-strong"}`}>{on && <span className="size-2.5 rounded-full bg-ink" />}</span>{name}
              </button>
              <div aria-live="polite">{on && <div className="px-3.5 pb-3.5 pl-[49px] text-lg">{more}</div>}</div>
            </li>
          );
        })}
      </ul>
      <Row>
        {settled && <Button variant="primary" className="btn-large" onClick={onward}>{talk.mistake === OTHER || talk.mistake === GUESS ? "Continue" : "Yes, like that"}</Button>}
        {talk.was === "no" && <Button variant="quiet" className="btn-large" onClick={() => keep({ was: undefined, mistake: undefined })}>Look at our first idea again</Button>}
      </Row>
    </>
  );
}

/** Part two: a small demonstration that this way of thinking cannot be right, and what to put in its place. */
function Breaks({ room, now }: { room: Room; now: Reading }) {
  return now.mistake ? <WhereItBreaks room={room} mistake={now.mistake} finding={now.finding} /> : null;
}
function WhereItBreaks({ room: { known: { step }, shown, show, onward, before }, mistake, finding }: { room: Room; mistake: Mistake; finding: Reading["finding"] }) {
  // First what their own number was. After a choice they have read this already, right under their answer.
  const own = step.kind === "number" && finding.found === "known" && finding.miss.mistake === mistake.id ? [finding.why] : [];
  const { name, fix } = mistake, why = [...own, ...mistake.why], count = Math.max(1 + own.length, shown), all = count > why.length;
  const instead = useNewest<HTMLDivElement>(all ? 1 : 0);
  return (
    <>
      <Title over={name}>{breakTitle(mistake)}</Title>
      <Told texts={why} shown={count} />
      <div ref={instead} tabIndex={-1} className="outline-none">
        {all && <Box className="mt-6 bg-success-soft"><h3 className="text-xl font-bold text-success">{isSlip(mistake) ? "Do this instead" : "Think of it like this instead"}</h3><p className="mt-1"><MathText>{fix}</MathText></p></Box>}
      </div>
      <Row><Button variant="primary" className="btn-large" onClick={all ? onward : () => show(count + 1)}>{all ? "Continue" : "Go on"}</Button><Before before={before} /></Row>
    </>
  );
}

/** Part four: the idea taught once more, another way than in the lesson. */
function TheIdea({ room: { known: { idea }, shown, show, onward, before }, file }: { room: Room; file: AskedFile }) {
  const count = Math.max(1, shown), all = count >= idea.teach.length;
  return (
    <>
      <Title over="The idea, from the ground up"><MathText>{idea.name}</MathText></Title>
      <Told texts={idea.teach} shown={count} />
      {all && <Groundwork room={{ known: { idea } }} file={file} />}
      <Row><Button variant="primary" className="btn-large" onClick={all ? onward : () => show(count + 1)}>{all ? "Continue" : "Go on"}</Button><Before before={before} /></Row>
    </>
  );
}

/** When even the piece underneath is missing: the earlier lesson, and what is there. */
function Groundwork({ room: { known: { idea: { before } } }, file }: { room: { known: Pick<Known, "idea"> }; file: AskedFile }) {
  const title = before && file.before[before.lesson];
  if (!title) return null;
  return (
    <p className="mt-6 border-t-2 border-line pt-3.5 text-lg text-muted">
      Does something underneath still feel loose? Go back to <LessonLink lesson={before.lesson} className={LINK}>{title}</LessonLink>: <MathText>{before.what}</MathText>.
    </p>
  );
}

/** The last part: what to take along, and the way on. */
function NextTime({ room, now: { mistake, habit, kind }, file, back }: { room: Room; now: Reading; file: AskedFile; back: string }) {
  const { known: { idea, about, id, lesson, step: question }, before } = room;
  const always = mistake?.always ?? (habit ? HABITS[habit].cure : keepInMind(kind, question));
  const climbing = isMade(id) && back.startsWith(MORE);
  const step: string | undefined = file.steps[idea.step], ahead = useAhead(step);
  return (
    <>
      <Title over="Next time">What to take along</Title>
      <div className="mt-4 rounded-[18px] bg-night px-5 py-4 text-white dark:bg-raised print:border-2 print:border-ink print:text-ink">
        <p className="font-semibold text-gold print:text-ink">One thing to do every time</p>
        <p className="mt-1 font-display text-[23px] font-bold leading-snug"><MathText>{always}</MathText></p>
      </div>
      <h3 className="mt-6 text-xl font-bold">How to spot this kind of question</h3>
      <p className="mt-1 text-lg"><MathText>{idea.spot}</MathText></p>
      <h3 className="mt-5 text-xl font-bold">The plan</h3>
      <Plan plan={idea.plan} />
      <Row>
        {climbing ? <BackLink to={back} className={buttonClass("primary", "btn-large")}>Back to the new problems</BackLink>
          : <CoachLink href={moreHref({ lesson, idea: idea.id, level: about.level, from: id }, back)} className={buttonClass("primary", "btn-large")}>Try one like it</CoachLink>}
        {!climbing && <BackLink to={back} className={buttonClass("secondary", "btn-large")}>Back to {backName(back)}</BackLink>}
        <Before before={before} />
      </Row>
      {step && (
        <p className="mt-5 text-lg text-muted">
          {ahead ? <>The lesson says more about it a little further on, under “<MathText>{idea.step}</MathText>”.</>
            : <>Where the lesson explains it: <LessonLink lesson={lesson} step={step} className={LINK}><MathText>{idea.step}</MathText></LessonLink></>}
        </p>
      )}
    </>
  );
}


"use client";

import { Copy, Pencil, Printer, Shuffle } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";
import { MathText } from "@/components/lessons/math-text";
import { Button, buttonClass } from "@/components/ui/controls";
import { hasCoach } from "@/lib/coach";
import type { LessonCoach, Level, MadeQuestion } from "@/lib/coach/types";
import type { CoursePart } from "@/lib/practice/course";
import { keyOnPaper, MOST_LESSONS, newSheet, numbersNeeded, printOf, problems, readSheet, sheetHref, type Sheet } from "@/lib/practice/sheet";
import { useLoaded } from "@/lib/practice/store";
import { Failed, Pick, Title } from "./bits";
import "./paper.css";
import { useCoaches } from "./use-coaches";

const LEVELS: readonly (readonly [Level | null, string, string])[] = [
  [null, "From easy to hard", "a third of each"], [1, "First steps", "one clear step"], [2, "Like the lessons", "for practice in class"], [3, "Harder", "for those who want more"],
];
const COUNTS = [4, 6, 10, 15, 20, 30].map((n) => [n, String(n)] as const);

/** With lessons in the address this is the sheet, and without them the page to choose them. `frame` draws the room around the choice. A sheet has the whole page, under `head`. */
export function Worksheet({ parts, frame, head }: { parts: CoursePart[]; frame: (children: ReactNode) => ReactNode; head: ReactNode }) {
  const loaded = useLoaded();
  const query = useSearchParams();
  if (!loaded) return frame(null);
  const ready = parts.flatMap(({ lessons }) => lessons.map(({ slug }) => slug)).filter(hasCoach);
  const sheet = readSheet(query, ready);
  const wanted = Boolean(query.get("lessons"));
  if (sheet.lessons.length === 0 || sheet.seed === 0 || query.has("change")) return frame(<Choose key={query.toString()} parts={parts} from={sheet} gone={wanted && sheet.lessons.length === 0} />);
  return <>{head}<Ready key={query.toString()} parts={parts} sheet={sheet} /></>;
}

/* ---- Choosing ---- */

function Choose({ parts, from, gone }: { parts: CoursePart[]; from: Sheet; gone: boolean }) {
  const router = useRouter();
  const [lessons, setLessons] = useState(from.lessons);
  const [ideas, setIdeas] = useState(from.ideas);
  const [level, setLevel] = useState<Level | null>(from.level);
  const [count, setCount] = useState(COUNTS.some(([n]) => n === from.count) ? from.count : 10);
  const { coaches, failed, again } = useCoaches(lessons);
  const full = lessons.length >= MOST_LESSONS;
  const toggle = (slug: string) => {
    setLessons(lessons.includes(slug) ? lessons.filter((l) => l !== slug) : [...lessons, slug]);
    if (lessons.includes(slug)) setIdeas(ideas.filter((id) => !id.startsWith(`${slug}.`)));
  };
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (lessons.length) router.push(sheetHref({ lessons, ideas, level, count, seed: newSheet() })); }}>
      {gone && <p role="alert" className="mb-4 text-lg">The lessons in that address have no new problems yet. Choose others below.</p>}
      <Title>Which lessons?</Title>
      <p className="mt-1.5 text-lg text-muted">Up to {MOST_LESSONS}. Mixed lessons are harder and stay longer, because the class has to see which idea each problem needs.</p>
      <div className="mt-4 space-y-3">
        {parts.map(({ title, lessons: all }, i) => {
          const here = all.filter(({ slug }) => hasCoach(slug));
          const picked = here.filter(({ slug }) => lessons.includes(slug)).length;
          return here.length > 0 && (
            <details key={title} open={i === 0 || picked > 0} className="rounded-[18px] border-2 border-line px-4 py-1.5">
              <summary className="min-h-11 content-center font-display text-lg font-bold">{title} <span className="font-sans text-base font-normal text-muted">{picked > 0 ? `${picked} chosen` : `${here.length} ${here.length === 1 ? "lesson" : "lessons"}`}</span></summary>
              <div className="flex flex-wrap gap-2 pb-3 pt-1.5">
                {here.map(({ slug, title: name }) => <Button key={slug} aria-pressed={lessons.includes(slug)} disabled={full && !lessons.includes(slug)} onClick={() => toggle(slug)} className="!whitespace-normal !px-3.5 text-left">{name}</Button>)}
              </div>
            </details>
          );
        })}
      </div>
      {failed && <div className="mt-4"><Failed onAgain={again}>A lesson could not be loaded. Check the connection.</Failed></div>}
      {lessons.length > 0 && <Ideas coaches={coaches.filter(({ lesson }) => lessons.includes(lesson))} parts={parts} ideas={ideas} onChange={setIdeas} />}
      <h2 className="mt-8 text-[22px] font-bold">How hard?</h2>
      <div className="mt-3"><Pick label="How hard" value={level} options={LEVELS} onPick={setLevel} /></div>
      <h2 className="mt-8 text-[22px] font-bold">How many problems?</h2>
      <div className="mt-3"><Pick label="How many problems" value={count} options={COUNTS} onPick={setCount} /></div>
      <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Button type="submit" variant="primary" className="btn-large" disabled={lessons.length === 0}>Make the worksheet</Button>
        <p role="status" className="text-base text-muted">{lessons.length === 0 ? "Choose at least one lesson." : `${lessons.length} ${lessons.length === 1 ? "lesson" : "lessons"} chosen${full ? ", which is the most" : ""}.`}</p>
      </div>
    </form>
  );
}

/** Only for a teacher who wants single ideas. Everyone else can pass it by. */
function Ideas({ coaches, parts, ideas, onChange }: { coaches: LessonCoach[]; parts: CoursePart[]; ideas: string[]; onChange: (ideas: string[]) => void }) {
  return (
    <details open={ideas.length > 0} className="mt-3 rounded-[18px] border-2 border-line px-4 py-1.5">
      <summary className="min-h-11 content-center font-display text-lg font-bold">Only some ideas <span className="font-sans text-base font-normal text-muted">{ideas.length > 0 ? `${ideas.length} chosen` : "all of them now"}</span></summary>
      <div className="space-y-4 pb-3 pt-1.5">
        {coaches.map((coach) => (
          <fieldset key={coach.lesson}>
            <legend className="font-bold">{nameOf(parts, coach.lesson)}</legend>
            {coach.ideas.map(({ id, name }) => {
              const key = `${coach.lesson}.${id}`;
              return (
                <label key={id} className="flex min-h-11 cursor-pointer items-center gap-3 text-lg">
                  <input type="checkbox" checked={ideas.includes(key)} onChange={(e) => onChange(e.target.checked ? [...ideas, key] : ideas.filter((k) => k !== key))} className="size-5 shrink-0 accent-(--accent)" /><span><MathText>{name}</MathText></span>
                </label>
              );
            })}
          </fieldset>
        ))}
        {coaches.length === 0 && <p className="text-lg text-muted">Loading the ideas</p>}
      </div>
    </details>
  );
}

const nameOf = (parts: CoursePart[], slug: string) => parts.flatMap((p) => p.lessons).find((l) => l.slug === slug)?.title ?? slug;
const headOf = (parts: CoursePart[], lessons: string[]) => (lessons.length <= 3 ? lessons.map((slug) => nameOf(parts, slug)).join(", ") : "Mixed practice");

/* ---- The sheet ---- */

function Ready({ parts, sheet }: { parts: CoursePart[]; sheet: Sheet }) {
  const router = useRouter();
  const { coaches, settled, failed, again } = useCoaches(sheet.lessons);
  const [answers, setAnswers] = useState(true);
  const [note, setNote] = useState("");
  // A sheet with one lesson missing would be another sheet, so it waits for all of them.
  const made = useMemo(() => (settled && !failed ? problems(sheet, coaches) : null), [settled, failed, coaches, sheet]);
  const print = useMemo(() => (made ? printOf(made) : undefined), [made]);
  const address = sheetHref({ ...sheet, print });
  const copy = () => {
    const done = () => setNote("Copied. Whoever opens it sees this same sheet."), not = () => setNote("It could not be copied. It stands at the top of the sheet.");
    try { navigator.clipboard.writeText(location.origin + address).then(done, not); } catch { not(); }
  };
  return (
    <main className="mx-auto w-full max-w-[1000px] px-4 pb-20 pt-5 sm:px-7 print:max-w-none print:p-0">
      <div className="no-print">
        <h1 className="text-[34px] font-extrabold md:text-[42px]">Your worksheet</h1>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <Button variant="primary" className="btn-large" onClick={() => window.print()} disabled={!made}><Printer className="size-5" aria-hidden />Print it</Button>
          <Button className="btn-large" onClick={() => router.push(sheetHref({ ...sheet, print: undefined, seed: newSheet() }))}><Shuffle className="size-5" aria-hidden />Another one like it</Button>
          <Link href={`${sheetHref(sheet)}&change=1`} className={buttonClass("secondary", "btn-large")}><Pencil className="size-5" aria-hidden />Change it</Link>
          <Button className="btn-large" onClick={copy}><Copy className="size-5" aria-hidden />Copy the address</Button>
        </div>
        <label className="mt-3 flex min-h-11 w-fit cursor-pointer items-center gap-3 text-lg"><input type="checkbox" checked={answers} onChange={(e) => setAnswers(e.target.checked)} className="size-5 accent-(--accent)" />With the answers, on a page of their own</label>
        <p role="status" className="min-h-7 text-muted">{note}</p>
        {sheet.print && print && sheet.print !== print && <p className="mt-2 rounded-[18px] bg-raised px-4 py-4 text-lg"><strong>Some of these problems are not the ones that were printed before.</strong> The way they are made has been improved since then. Print the answers together with the sheet.</p>}
        {!made && (failed && settled ? <div className="mt-5"><Failed onAgain={again}>The problems could not be loaded. Check the connection and try again.</Failed></div> : <p className="mt-5 min-h-[50vh] text-lg text-muted">Making the problems</p>)}
      </div>
      {made && <Paper title={headOf(parts, sheet.lessons)} address={address} made={made} answers={answers} />}
    </main>
  );
}

/** Room to work in, by level. */
const SPACE: Record<Level, string> = { 1: "min-h-24 print:min-h-[24mm]", 2: "min-h-32 print:min-h-[33mm]", 3: "min-h-40 print:min-h-[42mm]" };
/** A problem to choose from needs less room when there is nothing to work out. */
const space = ({ step, about }: MadeQuestion) => (step.kind === "ask" && !/\d/.test(step.options.map((o) => o.text).join("")) ? "min-h-10 print:min-h-[9mm]" : SPACE[about.level]);
const longest = (made: MadeQuestion) => (made.step.kind === "ask" ? Math.max(...made.step.options.map((o) => o.text.length)) : 0);

function Paper({ title, address, made, answers }: { title: string; address: string; made: MadeQuestion[]; answers: boolean }) {
  const numbers = numbersNeeded(made);
  const twoRows = Array.from({ length: Math.ceil(made.length / 2) }, (_, i) => made.slice(2 * i, 2 * i + 2));
  return (
    <article aria-label={title} className="paper mt-5 rounded-[18px] border-2 border-line p-5 sm:p-9">
      <div className="keep flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b-2 border-ink pb-3">
        <h2 className="min-w-0 text-[27px] font-extrabold print:text-[17pt]">{title}</h2>
        <p className="flex flex-wrap gap-x-6 gap-y-2 whitespace-nowrap">{["Name", "Date"].map((x, i) => <span key={x} className="flex items-end gap-2">{x}<span className={`${i ? "w-20" : "w-36"} border-b border-ink`} /></span>)}</p>
      </div>
      <p className="mt-1.5 break-all text-[13.5px] text-muted print:mt-[1mm] print:text-[7.5pt]">The same sheet again: {location.host}{address}</p>
      {numbers.length > 0 && <p className="mt-3 print:mt-[2.5mm] print:text-[9.5pt]"><strong>Useful numbers: </strong><MathText>{numbers.join(", ")}</MathText></p>}
      <div className="mt-6 grid gap-7 print:mt-[5mm] print:gap-[5mm]">
        {twoRows.map((pair, i) => (
          <div key={i} className="keep grid gap-x-10 gap-y-7 md:grid-cols-2 print:grid-cols-2 print:gap-x-[9mm]">{pair.map((q, k) => <Problem key={q.id} made={q} n={2 * i + k + 1} />)}</div>
        ))}
      </div>
      {answers && (
        <section aria-label="Answers" className="new-page mt-10 border-t-2 border-ink pt-6 print:mt-0 print:border-0 print:pt-0">
          <h2 className="text-[27px] font-extrabold print:text-[17pt]">Answers</h2>
          <p className="mt-1 text-[13.5px] text-muted print:text-[8pt]">{title}. Answers within 3 percent are right.</p>
          <ol className="mt-4 gap-x-10 md:columns-2 print:columns-2 print:gap-x-[9mm] print:text-[9pt]">
            {made.map((q, i) => (
              <li key={q.id} className="keep mb-4 flex gap-3 print:mb-[3.5mm] print:gap-[2.5mm]">
                <span className="w-7 shrink-0 text-right font-display font-bold tabular-nums print:w-[6mm]">{i + 1}.</span>
                <div className="min-w-0 flex-1">
                  <p className="font-bold"><MathText>{keyOnPaper(q)}</MathText>{q.step.kind === "ask" && <span className="font-normal">: <MathText>{q.step.options[q.step.answer].text}</MathText></span>}</p>
                  {q.about.solution.map((line) => <p key={line} className="text-muted"><MathText>{line}</MathText></p>)}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
    </article>
  );
}

function Problem({ made, n }: { made: MadeQuestion; n: number }) {
  const { step } = made;
  return (
    <section aria-label={`Problem ${n}`} className="flex min-w-0 gap-3 print:gap-[2.5mm]">
      <span aria-hidden className="w-7 shrink-0 text-right font-display text-lg font-bold tabular-nums print:w-[6mm] print:text-[11pt]">{n}.</span>
      <div className="min-w-0 flex-1">
        <p><MathText>{step.question}</MathText></p>
        {step.kind === "ask" ? (
          <ol className={`mt-2 grid gap-x-5 gap-y-1.5 print:gap-y-[1mm] ${longest(made) <= 14 ? "grid-cols-2" : ""}`}>
            {step.options.map((o, i) => <li key={o.text} className="flex items-baseline gap-2.5"><span className="font-display font-bold">{"ABCD"[i]}</span><span className="min-w-0"><MathText>{o.text}</MathText></span></li>)}
          </ol>
        ) : null}
        <div aria-hidden className={space(made)} />
        {step.kind === "number" && <p className="flex items-end gap-2">Answer<span className="w-28 border-b border-ink" />{step.unit}</p>}
      </div>
    </section>
  );
}

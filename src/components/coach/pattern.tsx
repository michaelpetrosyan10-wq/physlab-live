"use client";

import { MathText } from "@/components/lessons/math-text";
import { buttonClass } from "@/components/ui/controls";
import { hasCoach } from "@/lib/coach";
import { HABITS } from "@/lib/coach/habits";
import { habitHref, whyHref } from "@/lib/study/coach-address";
import { SET } from "@/lib/study/coach-make";
import { openTalk, type Slip } from "@/lib/study/coach-memory";
import { inCommon, LEAST, whereItBit } from "@/lib/study/coach-pattern";
import { dayOf } from "@/lib/study/review";
import { LINK } from "./frame";
import { useMemory, useToday } from "./store";
import { CoachLink } from "./way";

const REVIEW = "/lessons/review";
const ago = (when: number, today: number) => {
  const days = today - dayOf(new Date(when));
  return days <= 0 ? "today" : days === 1 ? "yesterday" : `${days} days ago`;
};
const NUMBERS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const word = (n: number) => NUMBERS[n] ?? String(n);
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** The latest answers where a habit bit, each with the way back to its review. */
const Examples = ({ slips, today, titleOf }: { slips: Slip[]; today: number; titleOf: (lesson: string) => string | undefined }) => (
  <ul className="mt-1.5 divide-y-2 divide-line border-y-2 border-line">
    {slips.map((s) => (
      <li key={`${s.lesson} ${s.id}`} className="py-2">
        <CoachLink href={whyHref(s, REVIEW)} className={`${LINK} inline-flex min-h-9 items-center text-lg leading-snug`}><span><MathText>{s.asked ?? s.name ?? "Look at this one again"}</MathText></span></CoachLink>
        <span className="block text-base text-muted">{s.asked && s.name && `${s.name}. `}{titleOf(s.lesson) ?? "A lesson"}, {ago(s.when, today)}</span>
      </li>
    ))}
  </ul>
);

/** What the misses in all lessons have in common, and no more than the numbers can carry. */
export function Pattern({ titleOf }: { titleOf: (lesson: string) => string | undefined }) {
  const memory = useMemory(), today = useToday();
  const { misses, known, habits, verdict } = inCommon(memory.slips, today);
  const talk = today ? openTalk(memory, today * 86_400_000) : undefined;
  if (misses === 0 && !talk) return null;
  const [first] = habits, named = verdict === "clear" || verdict === "hint";
  const others = habits.slice(named ? 1 : 0, 4).filter(({ count }) => count > 1);
  return (
    <section aria-labelledby="common" className="mt-10">
      {talk && <p className="mb-8 rounded-[18px] bg-raised px-4 py-3.5 text-lg min-[740px]:px-5">You were in the middle of looking back at an answer. <CoachLink href={whyHref(talk, REVIEW)} className={LINK}>Go on where you stopped</CoachLink></p>}
      {misses > 0 && <h2 id="common" className="text-[26px] font-extrabold min-[740px]:text-[29px]">What your misses have in common</h2>}
      {misses === 0 ? null : verdict === "few" ? (
        <p className="mt-2.5 text-lg text-muted">
          {known === 0 ? "It is too early to say anything." : `So far we know the reason behind ${known === 1 ? "one miss" : `${word(known)} misses`}, and that is too few to say something about you.`} From {word(LEAST)} on, this page looks for what they share. After a miss, open “Why did I miss this?”, and it learns along with you.
        </p>
      ) : named ? (
        <>
          <p className="mt-2.5 text-lg text-muted">{verdict === "clear" ? "One habit stands out:" : "It may be this one. It can still be chance, so only keep an eye on it:"}</p>
          <h3 className="mt-1 text-[23px] font-bold">{HABITS[first.habit].name}</h3>
          <p className="mt-1 text-lg">{HABITS[first.habit].looks} It is behind {first.count === known ? `all of the last ${word(known)}` : `${word(first.count)} of the last ${word(known)}`} misses that we could read, {first.lessons > 1 ? `in ${word(first.lessons)} different lessons` : "all in one lesson"}.</p>
          <div className="mt-4 rounded-[18px] bg-night px-5 py-4 text-white dark:bg-raised"><p className="font-semibold text-gold">To do every time</p><p className="mt-1 font-display text-xl font-bold leading-snug">{HABITS[first.habit].cure}</p></div>
          {whereItBit(memory.slips, first.habit, hasCoach).length > 0 && <CoachLink href={habitHref(first.habit, REVIEW)} className={buttonClass("secondary", "btn-large mt-5")}>{SET} new problems against it</CoachLink>}
          <h4 className="mt-6 font-display text-xl font-bold">{first.count > 3 ? "The latest three" : "Where it was"}</h4>
          <Examples slips={first.slips.slice(0, 3)} today={today} titleOf={titleOf} />
        </>
      ) : <p className="mt-2.5 text-lg">Your last {word(known)} misses have different reasons, and none stands out. So no single habit is holding you back. Take them one at a time.</p>}
      {others.length > 0 && verdict !== "few" && <p className="mt-4 text-lg text-muted">Also seen: {others.map(({ habit, count }) => `${lower(HABITS[habit].name)} (${count})`).join(", ")}.</p>}
    </section>
  );
}

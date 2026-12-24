import { ArrowDown } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CHAPTERS } from "@/components/lessons/chapters";
import { ContinueButton, DeeperNote, DoneTick, JourneyProgress, MapKey, PartCount, ReviewLink, RoadChoice, StopMark } from "@/components/lessons/journey";
import { LessonArt } from "@/components/lessons/lesson-art";
import { SafeReminder } from "@/components/practice/safe-reminder";
import { Art } from "@/components/ui/art";
import { Footer } from "@/components/ui/footer";
import { Header } from "@/components/ui/header";
import { TOPICS } from "@/lib/art/lessons/topics";
import { COURSE_PARTS, LESSONS, type Lesson } from "@/lib/lessons";
import { deeperParts } from "@/lib/study/deeper";
import { onMainRoad } from "@/lib/study/path";

export const metadata: Metadata = {
  title: "Interactive physics lessons",
  description: "Free physics lessons in plain words, with experiments to run and questions that explain every answer. Start with atoms, energy, gravity and motion.",
  alternates: { canonical: "/lessons" },
};

/** Gone while the learner keeps to the main road. */
const OFF = "group-data-[way=main]/way:hidden";
const COLUMN = "wrap [--wrap:1240px]";
/** The land of each part: its ground, the color of its mountain, and where the hill line before it starts and bends. */
const LANDS = [
  { ground: "#0c2a30", hill: "" },
  { ground: "#3a1712", hill: "M0 46Q200 8 460 30T940 22T1240 34V60H0Z" },
  { ground: "#1e1850", hill: "M0 30Q240 52 520 24T980 34T1240 14V60H0Z" },
];
const STOPS = LESSONS.map(({ slug, title, steps }) => ({ slug, title, main: onMainRoad(slug), deeper: new Set(deeperParts(steps).filter((head) => head >= 0)).size }));
const sum = (lessons: Lesson[]) => ({ lessons: lessons.length, hours: Math.round(lessons.reduce((all, { minutes }) => all + minutes, 0) / 60) });
const ALL = sum(LESSONS), MAIN = sum(LESSONS.filter(({ slug }) => onMainRoad(slug)));

export default function Lessons() {
  return (
    <JourneyProgress stops={STOPS}>
      <div className="relative overflow-hidden bg-gold text-plate [--art-ink:#10282d] [--focus:#10282d]">
        <Header art nav />
        <div className={`${COLUMN} pt-[84px] md:pt-[104px]`}>
          <h1 className="text-[42px] font-extrabold leading-none md:text-[60px]">Learn physics from the start</h1>
          <div className="mt-3.5 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
            <p className="max-w-[31em] text-[19px]">
              Lessons in plain words. Read a little, try it yourself, then answer a question. {LESSONS.length} lessons, from atoms to quantum mechanics.
            </p>
            <div data-known className="flex flex-wrap items-center gap-x-4 gap-y-3 max-md:w-full"><ReviewLink /><ContinueButton /></div>
          </div>
        </div>
        {/* Each mountain is a part of the course, and leads down to it. */}
        <div className="relative mt-4 aspect-[1240/330]">
          <Art name="peaks" first />
          {/* The mountains can be clicked too. For the keyboard and screen readers, the names below do the same. */}
          <div aria-hidden className="absolute inset-0 grid grid-cols-[42fr_35fr_23fr]">
            {COURSE_PARTS.map(({ title }, i) => <a key={title} href={`#part-${i + 1}`} tabIndex={-1} className="block" />)}
          </div>
        </div>
        <nav aria-label="Parts of the course" className="on-scene bg-night pb-5 md:grid md:grid-cols-[42fr_35fr_23fr] md:pb-8">
          {COURSE_PARTS.map(({ title }, i) => (
            <a key={title} href={`#part-${i + 1}`} className="mx-auto flex min-h-11 w-fit items-center gap-2 px-3 text-center font-display text-lg font-bold underline-offset-4 hover:underline">
              {title} <ArrowDown className="size-4 shrink-0" strokeWidth={3} aria-hidden />
            </a>
          ))}
        </nav>
      </div>

      <main className="on-scene">
        <div className="bg-night">
          <div className={`${COLUMN} pb-9 pt-2 md:pb-11`}>
            <SafeReminder />
            <RoadChoice all={ALL} main={MAIN} />
            <MapKey />
            <p className="mt-7 max-w-[38em] text-lg">New problems without end, sizes to guess, every formula in one place: <Link href="/practice" prefetch={false} className="inline-flex min-h-11 items-center font-bold underline underline-offset-2">the practice room</Link></p>
          </div>
        </div>
        {COURSE_PARTS.map(({ title, lessons }, i) => {
          const from = LESSONS.indexOf(lessons[0]);
          let taken = 0;
          return (
            <section key={title} aria-labelledby={`part-${i + 1}`} style={{ background: LANDS[i].ground }}>
              {i > 0 && (
                <svg viewBox="0 0 1240 60" preserveAspectRatio="none" className="block h-9 w-full md:h-[60px]" style={{ background: LANDS[i - 1].ground }} aria-hidden>
                  <path d={LANDS[i].hill} fill={LANDS[i].ground} />
                </svg>
              )}
              <div className={`${COLUMN} pb-14 pt-8 md:pb-20 md:pt-10`}>
                <h2 id={`part-${i + 1}`} className="scroll-mt-6 text-[34px] font-extrabold md:text-[46px]">{title}</h2>
                <p className="mt-1 text-lg text-muted"><PartCount from={from} to={from + lessons.length} /></p>
                <div className="mt-7 space-y-10 md:space-y-12">
                  {CHAPTERS[i].map((chapter) => {
                    const first = taken + 1;
                    taken += chapter.lessons;
                    return <Chapter key={chapter.title} {...chapter} first={first} lessons={lessons.slice(first - 1, taken)} />;
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </main>
      <div className="bg-night text-white">
        <p className={`${COLUMN} pt-8 text-base text-[#c6dad8]`}>
          The order of topics follows{" "}
          <a href="https://www.feynmanlectures.caltech.edu" className="font-bold text-white underline underline-offset-2">The Feynman Lectures on Physics</a>,
          which is free to read online. These lessons are original and are not affiliated with it.
        </p>
      </div>
      <Footer />
    </JourneyProgress>
  );
}

/** A picture and the few lessons that belong to it. On the main road the others step back into one line. */
function Chapter({ title, picture, first, lessons }: { title: string; picture: keyof typeof TOPICS; first: number; lessons: Lesson[] }) {
  const beside = lessons.filter(({ slug }) => !onMainRoad(slug));
  const none = beside.length === lessons.length;
  return (
    <div className={`grid gap-x-9 gap-y-3 md:grid-cols-[250px_minmax(0,1fr)] lg:grid-cols-[300px_minmax(0,1fr)] ${none ? "group-data-[way=main]/way:items-baseline" : ""}`}>
      <div>
        <div className={`h-[210px] overflow-hidden rounded-[18px] md:h-[200px] ${none ? OFF : ""}`} style={{ background: TOPICS[picture].sky }}><LessonArt topic={picture} /></div>
        <h3 className="mt-3 text-2xl font-bold">{title}</h3>
      </div>
      <div>
        <ol className={`gap-x-8 lg:columns-2 ${none ? OFF : ""}`}>
          {lessons.map(({ slug, title: name, question, minutes }, i) => (
            <li key={slug} className={`break-inside-avoid ${onMainRoad(slug) ? "" : OFF}`}>
              <Link href={`/lessons/${slug}`} prefetch={false} className="group -mx-2 flex items-center gap-3.5 rounded-xl px-2 py-2 hover:bg-white/10">
                <StopMark slug={slug} place={first + i} />
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold leading-tight">{name}</span>
                  <span className="block text-base leading-snug text-muted">{question}</span>
                  <DeeperNote slug={slug} />
                </span>
                <span className="shrink-0 text-[15px] tabular-nums text-muted">{minutes} min</span>
              </Link>
            </li>
          ))}
        </ol>
        {beside.length > 0 && (
          <p className="mt-2 hidden text-base text-muted group-data-[way=main]/way:block">
            Beside the road:{" "}
            {beside.map(({ slug, title: name }, i) => (
              <span key={slug}>{i > 0 && ", "}<Link href={`/lessons/${slug}`} prefetch={false} className="font-semibold text-ink underline underline-offset-2">{name}</Link><DoneTick slug={slug} /></span>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}

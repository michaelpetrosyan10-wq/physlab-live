import Link from "next/link";
import type { ReactNode } from "react";
import { buttonClass } from "@/components/ui/controls";
import { TOPICS, type Topic } from "@/lib/art/lessons/topics";
import { LESSONS, type Lesson } from "@/lib/lessons";
import { withDrawings } from "@/lib/sketch/lesson";
import { onMainRoad } from "@/lib/study/path";
import { planFor, type Plan } from "@/lib/study/plan";
import { LessonArt } from "./lesson-art";
import { LessonScreen } from "./lesson-screen";

interface Props {
  lesson: Lesson;
  topic: Topic;
  part: string;
  /** The lesson's number within its part. */
  place: number;
  /** Shown after the last step, such as the way to the next lesson. */
  children: ReactNode;
}

/**
 * A lesson with what a teacher prepares around it. The plan looks at the whole
 * course, so it is made here, on the server: the browser gets this lesson only,
 * and its sketches as finished drawings.
 */
export function LessonView(props: Props) {
  const plan = planFor(props.lesson, LESSONS);
  const isEnd = props.lesson.slug === LESSONS.findLast(({ slug }) => onMainRoad(slug))?.slug;
  return <LessonScreen {...props} {...withDrawings(props.lesson)} plan={plan} onRoad={plan.roadNext ? <NextOnRoad {...plan.roadNext} /> : isEnd && <EndOfRoad />} />;
}

/** After the last lesson of the main road. The next one in the list may need others that were passed by. */
const EndOfRoad = () => (
  <div className="mt-7">
    <h3 className="text-[22px] font-bold">You have come to the end of the main road</h3>
    <p className="mt-1.5 text-lg">The lessons beside it are still there. Take them in their order, from the first one you passed by.</p>
    <Link href="/lessons" className={buttonClass("primary", "btn-large mt-5")}>See all lessons</Link>
  </div>
);

/** The next lesson of the main road, as a picture to step into. */
function NextOnRoad({ slug, title, question, topic }: NonNullable<Plan["roadNext"]>) {
  return (
    <>
      <Link href={`/lessons/${slug}`} className="group mt-7 block overflow-hidden rounded-[20px] text-white" style={{ background: TOPICS[topic].ground }}>
        <span className="block aspect-[2/1] overflow-hidden" style={{ background: TOPICS[topic].sky }}><LessonArt topic={topic} /></span>
        <span className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 px-5 pb-5 pt-3">
          <span className="min-w-0">
            <span className="block text-base">Next on the main road</span>
            <span className="block font-display text-2xl font-extrabold leading-tight">{title}</span>
            <span className="block leading-snug">{question}</span>
          </span>
          <span className={buttonClass("primary", "btn-large group-hover:bg-[var(--flare-hover)]")}>Next lesson</span>
        </span>
      </Link>
      <Link href="/lessons" className={buttonClass("secondary", "btn-large mt-4")}>All lessons</Link>
    </>
  );
}

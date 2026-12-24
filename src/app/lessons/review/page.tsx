import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { JourneyProgress } from "@/components/lessons/journey";
import { LessonArt } from "@/components/lessons/lesson-art";
import { ReviewScreen } from "@/components/lessons/review-screen";
import { Header } from "@/components/ui/header";
import { TOPICS } from "@/lib/art/lessons/topics";
import { LESSONS } from "@/lib/lessons";
import { onMainRoad } from "@/lib/study/path";

export const metadata: Metadata = {
  title: "Review",
  description: "Questions from the physics lessons you have finished, on the day they are due.",
  // It shows only what this browser remembers, so there is nothing here to find.
  robots: { index: false },
};

const STOPS = LESSONS.map(({ slug, title }) => ({ slug, title, main: onMainRoad(slug), deeper: 0 }));
const TOPIC = "swing";

/** Laid out like a lesson: a picture beside a calm column. */
export default function Review() {
  return (
    <div className="min-[740px]:grid min-[740px]:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
      <div
        className="relative grid grid-rows-[auto_76vw] overflow-hidden min-[740px]:sticky min-[740px]:top-0 min-[740px]:h-svh min-[740px]:grid-rows-[auto_1fr] max-[1100px]:min-[740px]:[&_header_a>span]:hidden max-[899px]:min-[740px]:[&_header]:px-4 max-[899px]:min-[740px]:[&_header_nav_a]:px-1.5"
        style={{ background: TOPICS[TOPIC].sky, "--art-ink": TOPICS[TOPIC].title } as CSSProperties}
      >
        <Header art nav />
        <div className="absolute inset-0"><LessonArt topic={TOPIC} first /></div>
        <div className="on-art relative z-10 px-4 pb-5 pt-[58px] min-[740px]:pt-[72px] min-[900px]:px-7">
          <h1 className="text-[30px] font-extrabold leading-[1.08] tracking-[-0.01em] min-[740px]:text-[clamp(36px,4vw,54px)]">Review</h1>
          <p className="mt-1 max-w-[82%] text-[17px] leading-snug min-[740px]:text-[19px]">What you learned comes back just before you would forget it.</p>
        </div>
      </div>
      <main data-known className="mx-auto w-full max-w-[720px] px-4 pb-20 pt-6 min-[740px]:mx-0 min-[740px]:px-[clamp(22px,4vw,60px)] min-[740px]:pt-[72px]">
        <JourneyProgress stops={STOPS}><ReviewScreen /></JourneyProgress>
      </main>
    </div>
  );
}

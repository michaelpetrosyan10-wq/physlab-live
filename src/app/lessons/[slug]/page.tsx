import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonArt } from "@/components/lessons/lesson-art";
import { LessonView } from "@/components/lessons/lesson-view";
import { buttonClass } from "@/components/ui/controls";
import { topicOf } from "@/lib/art/lessons/map";
import { TOPICS } from "@/lib/art/lessons/topics";
import { COURSE_PARTS, LESSONS, type Lesson } from "@/lib/lessons";

type Props = PageProps<"/lessons/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = () => LESSONS.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  const index = LESSONS.findIndex((lesson) => lesson.slug === slug);
  if (index < 0) notFound();
  const lesson = LESSONS[index];
  const part = COURSE_PARTS.find((p) => p.lessons.includes(lesson))!;
  return { index, lesson, part, place: part.lessons.indexOf(lesson) + 1 };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, description, slug } = (await find(params)).lesson;
  return { title: `${title}: interactive lesson`, description, alternates: { canonical: `/lessons/${slug}` } };
}

export default async function Page({ params }: Props) {
  const { index, lesson, part, place } = await find(params);
  const next = LESSONS[index + 1];
  return (
    <LessonView key={lesson.slug} lesson={lesson} topic={topicOf(lesson.slug)} part={part.title} place={place}>
      {next && <NextLesson lesson={next} />}
      <Link href="/lessons" className={buttonClass("secondary", "btn-large mt-4")}>All lessons</Link>
    </LessonView>
  );
}

/** The next lesson, as a picture to step into. */
function NextLesson({ lesson: { slug, title, question } }: { lesson: Lesson }) {
  const topic = topicOf(slug);
  return (
    <Link href={`/lessons/${slug}`} className="group mt-7 block overflow-hidden rounded-[20px] text-white" style={{ background: TOPICS[topic].ground }}>
      <span className="block aspect-[2/1] overflow-hidden" style={{ background: TOPICS[topic].sky }}><LessonArt topic={topic} /></span>
      <span className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 px-5 pb-5 pt-3">
        <span className="min-w-0">
          <span className="block font-display text-2xl font-extrabold leading-tight">{title}</span>
          <span className="block leading-snug">{question}</span>
        </span>
        <span className={buttonClass("primary", "btn-large group-hover:bg-[var(--flare-hover)]")}>Next lesson</span>
      </span>
    </Link>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonView } from "@/components/lessons/lesson-view";
import { buttonClass } from "@/components/ui/controls";
import { Header } from "@/components/ui/header";
import { COURSE_PARTS, LESSONS } from "@/lib/lessons";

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
    <div className="flex min-h-dvh flex-col">
      <Header nav />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-24 pt-8">
        <p className="text-sm text-muted">{part.title}, lesson {place}, about {lesson.minutes} minutes</p>
        <h1 className="mt-1 text-balance text-4xl font-semibold tracking-tight">{lesson.title}</h1>
        <p className="mb-2 mt-2 text-lg text-muted">{lesson.question}</p>
        <LessonView key={lesson.slug} lesson={lesson}>
          <div className="mt-8 flex flex-wrap gap-2">
            {next && <Link href={`/lessons/${next.slug}`} className={buttonClass("primary", "min-h-12 text-base")}>Next: {next.title}</Link>}
            <Link href="/lessons" className={buttonClass("secondary", "min-h-12 text-base")}>All lessons</Link>
          </div>
        </LessonView>
      </main>
    </div>
  );
}

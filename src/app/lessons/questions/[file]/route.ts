import { LESSONS } from "@/lib/lessons";
import { spareQuestions, type SpareFile } from "@/lib/study/questions";

/**
 * The questions of one lesson that make sense on another day: a few thousand
 * bytes, fetched one lesson at a time by warm-ups and reviews.
 */
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => LESSONS.map(({ slug }) => ({ file: `${slug}.json` }));

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const lesson = LESSONS.find(({ slug }) => `${slug}.json` === file);
  if (!lesson) return new Response("Not found", { status: 404 });
  return Response.json({ title: lesson.title, questions: spareQuestions(lesson) } satisfies SpareFile, {
    headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=604800" },
  });
}

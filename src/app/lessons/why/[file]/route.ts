import { loadCoach } from "@/lib/coach";
import { LESSONS } from "@/lib/lessons";
import { askedFile } from "@/lib/study/coach-file";

/** All questions of one lesson, fetched when someone looks back at an answer. Written when the site is built. */
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => LESSONS.map(({ slug }) => ({ file: `${slug}.json` }));

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const lesson = LESSONS.find(({ slug }) => `${slug}.json` === file);
  if (!lesson) return new Response("Not found", { status: 404 });
  return Response.json(askedFile(lesson, await loadCoach(lesson.slug), LESSONS), {
    headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=604800" },
  });
}

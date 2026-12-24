import { hasCoach, loadCoach } from "@/lib/coach";
import { LESSONS } from "@/lib/lessons";
import { sayFile } from "@/lib/practice/says";

/** The friend's questions about one lesson: a few thousand bytes instead of its whole coach. */
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => LESSONS.filter(({ slug }) => hasCoach(slug)).map(({ slug }) => ({ file: `${slug}.json` }));

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const slug = (await params).file.replace(/\.json$/, "");
  const lesson = LESSONS.find((l) => l.slug === slug), coach = await loadCoach(slug);
  if (!lesson || !coach) return new Response("Not found", { status: 404 });
  return Response.json(sayFile(lesson, coach), { headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=604800" } });
}

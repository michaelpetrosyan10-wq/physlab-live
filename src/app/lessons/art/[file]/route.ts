import { LESSON_ART } from "@/lib/art/lessons/art";
import type { Topic } from "@/lib/art/lessons/topics";

/** The lesson pictures, drawn when the site is built and served as plain files. */
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(LESSON_ART).map((topic) => ({ file: `${topic}.svg` }));

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const draw = LESSON_ART[file.replace(/\.svg$/, "") as Topic];
  if (!draw) return new Response("Not found", { status: 404 });
  return new Response(draw(), {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=3600, stale-while-revalidate=604800" },
  });
}

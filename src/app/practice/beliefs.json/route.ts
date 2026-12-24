import { loadCoach } from "@/lib/coach";
import { LESSONS } from "@/lib/lessons";
import type { Belief } from "@/lib/practice/beliefs";
import { STATEMENTS } from "@/lib/practice/beliefs-data";

/** All statements with their demonstrations, put together when the site is built. The browser never loads a whole coach for one of them. */
export const dynamic = "force-static";

export async function GET() {
  const all = await Promise.all(STATEMENTS.map(async ({ mistake, why, ...s }): Promise<Belief[]> => {
    const title = LESSONS.find(({ slug }) => slug === s.lesson)?.title;
    const shown = why ?? (await loadCoach(s.lesson))?.mistakes.find(({ id }) => id === mistake)?.why;
    return title && shown ? [{ ...s, title, why: shown }] : [];
  }));
  return Response.json(all.flat(), { headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=604800" } });
}

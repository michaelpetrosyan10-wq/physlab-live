import { CLASSROOM_ART, type ClassroomArt } from "@/lib/art/classroom/pictures";

/** The classroom pictures, drawn when the site is built and served as plain files. */
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(CLASSROOM_ART).map((name) => ({ file: `${name}.svg` }));

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const draw = CLASSROOM_ART[file.replace(/\.svg$/, "") as ClassroomArt];
  if (!draw) return new Response("Not found", { status: 404 });
  return new Response(draw(), {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=3600, stale-while-revalidate=604800" },
  });
}

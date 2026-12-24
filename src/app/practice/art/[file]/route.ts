import { ROOM_ART } from "@/lib/practice/art";
import type { RoomId } from "@/lib/practice/rooms";

/** The pictures of the practice room, drawn when the site is built and served as plain files. */
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(ROOM_ART).map((room) => ({ file: `${room}.svg` }));

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const draw = ROOM_ART[file.replace(/\.svg$/, "") as RoomId];
  if (!draw) return new Response("Not found", { status: 404 });
  return new Response(draw(), {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=3600, stale-while-revalidate=604800" },
  });
}

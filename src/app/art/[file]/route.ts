import { PICTURES } from "@/lib/art/pictures";
import { WORLD_ART } from "@/lib/worlds/art";

/** Every picture on the site, drawn when it is built and served as plain files. */
const FILES = new Map<string, () => string>(Object.entries(PICTURES));
for (const [id, { tile, scenery }] of Object.entries(WORLD_ART)) {
  FILES.set(`tile-${id}`, tile);
  for (const [variant, draw] of Object.entries(scenery)) FILES.set(`scene-${id}-${variant}`, draw);
}

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => [...FILES.keys()].map((name) => ({ file: `${name}.svg` }));

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const draw = FILES.get(file.replace(/\.svg$/, ""));
  if (!draw) return new Response("Not found", { status: 404 });
  return new Response(draw(), {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=3600, stale-while-revalidate=604800" },
  });
}

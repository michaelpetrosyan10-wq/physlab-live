import type { MetadataRoute } from "next";
import { LESSONS } from "@/lib/lessons";
import { SIMULATIONS } from "@/lib/simulations";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/teacher", "/lessons", ...LESSONS.map(({ slug }) => `/lessons/${slug}`), ...SIMULATIONS.map(({ slug }) => `/simulations/${slug}`)];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}

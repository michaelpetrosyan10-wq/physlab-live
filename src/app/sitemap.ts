import type { MetadataRoute } from "next";
import { SIMULATIONS } from "@/lib/simulations";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/sandbox", "/teacher", ...SIMULATIONS.map(({ slug }) => `/simulations/${slug}`)];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}

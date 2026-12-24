"use client";

import type { ModuleId } from "@/lib/lab/types";

/** A picture from /art, by file name without ".svg". See src/app/art. */
export type ArtName = `tile-${ModuleId}` | `scene-${ModuleId}-${string}` | "hero" | "peaks" | "classroom";

export const artUrl = (name: ArtName): string => `/art/${name}.svg`;

interface Props {
  name: ArtName;
  /** For the picture at the top of a page. Others load as they scroll near. */
  first?: boolean;
  className?: string;
}

/**
 * Decorative artwork. It fills its box and is cropped at the top and sides, so
 * give the box a size. Loaded as an image file, so it adds nothing to the page
 * or to its scripts, and the browser paints it only once.
 *
 * A client component on purpose. From a server component React would preload the
 * main pictures of every page that is linked, and the 404 page's everywhere.
 */
export function Art({ name, first = false, className = "" }: Props) {
  return (
    // next/image cannot improve an SVG, and would ship a script to try.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={artUrl(name)}
      alt=""
      draggable={false}
      decoding="async"
      loading={first ? "eager" : "lazy"}
      fetchPriority={first ? "high" : undefined}
      className={`block size-full max-w-none ${className}`}
    />
  );
}

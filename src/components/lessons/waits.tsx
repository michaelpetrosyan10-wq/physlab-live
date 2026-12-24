"use client";

import { useSyncExternalStore } from "react";
import { waitScript } from "./progress";

const never = () => () => {};

/**
 * The page is sent the same to everybody, and what this browser remembers comes
 * a moment later, on a slow phone after seconds. Whoever has been here before
 * should not read "Start with lesson 1" until then: parts marked `data-known`
 * stay invisible for that long.
 */
export function Waits({ slug }: { slug?: string }) {
  const sent = useSyncExternalStore(never, () => false, () => true);
  return sent && <><style>{"[data-waits] [data-known]{visibility:hidden}"}</style><script dangerouslySetInnerHTML={{ __html: waitScript(slug) }} /></>;
}

"use client";

import { useSyncExternalStore } from "react";

/** From this width the picture stands beside the text, as in a lesson. */
const WIDE = "(min-width: 740px)";
const subscribe = (changed: () => void) => {
  const query = matchMedia(WIDE);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
};
export const useWide = () => useSyncExternalStore(subscribe, () => matchMedia(WIDE).matches, () => false);

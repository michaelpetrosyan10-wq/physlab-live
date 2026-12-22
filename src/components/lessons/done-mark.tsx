"use client";

import { Check } from "lucide-react";
import { useSyncExternalStore } from "react";
import { DONE_KEY } from "./lesson-view";

const subscribe = () => () => {};
const read = () => {
  try {
    return localStorage.getItem(DONE_KEY) ?? "";
  } catch {
    return "";
  }
};

/** Shows which lessons this browser has finished. */
export function DoneMark({ slug }: { slug: string }) {
  const done = useSyncExternalStore(subscribe, read, () => "").includes(`"${slug}"`);
  return done ? <span className="flex items-center gap-1 text-sm font-medium text-accent"><Check className="size-4" aria-hidden />Done</span> : null;
}

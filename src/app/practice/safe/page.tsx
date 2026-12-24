import type { Metadata } from "next";
import { Room } from "@/components/practice/frame";
import { KeepSafe } from "@/components/practice/safe";
import { LESSONS } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Keep my progress safe",
  description: "Save what you have done in the physics lessons to a file, and load it on another device.",
  // It shows only what this browser remembers, so there is nothing here to find.
  robots: { index: false },
};

export default function Page() {
  return <Room room="safe"><KeepSafe course={LESSONS.map(({ slug }) => slug)} /></Room>;
}

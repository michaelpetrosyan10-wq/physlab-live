import type { Metadata } from "next";
import { Suspense } from "react";
import { Room } from "@/components/practice/frame";
import { Problems } from "@/components/practice/problems";
import { courseParts } from "@/lib/practice/course";

export const metadata: Metadata = {
  title: "Endless physics problems",
  description: "New physics problems as often as you like, with every answer explained. Choose a lesson or a part of the course.",
  alternates: { canonical: "/practice/problems" },
};

export default function Page() {
  return (
    <Room room="problems">
      <Suspense><Problems parts={courseParts()} /></Suspense>
    </Room>
  );
}

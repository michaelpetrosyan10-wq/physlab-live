import type { Metadata } from "next";
import { Suspense } from "react";
import { WorksheetPage } from "@/components/practice/worksheet-page";
import { courseParts } from "@/lib/practice/course";

export const metadata: Metadata = {
  title: "Print a physics worksheet",
  description: "A clean page of new physics problems from the lessons you choose, with room to work and the answers with short solutions on a page of their own.",
  alternates: { canonical: "/practice/worksheet" },
};

export default function Page() {
  return <Suspense><WorksheetPage parts={courseParts()} /></Suspense>;
}

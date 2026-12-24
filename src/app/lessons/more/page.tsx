import type { Metadata } from "next";
import { CoachPage } from "@/components/coach/page-room";

export const metadata: Metadata = {
  title: "New problems",
  description: "New physics problems on one idea, from easy to hard, with a reason for every answer.",
  // Its address belongs to one learner's answer, so there is nothing here to find.
  robots: { index: false },
};

export default function More() {
  return <CoachPage />;
}

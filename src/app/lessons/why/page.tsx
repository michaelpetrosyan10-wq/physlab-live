import type { Metadata } from "next";
import { CoachPage } from "@/components/coach/page-room";

export const metadata: Metadata = {
  title: "Looking back at an answer",
  description: "Why an answer was wrong, where that thinking breaks, and how to do better next time.",
  // Its address belongs to one learner's answer, so there is nothing here to find.
  robots: { index: false },
};

export default function Why() {
  return <CoachPage />;
}

import type { Metadata } from "next";
import { Room } from "@/components/practice/frame";
import { Say } from "@/components/practice/say";
import { courseParts } from "@/lib/practice/course";

export const metadata: Metadata = {
  title: "Say it simply",
  description: "Explain an idea from a physics lesson in your own words, tick what you said, and compare it with a good answer.",
  alternates: { canonical: "/practice/say" },
};

export default function Page() {
  return <Room room="say"><Say parts={courseParts()} /></Room>;
}

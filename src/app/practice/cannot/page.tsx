import type { Metadata } from "next";
import { Cannot } from "@/components/practice/cannot";
import { Room } from "@/components/practice/frame";
import { LESSONS } from "@/lib/lessons";
import { CASES } from "@/lib/practice/cannot-data";

export const metadata: Metadata = {
  title: "Which one cannot be right? Check a formula",
  description: "Four formulas for one quantity. Rule out the wrong ones by their units or by an extreme case, as physicists do before they trust anything.",
  alternates: { canonical: "/practice/cannot" },
};

const titles = Object.fromEntries(LESSONS.filter(({ slug }) => CASES.some(({ lesson }) => lesson === slug)).map(({ slug, title }) => [slug, title]));

export default function Page() {
  return <Room room="cannot"><Cannot titles={titles} /></Room>;
}

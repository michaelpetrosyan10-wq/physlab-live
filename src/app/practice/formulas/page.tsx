import type { Metadata } from "next";
import { CHAPTERS } from "@/components/lessons/chapters";
import { Formulas, type Shelf } from "@/components/practice/formulas";
import { Room } from "@/components/practice/frame";
import { COURSE_PARTS } from "@/lib/lessons";
import { COLLECTION } from "@/lib/practice/formulas";

export const metadata: Metadata = {
  title: "The formula collection: physics formulas explained",
  description: "Every physics formula worth keeping, from Newton to quantum mechanics: what each letter means, its unit, and when the formula holds. With a search box and a clean page to print.",
  alternates: { canonical: "/practice/formulas" },
};

const shelves: Shelf[] = COURSE_PARTS.map(({ title, lessons }, i) => {
  let at = 0;
  return {
    title,
    chapters: CHAPTERS[i].map((c) => ({
      title: c.title, lessons: lessons.slice(at, (at += c.lessons)).filter(({ slug }) => COLLECTION.some((f) => f.lesson === slug)).map(({ slug, title: name }) => ({ slug, title: name })),
    })),
  };
});

export default function Page() {
  return <Room room="formulas"><Formulas shelves={shelves} /></Room>;
}

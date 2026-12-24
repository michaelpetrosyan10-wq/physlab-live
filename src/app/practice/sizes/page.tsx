import type { Metadata } from "next";
import { Room } from "@/components/practice/frame";
import { Sizes } from "@/components/practice/sizes";
import { LESSONS } from "@/lib/lessons";
import { SIZES } from "@/lib/practice/sizes-data";

export const metadata: Metadata = {
  title: "How big is it? Guess the sizes of things",
  description: "Guess the power of ten of real quantities, from the mass of a grain of sand to the power of the Sun, then see an estimate that you can do in your head.",
  alternates: { canonical: "/practice/sizes" },
};

const titles = Object.fromEntries(LESSONS.filter(({ slug }) => SIZES.some(({ lesson }) => lesson === slug)).map(({ slug, title }) => [slug, title]));

export default function Page() {
  return <Room room="sizes"><Sizes titles={titles} /></Room>;
}

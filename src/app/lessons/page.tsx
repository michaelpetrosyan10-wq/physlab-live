import type { Metadata } from "next";
import Link from "next/link";
import { DoneMark } from "@/components/lessons/done-mark";
import { Header } from "@/components/ui/header";
import { COURSE_PARTS, LESSONS } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Interactive physics lessons",
  description: "Free physics lessons in plain words, with experiments to run and questions that explain every answer. Start with atoms, energy, gravity and motion.",
  alternates: { canonical: "/lessons" },
};

export default function Lessons() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header nav />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-20 pt-10 sm:px-6">
        <h1 className="text-balance text-4xl font-semibold tracking-tight">Learn physics from the start</h1>
        <p className="mt-3 max-w-xl text-pretty text-lg text-muted">
          Short lessons in plain words. Read a little, try it yourself, then answer a question. {LESSONS.length} lessons, from atoms to quantum mechanics.
        </p>
        {COURSE_PARTS.map((part) => (
          <section key={part.title} className="mt-10">
            <h2 className="text-2xl font-semibold tracking-tight">{part.title}</h2>
            <p className="mt-1 text-sm text-muted">{part.lessons.length} lessons</p>
            <ol className="mt-4 divide-y divide-line rounded-xl border border-line bg-surface">
              {part.lessons.map(({ slug, title, question, minutes }, i) => (
                <li key={slug}>
                  <Link href={`/lessons/${slug}`} prefetch={false} className="group flex items-center gap-4 px-5 py-4 hover:bg-raised">
                    <span className="w-6 shrink-0 text-right tabular-nums text-muted">{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold group-hover:text-accent">{title}</span>
                      <span className="block text-sm text-muted">{question}</span>
                    </span>
                    <DoneMark slug={slug} />
                    <span className="shrink-0 text-sm tabular-nums text-muted">{minutes} min</span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
        <p className="mt-6 text-sm text-muted">
          The order of topics follows{" "}
          <a href="https://www.feynmanlectures.caltech.edu" className="text-accent hover:underline">The Feynman Lectures on Physics</a>,
          which is free to read online. These lessons are original and are not affiliated with it.
        </p>
      </main>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { JoinForm } from "@/components/home/join-form";
import { Preview } from "@/components/home/preview";
import { buttonClass } from "@/components/ui/controls";
import { Header } from "@/components/ui/header";
import { MODULES } from "@/lib/lab/modules";
import { SIMULATIONS } from "@/lib/simulations";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Tells search engines to show the site by name instead of by address. */
const SITE_NAME = JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: "PhysLab Live", url: `${SITE_URL}/` });

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: SITE_NAME }} />
      <Header nav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 sm:px-6">
        <div className="grid items-end gap-x-14 gap-y-8 py-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:py-14">
          <div>
            <h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Physics you can play with
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-lg text-muted">
              Pick a question, move a slider and see what happens. {SIMULATIONS.length} experiments covering a first
              year of physics. Free, with no accounts.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link href="/lessons" className={buttonClass("primary", "min-h-12 text-base")}>Start learning</Link>
              <Link href="#experiments" className={buttonClass("secondary", "min-h-12 text-base")}>Browse experiments</Link>
            </div>
          </div>
          <div className="rounded-xl border border-line bg-surface p-5">
            <JoinForm />
            <p className="mt-4 border-t border-line pt-3 text-sm text-muted">
              Teaching a class?{" "}
              <Link href="/teacher" className="font-medium text-accent hover:underline">Start a room</Link>
            </p>
          </div>
        </div>

        <section aria-labelledby="experiments">
          <h2 id="experiments" className="sr-only">Experiments</h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SIMULATIONS.map(({ slug, module }) => (
              <li key={slug}>
                <Link
                  href={`/simulations/${slug}`}
                  className="group block h-full overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-accent"
                >
                  <Preview module={module} />
                  <div className="border-t border-line p-4">
                    <p className="text-sm text-muted">{MODULES[module].topic}</p>
                    <h3 className="mt-0.5 text-lg font-semibold leading-snug group-hover:text-accent">{MODULES[module].question}</h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 rounded-xl border border-line bg-surface p-6 sm:p-8" aria-labelledby="teachers">
          <h2 id="teachers" className="text-2xl font-semibold tracking-tight">For teachers</h2>
          <p className="mt-2 max-w-2xl text-pretty text-muted">
            Put a 6-digit code on the board and every student gets the same experiment. They lock in a prediction before
            they can run it, and their answers and percent errors appear on your screen as they finish.
          </p>
          <Link href="/teacher" className={buttonClass("primary", "mt-5 min-h-12 text-base")}>Start a room</Link>
        </section>
      </main>
    </div>
  );
}

import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { JoinForm } from "@/components/home/join-form";
import { LaunchDemo } from "@/components/home/launch-demo";
import { buttonClass } from "@/components/ui/controls";
import { Header } from "@/components/ui/header";
import { MODULES } from "@/lib/lab/modules";
import { SIMULATIONS } from "@/lib/simulations";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div>
            <h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Physics labs your whole class can run
            </h1>
            <p className="mt-4 text-pretty text-lg text-muted">
              Students predict a result, run the experiment and see how close they came. No accounts, no installs.
            </p>
            <div className="mt-8"><JoinForm /></div>
            <div className="mt-6 grid gap-2 border-t border-line pt-6 sm:grid-cols-2">
              <Link href="/sandbox" className={buttonClass("secondary", "min-h-12 text-base")}>
                Launch sandbox (solo)
              </Link>
              <Link href="/teacher" className={buttonClass("secondary", "min-h-12 text-base")}>
                Teacher host
              </Link>
            </div>
          </div>
          <LaunchDemo />
        </div>

        <section className="mt-16 border-t border-line pt-8" aria-labelledby="experiments">
          <h2 id="experiments" className="text-xl font-semibold tracking-tight">Three experiments for AP and honors physics</h2>
          <ul className="mt-5 grid gap-x-8 gap-y-6 md:grid-cols-3">
            {SIMULATIONS.map(({ slug, module, heading }) => (
              <li key={slug}>
                <h3 className="font-medium">
                  <Link href={`/simulations/${slug}`} className="text-accent hover:underline">{heading}</Link>
                </h3>
                <p className="mt-1 text-muted">{MODULES[module].summary}</p>
              </li>
            ))}
          </ul>
          <Link href="/sandbox" className="mt-6 inline-flex min-h-10 items-center gap-1.5 font-medium text-accent hover:underline">
            Try them in the sandbox <ArrowRight className="size-4" aria-hidden />
          </Link>
        </section>
      </main>
    </div>
  );
}

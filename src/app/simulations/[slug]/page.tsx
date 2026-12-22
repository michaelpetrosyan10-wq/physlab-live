import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES } from "@/components/simulations/articles";
import { EmbeddedLab } from "@/components/simulations/embedded-lab";
import { buttonClass } from "@/components/ui/controls";
import { Header } from "@/components/ui/header";
import { SIMULATIONS } from "@/lib/simulations";

type Props = PageProps<"/simulations/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = () => SIMULATIONS.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return SIMULATIONS.find((page) => page.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, title, description } = await find(params);
  return {
    title,
    description,
    alternates: { canonical: `/simulations/${slug}` },
    openGraph: { title, description, siteName: "PhysLab Live", type: "website" },
  };
}

export default async function Page({ params }: Props) {
  const page = await find(params);
  const Article = ARTICLES[page.module];
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:py-12">
        <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{page.heading}</h1>
        <p className="mt-3 max-w-2xl text-pretty text-lg text-muted">
          Change the settings, press Run and watch what happens. Free, with nothing to install and no account.
        </p>
        <div className="mt-6"><EmbeddedLab module={page.module} /></div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href={`/sandbox?module=${page.module}`} className={buttonClass("primary")}>Open with graphs and data export</Link>
          <Link href="/teacher" className={buttonClass()}>Run it with a class</Link>
        </div>
        <article className="max-w-2xl"><Article /></article>
        <nav aria-label="More simulations" className="mt-12 border-t border-line pt-6">
          <h2 className="font-semibold">More simulations</h2>
          <ul className="mt-2">
            {SIMULATIONS.filter((other) => other !== page).map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/simulations/${other.slug}`}
                  className="inline-flex min-h-10 items-center gap-1.5 font-medium text-accent hover:underline"
                >
                  {other.heading} <ArrowRight className="size-4" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
    </div>
  );
}

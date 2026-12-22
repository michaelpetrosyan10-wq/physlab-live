import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Playground } from "@/components/lab/playground";
import { ARTICLES } from "@/components/simulations/articles";
import { buttonClass } from "@/components/ui/controls";
import { MODULES } from "@/lib/lab/modules";
import { SIMULATIONS } from "@/lib/simulations";

type Props = PageProps<"/simulations/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = () => SIMULATIONS.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  const index = SIMULATIONS.findIndex((page) => page.slug === slug);
  if (index < 0) notFound();
  return { page: SIMULATIONS[index], next: SIMULATIONS[(index + 1) % SIMULATIONS.length] };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, title, description } = (await find(params)).page;
  return {
    title,
    description,
    alternates: { canonical: `/simulations/${slug}` },
    openGraph: { title, description, siteName: "PhysLab Live", type: "website" },
  };
}

export default async function Page({ params }: Props) {
  const { page, next } = await find(params);
  const def = MODULES[page.module];
  const Article = ARTICLES[page.module];
  return (
    <Playground key={page.slug} module={page.module}>
      <article className="mt-10 max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight">What is going on</h2>
        <div className="mt-3 space-y-3 text-pretty text-[17px]">
          {def.explain.map((text) => <p key={text}>{text}</p>)}
        </div>
        {Article && <Article />}
      </article>
      <nav aria-label="Next" className="mt-10 flex flex-wrap gap-2 border-t border-line pt-6">
        <Link href={`/simulations/${next.slug}`} className={buttonClass("primary")}>
          Next: {MODULES[next.module].title}
        </Link>
        <Link href={`/teacher?module=${page.module}`} className={buttonClass()}>Use this with a class</Link>
      </nav>
    </Playground>
  );
}

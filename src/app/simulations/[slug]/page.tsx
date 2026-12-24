import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Playground } from "@/components/lab/playground";
import { ARTICLES, Section } from "@/components/simulations/articles";
import { Art } from "@/components/ui/art";
import { buttonClass } from "@/components/ui/controls";
import { Footer } from "@/components/ui/footer";
import { MODULES } from "@/lib/lab/modules";
import { SIMULATIONS } from "@/lib/simulations";
import { paletteOf } from "@/lib/worlds/looks";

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
  const nextDef = MODULES[next.module];
  return (
    <Playground key={page.slug} module={page.module}>
      <article className={`wrap pb-6 pt-14 max-md:pt-10 ${Article ? "gap-x-[72px] md:columns-2" : ""}`}>
        <Section title="What is going on" wide={!Article}>
          {def.explain.map((text) => <p key={text}>{text}</p>)}
        </Section>
        {Article && <Article />}
      </article>
      <nav aria-label="Next" className="on-scene grid md:min-h-[260px] md:grid-cols-2" style={{ background: paletteOf(next.module).ground }}>
        <div className="self-center px-4 py-8 md:py-9 md:pl-[max(28px,calc((100vw-1310px)/2))] md:pr-7">
          <p>Next: {nextDef.title}</p>
          <h2 className="mb-5 mt-1 text-[34px] font-extrabold md:text-[38px]">{nextDef.question}</h2>
          <div className="flex flex-wrap gap-2.5">
            <Link href={`/simulations/${next.slug}`} className={buttonClass("primary", "btn-large")}>Go there</Link>
            <Link href={`/teacher?module=${page.module}`} className={buttonClass("secondary", "btn-large")}>Use this with a class</Link>
          </div>
        </div>
        <div className="h-[220px] md:h-auto"><Art name={`tile-${next.module}`} /></div>
      </nav>
      <Footer wide />
    </Playground>
  );
}

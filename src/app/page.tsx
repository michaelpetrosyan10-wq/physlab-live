import type { Metadata } from "next";
import Link from "next/link";
import { HeroShot } from "@/components/home/hero-shot";
import { JoinForm } from "@/components/home/join-form";
import { Tile, type TileShape } from "@/components/home/tile";
import { Art } from "@/components/ui/art";
import { buttonClass } from "@/components/ui/controls";
import { Footer } from "@/components/ui/footer";
import { Header } from "@/components/ui/header";
import type { ModuleId } from "@/lib/lab/types";
import { COURSE_PARTS, LESSONS } from "@/lib/lessons";
import { pageFor, SIMULATIONS } from "@/lib/simulations";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Tells search engines to show the site by name instead of by address. */
const SITE_NAME = JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: "PhysLab Live", url: `${SITE_URL}/` });

/** The mosaic, in reading order. On wide screens two tiles are pinned to a column so it closes without gaps. */
const TILES: [ModuleId, TileShape, className?: string][] = [
  ["projectile", "big"], ["motion", "wide"], ["circular", "small"], ["incline", "small"],
  ["pendulum", "tall"], ["oscillator", "small"], ["collision", "small", "md:col-start-2"], ["orbit", "big", "md:col-start-3"],
  ["waves", "wide"], ["circuit", "wide"], ["refraction", "wide"], ["lens", "wide"],
];

/** A few lessons to try from each part of the course, by address. */
const SAMPLES = [["atoms", "gravity", "scattering"], ["atmosphere", "induction", "ferromagnetism"], ["the-only-mystery", "semiconductors"]];

const HEADING = "text-4xl font-extrabold";
const COLUMN = "wrap [--wrap:1240px]";

export default function Home() {
  return (
    <div className="bg-night text-white [--focus:#ffffff]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: SITE_NAME }} />
      <div className="on-art relative h-[700px] overflow-hidden bg-[#0D4350] md:h-[clamp(640px,min(100svh,51.3vw),1000px)] [&_.hero-art]:absolute [&_.hero-art]:inset-0 [&_.hero-art]:h-[calc(100%+1px)] [&_.hero-art]:w-full max-md:[&_.hero-art]:left-[-470px] max-md:[&_.hero-art]:w-[1300px]">
        <Art name="hero" first className="hero-art" />
        <HeroShot />
        <Header art nav />
        <div className="absolute inset-x-4 top-[78px] max-w-[620px] md:left-[max(28px,calc(50%-620px))] md:right-auto md:top-[104px]">
          <h1 className="text-[clamp(46px,6.3vw,84px)] font-extrabold leading-[0.96] tracking-[-0.015em] max-md:text-[50px]">
            Physics you can play with
          </h1>
          <p className="mt-3.5 max-w-[26em] text-lg leading-[1.45] md:mt-[18px] md:text-xl">
            Pick a question, move a slider and see what happens. <span className="inline-block">Free, with no accounts.</span>
          </p>
          <div className="mt-[18px] flex gap-2.5 md:mt-6 md:gap-3">
            <Link href="/lessons" className={buttonClass("primary", "btn-large max-md:px-[15px] max-md:text-[16.5px]")}>Start learning</Link>
            <Link href="#experiments" className={buttonClass("white", "btn-large max-md:px-[15px] max-md:text-[16.5px]")}>Browse experiments</Link>
          </div>
        </div>
      </div>

      <main>
        <section
          aria-label="Join a classroom"
          className={`${COLUMN} relative z-10 -mt-10 flex flex-wrap items-center gap-x-6 gap-y-1.5 rounded-[20px] bg-surface p-[18px] text-ink [--focus:var(--accent)] md:-mt-[52px] md:py-4 md:pl-7 md:pr-4`}
        >
          <JoinForm />
          <p className="text-base text-muted md:pr-3">
            Teaching a class?{" "}
            <Link href="/teacher" className="inline-flex min-h-11 items-center font-bold text-accent underline underline-offset-2">Start a room</Link>
          </p>
        </section>

        <section aria-labelledby="experiments" className={COLUMN}>
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1.5 pb-[18px] pt-11 md:pb-[22px] md:pt-14">
            <h2 id="experiments" className={`${HEADING} scroll-mt-6 md:text-[42px]`}>Pick a question</h2>
            <p className="text-lg text-[#c6dad8]">{SIMULATIONS.length} experiments covering a first year of physics.</p>
          </div>
          <ul className="grid grid-cols-2 gap-3 [grid-auto-rows:222px] md:grid-flow-dense md:grid-cols-4 md:gap-4 md:[grid-auto-rows:304px]">
            {TILES.map(([module, shape, className]) => (
              <Tile key={module} page={pageFor(module)} shape={shape} full={module === "orbit"} className={className} />
            ))}
          </ul>
        </section>

        <section aria-labelledby="lessons" className="mt-[72px]">
          <div className="bg-gold text-plate [--focus:#10282d]">
            <div className={`${COLUMN} flex flex-wrap items-end justify-between gap-x-8 gap-y-5 pt-11 md:pt-16`}>
              <div>
                <h2 id="lessons" className={`${HEADING} md:text-[52px]`}>Learn physics from the start</h2>
                <p className="mt-3 max-w-[31em] text-[19px]">
                  Lessons in plain words. Read a little, try it yourself, then answer a question. {LESSONS.length} lessons, from
                  atoms to quantum mechanics.
                </p>
              </div>
              <Link href={`/lessons/${LESSONS[0].slug}`} className={buttonClass("dark", "btn-large max-md:w-full")}>Start with lesson 1</Link>
            </div>
            <div className="mt-2 aspect-[1240/330]"><Art name="peaks" /></div>
          </div>
          <div className={`${COLUMN} grid gap-x-10 gap-y-8 pb-2 pt-[18px] md:grid-cols-[42fr_35fr_25fr]`}>
            {COURSE_PARTS.map(({ title, lessons }, i) => (
              <div key={title}>
                <h3 className="text-[25px] font-bold">{title}</h3>
                <p className="text-[#c6dad8]">{lessons.length} lessons</p>
                <ul className="mt-3.5">
                  {lessons.filter(({ slug }) => SAMPLES[i].includes(slug)).map(({ slug, title: name, question }) => (
                    <li key={slug}>
                      <Link href={`/lessons/${slug}`} prefetch={false} className="group block border-t border-[#2d555d] py-2.5">
                        <span className="block font-bold group-hover:underline">{name}</span>
                        <span className="block text-base text-[#c6dad8]">{question}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="teachers" className="mt-[72px] grid overflow-hidden bg-[#1f6b62] min-[1180px]:min-h-[max(480px,35vw)] min-[1180px]:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div className="self-center px-4 pb-8 pt-11 md:px-7 md:pt-14 min-[1180px]:py-12 min-[1180px]:pl-[max(28px,calc((100vw-1240px)/2))] xl:pr-14">
            <h2 id="teachers" className={`${HEADING} md:text-5xl`}>For teachers</h2>
            <p className="mb-6 mt-4 max-w-[38em] text-[19px]">
              Put a 6-digit code on the board and every student gets the same experiment. They lock in a prediction before they can
              run it, and their answers and percent errors appear on your screen as they finish.
            </p>
            <Link href="/teacher" className={buttonClass("primary", "btn-large")}>Start a room</Link>
          </div>
          <Blackboard />
        </section>
      </main>
      <Footer />
    </div>
  );
}

/** The class picture, with the writing on the board set in the site's own type. */
function Blackboard() {
  return (
    <div className="relative max-md:h-[290px] md:max-[1179px]:aspect-[700/440]" aria-hidden>
      <div className="absolute inset-0"><Art name="classroom" /></div>
      <svg viewBox="0 0 700 460" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full font-display" textAnchor="middle">
        <text x="418" y="104" fontWeight="600" fontSize="26" fill="#CFE7DC">physlab-live.com</text>
        <text x="418" y="190" fontWeight="800" fontSize="86" letterSpacing="7" fill="#fff">482 913</text>
      </svg>
    </div>
  );
}

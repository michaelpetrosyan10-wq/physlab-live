"use client";

import { Printer, Search } from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useId, useState } from "react";
import { Equation } from "@/components/lessons/equation-view";
import { MathText } from "@/components/lessons/math-text";
import { Button } from "@/components/ui/controls";
import { COLLECTION, matches, type Formula } from "@/lib/practice/formulas";
import { LINK } from "./link";
import "./paper.css";

export interface Shelf { title: string; chapters: { title: string; lessons: { slug: string; title: string }[] }[] }

/** Every formula on one page, by part of the course, with a search box and a clean way to print. */
export function Formulas({ shelves }: { shelves: Shelf[] }) {
  const id = useId();
  const [typed, setTyped] = useState("");
  const [part, setPart] = useState(0);
  const wanted = useDeferredValue(typed);
  const found = shelves.map((shelf, i) => ({
    ...shelf,
    chapters: part && part !== i + 1 ? [] : shelf.chapters.map((c) => ({ ...c, lessons: c.lessons.map((l) => ({ ...l, formulas: COLLECTION.filter((f) => f.lesson === l.slug && matches(f, l.title, wanted)) })).filter((l) => l.formulas.length > 0) })).filter((c) => c.lessons.length > 0),
  }));
  const count = found.flatMap((s) => s.chapters.flatMap((c) => c.lessons.flatMap((l) => l.formulas))).length;
  return (
    <>
      <div className="no-print top-0 z-10 -mx-4 min-[740px]:sticky bg-page px-4 pb-3 pt-3 min-[740px]:-mx-7 min-[740px]:px-7">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[180px] flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
            <input id={id} type="search" value={typed} onChange={(e) => setTyped(e.target.value)} aria-label="Search the formulas" placeholder="pressure, spring, F = m a" autoComplete="off" className="field h-[52px] w-full !pl-11 text-lg" />
          </div>
          <Button className="btn-large" onClick={() => window.print()} disabled={count === 0}><Printer className="size-5" aria-hidden />Print</Button>
        </div>
        <div role="group" aria-label="Part of the course" className="mt-2.5 flex flex-wrap gap-2">
          {["All parts", ...shelves.map((s) => s.title)].map((title, i) => <Button key={title} aria-pressed={part === i} onClick={() => setPart(i)} className="!min-h-10 !px-3 text-[15px]">{title}</Button>)}
        </div>
        <p role="status" className="mt-2 text-base text-muted">{count === 0 ? "Nothing found. Try one word, such as heat, or a letter with its sign, such as λ or m v." : `${count} ${count === 1 ? "formula" : "formulas"}. Print gives you what you see here.`}</p>
      </div>
      <article aria-label="Formulas" className="formulas mt-2 print:mt-0">
        <p className="hidden text-[8pt] print:block">Formulas from the lessons of PhysLab Live, physlab-live.com{wanted.trim() && `. Searched for: ${wanted.trim()}`}</p>
        {found.filter((s) => s.chapters.length > 0).map((shelf) => (
          <section key={shelf.title} aria-label={shelf.title}>
            <h2 className="mt-7 text-[32px] font-extrabold print:mt-[4mm] print:text-[17pt]">{shelf.title}</h2>
            {shelf.chapters.map((c) => (
              <section key={c.title} aria-label={c.title}>
                <h3 className="mt-6 border-b-2 border-ink pb-1.5 text-[22px] font-bold print:mt-[3mm] print:text-[12pt]">{c.title}</h3>
                <ul className="print:columns-2 print:gap-[9mm]">
                  {c.lessons.flatMap((l) => l.formulas.map((f) => <Card key={l.slug + f.formula} f={f} slug={l.slug} title={l.title} />))}
                </ul>
              </section>
            ))}
          </section>
        ))}
      </article>
    </>
  );
}

function Card({ f, slug, title }: { f: Formula; slug: string; title: string }) {
  return (
    <li className="keep border-b-2 border-line py-4 [content-visibility:auto] [contain-intrinsic-size:auto_240px] print:break-inside-avoid print:border-b print:py-[2mm] print:[content-visibility:visible]">
      <h4 className="font-display text-lg font-bold leading-tight print:text-[10pt]">{f.name}</h4>
      <div className={`mt-2 overflow-x-auto pb-1 leading-[1.5] print:mt-[0.5mm] print:overflow-visible print:pb-0 ${f.formula.length > 48 ? "text-[19px] print:text-[9.5pt]" : "text-[25px] print:text-[13pt]"}`}><Equation text={f.formula} /></div>
      <p className="mt-1.5 text-lg leading-snug print:mt-[0.5mm] print:text-[8.5pt]"><MathText>{f.says}</MathText></p>
      {f.letters.length > 0 && (
        <dl className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-base leading-snug print:mt-[0.5mm] print:gap-x-[3mm] print:gap-y-0 print:text-[8pt]">
          {f.letters.map((l) => (
            <div key={l.names.join()} className="flex gap-1.5"><dt className="shrink-0 font-bold"><Equation text={l.names.join(", ")} /></dt><dd><MathText>{l.means}</MathText>{l.unit && l.unit !== "?" && <span className="text-muted">, in {l.unit}</span>}</dd></div>
          ))}
        </dl>
      )}
      <p className="mt-2 text-[17px] leading-snug print:mt-[0.5mm] print:text-[8.5pt]"><MathText>{f.when}</MathText></p>
      <p className="mt-1.5 text-base text-muted print:hidden"><Link href={`/lessons/${slug}`} prefetch={false} className={LINK}>{title}</Link></p>
    </li>
  );
}

"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { StepSketch } from "@/lib/sketch/lesson";
import { SketchPicture, type Finger } from "./sketch";

interface Props {
  sketch: StepSketch;
  finger?: Finger;
  /** A button in the corner. */
  children?: ReactNode;
}

/**
 * The sketch on the board beside the text, as large as the board allows. The
 * text column holds its description. It hangs in the lower rows of the stage
 * without a cell of its own, so that nothing under it moves aside.
 */
export const StageSketch = ({ sketch: { drawing }, finger, children }: Props) => (
  <div className="sketch-in absolute inset-0 z-[5] col-start-1 row-start-2 row-end-4 flex flex-col items-center px-4 pb-5 min-[900px]:px-7">
    <div className="relative min-h-0 w-full flex-1" aria-hidden>
      <SketchPicture drawing={drawing} finger={finger} className="absolute inset-0 m-auto size-full max-h-[720px] max-w-[880px]" />
    </div>
    {drawing.note && <p className="mt-2 text-center text-base">{drawing.note}</p>}
    {children && <div className="mt-2 self-start">{children}</div>}
  </div>
);

/**
 * The sketch between the paragraphs, from edge to edge on a phone. `stays`
 * keeps it in sight at the top while the lines of a calculation point into it.
 */
export const TextSketch = ({ sketch: { drawing }, finger, stays = false, hides = false, children }: Props & { stays?: boolean; /** Not on wide screens. The page is sent the same to all. */ hides?: boolean }) => (
  <figure
    data-aside
    className={`sketch -mx-4 my-4 px-2 pb-1 min-[740px]:mx-0 min-[740px]:rounded-2xl ${hides ? "min-[740px]:hidden" : ""} ${stays ? "max-[739px]:[@media(min-height:600px)]:sticky top-[54px] z-[5]" : ""}`}
  >
    <SketchPicture drawing={drawing} finger={finger} className={`mx-auto block w-full max-w-[560px] ${stays ? "max-[739px]:max-h-[36svh]" : ""}`} />
    {drawing.note && <figcaption className="px-2 pb-2 text-center text-base leading-snug">{drawing.note}</figcaption>}
    {children && <div className="px-2 pb-2">{children}</div>}
  </figure>
);

/**
 * The step that is being read: the one that crosses a line a little above the
 * middle of the window. Null until one does. `ids` are the sections, in order.
 */
export function useReading(ids: readonly string[], shown: unknown): [reading: number | null, setReading: (step: number) => void] {
  const [reading, setReading] = useState<number | null>(null);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    // A short step at the end of the page cannot come up to that line. There it is the last one that is read.
    const atEnd = () => {
      if (scrollY + innerHeight < document.documentElement.scrollHeight - 4) return;
      const last = ids.findLastIndex((id) => document.getElementById(id)?.offsetHeight);
      if (last >= 0) setReading(last);
    };
    const watch = new IntersectionObserver((entries) => {
      const now = entries.findLast((entry) => entry.isIntersecting);
      if (now) setReading(ids.indexOf(now.target.id));
      atEnd();
    }, { rootMargin: "-38% 0px -61% 0px" });
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) watch.observe(section);
    }
    addEventListener("scroll", atEnd, { passive: true });
    return () => {
      watch.disconnect();
      removeEventListener("scroll", atEnd);
    };
  }, [ids, shown]);
  return [reading, setReading];
}

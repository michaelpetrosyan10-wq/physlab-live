"use client";

import { ArrowLeft } from "lucide-react";
import { use, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import type { LessonDemo } from "@/components/lessons/demo";
import { LessonArt } from "@/components/lessons/lesson-art";
import { OnStage } from "@/components/lessons/parts";
import { ThemeToggle } from "@/components/ui/header";
import { TOPICS, type Topic } from "@/lib/art/lessons/topics";
import type { Demo } from "@/lib/lessons/types";
import { backName } from "@/lib/study/coach-address";
import { sceneFor } from "@/lib/worlds/looks";
import { BackLink, InLayer } from "./way";
import { useWide } from "./wide";
import "./print.css";

/** The experiments and graphs are half of a lesson's code. They are fetched when a review has one, and again later if that failed. */
export function useDemos(wanted: boolean): Demos {
  const [demos, setDemos] = useState<Demos["demos"]>(null);
  const [round, setRound] = useState(0), [failedAt, setFailedAt] = useState(-1);
  useEffect(() => {
    if (wanted && !demos) import("@/components/lessons/demo").then(setDemos, () => setFailedAt(round));
  }, [wanted, demos, round]);
  return { demos, failed: !demos && failedAt === round, again: () => setRound(round + 1) };
}
/** Kept outside the parts, so that a demo on the stage and one in the text are the same code. */
export interface Demos {
  demos: { LessonDemo: typeof LessonDemo } | null;
  failed: boolean;
  again: () => void;
}

interface Props {
  topic: Topic;
  title: string;
  /** A line under the title, on wide screens. */
  line?: ReactNode;
  back: string;
  /** Fills the stage in place of the lesson's picture. */
  picture?: ReactNode;
  /** Takes over the stage on wide screens. */
  demo?: { demo: Demo; demos: NonNullable<Demos["demos"]>; covered: boolean } | null;
  /** On the stage, under the title: the question that this is about. */
  card?: ReactNode;
  /** How far this has come. */
  marks?: { at: number; of: number; name: string };
  /** Beside the way back, when there are no marks. */
  aside?: ReactNode;
  /** Changes with every new thing in the column. The page then starts at its top, and the keyboard with it. */
  page: string;
  children: ReactNode;
}

/** The coach's pages are laid out like a lesson: a picture, or something to try, beside a calm column with one thing at a time. */
export function Frame({ topic, title, line, back, picture, demo, card, marks, aside, page, children }: Props) {
  const heading = useRef<HTMLDivElement>(null), column = useRef<HTMLElement>(null);
  const wide = useWide();
  const shown = useRef(page), climbs = picture !== undefined;
  useEffect(() => {
    if (shown.current === page) return;
    shown.current = page;
    toTop(column, climbs);
  }, [page, climbs]);
  const layer = use(InLayer), Main = layer ? "section" : "main";
  // A layer that has just opened begins at its heading, not at the first button.
  useEffect(() => {
    if (layer) column.current?.querySelector<HTMLElement>("[data-title]")?.focus({ preventScroll: true });
  }, [layer]);
  const onStage = wide && demo ? demo : null;
  const { sky, ground, title: ink } = TOPICS[topic];
  const inWorld = onStage && "module" in onStage.demo ? sceneFor(onStage.demo.module, onStage.demo.params).palette.title : null;
  return (
    <div data-coach-page className="min-[740px]:grid min-[740px]:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
      <div
        // On a phone every bit of height belongs to the text: the picture makes way for a plain band, unless it shows the climb.
        className={`relative grid overflow-hidden print:hidden min-[740px]:sticky min-[740px]:top-0 min-[740px]:h-svh min-[740px]:grid-rows-[auto_minmax(200px,1fr)_auto] min-[740px]:overflow-y-auto ${picture ? "h-[168px]" : ""}`}
        style={{ background: wide || picture ? sky : ground, "--art-ink": wide || picture ? inWorld ?? ink : "#ffffff" } as CSSProperties}
      >
        {onStage ? (
          <>
            <div className="contents" inert={onStage.covered}><OnStage value={true}><onStage.demos.LessonDemo demo={onStage.demo} topic={topic} title={heading} /></OnStage></div>
            {onStage.covered && <Cover ground={ground} className="absolute inset-0 row-start-2 row-end-4" />}
          </>
        ) : (
          <div className={`absolute inset-0 ${picture ? "" : "max-[739px]:hidden"}`}>{picture ?? <LessonArt topic={topic} first />}</div>
        )}
        <div ref={heading} className="on-art pointer-events-none z-10 col-start-1 row-start-1 self-start px-4 py-3 min-[740px]:pb-5 min-[740px]:pt-6 min-[900px]:px-7">
          <h1 className={`max-w-[82%] text-[25px] ${picture ? "max-[739px]:sr-only" : ""} font-extrabold leading-[1.08] tracking-[-0.01em] min-[740px]:text-[clamp(32px,3.6vw,46px)]`}>{title}</h1>
          {line && <p className={`mt-1 max-w-[82%] text-[19px] leading-snug max-[739px]:sr-only ${inWorld ? "min-[740px]:sr-only" : ""}`}>{line}</p>}
        </div>
        {card && !onStage && <div className="relative z-10 col-start-1 row-start-2 px-7 max-[739px]:hidden max-[899px]:px-4">{card}</div>}
        <div className="on-art absolute right-2 top-1 z-10 min-[740px]:right-4 min-[740px]:top-4"><ThemeToggle /></div>
      </div>
      <Main ref={column} className="mx-auto min-h-dvh w-full max-w-[720px] px-4 pb-24 print:min-h-0 print:max-w-none print:!p-0 min-[740px]:mx-0 min-[740px]:px-[clamp(22px,4vw,60px)] min-[740px]:pt-3.5">
        <div data-bar className="print:hidden sticky top-0 z-10 -mx-4 flex min-h-[54px] items-center gap-x-3.5 bg-page px-4 text-base text-muted min-[740px]:mx-0 min-[740px]:px-0">
          <BackLink to={back} className="-ml-1.5 inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg pl-1 pr-2 font-bold text-accent"><ArrowLeft className="size-5" strokeWidth={2.6} aria-hidden /> Back to {backName(back)}</BackLink>
          {marks ? (
            <>
              <div className="flex flex-1 gap-[5px]" role="progressbar" aria-label={marks.name} aria-valuemin={1} aria-valuemax={marks.of} aria-valuenow={marks.at + 1}>
                {Array.from({ length: marks.of }, (_, i) => <span key={i} className={`h-2 flex-1 rounded ${i < marks.at ? "bg-flare" : i === marks.at ? "bg-line-strong" : "bg-line"}`} />)}
              </div>
              <span className="whitespace-nowrap tabular-nums" aria-hidden>{marks.at + 1} of {marks.of}</span>
            </>
          ) : <span className="ml-auto whitespace-nowrap tabular-nums">{aside}</span>}
        </div>
        {/* The question stands beside this column on a screen, and on paper above it. */}
        <div className="hidden print:block"><p className="font-display text-2xl font-bold">{title}</p>{card}</div>
        <div key={page} className="pt-[18px]">{children}</div>
      </Main>
    </div>
  );
}

/** Lies over a graph until the guess is made, because its first reading is often the answer already. */
export const Cover = ({ ground, className }: { ground: string; className: string }) => (
  <div className={`z-[5] grid place-items-center px-6 text-center backdrop-blur-md ${className}`} style={{ background: `color-mix(in srgb, ${ground} 60%, transparent)` }}>
    <p className="max-w-[16em] font-display text-[22px] font-bold leading-snug text-white">First your guess, then the graph opens</p>
  </div>
);

/** Goes to the top of a new page, and tells screen readers where they are. */
function toTop(column: RefObject<HTMLElement | null>, climbs: boolean) {
  const dialog = column.current?.closest("dialog"), bar = column.current?.querySelector<HTMLElement>("[data-bar]");
  // On a phone the plain band stays out of the way once someone has gone past it. The climb is worth a look each time.
  const past = climbs || matchMedia("(min-width: 740px)").matches ? 0 : Math.max(0, column.current?.offsetTop ?? 0);
  const at = dialog ? dialog.scrollTop : scrollY;
  if (bar && at > past) (dialog ?? window).scrollTo({ top: past, behavior: "instant" });
  column.current?.querySelector<HTMLElement>("[data-title]")?.focus({ preventScroll: true });
}

/** The heading of one page of the column. */
export const Title = ({ over, children }: { /** A short line above it. */ over?: ReactNode; children: ReactNode }) => (
  <h2 tabIndex={-1} data-title className="text-[26px] font-extrabold outline-none min-[740px]:text-[29px]">
    {over && <span className="mb-1.5 block font-sans text-base font-semibold leading-snug text-muted">{over}</span>}{children}
  </h2>
);
/** A quiet button has no box, so when it stands first its words line up with the text. On a phone any of them may begin a new row. */
export const Row = ({ children, className = "mt-6" }: { children: ReactNode; className?: string }) => <div className={`${className} flex flex-wrap gap-2.5 max-[739px]:gap-x-4 min-[740px]:[&>.btn-quiet]:!px-3 max-[739px]:[&>.btn-quiet]:!px-0.5 min-[740px]:[&>.btn-quiet:first-child]:-ml-3`}>{children}</div>;
export const Box = ({ children, className = "bg-raised" }: { children: ReactNode; className?: string }) => <div className={`rounded-[18px] px-4 py-4 text-lg min-[740px]:px-5 ${className}`}>{children}</div>;
export const LINK = "font-bold text-accent underline underline-offset-2";

/** While something is on its way, or when there is nothing to show. */
export function Quiet({ title, back, children }: { title: string; back: string; children: ReactNode }) {
  return <Frame topic="swing" title={title} back={back} page={title}><div className="text-lg">{children}</div></Frame>;
}

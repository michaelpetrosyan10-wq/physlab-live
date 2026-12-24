"use client";

import { Pause, Play } from "lucide-react";
import { createContext, use, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { Button } from "@/components/ui/controls";
import { MathText } from "./math-text";

/** True when a demo fills the tall picture beside the text, false when it sits between paragraphs. */
export const OnStage = createContext(false);

/**
 * The deep ground a graph or widget is drawn on: a live canvas, the numbers it
 * shows, and its controls, all in one color with nothing boxed in.
 */
export function Board({ canvas, label, top, numbers, children }: {
  canvas: RefObject<HTMLCanvasElement | null>;
  label: string;
  /** Above the canvas, such as a key to the colors. */
  top?: ReactNode;
  numbers?: [label: string, value: string][];
  children: ReactNode;
}) {
  const stage = use(OnStage);
  return (
    <>
      {top}
      <div className={stage ? "relative min-h-[220px] flex-1" : "relative h-[300px]"}>
        <canvas ref={canvas} role="img" aria-label={label} className="absolute inset-0 size-full" />
      </div>
      <div className="px-4 pb-4 min-[900px]:px-7 min-[740px]:pb-5">
        {numbers && <Numbers items={numbers} />}
        {children}
      </div>
    </>
  );
}

export function Slider({ label, value, min, max, step, show, onChange }: {
  label: string; value: number; min: number; max: number; step: number; show: string; onChange: (value: number) => void;
}) {
  return (
    <label className="block min-w-0">
      <span className="flex items-baseline justify-between gap-3">
        <span className="font-bold leading-tight"><MathText>{label}</MathText></span>
        {/* Units that are phrases, such as "× the distance between the holes", must wrap on a phone. */}
        <span className={`text-right font-display text-[19px] font-bold leading-tight tabular-nums ${show.length > 16 ? "" : "whitespace-nowrap"}`}>{show}</span>
      </span>
      <input
        type="range" className="slider rounded-xl focus-visible:outline-offset-[-2px]" min={min} max={max} step={step} value={value} aria-valuetext={show}
        style={{ "--filled": `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

/** One or two columns of sliders, as many as fit. */
export const Sliders = ({ children }: { children: ReactNode }) => (
  <div className="grid gap-x-8 gap-y-1.5 pt-2 [grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))]">{children}</div>
);

export const Buttons = ({ children }: { children: ReactNode }) => <div className="flex flex-wrap gap-2.5 pt-3">{children}</div>;

export function Numbers({ items }: { items: [label: string, value: string][] }) {
  return (
    <dl className="flex flex-wrap items-center gap-x-7 gap-y-1.5 py-1.5">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt className="text-sm leading-[1.3] text-muted"><MathText>{label}</MathText></dt>
          <dd className="font-display text-[19px] font-bold leading-tight tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Calls `tick` on every display frame with the seconds since the last one. */
export function useTicks(tick: (dt: number) => void, running = true) {
  const latest = useRef(tick);
  useEffect(() => {
    latest.current = tick;
  });
  useEffect(() => {
    if (!running) return;
    let last = 0;
    let request = requestAnimationFrame(function loop(now) {
      latest.current(last ? Math.min(now - last, 50) / 1000 : 0);
      last = now;
      request = requestAnimationFrame(loop);
    });
    return () => cancelAnimationFrame(request);
  }, [running]);
}

/** For demos that move by themselves: they can be stopped, and start stopped for people who ask for less motion. */
export function usePlaying(): [playing: boolean, button: ReactNode] {
  const [playing, setPlaying] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const Icon = playing ? Pause : Play;
  return [
    playing,
    <Button key="play" variant="primary" className="min-h-12 min-w-28" onClick={() => setPlaying(!playing)}>
      <Icon className="size-5 fill-current" aria-hidden /> {playing ? "Pause" : "Play"}
    </Button>,
  ];
}

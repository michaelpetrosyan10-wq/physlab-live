"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { MathSymbol } from "@/components/ui/controls";
import { useCanvas, type Paint } from "@/lib/hooks/use-canvas";
import { compact, fixed } from "@/lib/lab/format";
import type { ChartSpec, ColorRole } from "@/lib/lab/modules";
import type { Playback } from "@/lib/lab/playback";
import { frameIndexAt, type SimulationRun } from "@/lib/physics";
import { niceStep, plate, tickLabel } from "@/lib/render";

const PAD = { left: 44, right: 12, top: 10, bottom: 22 };
const SWATCH: Record<ColorRole, string> = { motion: "bg-motion", stored: "bg-stored", heat: "bg-heat" };

interface Props {
  spec: ChartSpec;
  run: SimulationRun;
  playback: Playback;
  time: number;
  idle: boolean;
  timeUnit: string;
}

/**
 * Plots a run against time as it plays. Drawn on canvas because SVG charts
 * rebuild their elements on every update, which is too slow at 60 fps here.
 */
export function LiveChart({ spec, run, playback, time, idle, timeUnit }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [hoverTime, setHoverTime] = useState<number | null>(null);

  /** Fixed for the whole run, so the axes do not jump while it plays. */
  const domain = useMemo(() => {
    let low = 0;
    let high = 0;
    for (const frame of run.frames) {
      for (const series of spec.series) {
        const v = series.value(frame);
        if (v < low) low = v;
        if (v > high) high = v;
      }
    }
    if (high - low < 1e-6) high = low + 1;
    const step = niceStep((high - low) / 3);
    return { low: Math.floor(low / step + 1e-9) * step, high: Math.ceil(high / step - 1e-9) * step, step };
  }, [run, spec]);

  const paint = useCallback<Paint>(
    (ctx, size, theme) => {
      const { low, high, step } = domain;
      const width = size.width - PAD.left - PAD.right;
      const height = size.height - PAD.top - PAD.bottom;
      const sx = (t: number) => PAD.left + (t / run.duration) * width;
      const sy = (v: number) => PAD.top + ((high - v) / (high - low)) * height;

      ctx.clearRect(0, 0, size.width, size.height);
      ctx.font = `600 13px ${theme.sans}`;
      ctx.lineWidth = 1;
      ctx.textBaseline = "middle";
      ctx.textAlign = "right";
      for (let i = 0; i <= Math.round((high - low) / step); i++) {
        const v = low + i * step;
        const y = Math.round(sy(v)) + 0.5;
        ctx.strokeStyle = Math.abs(v) < step / 1e6 ? theme.muted : theme.gridStrong;
        ctx.beginPath();
        ctx.moveTo(PAD.left, y);
        ctx.lineTo(size.width - PAD.right, y);
        ctx.stroke();
        // Before a run the numbers would reveal the answer.
        if (!idle) {
          ctx.fillStyle = theme.muted;
          ctx.fillText(tickLabel(v, step), PAD.left - 7, y);
        }
      }
      ctx.fillStyle = theme.muted;
      ctx.textBaseline = "alphabetic";
      ctx.textAlign = "center";
      if (idle) {
        plate(ctx, theme, "Press Run to plot", PAD.left + width / 2, PAD.top + height / 2 + 4, { color: theme.muted });
        return;
      }
      const tStep = niceStep(run.duration / Math.max(2, width / 70));
      for (let t = 0; t <= run.duration + 1e-9; t += tStep) {
        const x = sx(t);
        if (x < size.width - 52) ctx.fillText(tickLabel(t, tStep), x, size.height - 6);
      }
      ctx.textAlign = "right";
      ctx.fillText(timeUnit, size.width - 2, size.height - 6);

      const end = frameIndexAt(run.frames, playback.time);
      const stride = Math.max(1, Math.floor(run.frames.length / (width * 1.5)));
      ctx.lineWidth = 3;
      ctx.lineJoin = ctx.lineCap = "round";
      for (const series of spec.series) {
        ctx.strokeStyle = theme[series.color];
        ctx.beginPath();
        for (let i = 0; i < end; i += stride) {
          ctx.lineTo(sx(run.frames[i].t), sy(series.value(run.frames[i])));
        }
        ctx.lineTo(sx(run.frames[end].t), sy(series.value(run.frames[end])));
        ctx.stroke();
      }

      const dot = (index: number) => {
        for (const series of spec.series) {
          ctx.beginPath();
          ctx.arc(sx(run.frames[index].t), sy(series.value(run.frames[index])), 4, 0, Math.PI * 2);
          ctx.fillStyle = theme[series.color];
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = theme.paper;
          ctx.stroke();
        }
      };
      if (hoverTime === null) {
        dot(end);
      } else {
        const index = Math.min(end, frameIndexAt(run.frames, hoverTime));
        const x = Math.round(sx(run.frames[index].t)) + 0.5;
        ctx.strokeStyle = theme.muted;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, PAD.top);
        ctx.lineTo(x, PAD.top + height);
        ctx.stroke();
        dot(index);
      }
    },
    [domain, run, spec, playback, idle, hoverTime, timeUnit],
  );
  const repaint = useCanvas(ref, paint);
  useEffect(() => playback.onFrame(() => repaint.current()), [playback, repaint]);

  const onMove = (e: PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const fraction = (e.clientX - box.left - PAD.left) / (box.width - PAD.left - PAD.right);
    setHoverTime(Math.min(1, Math.max(0, fraction)) * run.duration);
  };

  // The readout follows the pointer, or the current moment when not hovering.
  const shown = run.frames[frameIndexAt(run.frames, Math.min(time, hoverTime ?? time))];

  return (
    <section className="flex min-w-0 flex-col rounded-[14px] bg-surface px-4 pb-2.5 pt-3.5" aria-label={`${spec.title} graph`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h3 className="text-lg font-bold">
          {spec.title} <span className="text-base font-semibold text-muted">({spec.unit})</span>
        </h3>
        {!idle && hoverTime !== null && (
          <span className="text-[15px] tabular-nums text-muted">at {fixed(shown.t)} {timeUnit}</span>
        )}
      </div>
      <ul className="mt-0.5 flex min-h-6 flex-wrap items-baseline gap-x-4 text-[15px]">
        {spec.series.map((series) => (
          <li key={series.label} className="flex items-center gap-1.5" title={series.label}>
            <span className={`h-1 w-4 rounded-full ${SWATCH[series.color]}`} aria-hidden />
            <span className="text-muted">
              {spec.series.length > 1 && !series.symbol.includes("_") ? series.label : <MathSymbol text={series.symbol} />}
              <span className="sr-only"> {series.label}</span>
            </span>
            {!idle && <span className="font-bold tabular-nums">{compact(series.value(shown))}</span>}
          </li>
        ))}
      </ul>
      <canvas
        ref={ref}
        className="mt-1 h-40 w-full touch-pan-y"
        role="img"
        aria-label={`${spec.title} against time. Export the CSV for the full table of values.`}
        onPointerMove={idle ? undefined : onMove}
        onPointerDown={idle ? undefined : onMove}
        onPointerLeave={() => setHoverTime(null)}
      />
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import { useCanvas, type Paint } from "@/lib/hooks/use-canvas";
import { PLOTS, type PlotId, type PlotSpec } from "@/lib/lessons/plots";
import { niceStep, tickLabel } from "@/lib/render";
import { Numbers, Slider } from "./parts";

const PAD = { left: 48, right: 14, top: 16, bottom: 44 };
const KEY = { motion: "bg-motion", stored: "bg-stored", heat: "bg-heat", ink: "bg-ink" };

/** A graph redrawn as its sliders move. */
export function Plot({ id }: { id: PlotId }) {
  const spec: PlotSpec = PLOTS[id];
  const ref = useRef<HTMLCanvasElement>(null);
  const [p, setP] = useState(() => Object.fromEntries(spec.sliders.map(([key, , , , , initial]) => [key, initial])));
  const paint: Paint = (ctx, size, theme) => {
    const [xName, x0, x1] = spec.x;
    const [, y0, y1] = spec.y;
    const w = size.width - PAD.left - PAD.right;
    const h = size.height - PAD.top - PAD.bottom;
    const sx = (x: number) => PAD.left + ((x - x0) / (x1 - x0)) * w;
    const sy = (y: number) => PAD.top + ((y1 - y) / (y1 - y0)) * h;
    ctx.fillStyle = theme.paper;
    ctx.fillRect(0, 0, size.width, size.height);
    ctx.font = `12px ${theme.sans}`;
    ctx.lineWidth = 1;
    const yStep = niceStep((y1 - y0) / 4);
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (let y = Math.ceil(y0 / yStep) * yStep; y <= y1 + 1e-9; y += yStep) {
      const zero = Math.abs(y) < yStep / 1e6;
      ctx.strokeStyle = zero ? theme.muted : theme.gridStrong;
      ctx.beginPath();
      ctx.moveTo(PAD.left, sy(y));
      ctx.lineTo(size.width - PAD.right, sy(y));
      ctx.stroke();
      ctx.fillStyle = theme.muted;
      ctx.fillText(tickLabel(zero ? 0 : y, yStep), PAD.left - 8, sy(y));
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    const xStep = niceStep((x1 - x0) / Math.max(3, w / 90));
    for (let x = Math.ceil(x0 / xStep) * xStep; x <= x1 + 1e-9; x += xStep) {
      ctx.fillText(tickLabel(Math.abs(x) < xStep / 1e6 ? 0 : x, xStep), sx(x), size.height - 24);
    }
    ctx.fillText(xName, PAD.left + w / 2, size.height - 6, w);
    ctx.save();
    ctx.beginPath();
    ctx.rect(PAD.left, PAD.top - 4, w, h + 8);
    ctx.clip();
    ctx.lineWidth = 2.5;
    ctx.lineJoin = "round";
    for (const [, color, f] of spec.curves) {
      ctx.strokeStyle = theme[color];
      ctx.beginPath();
      const steps = Math.round(w * 1.5);
      for (let i = 0; i <= steps; i++) {
        const x = x0 + ((x1 - x0) * i) / steps;
        const y = f(x, p);
        if (Number.isFinite(y)) ctx.lineTo(sx(x), Math.max(-1e4, Math.min(1e4, sy(y))));
      }
      ctx.stroke();
    }
    ctx.restore();
  };
  useCanvas(ref, paint);
  const readout = spec.readout?.(p);
  return (
    <>
      <div className="flex flex-wrap gap-x-5 gap-y-1 px-4 pt-3 text-sm">
        <span className="text-muted">{spec.y[0]}</span>
        {spec.curves.length > 1 && spec.curves.map(([name, color]) => (
          <span key={name} className="flex items-center gap-1.5"><span className={`h-[3px] w-4 rounded-full ${KEY[color]}`} aria-hidden />{name}</span>
        ))}
      </div>
      <canvas ref={ref} role="img" aria-label={`Graph of ${spec.y[0].toLowerCase()} against ${spec.x[0].toLowerCase()}`} className="block h-72 w-full" />
      {readout && <Numbers items={readout} />}
      <div className="grid gap-x-8 gap-y-3 border-t border-line p-4 sm:grid-cols-2">
        {spec.sliders.map(([key, label, min, max, step, , unit]) => (
          <Slider
            key={key} label={label} value={p[key]} min={min} max={max} step={step}
            show={`${tickLabel(p[key], step)}${unit === "°" || unit === "" ? unit : ` ${unit}`}`}
            onChange={(value) => setP((old) => ({ ...old, [key]: value }))}
          />
        ))}
      </div>
    </>
  );
}

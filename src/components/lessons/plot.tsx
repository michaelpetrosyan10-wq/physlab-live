"use client";

import { useRef, useState } from "react";
import { FLARE } from "@/lib/art/kit";
import { useCanvas, type Paint } from "@/lib/hooks/use-canvas";
import { PLOTS, type PlotId, type PlotSpec } from "@/lib/lessons/plots";
import { niceStep, tickLabel, type Point } from "@/lib/render";
import { paintBall } from "@/lib/render/shapes";
import { MathText } from "./math-text";
import { Board, Slider, Sliders } from "./parts";

const PAD = { left: 56, right: 24, top: 14, bottom: 54 };

/** A graph redrawn as its sliders move. */
export function Plot({ id }: { id: PlotId }) {
  const spec: PlotSpec = PLOTS[id];
  const ref = useRef<HTMLCanvasElement>(null);
  const [p, setP] = useState(() => Object.fromEntries(spec.sliders.map(([key, , , , , initial]) => [key, initial])));
  /** A slider that only picks a place along the axis. An orange ball marks it on the curves. */
  const reader = spec.sliders.find(([, label]) => label.endsWith("to read off"))?.[0];
  /** Orange belongs to the ball, or to the main curve when there is no ball. */
  const colors = { motion: reader ? "#FFFFFF" : FLARE, stored: "#8FE8F0", heat: "#FFD45E", ink: "#FFB9D2" };

  const paint: Paint = (ctx, size, theme) => {
    const [xName, x0, x1] = spec.x;
    const [, y0, y1] = spec.y;
    const w = size.width - PAD.left - PAD.right;
    const h = size.height - PAD.top - PAD.bottom;
    const sx = (x: number) => PAD.left + ((x - x0) / (x1 - x0)) * w;
    const sy = (y: number) => PAD.top + ((y1 - y) / (y1 - y0)) * h;
    ctx.clearRect(0, 0, size.width, size.height);
    ctx.font = `500 14px ${theme.sans}`;
    ctx.lineWidth = 1.5;
    ctx.fillStyle = theme.muted;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    const yStep = niceStep((y1 - y0) / Math.max(3, h / 62));
    for (let y = Math.ceil(y0 / yStep) * yStep; y <= y1 + 1e-9; y += yStep) {
      const zero = Math.abs(y) < yStep / 1e6;
      ctx.strokeStyle = zero ? "rgb(255 255 255 / 0.6)" : "rgb(255 255 255 / 0.16)";
      ctx.beginPath();
      ctx.moveTo(PAD.left, sy(y));
      ctx.lineTo(size.width - PAD.right, sy(y));
      ctx.stroke();
      ctx.fillText(tickLabel(zero ? 0 : y, yStep), PAD.left - 10, sy(y));
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    const xStep = niceStep((x1 - x0) / Math.max(3, w / 90));
    for (let x = Math.ceil(x0 / xStep) * xStep; x <= x1 + 1e-9; x += xStep) {
      ctx.fillText(tickLabel(Math.abs(x) < xStep / 1e6 ? 0 : x, xStep), sx(x), size.height - 32);
    }
    ctx.fillStyle = theme.ink;
    ctx.font = `600 15px ${theme.sans}`;
    ctx.fillText(xName, PAD.left + w / 2, size.height - 9, w);

    const clamp = (y: number) => Math.max(-1e4, Math.min(1e4, sy(y)));
    ctx.save();
    ctx.beginPath();
    ctx.rect(PAD.left, PAD.top - 5, w, h + 10);
    ctx.clip();
    ctx.lineJoin = ctx.lineCap = "round";
    const steps = Math.round(w * 1.5);
    const curves = spec.curves.map(([, color, f]) => {
      const points: Point[] = [];
      for (let i = 0; i <= steps; i++) {
        const x = x0 + ((x1 - x0) * i) / steps;
        const y = f(x, p);
        if (Number.isFinite(y)) points.push({ x: sx(x), y: clamp(y) });
      }
      return { color, points };
    });
    curves.forEach(({ color, points }, order) => {
      if (points.length === 0) return;
      ctx.beginPath();
      for (const q of points) ctx.lineTo(q.x, q.y);
      ctx.strokeStyle = colors[color];
      // A curve that lies exactly under a later one is drawn wider, so both can be seen.
      const covered = curves.slice(order + 1).some((other) => other.points.length === points.length && other.points.every((q, i) => Math.abs(q.y - points[i].y) < 1));
      ctx.lineWidth = covered ? 10 : 4;
      ctx.stroke();
      if (curves.length > 1) return;
      // A single curve stands on filled land, like a hill in the pictures.
      const floor = sy(Math.max(y0, Math.min(y1, 0)));
      ctx.lineTo(points[points.length - 1].x, floor);
      ctx.lineTo(points[0].x, floor);
      ctx.fillStyle = "rgb(255 255 255 / 0.12)";
      ctx.fill();
    });
    ctx.restore();

    if (reader === undefined) return;
    const at = sx(p[reader]);
    ctx.strokeStyle = FLARE;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.setLineDash([0, 9]);
    ctx.beginPath();
    ctx.moveTo(at, PAD.top);
    ctx.lineTo(at, PAD.top + h);
    ctx.stroke();
    ctx.setLineDash([]);
    for (const [, , f] of spec.curves) {
      const y = f(p[reader], p);
      if (y >= y0 && y <= y1) paintBall(ctx, { x: at, y: sy(y) }, 9);
    }
  };
  useCanvas(ref, paint);

  return (
    <Board
      canvas={ref}
      label={`Graph of ${spec.y[0].toLowerCase()} against ${spec.x[0].toLowerCase()}`}
      numbers={spec.readout?.(p)}
      top={
        <div className="px-4 pt-4 min-[900px]:px-7">
          <p className="font-bold leading-snug"><MathText>{spec.y[0]}</MathText></p>
          {spec.curves.length > 1 && (
            <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-0.5">
              {spec.curves.map(([name, color]) => (
                <li key={name} className="flex items-center gap-2"><span className="h-[5px] w-5 rounded-full" style={{ background: colors[color] }} aria-hidden /><span><MathText>{name}</MathText></span></li>
              ))}
            </ul>
          )}
        </div>
      }
    >
      <Sliders>
        {spec.sliders.map(([key, label, min, max, step, , unit]) => (
          <Slider
            key={key} label={label} value={p[key]} min={min} max={max} step={step}
            show={`${tickLabel(p[key], step)}${unit === "°" || unit === "" ? unit : ` ${unit}`}`}
            onChange={(value) => setP((old) => ({ ...old, [key]: value }))}
          />
        ))}
      </Sliders>
    </Board>
  );
}

"use client";

import { useCallback, useMemo, useRef } from "react";
import { useCanvas, type Paint } from "@/lib/hooks/use-canvas";
import { defaultParams, MODULES, type ModuleId } from "@/lib/lab/modules";
import { frameAt } from "@/lib/physics";
import { SCENES } from "@/lib/render";

/** How far through its run each experiment looks most like itself. */
const MOMENT: Partial<Record<ModuleId, number>> = {
  motion: 0.75, projectile: 0.62, circular: 0.12, pendulum: 0.03, collision: 0.75, orbit: 0.55, oscillator: 0.02,
};

/** A still picture of an experiment, drawn by the experiment itself. */
export function Preview({ module }: { module: ModuleId }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { params, run } = useMemo(() => {
    const p = defaultParams(module);
    return { params: p, run: MODULES[module].simulate(p) };
  }, [module]);
  const paint = useCallback<Paint>(
    (ctx, size, theme) => {
      // Drawn at a comfortable size, then shrunk, so labels keep their proportions.
      const zoom = size.width / 460;
      ctx.save();
      ctx.scale(zoom, zoom);
      SCENES[module].draw(ctx, { width: 460, height: size.height / zoom }, theme, {
        params, run, frame: frameAt(run, run.duration * (MOMENT[module] ?? 1)),
        idle: false, showNumbers: true, prediction: null, showVectors: false, showIdeal: true, editable: false, dragging: false,
      });
      ctx.restore();
    },
    [module, params, run],
  );
  useCanvas(ref, paint);
  return <canvas ref={ref} aria-hidden className="block aspect-[16/10] w-full" />;
}

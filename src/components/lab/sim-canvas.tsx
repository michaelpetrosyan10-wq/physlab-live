"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { useCanvas, type Paint } from "@/lib/hooks/use-canvas";
import { MODULES, type ModuleId, type Params } from "@/lib/lab/modules";
import type { Playback } from "@/lib/lab/playback";
import { frameAt, type SimulationRun } from "@/lib/physics";
import { SCENES, type Handle, type SceneInput } from "@/lib/render";

interface Props {
  module: ModuleId;
  params: Params;
  run: SimulationRun;
  playback: Playback;
  idle: boolean;
  editable: boolean;
  showNumbers: boolean;
  prediction: number | null;
  showVectors: boolean;
  showIdeal: boolean;
  onParam: (key: string, value: number) => void;
}

/** The experiment itself. Dragging works with mouse, trackpad, touch and pen. */
export function SimCanvas({ module, playback, onParam, ...view }: Props) {
  const { params, run, idle, editable, showNumbers, prediction, showVectors, showIdeal } = view;
  const ref = useRef<HTMLCanvasElement>(null);
  const [dragging, setDragging] = useState(false);
  const scene = SCENES[module];

  const input = useCallback(
    (): SceneInput => ({
      params, run, idle, editable, showNumbers, prediction, showVectors, showIdeal, dragging,
      frame: frameAt(run, playback.time),
    }),
    [params, run, idle, editable, showNumbers, prediction, showVectors, showIdeal, dragging, playback],
  );
  const paint = useCallback<Paint>((ctx, size, theme) => scene.draw(ctx, size, theme, input()), [scene, input]);
  const repaint = useCanvas(ref, paint);

  useEffect(() => playback.onFrame(() => repaint.current()), [playback, repaint]);

  const canDrag = idle && editable;

  // Touching the handle drags it; touching anywhere else still scrolls the page.
  // React's own touch listeners are passive and cannot make that choice.
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !canDrag) return;
    const onTouchStart = (e: TouchEvent) => {
      const box = canvas.getBoundingClientRect();
      const handle = scene.handle({ width: box.width, height: box.height }, input());
      const touch = e.touches[0];
      if (!handle || e.touches.length !== 1) return;
      const distance = Math.hypot(touch.clientX - box.left - handle.x, touch.clientY - box.top - handle.y);
      if (distance <= handle.radius) e.preventDefault();
    };
    canvas.addEventListener("touchstart", onTouchStart, { passive: false });
    return () => canvas.removeEventListener("touchstart", onTouchStart);
  }, [canDrag, scene, input]);

  const locate = (e: PointerEvent<HTMLCanvasElement>): { point: { x: number; y: number }; handle: Handle | null } => {
    const box = e.currentTarget.getBoundingClientRect();
    return {
      point: { x: e.clientX - box.left, y: e.clientY - box.top },
      handle: scene.handle({ width: box.width, height: box.height }, input()),
    };
  };

  const onPointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!canDrag) return;
    const { point, handle } = locate(e);
    if (!handle || Math.hypot(point.x - handle.x, point.y - handle.y) > handle.radius) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };

  const onPointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!canDrag) return;
    const { point, handle } = locate(e);
    if (!handle) return;
    if (dragging) {
      const { key, value } = handle.drag(point);
      onParam(key, value);
    } else {
      const near = Math.hypot(point.x - handle.x, point.y - handle.y) <= handle.radius;
      e.currentTarget.style.cursor = near ? "grab" : "";
    }
  };

  const stop = () => setDragging(false);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={`${MODULES[module].title}: animated experiment. The same settings are available as sliders.`}
      className={`absolute inset-0 size-full touch-pan-y ${dragging ? "cursor-grabbing" : ""}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerCancel={stop}
      onLostPointerCapture={stop}
    />
  );
}

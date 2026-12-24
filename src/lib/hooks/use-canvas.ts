"use client";

import { useEffect, useRef, type RefObject } from "react";
import { readTheme, type Size, type Theme } from "@/lib/render";
import { useTheme } from "./use-theme";

export type Paint = (ctx: CanvasRenderingContext2D, size: Size, theme: Theme) => void;

/**
 * Keeps a canvas sharp on high-density screens and matched to its container.
 * Returns a function that repaints now with the latest `paint`.
 */
export function useCanvas(ref: RefObject<HTMLCanvasElement | null>, paint: Paint): RefObject<() => void> {
  const colorTheme = useTheme();
  const paintRef = useRef(paint);
  const repaint = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let theme = readTheme(canvas);
    let size: Size = { width: 0, height: 0 };

    repaint.current = () => {
      if (size.width === 0 || size.height === 0) return;
      paintRef.current(ctx, size, theme);
    };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      // Beyond 2x the extra pixels cost speed and are hard to see.
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      size = { width: box.width, height: box.height };
      canvas.width = Math.round(box.width * ratio);
      canvas.height = Math.round(box.height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.textRendering = "geometricPrecision"; // the same letter spacing as the page
      repaint.current();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    // Canvas text falls back to a system font until web fonts are ready.
    let active = true;
    void document.fonts.ready.then(() => {
      if (!active) return;
      theme = readTheme(canvas);
      repaint.current();
    });
    return () => {
      active = false;
      observer.disconnect();
      repaint.current = () => {};
    };
  }, [ref, colorTheme]);

  useEffect(() => {
    paintRef.current = paint;
    repaint.current();
  }, [paint]);

  return repaint;
}

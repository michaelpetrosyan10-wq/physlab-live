/** Painted things that several scenes share, in the same style as the art kit. */
import { FLARE, FLARE_D } from "@/lib/art/kit";
import type { Point } from "./draw";

export function disc(ctx: CanvasRenderingContext2D, { x, y }: Point, r: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/** The orange ball, lit from the upper left. */
export function paintBall(ctx: CanvasRenderingContext2D, at: Point, r: number) {
  ctx.save();
  ctx.translate(at.x, at.y);
  disc(ctx, { x: 0, y: 0 }, r, FLARE_D);
  ctx.clip();
  disc(ctx, { x: -r * 0.28, y: -r * 0.28 }, r * 1.02, FLARE);
  disc(ctx, { x: -r * 0.4, y: -r * 0.42 }, r * 0.2, "#FFD9C7");
  ctx.restore();
}

/** Flat rings of light around a lamp or a star. `strength` runs from 0 to 1. */
export function paintGlow(ctx: CanvasRenderingContext2D, at: Point, r: number, color: string, strength = 1) {
  ctx.globalAlpha = 0.16 * strength;
  for (const k of [2.7, 2.15, 1.6]) disc(ctx, at, r * k, color);
  ctx.globalAlpha = 1;
}

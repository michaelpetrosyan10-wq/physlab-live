/** Arrows and labels that keep out of each other's way. */

import { plate, type Point } from "./draw";
import type { SceneTheme } from "./scene";
import type { Stage } from "./stage";

/** Space on the stage that is already used: left, top, width, height. */
export type Box = readonly [x: number, y: number, w: number, h: number];

const HEAD = 17;

/** A bold arrow without a label. `weight` thickens it. */
export function arrow(ctx: CanvasRenderingContext2D, theme: SceneTheme, from: Point, delta: Point, color: string, weight = 1) {
  const length = Math.hypot(delta.x, delta.y);
  if (length < 3) return;
  const head = Math.min(HEAD * weight, length * 0.65);
  const wide = head * 0.62;
  const shaft = Math.min(3.4 * weight, wide * 0.6);
  ctx.save();
  ctx.translate(from.x, from.y);
  ctx.rotate(Math.atan2(delta.y, delta.x));
  ctx.beginPath();
  for (const [x, y] of [[0, -shaft], [length - head, -shaft], [length - head, -wide], [length, 0], [length - head, wide], [length - head, shaft], [0, shaft]]) {
    ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.lineWidth = 5;
  ctx.lineJoin = "round";
  ctx.strokeStyle = theme.paper;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

/** Boxes covering a line, so that labels keep off it. */
export function boxesAlong(from: Point, delta: Point, size = 18): Box[] {
  const n = Math.ceil(Math.hypot(delta.x, delta.y) / size);
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = n ? i / n : 0;
    return [from.x + delta.x * t - size / 2, from.y + delta.y * t - size / 2, size, size] as const;
  });
}

export const overlap = ([ax, ay, aw, ah]: Box, [bx, by, bw, bh]: Box) =>
  Math.max(0, Math.min(ax + aw, bx + bw) - Math.max(ax, bx)) * Math.max(0, Math.min(ay + ah, by + bh) - Math.max(ay, by));

/**
 * Sets a label in the first of several places that is free, or else in the one
 * that covers least, and marks that place as taken. `places` gives the middle of
 * the label for its width.
 */
export function tag(
  ctx: CanvasRenderingContext2D, stage: Stage, theme: SceneTheme, text: string, color: string,
  taken: Box[], places: (width: number) => Point[],
) {
  const size = stage.compact ? 14 : 15;
  ctx.font = `700 ${size}px ${theme.sans}`;
  const w = ctx.measureText(text).width + 16;
  const h = size * 1.4 + 2;
  let best: Box | null = null;
  let least = Infinity;
  for (const { x, y } of places(w)) {
    const box: Box = [
      Math.max(6, Math.min(stage.width - w - 6, x - w / 2)),
      Math.max(stage.top, Math.min(stage.height - h - 3, y - h / 2)), w, h,
    ];
    const cost = taken.reduce((sum, other) => sum + overlap(box, other), 0);
    if (cost < least) [best, least] = [box, cost];
    if (cost === 0) break;
  }
  if (!best) return;
  taken.push(best);
  plate(ctx, theme, text, best[0] + 8, best[1] + size + 1, { align: "left", size, color });
}

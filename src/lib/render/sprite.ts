import type { Point } from "./draw";

/**
 * A piece of art from the drawing kit that a scene moves about, such as a cart.
 * It is painted once into a bitmap, so drawing it every frame costs very little.
 */
export interface Sprite {
  markup: string;
  /** The part of the drawing to keep: left, top, width, height. Its (0, 0) is where the sprite is placed and turned. */
  box: readonly [x: number, y: number, w: number, h: number];
}

interface Painted {
  image: HTMLImageElement;
  /** Bitmaps by resolution, in pixels per unit. */
  bitmaps: Map<number, HTMLCanvasElement>;
}

const cache = new WeakMap<Sprite, Painted>();
const listeners = new Set<() => void>();
/** Resolutions kept per sprite: enough for one that appears at several sizes at once. */
const KEEP = 4;

/** Calls back when a sprite becomes ready to draw. The first frame may come before that. */
export function onSpriteReady(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function load({ markup, box: [x, y, w, h] }: Sprite): Painted {
  const image = new Image();
  image.onload = () => listeners.forEach((listener) => listener());
  image.src = `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}">${markup}</svg>`,
  )}`;
  return { image, bitmaps: new Map() };
}

/** Draws a sprite at a point, turned by `turn` radians around its own (0, 0). */
export function drawSprite(ctx: CanvasRenderingContext2D, sprite: Sprite, at: Point, scale = 1, turn = 0) {
  let painted = cache.get(sprite);
  if (!painted) cache.set(sprite, (painted = load(sprite)));
  const { image, bitmaps } = painted;
  if (!image.complete || image.naturalWidth === 0) return;
  const [x, y, w, h] = sprite.box;
  const density = Math.hypot(ctx.getTransform().a, ctx.getTransform().b) * scale;
  // Rounded up in steps of a quarter, so a slider does not repaint it at every notch.
  const resolution = 1.25 ** Math.ceil(Math.log(density) / Math.log(1.25) - 1e-6);
  let bitmap = bitmaps.get(resolution);
  if (!bitmap) {
    if (bitmaps.size >= KEEP) bitmaps.delete(bitmaps.keys().next().value!);
    bitmap = document.createElement("canvas");
    bitmap.width = Math.ceil(w * resolution);
    bitmap.height = Math.ceil(h * resolution);
    bitmap.getContext("2d")?.drawImage(image, 0, 0, bitmap.width, bitmap.height);
    bitmaps.set(resolution, bitmap);
  }
  ctx.save();
  ctx.translate(at.x, at.y);
  ctx.rotate(turn);
  ctx.drawImage(bitmap, x * scale, y * scale, w * scale, h * scale);
  ctx.restore();
}

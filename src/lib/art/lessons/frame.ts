import { at, rect, sky, svg, type Stop } from "../kit";

/**
 * Lesson pictures are drawn on a square, with a stretch of plain sky above it.
 * The subject sits in the middle (x 200 to 700, y 330 to 860), with one small
 * thing at the top right (y 100 to 220). The title lies over the sky and
 * reaches down to about y 200, so whatever is on the left there must be calm.
 */
export const W = 900;
export const H = 900;
/** Height of the plain sky above the square. Anything that touches the top, such as a curtain, goes on up to here. */
export const RISE = 260;

export const canvas = (light: readonly Stop[], body: string): string =>
  svg(W, H + RISE, rect(0, 0, W, RISE + 1, light[0][1]) + at(0, RISE, sky(W, H, light) + body));

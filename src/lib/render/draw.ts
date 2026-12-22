/** Shared canvas helpers. All coordinates are CSS pixels. */

export interface Theme {
  paper: string;
  grid: string;
  gridStrong: string;
  ink: string;
  muted: string;
  fill: string;
  motion: string;
  stored: string;
  heat: string;
  sans: string;
  math: string;
}

/** Reads the active colors and fonts from CSS, so the canvas follows the theme. */
export function readTheme(element: Element): Theme {
  const style = getComputedStyle(element);
  const get = (name: string) => style.getPropertyValue(name).trim();
  return {
    paper: get("--paper"),
    grid: get("--grid"),
    gridStrong: get("--grid-strong"),
    ink: get("--ink"),
    muted: get("--muted"),
    fill: get("--object"),
    motion: get("--motion"),
    stored: get("--stored"),
    heat: get("--heat"),
    sans: get("--font-plex-sans") || "sans-serif",
    math: get("--font-stix") || "serif",
  };
}

export interface Size {
  width: number;
  height: number;
}

export interface Point {
  x: number;
  y: number;
}

/** Something on the canvas the student can drag to change a setting. */
export interface Handle extends Point {
  radius: number;
  /** Converts a pointer position into a new parameter value. */
  drag: (pointer: Point) => { key: string; value: number };
}

/** Rounds up or down to 1, 2 or 5 times a power of ten. */
export function niceStep(roughStep: number): number {
  const power = 10 ** Math.floor(Math.log10(roughStep));
  const ratio = roughStep / power;
  return power * (ratio < 1.5 ? 1 : ratio < 3.5 ? 2 : ratio < 7.5 ? 5 : 10);
}

/** Tick label with just enough decimals for its step. */
export function tickLabel(value: number, step: number): string {
  const decimals = Math.max(0, -Math.floor(Math.log10(step) + 1e-9));
  const text = Math.abs(value).toFixed(decimals);
  return value < 0 && Number(text) !== 0 ? `\u2212${text}` : text;
}

/** Fills the canvas with graph paper aligned to an origin. */
export function graphPaper(ctx: CanvasRenderingContext2D, size: Size, theme: Theme, origin: Point, cell: number) {
  ctx.fillStyle = theme.paper;
  ctx.fillRect(0, 0, size.width, size.height);
  ctx.lineWidth = 1;
  const lines = (every: number, color: string) => {
    ctx.strokeStyle = color;
    ctx.beginPath();
    for (let x = origin.x % every; x < size.width; x += every) {
      ctx.moveTo(Math.round(x) + 0.5, 0);
      ctx.lineTo(Math.round(x) + 0.5, size.height);
    }
    for (let y = origin.y % every; y < size.height; y += every) {
      ctx.moveTo(0, Math.round(y) + 0.5);
      ctx.lineTo(size.width, Math.round(y) + 0.5);
    }
    ctx.stroke();
  };
  lines(cell / 5, theme.grid);
  lines(cell, theme.gridStrong);
}

/** Draws text with a paper-colored outline, so it reads on top of lines. */
export function haloText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, color: string, theme: Theme) {
  ctx.lineJoin = "round";
  ctx.lineWidth = 4;
  ctx.strokeStyle = theme.paper;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

export interface VectorLabel {
  /** Math symbol; "v_x" draws x as a subscript. */
  symbol: string;
  /** Value with unit, or empty to show the symbol alone. */
  value?: string;
}

/**
 * Draws a labeled arrow. The label sits just past the tip and is pushed back
 * inside the canvas if it would run off the edge.
 */
export function vector(
  ctx: CanvasRenderingContext2D,
  size: Size,
  theme: Theme,
  from: Point,
  delta: Point,
  color: string,
  label: VectorLabel,
  nudge: Point = { x: 0, y: 0 },
) {
  const length = Math.hypot(delta.x, delta.y);
  if (length < 3) return;
  const ux = delta.x / length;
  const uy = delta.y / length;
  const tip = { x: from.x + delta.x, y: from.y + delta.y };
  const head = Math.min(11, length * 0.6);

  const shape = () => {
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(tip.x - ux * head * 0.8, tip.y - uy * head * 0.8);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(tip.x, tip.y);
    ctx.lineTo(tip.x - ux * head - uy * head * 0.5, tip.y - uy * head + ux * head * 0.5);
    ctx.lineTo(tip.x - ux * head + uy * head * 0.5, tip.y - uy * head - ux * head * 0.5);
    ctx.closePath();
  };
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  // A paper outline first keeps overlapping arrows apart.
  ctx.strokeStyle = theme.paper;
  ctx.lineWidth = 6.5;
  shape();
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.strokeStyle = ctx.fillStyle = color;
  ctx.lineWidth = 3;
  shape();
  ctx.fill();

  const [base, sub = ""] = label.symbol.split("_");
  const baseFont = `italic 600 17px ${theme.math}`;
  const subFont = `600 12px ${theme.math}`;
  const valueFont = `500 13px ${theme.sans}`;
  const value = label.value ? ` ${label.value}` : "";
  const measure = (font: string, text: string) => {
    ctx.font = font;
    return ctx.measureText(text).width;
  };
  const wBase = measure(baseFont, base);
  const wSub = sub ? measure(subFont, sub) + 1 : 0;
  const width = wBase + wSub + (value ? measure(valueFont, value) + 2 : 0);

  // Center the label on a point beyond the tip, further out when sideways.
  const reach = 12 + Math.abs(ux) * (width / 2);
  const cx = tip.x + ux * reach + nudge.x;
  const cy = tip.y + uy * (reach + 2) + nudge.y;
  let x = Math.min(size.width - width - 6, Math.max(6, cx - width / 2));
  const y = Math.min(size.height - 8, Math.max(18, cy + 5));

  // A backing patch keeps the ground, path or ramp from striking through text.
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = theme.paper;
  ctx.beginPath();
  ctx.roundRect(x - 4, y - 15, width + 8, 22, 4);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.font = baseFont;
  haloText(ctx, base, x, y, theme.ink, theme);
  x += wBase + 1;
  if (sub) {
    ctx.font = subFont;
    haloText(ctx, sub, x, y + 4, theme.ink, theme);
    x += wSub;
  }
  if (value) {
    ctx.font = valueFont;
    haloText(ctx, value, x + 1, y, theme.ink, theme);
  }
}

/** A round grip that shows where to drag. */
export function grip(ctx: CanvasRenderingContext2D, theme: Theme, at: Point, active: boolean) {
  ctx.beginPath();
  ctx.arc(at.x, at.y, active ? 12 : 9, 0, Math.PI * 2);
  ctx.fillStyle = theme.paper;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = theme.ink;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(at.x, at.y, 3, 0, Math.PI * 2);
  ctx.fillStyle = theme.ink;
  ctx.fill();
}

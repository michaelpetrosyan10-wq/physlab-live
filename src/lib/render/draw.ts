/** Shared canvas helpers. All coordinates are CSS pixels. */

export interface Theme {
  /** Behind graphs and labels. */
  paper: string;
  /** Text on `paper`. */
  label: string;
  gridStrong: string;
  /** Lines and text drawn straight onto the background. */
  ink: string;
  muted: string;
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
    label: get("--ink"),
    gridStrong: get("--grid-strong"),
    ink: get("--ink"),
    muted: get("--muted"),
    motion: get("--motion"),
    stored: get("--stored"),
    heat: get("--heat"),
    sans: get("--font-atkinson") || "sans-serif",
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

interface PlateStyle {
  align?: "left" | "center" | "right";
  size?: number;
  background?: string;
  color?: string;
  /** Keeps the plate between the left edge and this x. */
  within?: number;
}

/** Text on a small rounded plate, readable over any picture. `y` is the baseline. */
export function plate(ctx: CanvasRenderingContext2D, theme: Theme, text: string, x: number, y: number, style: PlateStyle = {}) {
  const { align = "center", size = 15, background = theme.paper, color = theme.label, within } = style;
  ctx.font = `700 ${size}px ${theme.sans}`;
  const width = ctx.measureText(text).width;
  let left = align === "left" ? x : align === "right" ? x - width : x - width / 2;
  if (within !== undefined) left = Math.max(12, Math.min(within - width - 12, left));
  ctx.fillStyle = background;
  ctx.beginPath();
  ctx.roundRect(left - 8, y - size - 1, width + 16, size * 1.4 + 2, 7);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(text, left, y);
}

/** Strokes a line through points, with an optional darker edge that keeps it readable on scenery. */
export function stroke(
  ctx: CanvasRenderingContext2D, points: Iterable<Point>, color: string, width: number,
  { dash = [], edge }: { dash?: number[]; edge?: string } = {},
) {
  ctx.beginPath();
  for (const p of points) ctx.lineTo(p.x, p.y);
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.setLineDash(dash);
  if (edge) {
    ctx.strokeStyle = edge;
    ctx.lineWidth = width + 3;
    ctx.stroke();
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
  ctx.setLineDash([]);
}

export interface VectorLabel {
  /** Math symbol, or a word. "v_x" draws x as a subscript. */
  symbol: string;
  /** Value with unit, or empty to show the symbol alone. */
  value?: string;
}

/**
 * Draws a labeled arrow. The label sits just past the tip and is pushed back
 * inside the canvas, or below a stage's `top`, if it would run out of it.
 */
export function vector(
  ctx: CanvasRenderingContext2D,
  size: Size & { top?: number },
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
  const head = Math.min(12, length * 0.6);

  ctx.save();
  ctx.translate(from.x, from.y);
  ctx.rotate(Math.atan2(delta.y, delta.x));
  ctx.beginPath();
  for (const [x, y] of [[0, -2.5], [length - head, -2.5], [length - head, -head * 0.7], [length, 0], [length - head, head * 0.7], [length - head, 2.5], [0, 2.5]]) {
    ctx.lineTo(x, y);
  }
  ctx.closePath();
  // The outline keeps arrows apart from each other and from the scenery.
  ctx.lineWidth = 4;
  ctx.lineJoin = "round";
  ctx.strokeStyle = theme.paper;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();

  const [base, sub = ""] = label.symbol.split("_");
  const word = base.length > 1;
  const baseFont = word ? `700 15px ${theme.sans}` : `italic 600 18px ${theme.math}`;
  const subFont = `600 13px ${theme.math}`;
  const valueFont = `600 14px ${theme.sans}`;
  const value = label.value ?? "";
  const measure = (font: string, text: string) => {
    ctx.font = font;
    return ctx.measureText(text).width;
  };
  const wBase = measure(baseFont, base) + (word ? 0 : 1);
  const wSub = sub ? measure(subFont, sub) + 1 : 0;
  const width = wBase + wSub + (value ? measure(valueFont, value) + 6 : 0);

  // Center the label on a point beyond the tip, further out when sideways.
  const reach = 15 + Math.abs(ux) * (width / 2);
  const cx = tip.x + ux * reach + nudge.x;
  const cy = tip.y + uy * (reach + 2) + nudge.y;
  let x = Math.min(size.width - width - 12, Math.max(12, cx - width / 2));
  const y = Math.min(size.height - 8, Math.max((size.top ?? 4) + 16, cy + 5));
  ctx.fillStyle = theme.paper;
  ctx.beginPath();
  ctx.roundRect(x - 7, y - 16, width + 14, 23, 7);
  ctx.fill();

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = color;
  ctx.font = baseFont;
  ctx.fillText(base, x, y);
  x += wBase;
  if (sub) {
    ctx.font = subFont;
    ctx.fillText(sub, x, y + 4);
    x += wSub;
  }
  if (value) {
    ctx.font = valueFont;
    ctx.fillText(value, x + 5, y);
  }
}

/** The orange knob that shows where to drag. */
export function grip(ctx: CanvasRenderingContext2D, color: string, at: Point, active: boolean) {
  ctx.beginPath();
  ctx.arc(at.x, at.y, active ? 16 : 13, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#FFFFFF";
  ctx.stroke();
}

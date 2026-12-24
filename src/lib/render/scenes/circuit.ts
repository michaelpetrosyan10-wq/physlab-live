import { FLARE_L } from "@/lib/art/kit";
import { solveCircuit, type CircuitParams } from "@/lib/physics";
import { cell, lamp } from "@/lib/worlds/circuit";
import { plate, stroke, type Point } from "../draw";
import type { Scene, SceneTheme } from "../scene";
import { paintGlow } from "../shapes";
import { drawSprite, type Sprite } from "../sprite";
import type { Stage } from "../stage";

const BULB_BOX = [-40, -124, 80, 132] as const;
const OFF: Sprite = { markup: lamp("off"), box: BULB_BOX };
const DIM: Sprite = { markup: lamp("dim"), box: BULB_BOX };
const ON: Sprite = { markup: lamp("on"), box: BULB_BOX };
const CELL: Sprite = { markup: cell(), box: [-68, -54, 136, 62] };
const [WIRE, WIRE_L] = ["#2F93A1", "#7FD6DE"];

/** The wiring seen on the bench: a line of parts with one wire behind them and one in front. */
function layout({ width, top, ground, compact }: Stage) {
  const room = ground - top;
  // Short stages, as when predicting, look at the bench from lower down.
  const deep = Math.max(0, Math.min(1, (room - 160) / 100));
  const size = Math.min(room / (196 + 48 * deep), (width - 24) / 520, 1.7);
  const span = Math.min(width - (compact ? 28 : 80), Math.max(700 * size, Math.min(width * 0.66, 950 * size)));
  const left = (width - span) / 2;
  const plus = left + 142 * size;
  const rest = span - 142 * size;
  /** From the middle of a bulb to where its wires turn off: wide enough for its label. */
  const leg = Math.max(50 * size, compact ? 0 : 62);
  const row = ground - (64 + 20 * deep) * size;
  return {
    size, left, right: left + span, plus, leg,
    battery: left + 80 * size,
    bulbs: [plus + Math.max(leg + 30 * size, rest * 0.28), plus + Math.min(rest - leg - 4 * size, rest * 0.8)],
    row, back: row - 52 * size, front: ground - (19 + 7 * deep) * size,
  };
}

/** Replaces the corners of a wire by curves. */
function bend(corners: Point[], radius: number): Point[] {
  return corners.flatMap((at, i) => {
    const [before, after] = [corners[i - 1], corners[i + 1]];
    if (!before || !after) return [at];
    const toward = (to: Point) => {
      const length = Math.hypot(to.x - at.x, to.y - at.y);
      const r = Math.min(radius, length / 2) / (length || 1);
      return { x: at.x + (to.x - at.x) * r, y: at.y + (to.y - at.y) * r };
    };
    const [a, b] = [toward(before), toward(after)];
    return Array.from({ length: 6 }, (_, k) => k / 5).map((t) => ({
      x: (1 - t) ** 2 * a.x + 2 * t * (1 - t) * at.x + t * t * b.x,
      y: (1 - t) ** 2 * a.y + 2 * t * (1 - t) * at.y + t * t * b.y,
    }));
  });
}

/** Charges spaced evenly along a wire, moved on by `shift` pixels. */
function charges(ctx: CanvasRenderingContext2D, theme: SceneTheme, wire: Point[], shift: number, size: number) {
  const gap = 30 * size;
  const dots: Point[] = [];
  let next = shift % gap;
  for (let i = 1; i < wire.length; i++) {
    const [a, b] = [wire[i - 1], wire[i]];
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    for (; next <= length; next += gap) dots.push({ x: a.x + ((b.x - a.x) * next) / length, y: a.y + ((b.y - a.y) * next) / length });
    next -= length;
  }
  // One path for each color: far cheaper than filling every dot by itself.
  const paint = (r: number, color: string, dx = 0, dy = 0) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (const { x, y } of dots) {
      ctx.moveTo(x + dx + r, y + dy);
      ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2);
    }
    ctx.fill();
  };
  paint(6.4 * size, theme.paper);
  paint(4.8 * size, theme.flare);
  paint(1.5 * size, FLARE_L, -1.3 * size, -1.5 * size);
}

/** Follows the power, but squeezed: twice the power never looks quite twice as bright. */
const brightness = (power: number) => power / (power + 4);

function paintBulb(ctx: CanvasRenderingContext2D, theme: SceneTheme, at: Point, size: number, glow: number, resistance: number) {
  drawSprite(ctx, OFF, at, size);
  // Weak light is orange, strong light is nearly white, as with a real filament.
  ctx.globalAlpha = Math.min(1, glow * 4);
  drawSprite(ctx, DIM, at, size);
  ctx.globalAlpha = Math.min(1, glow * 1.4);
  drawSprite(ctx, ON, at, size);
  ctx.globalAlpha = 1;
  // More resistance means a longer filament with more turns.
  const turns = 2 + Math.round(resistance / 10);
  const [y, half, tall] = [at.y - 78 * size, 15 * size, 6 * size];
  const wire = [{ x: at.x - 6 * size, y: at.y - 40 * size }, { x: at.x - half, y }];
  for (let i = 0; i < turns; i++) {
    const x = at.x - half + ((i + 0.5) * 2 * half) / turns;
    wire.push({ x: x - half / turns / 2, y: y - tall }, { x: x + half / turns / 2, y: y + tall * 0.6 });
  }
  wire.push({ x: at.x + half, y }, { x: at.x + 6 * size, y: at.y - 40 * size });
  stroke(ctx, wire, glow > 0.02 ? "#C4501C" : "#26305A", 2.4 * size);
  ctx.globalAlpha = Math.min(1, glow * 2);
  stroke(ctx, wire, "#FFFDF0", 2.6 * size);
  ctx.globalAlpha = 1;
}

export const circuitScene: Scene = {
  handle: () => null,
  draw(ctx, stage, theme, { params, frame, showNumbers }) {
    const p = params as CircuitParams;
    const c = solveCircuit(p);
    const { size, left, right, plus, leg, battery, bulbs, row, back, front } = layout(stage);
    const [a, b] = bulbs;
    const [lane, minus] = [12 * size, left + 20 * size];
    // Wires meet the parts at the height of their screws.
    const level = row - 14 * size;
    const wires = p.parallel
      ? [
          // Each bulb has its own way round, side by side with the other's.
          { current: c.current2, corners: [[plus, level], [plus + 8 * size, level], [plus + 8 * size, back - lane], [b - leg, back - lane], [b - leg, level], [b + leg, level], [b + leg, front + lane], [left - lane * 0.5, front + lane], [left - lane * 0.5, level], [minus, level]] },
          { current: c.current1, corners: [[plus, level], [plus + 8 * size + lane, level], [plus + 8 * size + lane, back], [a - leg, back], [a - leg, level], [a + leg, level], [a + leg, front], [left + lane * 0.5, front], [left + lane * 0.5, level], [minus, level]] },
        ]
      : [{ current: c.current, corners: [[plus, level], [right, level], [right, front], [left, front], [left, level], [minus, level]] }];
    const paths = wires.map(({ current, corners }) => ({ current, wire: bend(corners.map(([x, y]) => ({ x, y })), 16 * size) }));

    // No light and no movement before a prediction, because they give it away.
    const glow = [c.current1 * c.voltage1, c.current2 * c.voltage2].map((power) => (showNumbers ? brightness(power) : 0));
    glow.forEach((g, i) => {
      if (g === 0) return;
      ctx.globalAlpha = 0.5 * g;
      ctx.fillStyle = theme.heat;
      for (const k of [1, 0.6]) {
        ctx.beginPath();
        ctx.ellipse(bulbs[i], row + 4 * size, (60 + 90 * g) * size * k, (16 + 18 * g) * size * k, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      paintGlow(ctx, { x: bulbs[i], y: row - 86 * size }, (24 + 21 * g) * size, theme.heat, 0.35 + 0.65 * g);
    });

    for (const { wire } of paths) {
      stroke(ctx, wire, WIRE, 6.5 * size, { edge: theme.paper });
      stroke(ctx, wire.map(({ x, y }) => ({ x, y: y - 1.6 * size })), WIRE_L, 1.6 * size);
    }
    // Large currents are squeezed a little, or they would only be a blur.
    for (const { wire, current } of paths) charges(ctx, theme, wire, frame.state[0] * 52 * current ** 0.7 * size, size);

    drawSprite(ctx, CELL, { x: battery, y: row + 12 * size }, size);
    ctx.fillStyle = theme.label;
    ctx.font = `800 ${Math.round(17 * size)}px ${theme.sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(`${p.voltage} V`, battery - 6 * size, row - 8 * size);

    [p.resistance1, p.resistance2].forEach((resistance, i) => {
      paintBulb(ctx, theme, { x: bulbs[i], y: row }, size, glow[i], resistance);
      plate(ctx, theme, `${stage.compact ? "" : `Bulb ${i + 1}: `}${resistance} Ω`, bulbs[i], row + (size < 1 ? 23 : 32), { size: size < 1 ? 14 : 15 });
    });

    ctx.fillStyle = theme.label;
    ctx.font = `600 15px ${theme.sans}`;
    ctx.textAlign = "center";
    ctx.fillText(showNumbers ? "Faster dots mean more current" : "The bulbs light up after you lock in", stage.width / 2, stage.ground + 28);
  },
};

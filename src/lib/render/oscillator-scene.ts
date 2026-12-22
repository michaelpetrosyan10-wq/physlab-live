import { oscillatorForces, type OscillatorParams } from "@/lib/physics";
import { fixed } from "@/lib/lab/format";
import { graphPaper, grip, haloText, vector, type Point, type Size, type Theme } from "./draw";
import type { Scene } from "./scene";

/** The view always spans this many meters either side of rest. */
const VIEW = 1.25;
const WALL = 28;

function layout(size: Size) {
  const surface = Math.round(size.height * 0.66);
  const usable = size.width - WALL - 90;
  const scale = usable / 2 / VIEW;
  const rest = WALL + 60 + usable / 2;
  return { surface, scale, rest, toScreen: (x: number) => rest + x * scale };
}

const blockSide = (mass: number, scale: number) => Math.min(scale * 0.5, 36 + 26 * Math.cbrt(mass / 5));

function spring(ctx: CanvasRenderingContext2D, theme: Theme, from: Point, to: Point) {
  const coils = 12;
  const lead = 10;
  const pitch = (to.x - from.x - 2 * lead) / coils;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(from.x + lead, from.y);
  for (let i = 0; i < coils; i++) {
    const x = from.x + lead + i * pitch;
    ctx.lineTo(x + pitch * 0.25, from.y - 11);
    ctx.lineTo(x + pitch * 0.75, from.y + 11);
  }
  ctx.lineTo(to.x - lead, to.y);
  ctx.lineTo(to.x, to.y);
  ctx.strokeStyle = theme.ink;
  ctx.lineWidth = 2;
  ctx.lineJoin = "round";
  ctx.stroke();
}

/** A piston in a cylinder, the textbook symbol for a damper. */
function damper(ctx: CanvasRenderingContext2D, theme: Theme, from: Point, to: Point, restX: number) {
  const cylinderEnd = from.x + (restX - from.x) * 0.62;
  const piston = Math.min(cylinderEnd - 4, from.x + (to.x - from.x) * 0.5);
  ctx.strokeStyle = theme.muted;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cylinderEnd, from.y - 8);
  ctx.lineTo(from.x + 14, from.y - 8);
  ctx.lineTo(from.x + 14, from.y + 8);
  ctx.lineTo(cylinderEnd, from.y + 8);
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(from.x + 14, from.y);
  ctx.moveTo(piston, from.y - 6);
  ctx.lineTo(piston, from.y + 6);
  ctx.moveTo(piston, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.stroke();
}

export const oscillatorScene: Scene = {
  handle(size, { params }) {
    const { surface, scale, toScreen, rest } = layout(size);
    const side = blockSide(params.mass, scale);
    return {
      x: toScreen(params.displacement),
      y: surface - side / 2,
      radius: Math.max(30, side / 2 + 8),
      drag: (pointer) => ({
        key: "displacement",
        value: Math.round(((pointer.x - rest) / scale) * 20) / 20,
      }),
    };
  },

  draw(ctx, size, theme, input) {
    const { params, frame, idle, showNumbers, showVectors } = input;
    const p = params as OscillatorParams;
    const { surface, scale, rest, toScreen } = layout(size);
    const side = blockSide(p.mass, scale);
    graphPaper(ctx, size, theme, { x: rest, y: surface }, scale / 4);

    ctx.fillStyle = theme.fill;
    ctx.globalAlpha = 0.16;
    ctx.fillRect(0, surface - side - 50, WALL, side + 50);
    ctx.fillRect(0, surface, size.width, 10);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(WALL, surface - side - 50);
    ctx.lineTo(WALL, surface);
    ctx.lineTo(size.width, surface);
    ctx.stroke();

    // Ruler.
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = ctx.fillStyle = theme.muted;
    ctx.font = `12px ${theme.sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    for (const x of [-1, -0.5, 0, 0.5, 1]) {
      const sx = toScreen(x);
      ctx.beginPath();
      ctx.moveTo(sx, surface + 10);
      ctx.lineTo(sx, surface + 18);
      ctx.stroke();
      ctx.fillText(x === 0 ? "0" : `${fixed(x, 1)} m`, sx, surface + 34);
    }
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(rest, surface - side - 92);
    ctx.lineTo(rest, surface);
    ctx.stroke();
    ctx.setLineDash([]);
    haloText(ctx, "Rest position", rest, surface - side - 100, theme.muted, theme);

    const x = toScreen(frame.x);
    const middle = surface - side / 2;
    const face = x - side / 2;
    spring(ctx, theme, { x: WALL, y: middle - side * 0.2 }, { x: face, y: middle - side * 0.2 });
    if (p.damping > 0) {
      damper(ctx, theme, { x: WALL, y: middle + side * 0.26 }, { x: face, y: middle + side * 0.26 }, rest - side / 2);
    }

    ctx.beginPath();
    ctx.roundRect(face, surface - side, side, side, 5);
    ctx.fillStyle = theme.fill;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = theme.ink;
    ctx.stroke();

    if (showVectors) {
      const forces = oscillatorForces(p, frame.x, frame.vx);
      // Scaled to the largest spring force in this run, so arrows are comparable.
      const largest = Math.max(1e-6, p.springConstant * Math.abs(p.displacement));
      const perNewton = Math.min(120, scale * 0.6) / largest;
      const value = (n: number) => (showNumbers ? `${fixed(Math.abs(n), 1)} N` : undefined);
      // Stacked above the block, where the spring and damper cannot hide them.
      const row = (n: number) => ({ x, y: surface - side - 20 - n * 26 });
      vector(ctx, size, theme, row(0), { x: forces.spring * perNewton, y: 0 }, theme.stored, {
        symbol: "F_s", value: value(forces.spring),
      });
      vector(ctx, size, theme, row(1), { x: forces.damper * perNewton, y: 0 }, theme.heat, {
        symbol: "F_d", value: value(forces.damper),
      });
      const fastest = Math.max(1e-6, Math.abs(p.displacement) * Math.sqrt(p.springConstant / p.mass));
      vector(ctx, size, theme, row(2), { x: (frame.vx / fastest) * 90, y: 0 }, theme.motion, {
        symbol: "v", value: `${fixed(Math.abs(frame.vx), 2)} m/s`,
      });
    }

    if (idle && input.editable) {
      grip(ctx, theme, { x, y: middle }, input.dragging);
      ctx.font = `12px ${theme.sans}`;
      ctx.textAlign = "center";
      haloText(ctx, "Drag to stretch or compress", x, surface + 58, theme.muted, theme);
    }
  },
};

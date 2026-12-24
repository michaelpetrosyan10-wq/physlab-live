import { fixed } from "@/lib/lab/format";
import { FRAME_INTERVAL, type SimulationRun } from "@/lib/physics";
import { carBody, wheel } from "@/lib/worlds/motion";
import { niceStep, plate, tickLabel, type Point } from "../draw";
import { arrow, tag } from "../labels";
import type { Scene, SceneInput, SceneTheme } from "../scene";
import { disc } from "../shapes";
import { drawSprite, type Sprite } from "../sprite";
import type { Stage } from "../stage";

/* ---- The salt flat ---- */

const BODY: Sprite = { markup: `<g transform="translate(-68 -39.5)">${carBody()}</g>`, box: [-82, -50, 154, 52] };
const WHEEL: Sprite = { markup: wheel(), box: [-11, -11, 22, 22] };
const WHEELS = [-42, 40];
const WHEEL_R = 9.5;
const CREAM = "#FFE7C2";
const NIGHT = "#22163F";
/** Pixels below the ground line: the tires, the dots going out and coming back, and the ruler. */
const TIRES = 9;
const LANES = [25, 47];
const RULER = 60;

/** Fits the whole drive on the stage, with room for the car and its arrows at both ends. */
function camera({ width, compact }: Stage, { run, showNumbers }: SceneInput) {
  let low = 0;
  let high = 0;
  for (const f of run.frames) {
    low = Math.min(low, f.x);
    high = Math.max(high, f.x);
  }
  // Before a prediction the view must not show how far the car will go.
  if (!showNumbers) [low, high] = [0, 1];
  const size = Math.max(0.72, Math.min(1.4, width / 900));
  const reach = compact ? 62 : Math.min(130, width * 0.1);
  const pad = Math.max(82 * size, reach) + 12;
  // Very short drives stay short, instead of filling the screen.
  const scale = (width - 2 * pad) / Math.max(high - low, 8);
  return { low, size, reach, scale, sx: (x: number) => pad + (x - low) * scale };
}

/** Exhaust from the tail when speeding up forward, from the nose when the push is backward. */
function paintJet(ctx: CanvasRenderingContext2D, at: Point, size: number, acceleration: number, t: number) {
  const forward = acceleration > 0;
  const nozzle = { x: at.x + (forward ? -76 : 66) * size, y: at.y - (forward ? 20 : 15) * size };
  const flicker = 1 + 0.12 * Math.sin(t * 47) + 0.08 * Math.sin(t * 83);
  const length = (14 + 12 * Math.abs(acceleration)) * size * flicker * (forward ? -1 : 1);
  for (const [k, half, color] of [[1, 8, "#FFD45E"], [0.55, 4.5, "#FFFFFF"]] as const) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(nozzle.x, nozzle.y - half * size);
    ctx.quadraticCurveTo(nozzle.x + length * k * 0.5, nozzle.y - half * size, nozzle.x + length * k, nozzle.y);
    ctx.quadraticCurveTo(nozzle.x + length * k * 0.5, nozzle.y + half * size, nozzle.x, nozzle.y + half * size);
    ctx.fill();
  }
}

/** One dot for each second so far, numbered, with the distance covered between them. */
function paintDots(
  ctx: CanvasRenderingContext2D, stage: Stage, theme: SceneTheme, run: SimulationRun, until: number, sx: (x: number) => number,
) {
  const r = stage.compact ? 9.5 : 10.5;
  const start = Math.sign(run.frames[0].vx);
  const dots: { x: number; at: Point }[] = [];
  for (let t = 0; t <= until + 1e-9; t++) {
    const f = run.frames[Math.min(run.frames.length - 1, Math.round(t / FRAME_INTERVAL))];
    // Coming back, the car uses a second lane, so the dots never land on each other.
    const back = f.vx * start < -1e-9;
    dots.push({ x: f.x, at: { x: sx(f.x), y: stage.ground + LANES[back ? 1 : 0] } });
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  dots.forEach(({ x, at }, i) => {
    const next = dots[i + 1];
    if (!next || next.at.y !== at.y) return;
    const gap = Math.abs(next.at.x - at.x);
    const text = `${fixed(Math.abs(next.x - x), 1).replace(/\.0$/, "")} m`;
    ctx.font = `700 14px ${theme.sans}`;
    const w = ctx.measureText(text).width;
    const middle = (at.x + next.at.x) / 2;
    ctx.fillStyle = CREAM;
    if (gap > 2 * r + w + 10) {
      ctx.fillText(text, middle, at.y + 5);
      const bar = gap / 2 - r - w / 2 - 11;
      if (bar > 5) {
        ctx.globalAlpha = 0.6;
        ctx.fillRect(middle - gap / 2 + r + 5, at.y - 1, bar, 2);
        ctx.fillRect(middle + w / 2 + 6, at.y - 1, bar, 2);
        ctx.globalAlpha = 1;
      }
    }
  });
  // Crowded dots stay small, and go under the ones that have room for a number.
  const numbered: [text: string, at: Point][] = [];
  dots.forEach(({ at }, i) => {
    const last = numbered.findLast(([, other]) => other.y === at.y);
    if (!last || Math.abs(at.x - last[1].x) > 2 * r + 1) numbered.push([String(i), at]);
    else disc(ctx, at, 4, CREAM);
  });
  ctx.font = `700 13px ${theme.sans}`;
  for (const [text, at] of numbered) {
    disc(ctx, at, r, CREAM);
    ctx.fillStyle = NIGHT;
    ctx.fillText(text, at.x, at.y + 4.5);
  }
}

export const motionScene: Scene = {
  handle: () => null,
  draw(ctx, stage, theme, input) {
    const { params, run, frame, idle, showNumbers, showVectors } = input;
    const { width, top: ceiling, ground, compact } = stage;
    const { low, size, reach, scale, sx } = camera(stage, input);
    const { velocity, acceleration, time } = params;
    const done = !idle && frame.t >= run.duration - 1e-9;
    const returns = velocity * (velocity + acceleration * time) < 0;

    // The ruler, once numbers are allowed.
    ctx.fillStyle = theme.label;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.font = `700 15px ${theme.sans}`;
    if (showNumbers) {
      const step = niceStep((compact ? 78 : 110) / scale);
      ctx.globalAlpha = 0.45;
      ctx.fillRect(0, ground + RULER, width, 2);
      ctx.globalAlpha = 1;
      const edge = 28;
      for (let i = Math.ceil((low - (sx(low) - edge) / scale) / step); sx(i * step) <= width - edge; i++) {
        const x = sx(i * step);
        ctx.fillRect(x - 1.5, ground + RULER - 3, 3, 8);
        ctx.fillText(i === 0 ? "Start" : `${tickLabel(i * step, step)} m`, x, ground + RULER + 19);
      }
    } else {
      ctx.fillText("Scale appears after you lock in", width / 2, ground + RULER + 19);
    }
    if (idle || !returns) {
      ctx.fillStyle = CREAM;
      ctx.font = `600 ${compact ? 14 : 15}px ${theme.sans}`;
      ctx.fillText(idle ? "The car drops a dot every second" : "One dot every second", width / 2, ground + LANES[1] + 4);
    }
    if (!idle) paintDots(ctx, stage, theme, run, frame.t, sx);

    const x = sx(frame.x);
    const tires = ground + TIRES;
    ctx.fillStyle = NIGHT;
    ctx.beginPath();
    ctx.ellipse(x, tires, 72 * size, 3 * size, 0, 0, Math.PI * 2);
    ctx.fill();
    const running = !idle && !done;
    if (running) {
      // Streaks of air behind the car, longer when it is faster.
      const tail = x - Math.sign(frame.vx) * 78 * size;
      ctx.fillStyle = "#FFFFFF";
      for (const [y, k] of [[42, 0.7], [30, 1], [8, 0.8]]) {
        const long = -frame.vx * 6 * k * size;
        ctx.fillRect(tail, tires - y * size, Math.max(-110, Math.min(110, long)), 2.5);
      }
      if (acceleration !== 0) paintJet(ctx, { x, y: tires }, size, acceleration, frame.t);
    }
    drawSprite(ctx, BODY, { x, y: tires }, size);
    for (const offset of WHEELS) {
      const r = WHEEL_R * size;
      drawSprite(ctx, WHEEL, { x: x + offset * size, y: tires - r }, size, ((frame.x * scale) / r) % (Math.PI * 2));
    }

    const roof = tires - 50 * size;
    if (done && showNumbers) {
      const text = Math.abs(frame.x) < 0.05 ? "Back at the start" : `${fixed(Math.abs(frame.x), 1)} m from the start`;
      ctx.fillStyle = theme.paper;
      ctx.fillRect(x - 2, roof - 26, 4, 34);
      plate(ctx, theme, text, x, roof - 26, { size: compact ? 19 : 26, background: "#FFFFFF", color: "#10282D", within: width });
      return;
    }
    if (!showVectors) return;
    // The fastest moment of the drive sets the scale. Before a prediction that is a secret, so the fastest start does.
    const top = showNumbers ? Math.max(Math.abs(velocity), Math.abs(velocity + acceleration * time), 1) : 20;
    const tight = compact || ground - ceiling < 220;
    const row = roof - (tight ? 12 : 20);
    const arrows = [
      { y: row, long: (frame.vx / top) * reach, color: theme.motion, text: `Velocity ${fixed(frame.vx, 1)} m/s` },
      { y: row - (tight ? 28 : 34), long: (acceleration / 5) * reach * 0.9, color: theme.heat, text: `Acceleration ${fixed(acceleration, 1)} m/s²` },
    ];
    // Both labels go to the same side of the car, the one with more room.
    const side = x < width / 2 ? 1 : -1;
    for (const { y, long, color, text } of arrows) {
      arrow(ctx, theme, { x, y }, { x: long, y: 0 }, color);
      const end = side > 0 ? Math.max(0, long) : Math.min(0, long);
      tag(ctx, stage, theme, text, color, [], (w) => [{ x: x + end + side * (12 + w / 2), y }]);
    }
  },
};

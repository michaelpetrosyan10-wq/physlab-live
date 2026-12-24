import { fixed } from "@/lib/lab/format";
import { measurePendulumPeriod, type PendulumParams } from "@/lib/physics";
import { bearing } from "@/lib/worlds/pendulum";
import { plate, stroke, type Point } from "../draw";
import { arrow, boxesAlong, tag, type Box } from "../labels";
import type { Scene } from "../scene";
import { disc, paintBall } from "../shapes";
import { drawSprite, type Sprite } from "../sprite";
import type { Stage } from "../stage";

const BEARING: Sprite = { markup: bearing(), box: [-34, -26, 68, 52] };
const BRASS = "#F0C368";
const LONGEST = 4;

/** Things grow with the stage. */
const sizeOf = ({ compact, ground, top }: Stage) => (compact ? 0.72 : Math.max(0.7, Math.min(1.4, (ground - top) / 340)));
const bobRadius = (stage: Stage, mass: number) => sizeOf(stage) * (17 + 17 * Math.cbrt(mass / 10));

const layout = (stage: Stage, length: number) => {
  const pivot = { x: stage.width / 2, y: stage.top + (stage.compact ? 14 : 22) };
  // Less than in proportion, so 20 cm is still visible next to 4 m.
  const longest = Math.min(stage.ground - pivot.y - (stage.compact ? 28 : 40), stage.width / 2 - bobRadius(stage, 10) - 10);
  return { pivot, px: longest * (length / LONGEST) ** 0.36 };
};

const hang = (pivot: Point, px: number, angle: number): Point => ({
  x: pivot.x + Math.sin(angle) * px, y: pivot.y + Math.cos(angle) * px,
});

export const pendulumScene: Scene = {
  handle(stage, { params }) {
    const { pivot, px } = layout(stage, params.length);
    return {
      ...hang(pivot, px, (params.angle * Math.PI) / 180), radius: 38,
      drag: (q) => ({ key: "angle", value: Math.round((Math.atan2(q.x - pivot.x, q.y - pivot.y) * 180) / Math.PI) }),
    };
  },

  draw(ctx, stage, theme, input) {
    const { params, run, frame, idle, showNumbers, showVectors, dragging } = input;
    const { width, compact } = stage;
    const p = params as PendulumParams;
    const { pivot, px } = layout(stage, p.length);
    const release = (p.angle * Math.PI) / 180;
    const theta = frame.state[0];
    const at = hang(pivot, px, theta);
    const low = hang(pivot, px, 0);
    const r = bobRadius(stage, p.mass);
    const dots = { dash: [0, 11], edge: theme.paper };

    // The arc it swings along, and straight down.
    const arc = Array.from({ length: 41 }, (_, i) => hang(pivot, px, release * (i / 20 - 1)));
    stroke(ctx, arc, theme.ink, 3.5, dots);
    stroke(ctx, [pivot, low], theme.ink, 3, dots);

    // The beam it hangs from, right across the tower.
    const size = sizeOf(stage);
    const beam = 16 * size;
    ctx.fillStyle = "#5B3517";
    ctx.fillRect(0, pivot.y - beam, width, beam);
    ctx.fillStyle = "#8A5628";
    ctx.fillRect(0, pivot.y - beam, width, 4);

    const taken: Box[] = [
      [at.x - r - 4, at.y - r - 4, 2 * r + 8, 2 * r + 8], ...boxesAlong(pivot, { x: at.x - pivot.x, y: at.y - pivot.y }, 14),
      [0, 0, width, pivot.y + 4],
    ];
    const lift = low.y - at.y;
    const showHeight = showVectors && lift > (compact ? 10 : 14);
    if (showHeight) {
      stroke(ctx, [{ x: pivot.x, y: at.y }, at], theme.stored, 2.5, { edge: theme.paper });
      arrow(ctx, theme, low, { x: 0, y: -lift }, theme.stored);
      taken.push(...boxesAlong(low, { x: 0, y: -lift }), ...boxesAlong({ x: pivot.x, y: at.y }, { x: at.x - pivot.x, y: 0 }, 10));
    }

    stroke(ctx, [pivot, at], BRASS, 7 * size, { edge: theme.paper });
    drawSprite(ctx, BEARING, pivot, size * 0.85);
    disc(ctx, at, r + (compact ? 3 : 4), BRASS);
    paintBall(ctx, at, r);

    const speed = Math.hypot(frame.vx, frame.vy);
    if (showVectors && !idle) {
      const fastest = Math.sqrt(2 * p.gravity * p.length * (1 - Math.cos(release)));
      const reach = compact ? 58 : 110 * size;
      const go = { x: (frame.vx / fastest) * reach, y: (-frame.vy / fastest) * reach };
      const long = Math.hypot(go.x, go.y);
      if (long > 6) {
        const from = { x: at.x + (go.x / long) * (r + 5), y: at.y + (go.y / long) * (r + 5) };
        const tip = { x: from.x + go.x, y: from.y + go.y };
        const side = Math.sign(go.x);
        arrow(ctx, theme, from, go, theme.motion);
        taken.push(...boxesAlong(from, go));
        tag(ctx, stage, theme, `Speed ${fixed(speed, 1)} m/s`, theme.motion, taken, (w) => [
          { x: tip.x + side * (w / 2 + 12), y: tip.y }, { x: tip.x, y: tip.y + 26 }, { x: tip.x, y: tip.y - 26 },
          { x: tip.x + side * (w / 2 + 6), y: tip.y + 22 }, { x: tip.x, y: tip.y + 46 },
        ]);
      }
    }
    if (showHeight) {
      const side = Math.sign(at.x - pivot.x) || 1;
      tag(ctx, stage, theme, "Height", theme.stored, taken, (w) => [
        { x: pivot.x - side * (w / 2 + 14), y: low.y - lift / 2 }, { x: pivot.x - side * (w / 2 + 14), y: low.y },
        { x: pivot.x, y: low.y + 22 },
      ]);
    }

    // The answer to the question, once the ball has been there and back.
    const period = !idle && showNumbers ? measurePendulumPeriod(run, p) : null;
    if (period !== null && frame.t >= period) {
      const swings = Math.floor(frame.t / period + 1e-6);
      const y = stage.top + (compact ? 40 : 66);
      const x = compact ? 16 : width / 2 + Math.max(px * Math.sin(release), 150) + 70;
      if (compact) plate(ctx, theme, `One swing: ${fixed(period)} s`, x, y, { align: "left", size: 15, background: "#FFFFFF", color: "#10282D" });
      else {
        plate(ctx, theme, `One full swing: ${fixed(period)} s`, x, y, { align: "left", size: width < 900 ? 20 : 24, background: "#FFFFFF", color: "#10282D", within: width - 8 });
        plate(ctx, theme, swings === 1 ? "There and back once" : `${swings} swings, all the same`, x, y + 32, { align: "left", within: width - 8 });
      }
    }

    if (idle && input.editable) {
      if (dragging) {
        ctx.beginPath();
        ctx.arc(at.x, at.y, r + 5, 0, Math.PI * 2);
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#FFFFFF";
        ctx.stroke();
      }
      tag(ctx, stage, theme, "Drag to lift", theme.label, taken, (w) => [
        { x: at.x + r + 18 + w / 2, y: at.y }, { x: at.x, y: at.y + r + 22 }, { x: at.x, y: at.y - r - 22 },
      ]);
    }
  },
};

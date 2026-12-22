import {
  dragForce, frameIndexAt, idealPosition, idealProjectile, measureMaxHeight, measureRange,
  type ProjectileParams,
} from "@/lib/physics";
import { fixed } from "@/lib/lab/format";
import { graphPaper, grip, haloText, niceStep, tickLabel, vector, type Point, type Size } from "./draw";
import type { Scene, SceneInput } from "./scene";

const MARGIN = { left: 56, right: 48, top: 56, bottom: 44 };
const BARREL = 46;
const VELOCITY_PX = 84;
const WEIGHT_PX = 42;

/** Maps meters to pixels at equal scale on both axes, fitting the whole flight. */
function camera(size: Size, { params, run, showIdeal, prediction, showNumbers }: SceneInput) {
  const p = params as ProjectileParams;
  const ideal = idealProjectile(p);
  let width = measureRange(run);
  let height = measureMaxHeight(run);
  if (showIdeal) {
    width = Math.max(width, ideal.range);
    height = Math.max(height, ideal.maxHeight);
  }
  // Keep the prediction flag in view unless the guess is wildly long.
  if (prediction !== null && showNumbers) width = Math.max(width, Math.min(prediction, width * 2));

  const scale = Math.min(
    (size.width - MARGIN.left - MARGIN.right) / Math.max(width, 0.01),
    (size.height - MARGIN.top - MARGIN.bottom) / Math.max(height, 0.01),
  );
  const origin = { x: MARGIN.left, y: size.height - MARGIN.bottom };
  const toScreen = (x: number, y: number): Point => ({ x: origin.x + x * scale, y: origin.y - y * scale });
  return { scale, origin, toScreen };
}

export const projectileScene: Scene = {
  handle(size, { params }) {
    const angle = (params.angle * Math.PI) / 180;
    const origin = { x: MARGIN.left, y: size.height - MARGIN.bottom };
    const reach = BARREL + 22;
    return {
      x: origin.x + Math.cos(angle) * reach,
      y: origin.y - Math.sin(angle) * reach,
      radius: 30,
      drag: (pointer) => ({
        key: "angle",
        value: Math.round((Math.atan2(origin.y - pointer.y, pointer.x - origin.x) * 180) / Math.PI),
      }),
    };
  },

  draw(ctx, size, theme, input) {
    const { params, run, frame, idle, showNumbers, prediction, showVectors, showIdeal } = input;
    const p = params as ProjectileParams;
    const { scale, origin, toScreen } = camera(size, input);
    const step = niceStep(90 / scale);
    graphPaper(ctx, size, theme, origin, showNumbers ? step * scale : 90);

    // Ground, with distance marks once numbers are allowed.
    ctx.fillStyle = theme.fill;
    ctx.globalAlpha = 0.12;
    ctx.fillRect(0, origin.y, size.width, size.height - origin.y);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, origin.y);
    ctx.lineTo(size.width, origin.y);
    ctx.stroke();

    ctx.font = `12px ${theme.sans}`;
    if (showNumbers) {
      ctx.fillStyle = theme.muted;
      ctx.textBaseline = "alphabetic";
      ctx.textAlign = "center";
      for (let x = 0; origin.x + x * scale < size.width - 24; x += step) {
        ctx.fillText(x === 0 ? "0" : `${tickLabel(x, step)} m`, origin.x + x * scale, origin.y + 18);
      }
      ctx.textAlign = "right";
      for (let y = step; origin.y - y * scale > 30; y += step) {
        ctx.fillText(tickLabel(y, step), origin.x - 12, origin.y - y * scale + 4);
      }
    } else {
      ctx.textAlign = "center";
      ctx.fillStyle = theme.muted;
      ctx.fillText("Scale appears after you lock in", size.width / 2, origin.y + 20);
    }

    const { flightTime } = idealProjectile(p);
    if (showIdeal && showNumbers) {
      ctx.strokeStyle = theme.muted;
      ctx.lineWidth = 1.75;
      ctx.setLineDash([2, 6]);
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const at = idealPosition(p, (flightTime * i) / 80);
        const s = toScreen(at.x, Math.max(0, at.y));
        ctx.lineTo(s.x, s.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      const top = idealPosition(p, flightTime * 0.5);
      const label = toScreen(top.x, top.y);
      ctx.font = `12px ${theme.sans}`;
      ctx.textAlign = "center";
      haloText(ctx, "No air", label.x, label.y - 10, theme.muted, theme);
    }

    if (prediction !== null && showNumbers) {
      const flag = toScreen(prediction, 0);
      const x = Math.min(size.width - 14, Math.max(14, flag.x));
      ctx.strokeStyle = ctx.fillStyle = theme.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, origin.y);
      ctx.lineTo(x, origin.y - 40);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, origin.y - 40);
      ctx.lineTo(x - 16, origin.y - 34);
      ctx.lineTo(x, origin.y - 28);
      ctx.fill();
      ctx.font = `500 12px ${theme.sans}`;
      const text = "Your prediction";
      const half = ctx.measureText(text).width / 2 + 4;
      ctx.textAlign = "center";
      haloText(ctx, text, Math.min(size.width - half, Math.max(half, x)), origin.y - 48, theme.ink, theme);
    }

    // Path so far. Long flights skip frames that would land on the same pixels.
    if (!idle) {
      const end = frameIndexAt(run.frames, frame.t);
      const stride = Math.max(1, Math.floor(end / 400));
      ctx.strokeStyle = theme.ink;
      ctx.lineWidth = 2.5;
      ctx.lineJoin = "round";
      ctx.beginPath();
      for (let i = 0; i <= end; i += stride) {
        const s = toScreen(run.frames[i].x, run.frames[i].y);
        ctx.lineTo(s.x, s.y);
      }
      const now = toScreen(frame.x, frame.y);
      ctx.lineTo(now.x, now.y);
      ctx.stroke();
    }

    // Launcher.
    const angle = (p.angle * Math.PI) / 180;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, size.width, origin.y);
    ctx.clip();
    ctx.translate(origin.x, origin.y);
    ctx.fillStyle = theme.fill;
    ctx.rotate(-angle);
    ctx.beginPath();
    ctx.roundRect(0, -9, BARREL - 10, 18, 5);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = theme.ink;
    ctx.beginPath();
    ctx.arc(origin.x, origin.y, 13, Math.PI, 0);
    ctx.fill();

    const at = toScreen(frame.x, frame.y);
    if (!idle) {
      ctx.beginPath();
      ctx.arc(at.x, at.y, 9, 0, Math.PI * 2);
      ctx.fillStyle = theme.ink;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = theme.paper;
      ctx.stroke();
    }

    if (showVectors && !idle) {
      const perVelocity = VELOCITY_PX / p.speed;
      const drag = dragForce(p, frame.vx, frame.vy);
      const size_ = Math.hypot(drag.x, drag.y);
      // Drag is drawn relative to the ball's weight, with a cap on its length.
      const perNewton = size_ === 0 ? 0 : Math.min(WEIGHT_PX / (p.mass * p.gravity), 110 / size_);
      vector(ctx, size, theme, at, { x: drag.x * perNewton, y: -drag.y * perNewton }, theme.heat, {
        symbol: "F_drag", value: `${fixed(size_)} N`,
      });
      vector(ctx, size, theme, at, { x: frame.vx * perVelocity, y: 0 }, theme.motion, {
        symbol: "v_x", value: `${fixed(frame.vx, 1)} m/s`,
      });
      vector(ctx, size, theme, at, { x: 0, y: -frame.vy * perVelocity }, theme.stored, {
        symbol: "v_y", value: `${fixed(frame.vy, 1)} m/s`,
      });
    }

    if (idle && input.editable) {
      const handle = projectileScene.handle(size, input)!;
      grip(ctx, theme, handle, input.dragging);
      ctx.font = `12px ${theme.sans}`;
      ctx.textAlign = "left";
      haloText(ctx, "Drag to aim", handle.x + 18, handle.y + 4, theme.muted, theme);
    }
  },
};

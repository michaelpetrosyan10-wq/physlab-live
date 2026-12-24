import { cannonBarrel, cannonCarriage, PEOPLE, person } from "@/lib/art/kit";
import { fixed } from "@/lib/lab/format";
import {
  dragForce, frameIndexAt, idealPosition, idealProjectile, measureMaxHeight, measureRange, type ProjectileParams,
} from "@/lib/physics";
import { grip, niceStep, plate, stroke, tickLabel, vector, type Point } from "../draw";
import type { Scene, SceneInput } from "../scene";
import { paintBall } from "../shapes";
import { drawSprite, type Sprite } from "../sprite";
import type { Stage } from "../stage";

const BARREL: Sprite = { markup: cannonBarrel(), box: [-30, -15, 80, 30] };
const CARRIAGE: Sprite = { markup: cannonCarriage(), box: [-36, -6, 62, 38] };
const CREW: Sprite = { markup: person(0, 0, 1.05, PEOPLE.sam), box: [-12, -60, 24, 64] };
/** Height of the cannon's axle above the ground, at full size. */
const AXLE = 29;
/** A soft dark edge that keeps white lines readable on snow and sky. */
const EDGE = "rgba(16, 40, 45, 0.4)";

/** Maps meters to pixels at equal scale on both axes, fitting the whole flight. */
function camera(stage: Stage, { params, run, showIdeal, prediction, showNumbers }: SceneInput) {
  const { compact, width, top, ground } = stage;
  const p = params as ProjectileParams;
  const ideal = idealProjectile(p);
  let far = measureRange(run);
  let high = measureMaxHeight(run);
  if (showIdeal) {
    far = Math.max(far, ideal.range);
    high = Math.max(high, ideal.maxHeight);
  }
  // Keep the prediction in view unless the guess is wildly long.
  if (prediction !== null && showNumbers) far = Math.max(far, Math.min(prediction, far * 2));

  const size = compact ? 0.72 : 1;
  const x0 = compact ? 54 : 112;
  const axle = { x: x0, y: ground - AXLE * size };
  // Halfway through the flight, half of the axle's height is still added.
  const room = ground - (AXLE * size) / 2 - top;
  const scale = Math.min((width - x0 - (compact ? 34 : 74)) / Math.max(far, 0.5), room / Math.max(high, 0.1));
  /**
   * The ball leaves from the axle, a little above the ground, yet x and y are
   * measured from the ground. The gap closes over the flight; `done` is the
   * share of it that has passed.
   */
  const toScreen = (x: number, y: number, done = 1): Point => ({
    x: x0 + x * scale,
    y: ground - y * scale - AXLE * size * Math.max(0, 1 - done),
  });
  return { scale, size, axle, ideal, toScreen };
}

function paintBeachBall(ctx: CanvasRenderingContext2D, at: Point, r: number, turn: number) {
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? "#FFFFFF" : i % 4 ? "#F4C14B" : "#FF6B35";
    ctx.beginPath();
    ctx.moveTo(at.x, at.y);
    ctx.arc(at.x, at.y, r, turn + (i * Math.PI) / 3, turn + ((i + 1) * Math.PI) / 3 + 0.02);
    ctx.fill();
  }
}

/** Half the width of the "Your prediction" sign, in px. */
const GUESS_HALF = 68;

interface SignStyle {
  big?: boolean;
  /** Where the words go, when not centered on the post. */
  align?: "left" | "right" | "center";
  at?: number;
}

export const projectileScene: Scene = {
  handle(stage, input) {
    const { axle, size } = camera(stage, input);
    const angle = (input.params.angle * Math.PI) / 180;
    const reach = 90 * size;
    return {
      x: axle.x + Math.cos(angle) * reach,
      y: axle.y - Math.sin(angle) * reach,
      radius: 34,
      drag: (pointer) => ({
        key: "angle",
        value: Math.round((Math.atan2(axle.y - pointer.y, pointer.x - axle.x) * 180) / Math.PI),
      }),
    };
  },

  draw(ctx, stage, theme, input) {
    const { params, run, frame, idle, showNumbers, prediction, showVectors, showIdeal, variant } = input;
    const { width, ground, compact } = stage;
    const p = params as ProjectileParams;
    const { scale, size, axle, ideal, toScreen } = camera(stage, input);
    const landed = !idle && frame.t >= run.duration - 1e-9;

    // Distance marks, once numbers are allowed.
    ctx.fillStyle = theme.label;
    ctx.font = `700 15px ${theme.sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    if (showNumbers) {
      const step = niceStep((compact ? 70 : 110) / scale);
      for (let x = 0; axle.x + x * scale < width - 22; x += step) {
        const sx = axle.x + x * scale;
        ctx.fillRect(sx - 1.5, ground, 3, 11);
        ctx.fillText(x === 0 ? "0" : `${tickLabel(x, step)} m`, sx, ground + 29);
      }
    } else {
      ctx.fillText("Scale appears after you lock in", width / 2, ground + 29);
    }

    // Where the ball would go without air.
    const noAir = showIdeal && showNumbers;
    const gap = (ideal.range - measureRange(run)) * scale;
    const guess = prediction !== null && showNumbers ? { x: Math.min(width - 14, toScreen(prediction, 0).x), height: compact ? 62 : 78 } : null;
    if (noAir) {
      const path = Array.from({ length: 81 }, (_, i) => {
        const at = idealPosition(p, (ideal.flightTime * i) / 80);
        return toScreen(at.x, Math.max(0, at.y), i / 80);
      });
      stroke(ctx, path, "#FFFFFF", 5, { dash: [0, 13], edge: EDGE });
      if (!(landed && gap > 40) && ideal.range * scale > 110 && ideal.maxHeight * scale > 40) {
        const tagAt = (t: number) => {
          const at = idealPosition(p, ideal.flightTime * t);
          return toScreen(at.x, at.y, t);
        };
        const down = tagAt(0.8);
        // Beside the way down, or beside the way up when the prediction's sign is in its place.
        const taken = guess && Math.abs(down.y - 6 - (ground - guess.height)) < 28 && Math.abs(down.x + 38 - guess.x) < GUESS_HALF + 42;
        const up = tagAt(0.3);
        if (taken) plate(ctx, theme, "No air", up.x - 16, up.y - 8, { align: "right" });
        else plate(ctx, theme, "No air", Math.min(down.x + 16, width - 64), down.y - 6, { align: "left" });
      }
    }

    // Path so far. Long flights skip frames that would land on the same pixels.
    const now = toScreen(frame.x, frame.y, frame.t / run.duration);
    if (!idle) {
      const end = frameIndexAt(run.frames, frame.t);
      const stride = Math.max(1, Math.floor(end / 400));
      const path: Point[] = [];
      for (let i = 0; i <= end; i += stride) {
        const f = run.frames[i];
        path.push(toScreen(f.x, f.y, f.t / run.duration));
      }
      path.push(now);
      stroke(ctx, path, "#FFFFFF", compact ? 4 : 5.5, { edge: EDGE });
    }

    /** A signpost standing on the ground at x. */
    const sign = (x: number, height: number, text: string, { big = false, align = "center", at = x }: SignStyle = {}) => {
      ctx.fillStyle = theme.paper;
      ctx.fillRect(x - 2, ground - height, 4, height);
      const style = big
        ? { size: compact ? 20 : 26, background: "#FFFFFF", color: "#10282D" }
        : { size: compact ? 15 : 17 };
      plate(ctx, theme, text, at, ground - height, { ...style, align, within: width });
    };
    if (landed && noAir && gap > 40) {
      sign(toScreen(ideal.range, 0).x, compact ? 34 : 42, `${compact ? "" : "No air: "}${fixed(ideal.range, 1)} m`);
    }
    if (guess) {
      // After a close guess the landing post would run through the words, so they stand beside it.
      const close = landed && Math.abs(guess.x - now.x) < GUESS_HALF + 6;
      const right = guess.x >= now.x && now.x + 2 * GUESS_HALF + 20 < width;
      const beside: SignStyle = close ? { align: right ? "left" : "right", at: now.x + (right ? 16 : -16) } : {};
      sign(guess.x, guess.height, "Your prediction", beside);
    }
    if (landed && showNumbers) sign(now.x, compact ? 92 : 118, `${fixed(measureRange(run), 1)} m`, { big: true });

    const radius = Math.min(24, (compact ? 8 : 10) + p.diameter * (compact ? 30 : 45));
    const ball = landed ? { x: now.x, y: now.y - radius * 0.8 } : now;
    if (showVectors && !idle && !landed) {
      const drag = dragForce(p, frame.vx, frame.vy);
      const force = Math.hypot(drag.x, drag.y);
      // Drag is drawn relative to the ball's weight, with a cap on its length.
      const perNewton = force === 0 ? 0 : Math.min((compact ? 32 : 48) / (p.mass * p.gravity), 120 / force);
      const pull = { x: drag.x * perNewton, y: -drag.y * perNewton };
      // Too short to see behind the ball means too small to matter.
      if (Math.hypot(pull.x, pull.y) > radius + 12) vector(ctx, stage, theme, ball, pull, theme.heat, { symbol: "Air drag" });
      const perSpeed = (compact ? 58 : 88) / p.speed;
      vector(ctx, stage, theme, ball, { x: frame.vx * perSpeed, y: -frame.vy * perSpeed }, theme.motion, { symbol: "Speed" });
    }
    if (!idle) {
      if (variant === "beach") paintBeachBall(ctx, ball, radius, frame.t * 3);
      else paintBall(ctx, ball, radius);
    }

    // In front of the ball, so the shot comes out of the barrel.
    drawSprite(ctx, CREW, { x: axle.x - 52 * size, y: ground - 1 }, size);
    drawSprite(ctx, BARREL, axle, size, (-p.angle * Math.PI) / 180);
    drawSprite(ctx, CARRIAGE, axle, size);

    if (idle && input.editable) {
      const handle = projectileScene.handle(stage, input)!;
      grip(ctx, theme.flare, handle, input.dragging);
      plate(ctx, theme, "Drag to aim", handle.x + 28, handle.y + 5, { align: "left" });
    }
  },
};

import { fixed } from "@/lib/lab/format";
import { centripetalForce, frameIndexAt, type CircularParams } from "@/lib/physics";
import { mast, swingCap } from "@/lib/worlds/circular";
import { stroke, type Point } from "../draw";
import { arrow, boxesAlong, tag, type Box } from "../labels";
import type { Scene } from "../scene";
import { disc, paintBall } from "../shapes";
import { drawSprite, type Sprite } from "../sprite";
import { onScenery, type Stage } from "../stage";

/** Hangs down from the hub. Taller than any stage needs, and cut off at its foot. */
const MAST: Sprite = { markup: mast(), box: [-14, 0, 28, 460] };
const CAP: Sprite = { markup: swingCap(), box: [-48, -34, 96, 48] };
const ROPE = "#FFE3B3";
/** We look across the circle from this far around, so that the start is at the front right. */
const VIEW = (48 * Math.PI) / 180;
const LONGEST = 3;
/** Longer strings look longer, but short ones stay big enough to see. */
const CURVE = 0.6;

/** The circle lies flat, so from the side it looks like an ellipse around the mast. */
function layout(stage: Stage, radius: number) {
  const { width, top, ground, compact } = stage;
  // Short stages, as in Predict mode, look at the circle more from the side.
  const short = compact || ground - top < 220;
  const high = top + (short ? 34 : 46);
  const low = ground - (short ? 22 : 34);
  const flat = (low - high) / 2;
  const across = Math.min(width / 2 - (compact ? 34 : 60), flat / (short && !compact ? 0.28 : 0.34));
  const tilt = Math.min(0.5, flat / across);
  const hub = { x: width / 2, y: (high + low) / 2 };
  /** Pixels from hub to ball. */
  const string = across * (radius / LONGEST) ** CURVE;
  /** A direction in the circle's own plane, seen on the screen. */
  const turn = (x: number, y: number): Point => ({
    x: x * Math.cos(VIEW) + y * Math.sin(VIEW),
    y: -(y * Math.cos(VIEW) - x * Math.sin(VIEW)) * tilt,
  });
  /** Things grow with the stage. */
  const size = compact ? 0.72 : Math.max(0.8, Math.min(1.35, across / 372));
  const foot = onScenery(stage).point(750, 478).y;
  return { hub, string, across, tilt, turn, size, foot };
}

export const circularScene: Scene = {
  handle(stage, { params }) {
    const { hub, string, across, turn } = layout(stage, params.radius);
    const out = turn(1, 0);
    const size = Math.hypot(out.x, out.y);
    return {
      x: hub.x + out.x * string, y: hub.y + out.y * string, radius: 34,
      drag: (q) => {
        const pixels = Math.max(1, ((q.x - hub.x) * out.x + (q.y - hub.y) * out.y) / size ** 2);
        return { key: "radius", value: LONGEST * (pixels / across) ** (1 / CURVE) };
      },
    };
  },

  draw(ctx, stage, theme, input) {
    const { params, run, frame, idle, showNumbers, showVectors, dragging } = input;
    const { compact } = stage;
    const p = params as CircularParams;
    const { hub, string, tilt, turn, size, foot } = layout(stage, p.radius);
    const place = ({ x, y }: Point): Point => {
      const s = turn((x / p.radius) * string, (y / p.radius) * string);
      return { x: hub.x + s.x, y: hub.y + s.y };
    };
    const at = place(frame);
    /** 1 at the front of the circle, -1 at the back. */
    const near = (at.y - hub.y) / (string * tilt);
    const r = size * (15 + 9 * Math.cbrt(p.mass)) * (1 + 0.14 * near);

    const paintMast = () => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(hub.x - 40, hub.y, 80, foot - hub.y);
      ctx.clip();
      drawSprite(ctx, MAST, hub, size);
      ctx.restore();
      drawSprite(ctx, CAP, hub, size * 0.9);
    };
    const paintRider = () => {
      stroke(ctx, [hub, at], ROPE, compact ? 3 : 4, { edge: theme.paper });
      paintBall(ctx, at, r);
    };

    // The whole circle, and the last part of it that the ball has covered.
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.setLineDash([0, 10]);
    ctx.beginPath();
    ctx.ellipse(hub.x, hub.y, string, string * tilt, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    if (near < 0) paintRider();
    paintMast();
    if (!idle) {
      const end = frameIndexAt(run.frames, frame.t);
      const third = (2 * Math.PI * p.radius) / p.speed / 3;
      const trail = run.frames.slice(Math.max(0, end - Math.min(28, Math.round(third * 60))), end + 1).map(place);
      stroke(ctx, [...trail, at], theme.flare, compact ? 5 : 7);
    }
    if (near >= 0) paintRider();
    disc(ctx, hub, compact ? 5 : 7, "#F4B942");

    const taken: Box[] = [[at.x - r - 2, at.y - r - 2, 2 * r + 4, 2 * r + 4]];
    if (showVectors) {
      const force = centripetalForce(p);
      const speed = Math.hypot(frame.vx, frame.vy);
      const room = string - r;
      // Longer in step with the force until it runs out of string, and thicker too.
      const long = showNumbers ? Math.min(room * 0.95, Math.max(24 * size, force * (compact ? 6.5 : 14 * size))) : room * 0.5;
      const weight = showNumbers ? Math.min(2.2, 0.9 + 0.16 * Math.sqrt(force)) : 1;
      const inward = turn(-frame.x / p.radius, -frame.y / p.radius);
      const ahead = turn(frame.vx / speed, frame.vy / speed);
      const start = (d: Point) => {
        const k = (r + 1) / Math.hypot(d.x, d.y);
        return { x: at.x + d.x * k, y: at.y + d.y * k };
      };
      const [pullFrom, goFrom] = [start(inward), start(ahead)];
      const pull = { x: inward.x * long, y: inward.y * long };
      const fast = speed * (compact ? 7.5 : 13 * size);
      const go = { x: ahead.x * fast, y: ahead.y * fast };

      // Without the pull, the ball would keep going the way it is moving now.
      const still = idle || frame.t >= run.duration - 1e-9;
      if (still && !dragging && !compact) {
        const free = 130;
        const from = { x: goFrom.x + go.x, y: goFrom.y + go.y };
        const path = { x: ahead.x * free, y: ahead.y * free };
        stroke(ctx, [from, { x: from.x + path.x, y: from.y + path.y }], theme.ink, 4, { dash: [0, 11], edge: theme.paper });
        taken.push(...boxesAlong(from, path, 14));
      }
      arrow(ctx, theme, goFrom, go, theme.motion);
      arrow(ctx, theme, pullFrom, pull, theme.stored, weight);
      taken.push(...boxesAlong(goFrom, go), ...boxesAlong(pullFrom, pull, 20 * weight));

      // The pull is named on the side of the string that the ball comes from.
      const middle = { x: pullFrom.x + pull.x * 0.5, y: pullFrom.y + pull.y * 0.5 };
      const goTip = { x: goFrom.x + go.x, y: goFrom.y + go.y };
      const side = Math.sign(ahead.x) || 1;
      tag(ctx, stage, theme, `Speed ${fixed(speed, 1)} m/s`, theme.motion, taken, (w) => [
        { x: goTip.x + side * (w / 2 + 12), y: goTip.y },
        { x: goTip.x + side * (w / 2 + 12), y: goTip.y + 26 },
        { x: goTip.x + side * (w / 2 + 12), y: goTip.y - 26 },
        { x: goTip.x, y: goTip.y - 26 }, { x: goTip.x, y: goTip.y + 26 },
        { x: goTip.x - side * (w / 2 + 14), y: goTip.y + 26 },
      ]);
      tag(ctx, stage, theme, showNumbers ? `Pull ${fixed(force, force < 1 ? 2 : 1)} N` : "Pull of the string", theme.stored, taken, (w) => [
        { x: middle.x - side * (w / 2 + 12), y: middle.y - Math.sign(near) * 16 },
        { x: middle.x - side * (w / 2 + 12), y: middle.y + 14 },
        { x: middle.x, y: middle.y - 28 }, { x: middle.x, y: middle.y + 28 },
        { x: middle.x + side * (w / 2 + 12), y: middle.y + 20 }, { x: middle.x - side * (w / 2 + 14), y: middle.y + 40 },
      ]);
      if (still && !dragging && !compact) {
        const end = { x: goTip.x + ahead.x * 130, y: goTip.y + ahead.y * 130 };
        tag(ctx, stage, theme, "Where it would fly without the string", theme.label, taken, (w) => [
          { x: end.x + side * (w / 2 + 14), y: end.y }, { x: end.x, y: end.y - 24 }, { x: end.x, y: end.y + 24 },
        ]);
      }
    }
    if (idle && input.editable) {
      ctx.beginPath();
      ctx.arc(at.x, at.y, dragging ? r + 4 : r, 0, Math.PI * 2);
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#FFFFFF";
      ctx.stroke();
      tag(ctx, stage, theme, compact ? "Drag the ball" : "Drag to change the string", theme.label, taken, (w) => [
        { x: at.x, y: at.y + r + 18 }, { x: at.x + w / 2, y: at.y + r + 18 }, { x: at.x + w / 2 + r + 12, y: at.y + 10 },
      ]);
    }
  },
};

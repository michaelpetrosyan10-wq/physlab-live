import { fixed } from "@/lib/lab/format";
import { inclineForces, RAMP_LENGTH, START_POSITION, type InclineParams } from "@/lib/physics";
import { crate } from "@/lib/worlds/incline";
import { grip, plate, type Point } from "../draw";
import { arrow, boxesAlong, overlap, tag, type Box } from "../labels";
import type { Scene, SceneInput } from "../scene";
import { disc } from "../shapes";
import { drawSprite, type Sprite } from "../sprite";
import type { Stage } from "../stage";

const CRATE: Sprite = { markup: crate(), box: [-28, -56, 56, 56] };
/** A lighter orange, for the push on the orange crate. */
const PUSH = "#FFB08F";

/** Pixel layout of the slope for the current settings. */
function layout(stage: Stage, { params, run, showNumbers }: Pick<SceneInput, "params" | "run" | "showNumbers">) {
  const { compact, width, top, ground } = stage;
  const angle = (params.angle * Math.PI) / 180;
  // Snow under the foot of the slope, so there is room to draw the weight.
  const lift = compact ? 40 : Math.min(58, (ground - top) * 0.2);
  // A crate that climbs needs more room, but before a prediction that would show which way it goes.
  const climbs = showNumbers && run.frames[run.frames.length - 1].state[0] > START_POSITION;
  const headroom = climbs ? (compact ? 88 : Math.min(108, (ground - top) * 0.32)) : compact ? 40 : 48;
  const side = { left: compact ? 40 : 90, right: compact ? (climbs ? 84 : 34) : 120 };
  const wide = width - side.left - side.right;
  const length = Math.min(wide / Math.cos(angle), (ground - lift - headroom - top) / Math.max(Math.sin(angle), 0.001), wide);
  const foot = { x: side.left + (wide - length * Math.cos(angle)) / 2, y: ground - lift };
  const up = { x: Math.cos(angle), y: -Math.sin(angle) };
  const out = { x: -Math.sin(angle), y: -Math.cos(angle) };
  const along = (s: number): Point => ({ x: foot.x + up.x * (s / RAMP_LENGTH) * length, y: foot.y + up.y * (s / RAMP_LENGTH) * length });
  return { angle, foot, up, out, along, length };
}

/** The snowy hill. Its near face carries the slope, and its far side falls away to the right. */
function paintHill(ctx: CanvasRenderingContext2D, stage: Stage, foot: Point, top: Point) {
  const { ground, compact } = stage;
  const h = ground - top.y;
  const crest = compact ? 16 : 34;
  const shape = (color: string, points: readonly (readonly [number, number])[]) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    ctx.fill();
  };
  const back = [
    [top.x + crest, top.y + 3], [top.x + crest + h * 0.13, top.y + h * 0.2], [top.x + crest + h * 0.2, top.y + h * 0.42],
    [top.x + crest + h * 0.42, top.y + h * 0.7], [top.x + crest + h * 0.62, top.y + h * 0.86], [top.x + crest + h * 1.05, ground + 1],
  ] as const;
  const lead = Math.min(foot.x + 30, compact ? 90 : 220);
  ctx.fillStyle = "#E4EFF9";
  ctx.beginPath();
  ctx.moveTo(foot.x - lead, ground + 1);
  ctx.quadraticCurveTo(foot.x - lead * 0.35, foot.y + 2, foot.x, foot.y);
  ctx.lineTo(top.x, top.y);
  for (const [x, y] of back) ctx.lineTo(x, y);
  ctx.fill();
  // The far side is in shadow, broken into a few faces like the mountains behind.
  const span = top.x - foot.x;
  shape("#A9C6E3", [
    [top.x + crest * 0.55, top.y + 2], ...back, [top.x + h * 0.42, ground + 1], [top.x + h * 0.3, top.y + h * 0.74],
    [top.x + h * 0.08, top.y + h * 0.55], [top.x + h * 0.12, top.y + h * 0.3],
  ]);
  shape("#C8DCEE", [
    [top.x + crest * 0.55, top.y + 2], [top.x + h * 0.12, top.y + h * 0.3], [top.x + h * 0.08, top.y + h * 0.55],
    [top.x + h * 0.3, top.y + h * 0.74], [top.x + h * 0.42, ground + 1], [top.x - span * 0.12, ground + 1],
    [top.x - span * 0.06, top.y + h * 0.72], [top.x - span * 0.16, top.y + h * 0.5], [top.x - span * 0.04, top.y + h * 0.26],
  ]);
  // Fresh snow on the slope itself.
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 9;
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(foot.x - lead, ground);
  ctx.quadraticCurveTo(foot.x - lead * 0.35, foot.y + 6, foot.x, foot.y + 4.5);
  ctx.lineTo(top.x, top.y + 4.5);
  ctx.lineTo(top.x + crest * 0.7, top.y + 6);
  ctx.stroke();
}

export const inclineScene: Scene = {
  handle(stage, input) {
    const { foot, along } = layout(stage, input);
    return {
      ...along(RAMP_LENGTH),
      radius: 34,
      drag: (pointer) => ({
        key: "angle",
        value: Math.round((Math.atan2(foot.y - pointer.y, Math.max(1, pointer.x - foot.x)) * 180) / Math.PI),
      }),
    };
  },

  draw(ctx, stage, theme, input) {
    const { params, run, frame, idle, showNumbers, showVectors } = input;
    const { compact, width, top: ceiling } = stage;
    const p = params as InclineParams;
    const { angle, foot, up, out, along, length } = layout(stage, input);
    const top = along(RAMP_LENGTH);
    const [s, v] = frame.state;
    const contact = along(s);
    // Things grow with the stage.
    const size = compact ? 0.68 : Math.max(0.7, Math.min(1.35, (stage.ground - ceiling) / 340));
    const side = size * (46 + 20 * Math.cbrt(p.mass / 20));
    const done = !idle && frame.t >= run.duration - 1e-9;

    paintHill(ctx, stage, foot, top);
    const taken: Box[] = [];

    // The groove the crate has left in the snow.
    if (Math.abs(s - START_POSITION) > 0.05) {
      const from = along(START_POSITION);
      ctx.strokeStyle = "#9DBEDF";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(from.x - out.x * 3, from.y - out.y * 3);
      ctx.lineTo(contact.x - out.x * 3, contact.y - out.y * 3);
      ctx.stroke();
    }

    // Distance marks along the slope, every 2 m. Their numbers follow at the end.
    ctx.fillStyle = ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 2.5;
    for (let mark = 2; mark < RAMP_LENGTH; mark += 2) {
      const m = along(mark);
      ctx.beginPath();
      ctx.moveTo(m.x - out.x * 3, m.y - out.y * 3);
      ctx.lineTo(m.x - out.x * 12, m.y - out.y * 12);
      ctx.stroke();
    }

    // The angle, measured from the level.
    if (p.angle > 0) {
      const arm = compact ? 46 : 74;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.moveTo(foot.x, foot.y + 5);
      ctx.lineTo(foot.x + arm * 1.35, foot.y + 5);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(foot.x, foot.y + 5, arm, -angle, 0);
      ctx.stroke();
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.font = `700 ${compact ? 15 : 18}px ${theme.sans}`;
      taken.push([foot.x + arm * 0.68, foot.y + 6, 40, compact ? 24 : 30], [foot.x + arm * 0.88, foot.y - arm * 0.45, arm * 0.2, arm * 0.45]);
      ctx.fillText(`${p.angle}°`, foot.x + arm * 0.72, foot.y + (compact ? 18 : 22));
    }

    // Snow thrown up in front of the crate while it rubs.
    const forces = inclineForces(p, v);
    if (Math.abs(v) > 0.2 && forces.friction !== 0 && !done) {
      const d = Math.sign(v);
      for (let i = 0; i < 6; i++) {
        const k = (frame.t * 2.6 + i / 6) % 1;
        const far = side * 0.5 + k * (10 + 5 * Math.min(4, Math.abs(v)));
        const high = 4 + 26 * k * (1 - k) * (0.6 + (i % 3) * 0.4);
        disc(ctx, { x: contact.x + up.x * far * d + out.x * high, y: contact.y + up.y * far * d + out.y * high }, 4.5 * (1 - k) + 1, "#FFFFFF");
      }
    }
    drawSprite(ctx, CRATE, { x: contact.x - out.x * 2, y: contact.y - out.y * 2 }, side / 48, -angle);

    /** A point on the crate: along the slope from its middle, and up from the snow, in crate sizes. */
    const on = (a: number, b: number): Point => ({
      x: contact.x + (up.x * a + out.x * b) * side, y: contact.y + (up.y * a + out.y * b) * side,
    });
    if (idle && input.editable) taken.push([top.x - 18, top.y - 18, 36, 36]);
    if (showVectors) {
      const largest = Math.max(forces.weight, forces.normal, Math.abs(forces.applied), showNumbers ? Math.abs(forces.friction) : 0);
      // One scale for the whole run, short enough for both ends of it. A prediction may only see the start.
      let longest = compact ? 62 : 108 * size;
      for (const end of showNumbers ? [run.frames[0], run.frames[run.frames.length - 1]] : [run.frames[0]]) {
        const y = along(end.state[0]).y;
        longest = Math.min(
          longest,
          ((stage.ground - 4 - y + Math.cos(angle) * side * 0.5) * largest) / forces.weight,
          ((y - Math.cos(angle) * side - ceiling - 6) / Math.cos(angle)) * (largest / forces.normal),
        );
      }
      const perNewton = longest / largest;
      const text = (name: string, n: number) => (showNumbers ? `${name} ${fixed(Math.abs(n), 1)} N` : name);
      const slope = (n: number): Point => ({ x: up.x * n * perNewton, y: up.y * n * perNewton });
      const box = on(0, 0.5);
      taken.push([box.x - side * 0.6, box.y - side * 0.6, side * 1.2, side * 1.2]);

      const down = { x: 0, y: forces.weight * perNewton };
      const press = { x: out.x * forces.normal * perNewton, y: out.y * forces.normal * perNewton };
      const pushFrom = on(0.5 * Math.sign(forces.applied), 0.68);
      const push = slope(forces.applied);
      const rubFrom = on(0.5 * Math.sign(forces.friction), 0.1);
      const rub = slope(forces.friction);
      const rubs = showNumbers && Math.hypot(rub.x, rub.y) > 3;
      const pushes = Math.hypot(push.x, push.y) > 3;
      // The share of the weight that pulls along the slope. Phones have no room for a fifth arrow.
      const fallFrom = on(-0.5, 0.4);
      const fall = slope(-forces.weightParallel);
      const falls = showNumbers && !compact && Math.hypot(fall.x, fall.y) > 12;
      const head = on(0, 1);

      arrow(ctx, theme, box, down, theme.stored);
      arrow(ctx, theme, head, press, theme.label);
      if (falls) arrow(ctx, theme, fallFrom, fall, theme.stored, 0.8);
      if (pushes) arrow(ctx, theme, pushFrom, push, PUSH);
      // Before a prediction, friction would give away whether the crate moves.
      if (rubs) arrow(ctx, theme, rubFrom, rub, theme.heat);
      taken.push(...boxesAlong(box, down), ...boxesAlong(head, press));
      if (pushes) taken.push(...boxesAlong(pushFrom, push));
      if (rubs) taken.push(...boxesAlong(rubFrom, rub));
      if (falls) taken.push(...boxesAlong(fallFrom, fall));

      const weightTip = { x: box.x, y: box.y + down.y };
      const pressTip = { x: head.x + press.x, y: head.y + press.y };
      tag(ctx, stage, theme, text("Gravity", forces.weight), theme.stored, taken, (w) => [
        { x: weightTip.x + w / 2 + 14, y: weightTip.y - 8 }, { x: weightTip.x - w / 2 - 14, y: weightTip.y - 8 },
        { x: weightTip.x + w / 2 + 14, y: weightTip.y + 10 }, { x: weightTip.x - w / 2 - 14, y: weightTip.y + 10 },
      ]);
      tag(ctx, stage, theme, text(compact ? "Slope" : "Slope pushes back", forces.normal), theme.label, taken, (w) => [
        { x: pressTip.x - w / 2 - 14, y: pressTip.y + 4 }, { x: pressTip.x + w / 2 + 14, y: pressTip.y + 4 },
        { x: pressTip.x, y: pressTip.y - 20 },
      ]);
      if (pushes) {
        const d = Math.sign(forces.applied);
        const tip = { x: pushFrom.x + push.x, y: pushFrom.y + push.y };
        tag(ctx, stage, theme, text("Push", forces.applied), PUSH, taken, (w) => [
          { x: tip.x + d * (w / 2 + 10), y: tip.y - 10 }, { x: tip.x, y: tip.y - 26 },
          { x: tip.x - d * w * 0.3, y: tip.y - 30 }, { x: tip.x + d * (w / 2 + 10), y: tip.y + 20 },
        ]);
      }
      if (rubs) {
        const d = Math.sign(forces.friction);
        const tip = { x: rubFrom.x + rub.x, y: rubFrom.y + rub.y };
        tag(ctx, stage, theme, text("Friction", forces.friction), theme.heat, taken, (w) => [
          { x: tip.x + d * (w / 2 + 12), y: tip.y + 12 }, { x: tip.x - out.x * 26 + (d * w) / 3, y: tip.y - out.y * 26 },
          { x: tip.x - out.x * 44, y: tip.y - out.y * 44 }, { x: tip.x + d * (w / 2 + 12), y: tip.y - 20 },
        ]);
      }
      if (falls) {
        const tip = { x: fallFrom.x + fall.x, y: fallFrom.y + fall.y };
        tag(ctx, stage, theme, text("Pull down the slope", forces.weightParallel), theme.stored, taken, (w) => [
          { x: tip.x - w / 2 - 12, y: tip.y - 4 }, { x: tip.x - w / 2, y: tip.y - 28 }, { x: tip.x - w / 2 - 12, y: tip.y + 20 },
          { x: tip.x - w / 2, y: tip.y + 34 },
        ]);
      }
    }

    // Numbers on the slope, wherever nothing more important is.
    if (!compact && length > 260) {
      ctx.fillStyle = theme.ink;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `700 14px ${theme.sans}`;
      for (let mark = 2; mark < RAMP_LENGTH; mark += 2) {
        const m = along(mark);
        const [x, y] = [m.x - out.x * 25, m.y - out.y * 25];
        if (taken.every((box) => overlap(box, [x - 18, y - 9, 36, 18]) === 0)) ctx.fillText(`${mark} m`, x, y);
      }
    }

    if (done && showNumbers) {
      const far = Math.abs(s - START_POSITION);
      const text = far < 0.01 ? "It stays put" : `Slid ${fixed(far, 1)} m in ${fixed(frame.t, 1)} s`;
      const style = { background: "#FFFFFF", color: "#10282D" };
      // On phones the sky is full of arrows, so it goes on the snow.
      if (compact) plate(ctx, theme, text, width - 18, stage.ground - 14, { ...style, align: "right", size: 17 });
      else plate(ctx, theme, text, 36, ceiling + 40, { ...style, align: "left", size: 26 });
    }

    if (idle && input.editable) {
      grip(ctx, theme.flare, top, input.dragging);
      tag(ctx, stage, theme, "Drag to tilt", theme.label, taken, (w) => [
        { x: top.x + w / 2 + 24, y: top.y - 4 }, { x: top.x, y: top.y - 30 }, { x: top.x - w / 2 - 24, y: top.y - 4 },
      ]);
    }
  },
};

import { inclineForces, RAMP_LENGTH, type InclineParams } from "@/lib/physics";
import { fixed } from "@/lib/lab/format";
import { graphPaper, grip, haloText, vector, type Point, type Size } from "./draw";
import type { Scene, SceneInput } from "./scene";

const MARGIN = { left: 60, right: 84, top: 92, bottom: 64 };
const LONGEST_ARROW = 112;

/** Pixel layout of the ramp for the current angle. */
function layout(size: Size, params: InclineParams) {
  const angle = (params.angle * Math.PI) / 180;
  const width = size.width - MARGIN.left - MARGIN.right;
  const height = size.height - MARGIN.top - MARGIN.bottom;
  const length = Math.min(width / Math.cos(angle), height / Math.max(Math.sin(angle), 0.001), width);
  const foot = {
    x: MARGIN.left + (width - length * Math.cos(angle)) / 2,
    y: size.height - MARGIN.bottom,
  };
  const up = { x: Math.cos(angle), y: -Math.sin(angle) };
  const out = { x: -Math.sin(angle), y: -Math.cos(angle) };
  const along = (s: number): Point => ({
    x: foot.x + up.x * (s / RAMP_LENGTH) * length,
    y: foot.y + up.y * (s / RAMP_LENGTH) * length,
  });
  return { angle, length, foot, up, out, along };
}

export const inclineScene: Scene = {
  handle(size, { params }) {
    const { foot, along } = layout(size, params as InclineParams);
    const top = along(RAMP_LENGTH);
    return {
      ...top,
      radius: 30,
      drag: (pointer) => ({
        key: "angle",
        value: Math.round((Math.atan2(foot.y - pointer.y, Math.max(1, pointer.x - foot.x)) * 180) / Math.PI),
      }),
    };
  },

  draw(ctx, size, theme, input: SceneInput) {
    const { params, frame, idle, showNumbers, showVectors } = input;
    const p = params as InclineParams;
    const { angle, foot, up, out, along } = layout(size, p);
    graphPaper(ctx, size, theme, foot, 80);

    const top = along(RAMP_LENGTH);
    ctx.beginPath();
    ctx.moveTo(foot.x, foot.y);
    ctx.lineTo(top.x, top.y);
    ctx.lineTo(top.x, foot.y);
    ctx.closePath();
    ctx.fillStyle = theme.fill;
    ctx.globalAlpha = 0.16;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 2;
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, foot.y);
    ctx.lineTo(size.width, foot.y);
    ctx.stroke();

    // On phones the arrows cover most of the ramp, so labels move out of the way.
    const narrow = size.width < 560;

    // Distance marks along the slope, every 2 m.
    ctx.fillStyle = theme.muted;
    ctx.strokeStyle = theme.muted;
    ctx.lineWidth = 1.5;
    ctx.font = `12px ${theme.sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let s = 2; s < RAMP_LENGTH; s += 2) {
      const m = along(s);
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(m.x - out.x * 7, m.y - out.y * 7);
      ctx.stroke();
      if (!narrow && (p.angle > 12 || foot.y - m.y > 26)) ctx.fillText(`${s} m`, m.x - out.x * 20, m.y - out.y * 20);
    }

    if (p.angle > 0) {
      const radius = 54;
      ctx.strokeStyle = theme.ink;
      ctx.beginPath();
      ctx.arc(foot.x, foot.y, radius, -angle, 0);
      ctx.stroke();
      ctx.textBaseline = "alphabetic";
      ctx.font = `italic 600 16px ${theme.math}`;
      ctx.textAlign = "left";
      // Under the ramp, clear of the arrows wherever the block is.
      const label = { x: narrow ? Math.max(8, foot.x - 40) : foot.x + 90, y: foot.y + 24 };
      haloText(ctx, `θ = ${p.angle}°`, label.x, label.y, theme.ink, theme);
    }

    // Block, sized a little by its mass.
    const side = 40 + 16 * Math.cbrt(p.mass / 20);
    const contact = along(frame.state[0]);
    ctx.save();
    ctx.translate(contact.x, contact.y);
    ctx.rotate(-angle);
    ctx.beginPath();
    ctx.roundRect(-side / 2, -side, side, side, 5);
    ctx.fillStyle = theme.fill;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = theme.ink;
    ctx.stroke();
    ctx.restore();

    if (showVectors) {
      const forces = inclineForces(p, frame.state[1]);
      const largest = Math.max(forces.weight, forces.normal, Math.abs(forces.applied), Math.abs(forces.friction));
      const perNewton = Math.min(LONGEST_ARROW, size.height * 0.24) / largest;
      const center = { x: contact.x + (out.x * side) / 2, y: contact.y + (out.y * side) / 2 };
      const value = (n: number) => (showNumbers ? `${fixed(Math.abs(n), 1)} N` : undefined);
      const alongSlope = (n: number) => ({ x: up.x * n * perNewton, y: up.y * n * perNewton });

      vector(ctx, size, theme, center, { x: 0, y: forces.weight * perNewton }, theme.stored, {
        symbol: "F_g", value: value(forces.weight),
      });
      vector(ctx, size, theme, center, { x: out.x * forces.normal * perNewton, y: out.y * forces.normal * perNewton },
        theme.ink, { symbol: "F_N", value: value(forces.normal) });
      // Friction acts at the surface. Keeping it and its label low also stops it
      // from covering the applied force when both point the same way.
      const surface = { x: contact.x + out.x * 5, y: contact.y + out.y * 5 };
      vector(ctx, size, theme, surface, alongSlope(forces.friction), theme.heat, {
        symbol: "F_f", value: value(forces.friction),
      }, { x: -out.x * 38, y: -out.y * 38 });
      vector(ctx, size, theme, center, alongSlope(forces.applied), theme.motion, {
        symbol: "F_app", value: value(forces.applied),
      }, { x: out.x * 12, y: out.y * 12 });
    }

    if (idle && input.editable) {
      grip(ctx, theme, top, input.dragging);
      ctx.font = `12px ${theme.sans}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      haloText(ctx, "Drag to tilt", Math.min(size.width - 40, top.x + 12), top.y - 18, theme.muted, theme);
    }
  },
};

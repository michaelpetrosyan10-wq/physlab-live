import { fixed } from "@/lib/lab/format";
import { refractedAngle, toRadians, type RefractionParams } from "@/lib/physics";
import { lower, torch, upper, type Medium } from "@/lib/worlds/refraction";
import { stroke, type Point } from "../draw";
import { boxesAlong, tag, type Box } from "../labels";
import type { Scene, SceneTheme } from "../scene";
import { disc } from "../shapes";
import { drawSprite, type Sprite } from "../sprite";
import type { Stage } from "../stage";

const LOWER_BOX = [-108, -32, 220, 152] as const;
const UPPER_BOX = [-108, -108, 216, 228] as const;
const sprites = (medium: Medium) => ({
  below: { markup: lower(medium), box: LOWER_BOX } as Sprite,
  above: { markup: upper(medium, false), box: UPPER_BOX } as Sprite,
  onLegs: { markup: upper(medium, true), box: UPPER_BOX } as Sprite,
});
const BLOCKS = { water: sprites("water"), glass: sprites("glass"), diamond: sprites("diamond") };
const TORCH: Sprite = { markup: torch(), box: [-74, -19, 80, 38] };

const LIGHT = "#FFD45E";
const isAir = (n: number) => n < 1.01;
const nameOf = (n: number) =>
  isAir(n) ? "Air" : Math.abs(n - 1.33) < 0.015 ? "Water" : Math.abs(n - 1.5) < 0.03 ? "Glass" : n > 2.4 ? "Diamond" : "Material";
/** What a material with this index looks like. */
const blockOf = (n: number): Medium => (n < 1.42 ? "water" : n < 2 ? "glass" : "diamond");

function layout({ width, top, ground, compact }: Stage, angle: number) {
  const room = ground - top;
  const center = { x: width / 2, y: top + room * 0.565 };
  const torch = Math.max(0.5, Math.min(1.1, room / 400)) * (compact ? 0.86 : 1);
  const high = center.y - top - 6 - 72 * torch;
  const radius = Math.min(high - 2, (ground - center.y) / 1.18);
  // The light swings around on an oval, because there is more room at the sides.
  const wide = Math.min(high * 1.7, width / 2 - 78 * torch);
  const a = toRadians(angle);
  const reach = 1 / Math.hypot(Math.cos(a) / high, Math.sin(a) / wide);
  return { center, torch, radius, reach, high };
}

/** Share of the light that bounces off the surface (Fresnel's equations, for ordinary light). */
function reflected({ angle, index1, index2 }: RefractionParams, out: number | null): number {
  if (out === null) return 1;
  const [a, b] = [Math.cos(toRadians(angle)), Math.cos(toRadians(out))];
  const share = (p: number, q: number) => ((p - q) / (p + q)) ** 2;
  return (share(index1 * a, index2 * b) + share(index1 * b, index2 * a)) / 2;
}

/** A beam with crests running along it, closer together where light is slower. */
function paintBeam(ctx: CanvasRenderingContext2D, theme: SceneTheme, from: Point, to: Point, width: number, index: number, time: number) {
  stroke(ctx, [from, to], LIGHT, width, { edge: theme.paper });
  const step = 26 / index;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.lineCap = "butt";
  ctx.setLineDash([step * 0.35, step * 0.65]);
  ctx.lineDashOffset = -time * 5 * step;
  ctx.strokeStyle = "#FFF1AE";
  ctx.lineWidth = width;
  ctx.stroke();
  ctx.setLineDash([]);
}

/** A light patch with a ring that shows what can be dragged. */
export function paintHold(ctx: CanvasRenderingContext2D, at: Point, r: number, active: boolean) {
  ctx.globalAlpha = active ? 0.5 : 0.28;
  disc(ctx, at, r, "#FFFFFF");
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(at.x, at.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = active ? 4 : 2.5;
  ctx.stroke();
}

/** The angle between the dashed line and a ray, as a curve. */
function paintAngle(ctx: CanvasRenderingContext2D, theme: SceneTheme, center: Point, radius: number, from: number, to: number) {
  if (Math.abs(to - from) < 0.05) return;
  const arc = Array.from({ length: 17 }, (_, i) => from + ((to - from) * i) / 16);
  stroke(ctx, arc.map((a) => ({ x: center.x + Math.cos(a) * radius, y: center.y + Math.sin(a) * radius })), "#FFFFFF", 3, { edge: theme.paper });
}

export const refractionScene: Scene = {
  handle(stage, { params }) {
    const { center: c, reach, torch } = layout(stage, params.angle);
    const a = toRadians(params.angle);
    const far = reach + 38 * torch;
    return {
      x: c.x - Math.sin(a) * far, y: c.y - Math.cos(a) * far, radius: 36,
      drag: (q) => ({ key: "angle", value: Math.round((Math.atan2(c.x - q.x, Math.max(1, c.y - q.y)) * 180) / Math.PI) }),
    };
  },
  draw(ctx, stage, theme, input) {
    const { params, frame, idle, showNumbers } = input;
    const p = params as RefractionParams;
    const { width, top, ground, compact } = stage;
    const { center: c, torch, radius, reach, high } = layout(stage, p.angle);
    const size = radius / 100;
    const [above, below] = [!isAir(p.index1), !isAir(p.index2)];
    if (below) drawSprite(ctx, BLOCKS[blockOf(p.index2)].below, c, size);
    if (above) drawSprite(ctx, BLOCKS[blockOf(p.index1)][below ? "above" : "onLegs"], c, size);
    if (!above && !below) stroke(ctx, [{ x: c.x - radius, y: c.y }, { x: c.x + radius, y: c.y }], "#FFFFFF", 2);
    stroke(ctx, [{ x: c.x, y: c.y - high - 10 }, { x: c.x, y: ground - 4 }], "#FFFFFF", 2.5, { dash: [7, 8], edge: "rgba(6, 48, 58, 0.45)" });

    const a = toRadians(p.angle);
    const source = { x: c.x - Math.sin(a) * reach, y: c.y - Math.cos(a) * reach };
    const out = refractedAngle(p);
    // Rays run on until they meet the table, the top or the side of the picture.
    const ray = (angle: number, down: boolean): Point => {
      const [sin, cos] = [Math.sin(toRadians(angle)), Math.cos(toRadians(angle))];
      const length = Math.min((down ? ground - c.y - 3 : c.y - top - 4) / Math.max(cos, 1e-6), (width / 2 - 6) / Math.max(sin, 1e-6), reach * 2.4);
      return { x: c.x + sin * length, y: c.y + (down ? 1 : -1) * cos * length };
    };
    const through = out === null ? null : ray(out, true);
    const back = ray(p.angle, false);
    const share = reflected(p, out);

    // Setting up shows the whole answer in free play, but only the way in during a prediction.
    // Light crosses each side in a time that grows with the index: it is slower in glass.
    const progress = idle ? (showNumbers ? 1 : p.index1 / (p.index1 + p.index2)) : frame.state[0];
    const passed = progress * (p.index1 + p.index2);
    const first = Math.min(1, passed / p.index1);
    const second = Math.max(0, Math.min(1, (passed - p.index1) / p.index2));
    const part = (from: Point, to: Point, k: number): Point => ({ x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k });
    const time = idle ? 0 : frame.t;
    const thick = compact ? 7 : 9;
    const straight = through && Math.abs(out! - p.angle) > 4 ? ray(p.angle, true) : null;
    if (second > 0) {
      if (straight) {
        ctx.globalAlpha = second;
        stroke(ctx, [c, straight], "#FFFFFF", 4, { dash: [0, 11], edge: "rgba(6, 48, 58, 0.45)" });
        ctx.globalAlpha = 1;
      }
      // Some light always bounces back; too little to see is drawn a little stronger.
      if (share > 1e-6) {
        ctx.globalAlpha = share === 1 ? 1 : 0.4 + 0.6 * share;
        paintBeam(ctx, theme, c, part(c, back, second), share === 1 ? thick : thick * 0.6, p.index1, time);
        ctx.globalAlpha = 1;
      }
      if (through) {
        ctx.globalAlpha = Math.max(0.45, 1 - share);
        paintBeam(ctx, theme, c, part(c, through, second), thick, p.index2, time);
        ctx.globalAlpha = 1;
      }
    }
    paintBeam(ctx, theme, source, part(source, c, first), thick, p.index1, time);
    const handle = refractionScene.handle(stage, input)!;
    const free = idle && input.editable;
    if (free) paintHold(ctx, handle, 44 * torch, input.dragging);
    drawSprite(ctx, TORCH, source, torch, Math.PI / 2 - a);

    const arc = radius * 0.42;
    paintAngle(ctx, theme, c, arc, -Math.PI / 2 - a, -Math.PI / 2);
    const done = second === 1;
    if (done && out !== null) paintAngle(ctx, theme, c, arc, Math.PI / 2 - toRadians(out), Math.PI / 2);

    /* Labels, each in the first free place. */
    const taken: Box[] = [
      ...boxesAlong(source, { x: c.x - source.x, y: c.y - source.y }, 14), ...boxesAlong(source, { x: (handle.x - source.x) * 2, y: (handle.y - source.y) * 2 }, 30 * torch),
    ];
    const keepClear = (at: Point, r: number) => taken.push([at.x - r, at.y - r, r * 2, r * 2]);
    if (free) keepClear(handle, 40 * torch);
    // The slice of lemon on the rim of the bowl.
    if (!above && below && blockOf(p.index2) === "water") keepClear({ x: c.x + 94 * size, y: c.y - 9 * size }, 15 * size);
    // Kept free from the start, so that labels do not jump when the light arrives.
    if (showNumbers) {
      for (const [to, wide] of [[back, share > 1e-6 ? 10 : 0], [through, 14], [straight, 8]] as const) {
        if (to && wide) taken.push(...boxesAlong(c, { x: to.x - c.x, y: to.y - c.y }, wide));
      }
    }
    const beside = (angle: number, down: boolean, side: 1 | -1, spots = [0.62, 0.8, 1, 1.2], turns = [1, -1]) => (w: number): Point[] =>
      spots.flatMap((k) => turns.map((turn) => {
        const t = toRadians(angle);
        const [sin, cos] = [Math.sin(t), Math.cos(t)];
        const away = 14 + (w / 2) * cos + 6 * sin;
        return { x: c.x + side * (sin * radius * k + turn * cos * away), y: c.y + (down ? 1 : -1) * (cos * radius * k - turn * sin * away) };
      }));
    // Each angle stays on its own side of the surface, even for a very slanted ray.
    const onSide = (down: boolean, spots: Point[]) => {
      const right = (q: Point) => (down ? q.y - c.y : c.y - q.y) > 14;
      return [...spots.filter(right), ...spots.filter((q) => !right(q))];
    };
    tag(ctx, stage, theme, `${p.angle}°`, theme.label, taken, (w) => onSide(false, beside(p.angle, false, -1)(w)));
    if (done && out !== null) {
      // Next to its curve, or across the dashed line when the curve is too narrow for it.
      const inside = beside(out, true, 1, [0.62, 0.8]);
      const outside = beside(out, true, 1, [1, 1.2]);
      tag(ctx, stage, theme, `${fixed(out, 1)}°`, LIGHT, taken, (w) => onSide(true, [...inside(w), { x: c.x - w / 2 - 12, y: c.y + arc }, ...outside(w)]));
    }
    if (done && out === null) tag(ctx, stage, theme, "All the light reflects", LIGHT, taken, beside(p.angle, false, 1, [1.3, 1.7, 0.8, 1.1], [-1, 1]));

    if (free) {
      const gap = 44 * torch + 6;
      tag(ctx, stage, theme, "Drag the light", theme.label, taken, (w) => [
        { x: handle.x - w / 2 - gap, y: handle.y }, { x: handle.x - w / 2 + 8, y: handle.y + gap + 8 }, { x: handle.x, y: handle.y - gap - 8 }, { x: handle.x + w / 2 + gap, y: handle.y },
      ]);
    }

    const edge = radius + 16;
    const place = (n: number, down: boolean) =>
      tag(ctx, stage, theme, `${nameOf(n)} (n = ${fixed(n)})`, theme.label, taken, (w) => {
        const y = c.y + (down ? 20 : -20);
        const x = edge + w / 2;
        const later = down ? [34, 60, 90] : [-34, -60, -90];
        return [{ x: c.x + (down ? -x : x), y }, { x: c.x + (down ? x : -x), y }, ...later.flatMap((dy) => [{ x: c.x - x, y: c.y + dy }, { x: c.x + x, y: c.y + dy }])];
      });
    place(p.index1, false);
    place(p.index2, true);
    if (done && through && share > 1e-6 && p.angle > 8 && !compact) {
      tag(ctx, stage, theme, share > 0.25 ? "Some light reflects" : "A little light reflects", theme.label, taken, beside(p.angle, false, 1, [1.4, 1.2, 1.6, 1, 1.9], [1, -1]));
    }
    if (done && straight && !compact) {
      const at = part(c, straight, 0.9);
      tag(ctx, stage, theme, "Without bending", theme.label, taken, (w) => [{ x: at.x + w / 2 + 16, y: at.y }, { x: at.x - w / 2 - 14, y: at.y }, { x: at.x + w / 2 + 16, y: at.y - 24 }]);
    }
  },
};

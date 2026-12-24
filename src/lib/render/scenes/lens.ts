import { fixed } from "@/lib/lab/format";
import { lensImage, type LensImage, type LensParams } from "@/lib/physics";
import { beetle, eye, rim } from "@/lib/worlds/lens";
import { stroke, type Point } from "../draw";
import { boxesAlong, tag, type Box } from "../labels";
import type { Scene, SceneInput, SceneTheme } from "../scene";
import { disc } from "../shapes";
import { drawSprite, type Sprite } from "../sprite";
import type { Stage } from "../stage";
import { paintHold } from "./refraction";

/** Height of the beetle in its own drawing, from its feet to the tips of its feelers. */
const BEETLE_H = 58;
const BEETLE: Sprite = { markup: `<g transform="translate(0 -22)">${beetle()}</g>`, box: [-30, -60, 60, 62] };
const EYE: Sprite = { markup: eye(), box: [-34, -36, 68, 60] };
const RIM: Sprite = { markup: rim(), box: [-23, -13, 46, 16] };

/** Half of the space shown, in centimeters: across (there is a little more at the edges), and up or down. */
const FAR = 60;
const HIGH = 10;
const HIGHEST = 15;

/** Signed height of the image in cm: negative when it is upside down. */
const heightOf = (p: LensParams, image: LensImage | null) => (image ? image.magnification * p.objectHeight : 0);

function layout(stage: Stage, { params, showNumbers }: SceneInput) {
  const p = params as LensParams;
  // Step back a little for a tall image, unless that would give its size away.
  const high = showNumbers ? Math.max(HIGH, Math.min(HIGHEST, Math.abs(heightOf(p, lensImage(p))))) : HIGH;
  const c = { x: stage.width / 2, y: stage.middle };
  const scale = (stage.width / 2 - (stage.compact ? 26 : 44)) / FAR;
  // Heights are stretched, so a 4 cm beetle is easy to see next to a 60 cm distance.
  const tall = ((stage.ground - stage.top) / 2 - 2) / high;
  return { c, scale, tall, high, sx: (cm: number) => c.x + cm * scale, sy: (cm: number) => c.y - cm * tall };
}

/** The glass seen from the side. A short focal length needs a stronger curve. */
function paintLens(ctx: CanvasRenderingContext2D, stage: Stage, c: Point, p: LensParams) {
  const half = (stage.ground - stage.top) * 0.41;
  const size = Math.max(0.6, Math.min(1.1, half / 125));
  const curve = (10 + 130 / p.focalLength) * size;
  ctx.fillStyle = "#10231A";
  ctx.fillRect(c.x - 7 * size, c.y + half, 14 * size, stage.ground - c.y - half);
  ctx.fillStyle = "#A96A34";
  ctx.fillRect(c.x - 4.5 * size, c.y + half, 9 * size, stage.ground - c.y - half);
  const side = (dir: 1 | -1) => (p.diverging ? { edge: dir * 18 * size, middle: dir * (18 * size - curve * 0.62) } : { edge: dir * 3 * size, middle: dir * (3 * size + curve) });
  const [left, right] = [side(-1), side(1)];
  ctx.beginPath();
  ctx.moveTo(c.x + left.edge, c.y - half);
  ctx.quadraticCurveTo(c.x + left.middle * 2 - left.edge, c.y, c.x + left.edge, c.y + half);
  ctx.lineTo(c.x + right.edge, c.y + half);
  ctx.quadraticCurveTo(c.x + right.middle * 2 - right.edge, c.y, c.x + right.edge, c.y - half);
  ctx.closePath();
  ctx.fillStyle = "rgba(205, 243, 240, 0.62)";
  ctx.fill();
  ctx.strokeStyle = "#F2FFFB";
  ctx.lineWidth = 3;
  ctx.stroke();
  drawSprite(ctx, RIM, { x: c.x, y: c.y - half }, size);
  drawSprite(ctx, RIM, { x: c.x, y: c.y + half }, size, Math.PI);
}

/** A light ray, with an arrowhead halfway once it is long enough. */
function paintRay(ctx: CanvasRenderingContext2D, theme: SceneTheme, from: Point, to: Point) {
  stroke(ctx, [from, to], theme.heat, 3.5, { edge: theme.paper });
  const [dx, dy] = [to.x - from.x, to.y - from.y];
  const length = Math.hypot(dx, dy);
  if (length < 60) return;
  ctx.save();
  ctx.translate(from.x + dx * 0.5, from.y + dy * 0.5);
  ctx.rotate(Math.atan2(dy, dx));
  ctx.beginPath();
  ctx.moveTo(9, 0);
  ctx.lineTo(-7, -8);
  ctx.lineTo(-7, 8);
  ctx.closePath();
  ctx.strokeStyle = theme.paper;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = theme.heat;
  ctx.fill();
  ctx.restore();
}

export const lensScene: Scene = {
  handle(stage, input) {
    const { params } = input;
    const { sx, sy, c, scale } = layout(stage, input);
    return {
      x: sx(-params.objectDistance), y: sy(params.objectHeight / 2), radius: Math.max(36, (c.y - sy(params.objectHeight)) / 2 + 8),
      drag: (q) => ({ key: "objectDistance", value: Math.round(((c.x - q.x) / scale) * 2) / 2 }),
    };
  },
  draw(ctx, stage, theme, input) {
    const { params, frame, idle, showNumbers } = input;
    const { width, top, ground, compact } = stage;
    const p = params as LensParams;
    const { sx, sy, c, scale, tall, high } = layout(stage, input);
    const f = p.diverging ? -p.focalLength : p.focalLength;
    const image = lensImage(p);
    const progress = idle ? (showNumbers ? 1 : 0) : frame.state[0];
    const first = Math.min(1, progress * 2);
    const second = Math.max(0, progress * 2 - 1);
    const seen = second === 1 && image !== null;
    const virtual = image !== null && image.distance < 0;
    const object = { x: sx(-p.objectDistance), y: sy(p.objectHeight) };

    // The middle line, and distances along it in the ground. They would give a prediction away.
    stroke(ctx, [{ x: -4, y: c.y }, { x: width + 4, y: c.y }], theme.ink, 2.5, { edge: "rgba(13, 36, 22, 0.5)" });
    ctx.fillStyle = theme.label;
    ctx.font = `700 15px ${theme.sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    if (showNumbers) {
      const step = scale * 10 < 64 ? 20 : 10;
      for (let x = -60; x <= 60; x += step) {
        ctx.fillRect(sx(x) - 1.5, ground, 3, 11);
        ctx.fillText(x === 0 ? "Lens" : `${Math.abs(x)}${compact ? "" : " cm"}`, sx(x), ground + 29);
      }
    } else {
      ctx.fillText("Distances appear after you lock in", width / 2, ground + 29);
    }

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, top - 8, width, ground - top + 8);
    ctx.clip();

    const beetleAt = (x: number, height: number, alpha: number) => {
      ctx.globalAlpha = alpha;
      drawSprite(ctx, BEETLE, { x, y: c.y }, (Math.abs(height) * tall) / BEETLE_H, height < 0 ? Math.PI : 0);
      ctx.globalAlpha = 1;
    };
    const imageHeight = heightOf(p, image);
    // Close to the focus the image grows without limit, and only a blur of it would show.
    const drawn = seen && Math.abs(imageHeight) < HIGHEST * 2;
    if (drawn && virtual) beetleAt(sx(image.distance), imageHeight, 0.6);

    const free = idle && input.editable;
    const ring = Math.max(compact ? 24 : 32, (c.y - object.y) / 2 + 5);
    if (free) paintHold(ctx, { x: object.x, y: (object.y + c.y) / 2 }, ring, input.dragging);
    beetleAt(object.x, p.objectHeight, 1);
    if (drawn && !virtual) beetleAt(sx(image.distance), imageHeight, 0.9);
    paintLens(ctx, stage, c, p);

    // Ray 1 runs level, then through the focus. Ray 2 goes straight through the middle.
    const rays = [
      { at: p.objectHeight, slope: -p.objectHeight / f },
      { at: 0, slope: -p.objectHeight / p.objectDistance },
    ];
    // Rays that never meet are caught by an eye, which follows them back to the image.
    const meanSlope = (rays[0].slope + rays[1].slope) / 2;
    const low = (p.objectHeight / 2 + 0.42 * high) / -meanSlope;
    const look = Math.max(46 / scale, meanSlope < 0 ? Math.min(24, low) : 24);
    const eyeAt = { x: sx(look), y: Math.min(ground - 24, sy(p.objectHeight / 2 + meanSlope * look)) };
    const end = virtual ? look : (width - c.x) / scale + 2;
    const taken: Box[] = [[object.x - 20, object.y, 40, c.y - object.y], [c.x - 24, top, 48, ground - top]];
    for (const { at, slope } of rays) {
      const enter = { x: c.x, y: sy(at) };
      const leave = { x: sx(end), y: sy(at + slope * end) };
      const back = image && virtual ? { x: sx(image.distance), y: sy(at + slope * image.distance) } : null;
      // Kept free from the start, so that labels do not jump when the light arrives.
      if (showNumbers) {
        for (const [from, to] of [[object, enter], [enter, leave], [enter, back ?? enter]]) taken.push(...boxesAlong(from, { x: to.x - from.x, y: to.y - from.y }, 10));
      }
      if (first > 0) paintRay(ctx, theme, object, { x: object.x + (c.x - object.x) * first, y: object.y + (enter.y - object.y) * first });
      if (second > 0) paintRay(ctx, theme, enter, { x: enter.x + (leave.x - enter.x) * second, y: enter.y + (leave.y - enter.y) * second });
      if (second === 1 && back) stroke(ctx, [enter, back], theme.heat, 3, { dash: [6, 8], edge: "rgba(13, 36, 22, 0.6)" });
    }
    if (second === 1 && virtual) {
      drawSprite(ctx, EYE, eyeAt, compact ? 0.62 : 0.85);
      taken.push([eyeAt.x - 26, eyeAt.y - 26, 56, 48]);
    }
    for (const x of [-p.focalLength, p.focalLength]) {
      disc(ctx, { x: sx(x), y: c.y }, 8, theme.paper);
      disc(ctx, { x: sx(x), y: c.y }, 5.5, theme.ink);
      taken.push([sx(x) - 8, c.y - 8, 16, 16]);
    }
    ctx.restore();

    /* Labels, each in the first free place. */
    const onScreen = drawn && Math.abs(image.distance) < FAR + 2;
    if (onScreen) {
      const [w, h] = [Math.max(36, Math.abs(imageHeight) * tall * 0.9), Math.abs(imageHeight) * tall];
      taken.push([sx(image.distance) - w / 2, Math.min(c.y, sy(imageHeight)), w, h]);
    }
    const around = (x: number, height: number, reach = Math.abs(height) * tall * 0.47) => (w: number): Point[] => {
      const dir = height < 0 ? 1 : -1;
      const tip = Math.max(top + 12, Math.min(ground - 14, sy(height)));
      const wide = reach + 8 + w / 2;
      const middle = (tip + c.y) / 2;
      const across = c.y - dir * 26;
      return [{ x, y: tip + dir * 16 }, { x: x - wide, y: middle }, { x: x + wide, y: middle }, { x: x - wide, y: tip }, { x: x + wide, y: tip }, { x, y: across }, { x: x - w / 2, y: across }, { x: x + w / 2, y: across }, { x, y: tip + dir * 40 }, ...[52, 78].flatMap((dy) => [{ x, y: c.y - dir * dy }, { x: x - w / 2, y: c.y - dir * dy }])];
    };
    if (free) tag(ctx, stage, theme, "Drag the object", "#FFA075", taken, around(object.x, p.objectHeight, ring));
    else tag(ctx, stage, theme, "Object", "#FFA075", taken, around(object.x, p.objectHeight));
    const nameFoci = () => {
      for (const x of [-p.focalLength, p.focalLength]) {
        tag(ctx, stage, theme, "Focus", theme.label, taken, (w) => [[0, 24], [0, -24], [w / 2, 26], [-w / 2, 26], [w / 2, -26], [-w / 2, -26], ...[52, 48, 78].flatMap((dy) => [[0, dy], [w / 2, dy], [-w / 2, dy]])].map(([dx, dy]) => ({ x: sx(x) + dx, y: c.y + dy })));
      }
    };
    // Close together on a phone, the foci have fewer good places than the image.
    if (compact) nameFoci();
    if (onScreen) tag(ctx, stage, theme, "Image", theme.stored, taken, around(sx(image.distance), imageHeight));
    if (!compact) nameFoci();
    if (second === 1 && !onScreen) {
      const away = image && `${fixed(Math.abs(image.distance), 0)} cm away`;
      const text = away ? (compact ? `Image ${away}` : `Image off screen, ${away}`) : compact ? "No image" : "No image: the rays never meet";
      const side = image === null || !virtual ? 1 : -1;
      tag(ctx, stage, theme, text, theme.stored, taken, (w) => [{ x: side > 0 ? width - w / 2 - 14 : w / 2 + 14, y: top + 14 }, { x: side > 0 ? width - w / 2 - 14 : w / 2 + 14, y: ground - 16 }]);
    }
    if (second === 1 && virtual && !compact) tag(ctx, stage, theme, "Your eye", theme.label, taken, (w) => [{ x: eyeAt.x + 34 + w / 2, y: eyeAt.y }, { x: eyeAt.x, y: eyeAt.y - 40 }]);
  },
};

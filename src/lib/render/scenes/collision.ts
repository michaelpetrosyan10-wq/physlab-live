import { fixed } from "@/lib/lab/format";
import { collisionTime, START_GAP, velocitiesAfter, type CollisionParams, type SimulationRun } from "@/lib/physics";
import { cartBody, cartWheel } from "@/lib/worlds/collision";
import { plate, stroke, tickLabel, type Point } from "../draw";
import { arrow, overlap, tag, type Box } from "../labels";
import type { Scene, SceneInput, SceneTheme } from "../scene";
import { disc } from "../shapes";
import { drawSprite, type Sprite } from "../sprite";
import { onScenery, type Stage } from "../stage";

/** Carts are drawn 74 units wide, standing on y = 6, with four sizes of load. */
const bodies = (kind: "orange" | "green"): Sprite[] => [0, 1, 2, 3].map((load) => ({ markup: cartBody(kind, load), box: [-38, -90, 76, 90] }));
const BODIES = [bodies("orange"), bodies("green")];
const WHEEL: Sprite = { markup: cartWheel(), box: [-9, -9, 18, 18] };
/** Height of each load above the rail, and how far the buffers stick out in front. */
const TALL = [49, 57, 67, 80];
const BUFFER = 11;
/** Room for a cart's arrow and speed above its load, and a length below which an arrow is only a blot. */
const ABOVE = 58;
const SHORT = 16;
/** The board of momentum arrows on the beam of wide stages, and the space for the result: beside it, or below if too narrow. */
const BOARD = { w: 490, h: 64, gap: 6 };
/** Middle of the painted beam. */
const BEAM = 224;
const RESULT = { w: 420, h: 40 };
const roomBeside = (width: number) => width >= RESULT.w + BOARD.w + 28;
/** Depth of the two rows of dots under the rail, and the time between dots. */
const LANES = [34, 52];
const BEAT = 0.5;

/** Width of a cart before zooming. */
const widthOf = (mass: number) => 64 + 34 * Math.cbrt(mass);
const loadOf = (mass: number) => (mass < 1.5 ? 0 : mass < 4 ? 1 : mass < 7.5 ? 2 : 3);

/** The moment the carts touch, if that happens during the run. */
const hitTime = (p: CollisionParams): number | null => {
  const hit = collisionTime(p);
  return hit !== null && hit <= 20 ? hit : null;
};

/** Top of the board: on the beam, or just below the question if that hangs lower. */
const boardTop = (stage: Stage) => Math.max(stage.top + 10, onScenery(stage).point(0, BEAM).y - BOARD.h / 2);

function camera(stage: Stage, p: CollisionParams, { run, showNumbers }: SceneInput) {
  const { width, ground, top, compact } = stage;
  const room = ground - top;
  const board = !compact && showNumbers && room >= 262;
  // Even the taller cart leaves space for its arrow, and for the board above that.
  const tallest = Math.max(...[p.mass1, p.mass2].map((mass) => (TALL[loadOf(mass)] * widthOf(mass)) / 74));
  const ceiling = board ? boardTop(stage) + BOARD.h + BOARD.gap + (roomBeside(width) ? 0 : RESULT.h) : top + 4;
  const fit = (ground - ceiling - ABOVE) / tallest;
  const k = compact ? Math.min(0.7, fit) : Math.max(0.4, Math.min(Math.max(0.85, width / 1250), fit, 1.5));
  const cart = (mass: number) => {
    const w = k * widthOf(mass);
    return { mass, w, unit: w / 74, buffer: (BUFFER * w) / 74, load: loadOf(mass) };
  };
  const carts = [cart(p.mass1), cart(p.mass2)];
  // Before a prediction the view must not show where the carts will end up.
  const hit = hitTime(p);
  const end = run.frames[showNumbers ? run.frames.length - 1 : 0];
  const low = Math.min(0, end.state[0]);
  const high = Math.max(START_GAP, end.state[1]);
  const edge = compact ? 10 : 34;
  const [w1, w2] = carts.map(({ w, buffer }) => w + buffer);
  // A cart that shoots off may leave the picture, so that the crash itself stays large.
  const closest = (compact ? 62 : 210) / START_GAP;
  const scale = Math.max(closest, (width - w1 - w2 - 2 * edge) / (high - low));
  const cramped = scale === closest;
  const from = cramped ? Math.max(low, -0.18 * (width / scale)) : low;
  // Positions are of the touching faces, so cart widths never count.
  return { carts, hit, board, scale, face: (x: number) => edge + w1 + (x - from) * scale };
}

/** Bouncy carts meet on spring buffers. Carts with no bounce have a coupling that locks. */
function paintBuffer(ctx: CanvasRenderingContext2D, from: Point, reach: number, unit: number, bounciness: number) {
  const tip = from.x + reach;
  const way = Math.sign(reach);
  if (bounciness === 0) {
    ctx.fillStyle = "#9DB7BD";
    ctx.fillRect(Math.min(from.x, tip), from.y - 2.5 * unit, Math.abs(reach), 5 * unit);
    ctx.fillStyle = "#F4C14B";
    ctx.fillRect(Math.min(tip, tip - way * 5 * unit), from.y - 6.5 * unit, 5 * unit, 13 * unit);
    return;
  }
  const coils = 3;
  const long = reach - way * 3 * unit;
  const zigzag = Array.from({ length: coils * 2 + 1 }, (_, i) => ({ x: from.x + (long * i) / (coils * 2), y: from.y + (i % 2 ? -4.5 : 4.5) * unit }));
  // Springier buffers have thicker springs.
  stroke(ctx, zigzag, "#C9DCDD", unit * (1.2 + bounciness), { edge: "#0A1A20" });
  ctx.fillStyle = "#C9DCDD";
  ctx.fillRect(Math.min(tip, tip - way * 3 * unit), from.y - 7 * unit, 3 * unit, 14 * unit);
}

/** Sleepers, and the dots each cart has dropped. Dots since the crash are rings. */
function paintTrack(
  ctx: CanvasRenderingContext2D, { width, ground, compact }: Stage, theme: SceneTheme, run: SimulationRun, until: number | null, hit: number | null,
  middles: ((x: number) => number)[],
) {
  ctx.fillStyle = "#7A4B2B";
  const gap = compact ? 34 : 48;
  for (let x = (width / 2) % gap - gap; x < width; x += gap) ctx.fillRect(x, ground + 5, gap * 0.56, 9);
  if (until === null) {
    ctx.fillStyle = theme.label;
    ctx.font = `600 ${compact ? 14 : 15}px ${theme.sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillText("Each cart drops a dot every half second", width / 2, ground + 46);
    return;
  }
  const r = compact ? 4 : 5;
  for (let t = 0; t <= until + 1e-9; t += BEAT) {
    const f = run.frames[Math.min(run.frames.length - 1, Math.round(t * 60))];
    middles.forEach((middle, i) => {
      const at = { x: middle(f.state[i]), y: ground + LANES[i] };
      disc(ctx, at, r, i === 0 ? theme.flare : "#49C27F");
      if (hit !== null && t > hit) disc(ctx, at, r * 0.5, theme.ground);
    });
  }
}

/** Momentum before and now, as arrows laid end to end. Both rows always reach the same line. */
function paintMomentum(ctx: CanvasRenderingContext2D, stage: Stage, theme: SceneTheme, p: CollisionParams, now: readonly number[]) {
  const before = [p.mass1 * p.velocity1, p.mass2 * p.velocity2];
  const after = velocitiesAfter(p).map((v, i) => v * [p.mass1, p.mass2][i]);
  const current = [p.mass1 * now[2], p.mass2 * now[3]];
  const total = before[0] + before[1];
  const stops = [0, total, before[0], after[0]];
  const [low, high] = [Math.min(...stops), Math.max(...stops)];
  const { w, h } = BOARD;
  // In the middle, unless the result needs that space.
  const x = Math.max(stage.width / 2 - w / 2, roomBeside(stage.width) ? RESULT.w : 0);
  const y = boardTop(stage);
  ctx.fillStyle = theme.paper;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  const [left, wide] = [x + 80, 242];
  const px = (n: number) => left + (high === low ? wide / 2 : ((n - low) / (high - low)) * wide);
  const rows = [["Before", before, y + 18], ["Now", current, y + 46]] as const;
  for (const [name, parts, middle] of rows) {
    ctx.fillStyle = theme.label;
    ctx.font = `700 15px ${theme.sans}`;
    ctx.fillText(name, x + 16, middle + 5);
    let from = 0;
    parts.forEach((part, i) => {
      const reach = px(from + part) - px(from);
      arrow(ctx, theme, { x: px(from), y: middle + (i ? 6 : -6) }, { x: reach, y: 0 }, i ? "#49C27F" : theme.flare, 0.85);
      from += part;
    });
  }
  stroke(ctx, [{ x: px(total), y: y + 5 }, { x: px(total), y: y + h - 5 }], theme.label, 2, { dash: [4, 5] });
  ctx.fillStyle = theme.label;
  ctx.font = `600 15px ${theme.sans}`;
  ctx.fillText("Total momentum", left + wide + 22, y + 23);
  ctx.fillText(`always ${fixed(total, 1)} kg·m/s`, left + wide + 22, y + 51);
}

/** What the crash did, in a few words. */
function outcome(p: CollisionParams, run: SimulationRun, hit: number | null, t: number): string | null {
  if (hit === null) return t >= run.duration - 1e-9 ? "They never touch" : null;
  if (t < hit + 0.25) return null;
  const lost = Math.round((100 * run.frames[run.frames.length - 1].thermal) / run.frames[0].ke);
  return lost < 1 ? "No movement energy lost" : `${lost}% of movement energy lost`;
}

export const collisionScene: Scene = {
  handle: () => null,
  draw(ctx, stage, theme, input) {
    const { params, run, frame, idle, showNumbers, showVectors } = input;
    const { width, top, ground, compact } = stage;
    const p = params as CollisionParams;
    const { carts, hit, board, scale, face } = camera(stage, p, input);
    // From a cart's touching face back to its middle.
    const back = carts.map(({ w, buffer }, i) => (i ? 1 : -1) * (buffer + w / 2));
    const middles = back.map((shift) => (x: number) => face(x) + shift);
    paintTrack(ctx, stage, theme, run, idle ? null : frame.t, hit, middles);

    if (board) paintMomentum(ctx, stage, theme, p, frame.state);

    // Sparks fly from the touching point for a moment.
    const since = hit === null ? -1 : frame.t - hit;
    if (since >= 0 && since < 0.35) {
      const size = Math.min(carts[0].unit, carts[1].unit) * (14 + 60 * since);
      const at = { x: face(frame.state[0] - frame.state[2] * since), y: ground - 11 * Math.min(carts[0].unit, carts[1].unit) };
      ctx.globalAlpha = 1 - since / 0.35;
      for (let i = 0; i < 12; i++) {
        const a = ((i + 0.5) * Math.PI) / 6;
        const ray = (k: number) => ({ x: at.x + Math.cos(a) * size * k, y: at.y + Math.sin(a) * size * k });
        stroke(ctx, [ray(0.75), ray(i % 2 ? 1.2 : 1.6)], i % 2 ? "#FFFFFF" : "#FFD45E", 4);
      }
      ctx.globalAlpha = 1;
    }

    // Nor may the length of an arrow tell how fast the carts will be after the crash.
    const fastest = Math.max(0.1, ...[p.velocity1, p.velocity2, ...(showNumbers ? velocitiesAfter(p) : [])].map(Math.abs));
    const longest = Math.min(carts[0].w, carts[1].w) * 1.05;
    const taken: Box[] = [];
    let highest = ground;
    carts.forEach(({ mass, w, unit, buffer, load }, i) => {
      const x = middles[i](frame.state[i]);
      const v = frame.state[2 + i];
      const axle = ground - 7 * unit;
      paintBuffer(ctx, { x: x - Math.sign(back[i]) * w * 0.38, y: ground - 13 * unit }, -Math.sign(back[i]) * (w * 0.12 + buffer), unit, p.bounciness);
      drawSprite(ctx, BODIES[i][load], { x, y: ground - 5 * unit }, unit);
      const turn = ((frame.state[i] * scale) / (8 * unit)) % (Math.PI * 2);
      for (const offset of [-15, 15]) drawSprite(ctx, WHEEL, { x: x + offset * unit, y: axle }, unit, turn);
      ctx.fillStyle = "#061B22";
      ctx.font = `700 ${Math.round(Math.max(13, 13 * unit))}px ${theme.sans}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`${mass} kg`, x, ground - 23.5 * unit);

      const roof = ground - TALL[load] * unit;
      highest = Math.min(highest, roof);
      if (!showVectors) return;
      const long = (v / fastest) * longest;
      const half = Math.abs(long) / 2;
      // Arrows are centered on their own cart, so the two can never meet. The arrow of a
      // cart that has left waits at the edge, unless the other cart is there too.
      const at = Math.max(half + 6, Math.min(width - half - 6, x));
      if (Math.abs(x - at) > w && Math.abs(middles[1 - i](frame.state[1 - i]) - at) < longest) return;
      const color = i ? theme.stored : theme.motion;
      const drawn = Math.abs(long) >= SHORT;
      if (drawn) arrow(ctx, theme, { x: at - long / 2, y: roof - 16 }, { x: long, y: 0 }, color);
      const text = Math.abs(v) < 0.005 ? "Not moving" : `${tickLabel(Math.abs(v), 0.1)} m/s`;
      const y = roof - (drawn ? 42 : 16);
      tag(ctx, stage, theme, text, color, taken, () => [{ x: at, y }, { x: at, y: y - 27 }]);
      highest = Math.min(highest, y - 27);
    });

    const result = idle || !showNumbers ? null : outcome(p, run, hit, frame.t);
    if (!result) return;
    const size = compact ? 19 : 24;
    const style = { size, background: "#FFFFFF", color: "#10282D" };
    if (compact) {
      if (highest > top + 34) plate(ctx, theme, result, width / 2, top + 24, { ...style, within: width });
    } else if (board && !roomBeside(width)) plate(ctx, theme, result, width / 2, boardTop(stage) + BOARD.h + 32, style);
    else {
      // On the side that the carts have left. In a short stage it waits until they are out of the way.
      const [v1, v2] = velocitiesAfter(p);
      ctx.font = `700 ${size}px ${theme.sans}`;
      const w = ctx.measureText(result).width;
      const x = board || v1 >= 0 ? 36 : v2 >= 0 ? (width - w) / 2 : width - w - 36;
      const y = board ? boardTop(stage) + BOARD.h / 2 + 8 : top + 40;
      const place: Box = [x - 8, y - 25, w + 16, 36];
      if (board || taken.every((box) => overlap(box, place) === 0)) plate(ctx, theme, result, x, y, { ...style, align: "left" });
    }
  },
};

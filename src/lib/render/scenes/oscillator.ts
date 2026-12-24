import { fixed } from "@/lib/lab/format";
import { dampingRatio, measurePeriod, oscillatorForces, type OscillatorParams, type SimulationRun } from "@/lib/physics";
import { block, post, wheel } from "@/lib/worlds/oscillator";
import { plate, stroke, tickLabel, type Point } from "../draw";
import { arrow, tag } from "../labels";
import type { Scene, SceneTheme } from "../scene";
import { drawSprite, type Sprite } from "../sprite";
import { onScenery, type Stage } from "../stage";

const BLOCK: Sprite = { markup: block(), box: [-51, -101, 102, 96] };
const WHEEL: Sprite = { markup: wheel(), box: [-11, -11, 22, 22] };
const POST: Sprite = { markup: post(), box: [-56, -126, 64, 128] };
const [WIRE_L, WIRE, WIRE_D] = ["#A9CBD2", "#4F7C88", "#23414A"];

/** From the post to the middle of the block when the spring is at rest, in meters. */
const REST = 1.45;
/** Shorter arrows than this are only a blot, so they are left out. */
const SHORT = 14;
/** Largest distance the block can be pulled, and half of the largest block. */
const REACH = 1 + 0.28;

/** The oil trough, in pixels below the ground line, and the ruler under it. */
const TROUGH = { top: 6, bottom: 34, ruler: 40 };

function layout({ width, top, ground, compact }: Stage) {
  const margin = compact ? 10 : 28;
  const iron = compact ? 30 : 54;
  const room = ground - top;
  // In the short stage of a prediction the picture may use more of the height.
  const tall = Math.max(room * 0.95, Math.min(190, room * 1.35));
  const scale = Math.min((Math.min(width, 1240) - 2 * margin - iron) / (REST + REACH), Math.max(90, tall));
  const face = (width - iron - (REST + REACH) * scale) / 2 + iron;
  const rest = face + REST * scale;
  return { scale, iron, face, rest, end: rest + REACH * scale, toScreen: (x: number) => rest + x * scale };
}

/** Heavier blocks are bigger, as if all were made of the same stuff. */
const sideOf = (mass: number, scale: number) => scale * (0.12 + 0.42 * Math.cbrt(mass / 5));

/** A steel coil between two points. The far half of every turn is darker and drawn first. */
function paintSpring(ctx: CanvasRenderingContext2D, from: Point, to: Point, tall: number, wire: number) {
  const coils = 9;
  const lead = Math.min(16, (to.x - from.x) * 0.12);
  const pitch = (to.x - from.x - 2 * lead) / coils;
  const [y, start] = [from.y, from.x + lead];
  const pass = (color: string, width: number, near: boolean) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    for (let i = 0; i < coils; i++) {
      const a = start + pitch * (i + (near ? 0 : 0.5));
      const b = a + pitch / 2;
      const [ya, yb] = near ? [y - tall, y + tall] : [y + tall, y - tall];
      ctx.moveTo(a, ya);
      ctx.bezierCurveTo(a + pitch * 0.3, ya, b - pitch * 0.3, yb, b, yb);
    }
    ctx.stroke();
  };
  ctx.lineCap = "round";
  pass(WIRE_D, wire, false);
  stroke(ctx, [from, { x: start, y }, { x: start, y: y - tall }], WIRE_D, wire);
  stroke(ctx, [{ x: to.x - lead, y: y - tall }, { x: to.x - lead, y }, to], WIRE_D, wire);
  pass(WIRE_D, wire + 3, true);
  pass(WIRE, wire, true);
  ctx.save();
  ctx.translate(-wire * 0.18, -wire * 0.12);
  pass(WIRE_L, wire * 0.3, true);
  ctx.restore();
}

/** Blends two #rrggbb colors. */
function blend(a: string, b: string, t: number): string {
  const part = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16);
  return `rgb(${[1, 3, 5].map((i) => Math.round(part(a, i) + (part(b, i) - part(a, i)) * t)).join(" ")})`;
}

/**
 * The damper: a paddle under the block, dragged through a trough of oil. More
 * damping means darker, thicker oil. `push` is the force on it, from -1 to 1.
 */
function paintDamper(ctx: CanvasRenderingContext2D, theme: SceneTheme, stage: Stage, { face, end }: ReturnType<typeof layout>, x: number, damping: number, push: number) {
  const { ground, compact } = stage;
  const [top, bottom] = [ground + TROUGH.top, ground + TROUGH.bottom];
  const [left, right] = [face - 4, Math.min(end + 8, stage.width - 6)];
  ctx.fillStyle = "#2E1A06";
  ctx.beginPath();
  ctx.roundRect(left, top - 6, right - left, bottom - top + 6, [0, 0, 9, 9]);
  ctx.fill();
  if (damping > 0) {
    const surface = top + 5;
    // Oil piles up in front of the paddle and dips behind it.
    const heap = Math.max(-1, Math.min(1, push)) * 7;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(left + 3, top - 6, right - left - 6, bottom - top + 3, [0, 0, 7, 7]);
    ctx.clip();
    ctx.fillStyle = blend("#FFDF8E", "#DF7A1C", Math.sqrt(damping / 20));
    ctx.beginPath();
    ctx.moveTo(left, surface);
    ctx.lineTo(x - 64, surface);
    ctx.quadraticCurveTo(x - 24, surface, x - 3, surface - heap);
    ctx.lineTo(x + 3, surface + heap);
    ctx.quadraticCurveTo(x + 24, surface, x + 64, surface);
    ctx.lineTo(right, surface);
    ctx.lineTo(right, bottom);
    ctx.lineTo(left, bottom);
    ctx.fill();
    ctx.restore();
  }
  // Paddle.
  ctx.fillStyle = WIRE_L;
  ctx.fillRect(x - 3, ground - 8, 6, 14);
  ctx.beginPath();
  ctx.roundRect(x - 5, top + 3, 10, bottom - top - 7, 3);
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = WIRE_D;
  ctx.stroke();
  const size = compact ? 13 : 15;
  ctx.font = `700 ${size}px ${theme.sans}`;
  const text = damping > 0 ? (compact ? "Oil" : "Oil: the damper") : compact ? "No oil" : "No oil, no damping";
  // Clear of the paddle, however far left the block is.
  if (x - left > ctx.measureText(text).width + 30) {
    ctx.fillStyle = damping > 0 ? "#2E1A06" : theme.label;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(text, left + 13, bottom - 6);
  }
}

/** Where the block has turned around so far, on the side it was let go. */
function turningPoints({ frames }: SimulationRun, until: number): number[] {
  const side = Math.sign(frames[0].x);
  const out: number[] = [];
  for (let i = 1; i < frames.length && frames[i].t <= until; i++) {
    if (frames[i - 1].vx * side > 0 && frames[i].vx * side <= 0) out.push(frames[i].x);
  }
  return out;
}

function outcome(p: OscillatorParams, run: SimulationRun, t: number, done: boolean): string | null {
  const period = measurePeriod(run, p);
  if (period !== null) return t >= period ? `There and back: ${fixed(period)} s` : null;
  if (!done) return null;
  if (p.displacement === 0) return "Nothing pulls it, so it stays";
  return Math.abs(run.frames[run.frames.length - 1].x) > 0.02 ? "Still creeping back" : dampingRatio(p) >= 1 ? "Back to rest, no bounce" : "Back to rest";
}

export const oscillatorScene: Scene = {
  handle(stage, { params }) {
    const { scale, toScreen, rest } = layout(stage);
    const side = sideOf(params.mass, scale);
    return {
      x: toScreen(params.displacement),
      y: stage.ground - side / 2,
      radius: Math.max(34, side * 0.72),
      drag: (pointer) => ({ key: "displacement", value: Math.round(((pointer.x - rest) / scale) * 20) / 20 }),
    };
  },

  draw(ctx, stage, theme, input) {
    const { params, run, frame, idle, showNumbers, showVectors, dragging } = input;
    const { ground, top, width, compact } = stage;
    const p = params as OscillatorParams;
    const view = layout(stage);
    const { scale, iron, face, rest, end, toScreen } = view;
    const side = sideOf(p.mass, scale);
    const x = toScreen(frame.x);
    const roof = ground - side;
    const middle = ground - side * 0.52;
    const forces = oscillatorForces(p, frame.x, frame.vx);
    // The largest spring force of this run is the measure for every force arrow.
    const strongest = Math.max(1e-6, p.springConstant * Math.abs(p.displacement));

    // Ruler. "Rest" marks where the spring neither pulls nor pushes.
    ctx.fillStyle = theme.label;
    ctx.font = `700 15px ${theme.sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    for (const mark of [-1, -0.5, 0, 0.5, 1]) {
      const at = toScreen(mark);
      ctx.fillRect(at - 1.5, ground + TROUGH.ruler, 3, 9);
      if (mark === 0) ctx.fillText("Rest", at, ground + TROUGH.ruler + 25);
      else if (showNumbers) ctx.fillText(`${tickLabel(mark, 0.5).replace(".0", "")} m`, at, ground + TROUGH.ruler + 25);
    }
    paintDamper(ctx, theme, stage, view, x, p.damping, -forces.damper / strongest);
    stroke(ctx, [{ x: rest, y: ground - sideOf(5, scale) - 6 }, { x: rest, y: ground - 4 }], theme.ink, 2.5, { dash: [0, 8] });

    // Where it was let go, to compare with how far it gets now.
    if (!idle && p.displacement !== 0) {
      ctx.globalAlpha = 0.6;
      ctx.setLineDash([7, 7]);
      ctx.lineCap = "round";
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = theme.ink;
      ctx.beginPath();
      ctx.roundRect(toScreen(p.displacement) - side / 2, roof, side, side * 0.94, 6);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
      ctx.fillStyle = theme.flare;
      const turns = turningPoints(run, frame.t);
      for (const turn of turns) {
        const at = toScreen(turn);
        ctx.beginPath();
        ctx.moveTo(at, ground + TROUGH.ruler - 4);
        ctx.lineTo(at + 6, ground + TROUGH.ruler + 7);
        ctx.lineTo(at - 6, ground + TROUGH.ruler + 7);
        ctx.fill();
      }
      if (turns.length > 0 && width - end > 210) {
        ctx.font = `600 15px ${theme.sans}`;
        ctx.textAlign = "left";
        ctx.fillStyle = theme.label;
        ctx.fillText("Orange marks: how far", end + 24, ground + 26);
        ctx.fillText("it came back each time", end + 24, ground + 46);
      }
    }

    drawSprite(ctx, POST, { x: face, y: ground }, Math.min(iron / 52, (sideOf(5, scale) + 14) / 124));
    // Stiffer springs have thicker wire.
    const wire = (compact ? 2.6 : 4) + (compact ? 2.4 : 4.5) * Math.sqrt(p.springConstant / 100);
    paintSpring(ctx, { x: face - 2, y: middle }, { x: x - side / 2, y: middle }, Math.min(side * 0.3, compact ? 16 : 34), wire);

    drawSprite(ctx, BLOCK, { x, y: ground }, side / 100);
    const r = side * 0.1;
    for (const offset of [-0.3, 0.3]) drawSprite(ctx, WHEEL, { x: x + offset * side, y: ground - r }, r / 10, ((frame.x * scale) / r) % (Math.PI * 2));
    ctx.fillStyle = "#3A1204";
    ctx.font = `700 ${Math.round(Math.max(13, Math.min(24, side * 0.2)))}px ${theme.sans}`;
    ctx.textAlign = "center";
    const weight = `${p.mass} kg`;
    if (ctx.measureText(weight).width < side * 0.78) ctx.fillText(weight, x - side * 0.1, middle + side * 0.09);

    const done = !idle && frame.t >= run.duration - 1e-9;
    const result = idle || !showNumbers ? null : outcome(p, run, frame.t, done);
    let ceiling = top + 8;
    if (result) {
      const size = compact ? 19 : 26;
      const style = { size, background: "#FFFFFF", color: "#10282D", within: width };
      // The short stage of a prediction has no height to spare, but plenty of room at the left.
      if (!compact && ground - top < 220 && face - iron > 380) plate(ctx, theme, result, 36, top + 40, { ...style, align: "left" });
      else {
        plate(ctx, theme, result, compact ? width / 2 : onScenery(stage).point(912, 0).x, ceiling + size, style);
        ceiling += size * 1.4 + 8;
      }
    }

    if (showVectors) {
      const longest = Math.min(150, scale * 0.42);
      const fastest = Math.max(1e-6, Math.abs(p.displacement) * Math.sqrt(p.springConstant / p.mass));
      const newtons = (n: number) => (showNumbers ? ` ${fixed(Math.abs(n), 1)} N` : "");
      const all = [
        { push: (forces.spring / strongest) * longest, color: theme.stored, text: `Spring${newtons(forces.spring)}` },
        { push: (frame.vx / fastest) * longest, color: theme.motion, text: `Speed ${fixed(Math.abs(frame.vx), 1)} m/s` },
        { push: (forces.damper / strongest) * longest, color: theme.heat, text: `Oil drag${newtons(forces.damper)}` },
      ];
      // At the start only the spring acts. With little height, the first rows matter most.
      const rows = (idle ? all.slice(0, 1) : p.damping > 0 ? all : all.slice(0, 2)).filter(({ push }) => !done || Math.abs(push) >= SHORT);
      const gap = compact ? 27 : 33;
      const fit = Math.max(1, Math.floor((roof - 8 - ceiling) / gap));
      rows.slice(0, fit).forEach(({ push, color, text }, i) => {
        const y = roof - 12 - gap / 2 - i * gap + 4;
        if (Math.abs(push) >= SHORT) arrow(ctx, theme, { x, y }, { x: push, y: 0 }, color);
        // On wide stages always to the left, so labels keep still. On narrow ones, toward the middle.
        const way = compact && frame.x < 0 ? 1 : -1;
        const reach = way > 0 ? Math.max(0, push) : Math.min(0, push);
        tag(ctx, stage, theme, text, color, [], (w) => [{ x: x + reach + way * (12 + w / 2), y }]);
      });
    }

    if (idle && input.editable && !dragging) {
      const text = compact ? "Drag me" : "Drag to stretch or squash the spring";
      const right = x + side / 2 + (compact ? 90 : 320) < width;
      if (right) plate(ctx, theme, text, x + side / 2 + 20, middle + 5, { align: "left" });
      else plate(ctx, theme, text, x, roof - (showVectors ? 48 : 14), { within: width });
    }
  },
};

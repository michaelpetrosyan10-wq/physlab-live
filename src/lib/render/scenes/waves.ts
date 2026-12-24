import { FLARE_L } from "@/lib/art/kit";
import { fixed } from "@/lib/lab/format";
import { stringFrequency, type StringParams } from "@/lib/physics";
import { bridge, finger, headstock, hole, NECK_HALF, PEG, STILL } from "@/lib/worlds/waves";
import { plate, stroke, type Point } from "../draw";
import type { Scene, SceneTheme } from "../scene";
import { disc } from "../shapes";
import { drawSprite, type Sprite } from "../sprite";
import type { Stage } from "../stage";

const HEADSTOCK: Sprite = { markup: headstock(), box: [-282, -124, 284, 248] };
const HOLE: Sprite = { markup: hole(), box: [-96, -96, 242, 270] };
const BRIDGE: Sprite = { markup: bridge(), box: [-34, -120, 80, 240] };
const FINGER: Sprite = { markup: finger(), box: [-74, -27, 102, 268] };

/** From nut to bridge on a normal guitar, in meters. Shorter strings are pressed; longer ones need a longer guitar. */
const OPEN = 0.65;
const LONGEST = 1.5;
/** Seconds of sound shown on the little screen. */
const HEARD = 0.02;

function layout({ width, top, ground, compact }: Stage, length: number) {
  const room = ground - top;
  const half = Math.min(110, room * 0.3, width * 0.1 + 12);
  const size = half / NECK_HALF;
  const middle = ground - half * 1.16 - room * 0.02 - (room * 0.3 - half) * 0.8;
  const bridge = width - Math.max(compact ? 34 : 0, 118 * size);
  // Strings up to the guitar's own length share one scale. Longer ones grow into the space that is left.
  const longer = Math.max(0, (length - OPEN) / (LONGEST - OPEN));
  const open = (bridge - (compact ? 16 : 44)) * (0.72 + 0.28 * longer);
  const scale = open / Math.max(OPEN, length);
  return { half, size, middle, bridge, open, nut: bridge - open, end: bridge - length * scale, neckTop: middle - half };
}

/** The neck with its frets where they really go: each is one note higher than the one before. */
function paintNeck(ctx: CanvasRenderingContext2D, { compact }: Stage, { half, size, middle, bridge, open, nut }: ReturnType<typeof layout>) {
  const radius = Math.min(92 * size, open * 0.13);
  const center = { x: bridge - Math.max(open * 0.24, radius + 40 * size), y: middle };
  drawSprite(ctx, HOLE, center, radius / 94);
  const end = center.x - radius * 0.72;
  ctx.fillStyle = "rgba(27, 7, 6, 0.4)";
  ctx.fillRect(nut, middle + half, end - nut, 9 * size);
  ctx.fillStyle = "#4B1D17";
  ctx.fillRect(nut, middle - half, end - nut, half * 2);
  ctx.fillStyle = "#7A3826";
  ctx.fillRect(nut, middle - half, end - nut, 6 * size);
  const wire = compact ? 2 : 4;
  const fret = (n: number) => bridge - open / 2 ** (n / 12);
  for (let n = 1; n < 22 && fret(n) < end - 6; n++) {
    const x = fret(n);
    ctx.fillStyle = compact ? "#A68C6E" : "#D8C5A0";
    ctx.fillRect(x - wire / 2, middle - half, wire, half * 2);
    if (!compact) {
      ctx.fillStyle = "#FFF1D0";
      ctx.fillRect(x - 2, middle - half, 1.5, half * 2);
    }
    if (![3, 5, 7, 9, 12, 15].includes(n)) continue;
    const at = (x + fret(n - 1)) / 2;
    for (const y of n === 12 ? [-0.5, 0.5] : [0]) disc(ctx, { x: at, y: middle + y * half }, 6.5 * size, "#C9A98A");
  }
  drawSprite(ctx, BRIDGE, { x: bridge, y: middle }, size);
  drawSprite(ctx, HEADSTOCK, { x: nut, y: middle }, size);
  STILL.forEach((y, i) => {
    const line = [{ x: nut, y: middle + y * size }, { x: bridge, y: middle + y * size }];
    stroke(ctx, line, i < 2 ? "#C9A36A" : "#E8D9BC", (3.6 - i * 0.6) * size, { edge: "rgba(27, 7, 6, 0.45)" });
  });
  ctx.fillStyle = "#FFF6DF";
  ctx.fillRect(nut - 4 * size, middle - half * 0.96, 9 * size, half * 1.92);
}

/** What a microphone would record in a fiftieth of a second: the note itself, at its true frequency. */
function paintSound(ctx: CanvasRenderingContext2D, theme: SceneTheme, x: number, y: number, frequency: number, phase: number) {
  const [w, h] = [280, 76];
  ctx.fillStyle = theme.paper;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.fillStyle = theme.label;
  ctx.font = `700 14px ${theme.sans}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("The sound in 1/50 of a second", x + 14, y + 22);
  const [left, middle, wide, tall] = [x + 14, y + 49, w - 28, 15];
  const waves = frequency * HEARD;
  // Waves closer than the pixels of the screen would merge into a band.
  if (waves > wide / 4) {
    ctx.fillStyle = theme.flare;
    ctx.fillRect(left, middle - tall, wide, tall * 2);
    ctx.fillStyle = theme.paper;
    ctx.textAlign = "center";
    ctx.fillText("Waves too close to draw", x + w / 2, middle + 5);
    return;
  }
  const wave = Array.from({ length: wide + 1 }, (_, i) => ({ x: left + i, y: middle - tall * Math.sin((2 * Math.PI * waves * i) / wide + phase) }));
  stroke(ctx, wave, theme.flare, 3);
}

export const wavesScene: Scene = {
  handle: () => null,
  draw(ctx, stage, theme, { params, frame, idle, showNumbers }) {
    const p = params as StringParams;
    const { ground, compact } = stage;
    const place = layout(stage, p.length);
    const { half, size, middle, bridge, nut, end, neckTop } = place;
    const n = p.harmonic;
    const loop = (bridge - end) / n;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, stage.width, ground);
    ctx.clip();
    paintNeck(ctx, stage, place);

    // The tuning peg turns as the string is tightened.
    const peg = { x: nut + PEG.x * size, y: middle + PEG.y * size };
    const turn = (p.tension / 200) * Math.PI * 1.5;
    const slot = { x: Math.cos(turn) * 8 * size, y: Math.sin(turn) * 8 * size };
    disc(ctx, peg, 12 * size, theme.flare);
    stroke(ctx, [{ x: peg.x - slot.x, y: peg.y - slot.y }, { x: peg.x + slot.x, y: peg.y + slot.y }], theme.paper, 3.5 * size);

    const pressed = end - nut > 1;
    const thick = (2.4 + 3.6 * Math.sqrt(p.density / 20)) * Math.max(0.8, size);
    if (pressed) {
      stroke(ctx, [{ x: nut, y: middle }, { x: end, y: middle }], "#D9C59E", thick * 0.8, { edge: "rgba(27, 7, 6, 0.45)" });
      drawSprite(ctx, FINGER, { x: end - 3, y: middle }, size);
    }

    const swing = Math.min(half * 0.9, loop * 0.36 + 6);
    const points = Math.max(48, Math.round((bridge - end) / 6));
    const shape = (k: number): Point[] =>
      Array.from({ length: points + 1 }, (_, i) => ({
        x: end + ((bridge - end) * i) / points,
        y: middle - swing * k * Math.sin((n * Math.PI * i) / points),
      }));
    // Everywhere the string goes, and then where it is now.
    ctx.beginPath();
    for (const { x, y } of [...shape(1), ...shape(-1).reverse()]) ctx.lineTo(x, y);
    ctx.fillStyle = theme.flare;
    ctx.globalAlpha = 0.3;
    ctx.fill();
    ctx.globalAlpha = 0.65;
    for (const k of [-1, -0.66, 0.66, 1]) stroke(ctx, shape(k), "#FFC19F", 1.5);
    ctx.globalAlpha = 1;
    const now = shape(idle ? 1 : Math.cos(frame.state[0]));
    stroke(ctx, now, theme.flare, thick + 1.5, { edge: theme.paper });
    stroke(ctx, now.map(({ x, y }) => ({ x, y: y - thick * 0.25 })), FLARE_L, thick * 0.35);

    const dot = Math.max(2.5, Math.min(7, loop * 0.16));
    for (let i = 0; i <= n; i++) {
      const at = { x: end + loop * i, y: middle };
      disc(ctx, at, dot * 1.4, theme.paper);
      disc(ctx, at, dot, theme.label);
    }
    ctx.restore();

    const sound = showNumbers && !compact && neckTop - stage.top > 84;
    const short = compact || stage.width < 900;
    const text = n > 1 ? (short ? "White dots never move" : `${n} loops. The white dots never move: they are nodes`) : compact ? "One loop" : "One loop: only the ends stay still";
    const right = stage.width - 28;
    // Over the middle of the string, or as near to it as the screen beside it allows.
    ctx.font = `700 15px ${theme.sans}`;
    const nearest = right - 280 - 20 - ctx.measureText(text).width / 2;
    const over = (end + bridge) / 2;
    plate(ctx, theme, text, sound ? Math.min(over, nearest) : over, neckTop - (compact ? 14 : 18), { within: stage.width });
    if (sound) paintSound(ctx, theme, right - 280, neckTop - 86, stringFrequency(p), idle ? 0 : frame.state[0]);

    // The length of the string, measured under it.
    const y = ground + 18;
    stroke(ctx, [{ x: end, y }, { x: bridge, y }], theme.label, 2);
    for (const x of [end, bridge]) stroke(ctx, [{ x, y: y - 6 }, { x, y: y + 6 }], theme.label, 2);
    const roomy = bridge - end > 110;
    plate(ctx, theme, `${fixed(p.length)} m`, roomy ? (end + bridge) / 2 : end - 12, y + 5, { background: theme.ground, align: roomy ? "center" : "right" });
    ctx.fillStyle = theme.label;
    ctx.font = `600 15px ${theme.sans}`;
    ctx.textAlign = "center";
    ctx.fillText("Slowed down so you can see it", stage.width / 2, ground + 48);
  },
};

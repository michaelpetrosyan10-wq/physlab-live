import { fixed } from "@/lib/lab/format";
import {
  circularSpeed, EDGE, frameIndexAt, measureOrbitPeriod, semiMajorAxis, STAR_RADIUS, type Frame, type OrbitParams, type SimulationRun,
} from "@/lib/physics";
import { PLANETS, star, STARS } from "@/lib/worlds/orbit";
import { plate, stroke, tickLabel, type Point } from "../draw";
import { arrow, boxesAlong, overlap, tag, type Box } from "../labels";
import type { Scene, SceneInput, SceneTheme } from "../scene";
import { disc } from "../shapes";
import { drawSprite, type Sprite } from "../sprite";
import type { Stage } from "../stage";

const STAR_R = 30;
const starSprite = (kind: keyof typeof STARS): Sprite => ({ markup: star(STAR_R, STARS[kind]), box: [-98, -98, 196, 196] });
const STAR = { dwarf: starSprite("dwarf"), sun: starSprite("sun"), giant: starSprite("giant") };
const planetSprite = (kind: keyof typeof PLANETS): Sprite => ({ markup: PLANETS[kind], box: [-30, -30, 60, 60] });
const PLANET = { inner: planetSprite("inner"), earth: planetSprite("earth"), mars: planetSprite("mars") };

/** Which star and planet to show. Only their looks change with this. */
const starFor = (mass: number) => STAR[mass < 0.65 ? "dwarf" : mass > 1.75 ? "giant" : "sun"];
const planetFor = (distance: number) => PLANET[distance < 0.8 ? "inner" : distance > 1.35 ? "mars" : "earth"];

/** Height of the line of text under the picture, and its longest and shortened widths. */
const FOOT = 38;
const NOTE = 780;
const BRIEF = 330;
/** Small stages get shorter texts. */
const isBrief = ({ width, height, top, compact }: Stage) => compact || width < NOTE + 60 || height - top < 220;

/** Shows the whole trip, however far it goes, together with the circle at the launch distance. */
function camera(stage: Stage, { params, run, showNumbers }: SceneInput) {
  const { width, height, top, compact } = stage;
  const d = params.distance;
  const planet = compact ? 12 : 16;
  let [left, right, low, high] = [-d, d, -d, d];
  let nearest = d;
  // Before a prediction the view must not show where the planet will go.
  if (showNumbers) {
    for (const { x, y } of run.frames) {
      left = Math.min(left, x);
      right = Math.max(right, x);
      low = Math.min(low, y);
      high = Math.max(high, y);
      nearest = Math.min(nearest, Math.hypot(x, y));
    }
    // A planet that leaves needs space ahead for its arrow.
    const last = run.frames[run.frames.length - 1];
    if (Math.hypot(last.x, last.y) >= EDGE * 0.99) {
      const v = Math.hypot(last.vx, last.vy);
      const ahead = { x: last.x + last.vx / v, y: last.y + last.vy / v };
      left = Math.min(left, ahead.x);
      right = Math.max(right, ahead.x);
      low = Math.min(low, ahead.y);
      high = Math.max(high, ahead.y);
    }
  }
  const pad = planet + 5;
  const side = compact ? pad : 70;
  const fit = (foot: number) => {
    const roomY = height - foot - top - 2 * pad;
    return { roomY, scale: Math.min((width - 2 * side) / (right - left), roomY / (high - low)) };
  };
  // A picture that stays clear of the text beside it can reach the bottom.
  let { roomY, scale } = fit(0);
  if (compact || (width - (right - left) * scale) / 2 < (isBrief(stage) ? BRIEF : NOTE)) ({ roomY, scale } = fit(FOOT));
  const center = { x: width / 2 - ((left + right) / 2) * scale, y: top + pad + roomY / 2 + ((low + high) / 2) * scale };
  const far = Math.max(right, -left, high, -low);
  return { scale, far, nearest: nearest * scale, planet, center, toScreen: ({ x, y }: Point): Point => ({ x: center.x + x * scale, y: center.y - y * scale }) };
}

/** Faint circles at round distances from the star, each with its distance. Returns the step between them. */
function paintRings(
  ctx: CanvasRenderingContext2D, stage: Stage, theme: SceneTheme, { center: c, scale, far }: ReturnType<typeof camera>, launch: number, taken: Box[],
): number {
  const step = [0.5, 1, 2].find((s) => s * scale >= (stage.compact ? 48 : 85)) ?? 2;
  ctx.font = `600 14px ${theme.sans}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  const mark = (text: string, x: number) => {
    if (x < 30 || x > stage.width - 30) return;
    // A dark rim, for where the scenery is light.
    ctx.fillStyle = theme.ink;
    ctx.strokeStyle = theme.paper;
    ctx.lineWidth = 4;
    ctx.lineJoin = "round";
    ctx.strokeText(text, x, c.y + 22);
    ctx.fillText(text, x, c.y + 22);
    taken.push([x - 24, c.y + 7, 48, 20]);
  };
  mark(`${tickLabel(launch, 0.01).replace(/\.?0+$/, "")} AU`, c.x - launch * scale - 30);
  for (let r = step; r <= far + step; r += step) {
    // The launch circle is drawn on its own.
    if (Math.abs(r - launch) * scale < 9) continue;
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = theme.ink;
    // The rings fade out before they reach the question.
    for (const [from, to, alpha] of [[8, 28, 0.12], [28, 48, 0.24], [48, stage.height, 0.36]]) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, stage.top + from, stage.width, to - from);
      ctx.clip();
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(c.x, c.y, r * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    if (Math.abs(r - launch) * scale > 44) mark(`${r} AU`, c.x + r * scale);
  }
  return step;
}

/** The path so far: thin where it is old, then thicker and brighter up to the planet. */
function paintTrail(ctx: CanvasRenderingContext2D, theme: SceneTheme, run: SimulationRun, frame: Frame, toScreen: (at: Point) => Point, compact: boolean) {
  const end = frameIndexAt(run.frames, frame.t);
  const points = (from: number, to: number) => {
    const stride = Math.max(1, Math.floor((to - from) / 500));
    const out: Point[] = [];
    for (let i = from; i < to; i += stride) out.push(toScreen(run.frames[i]));
    out.push(to === end ? toScreen(frame) : toScreen(run.frames[to]));
    return out;
  };
  ctx.globalAlpha = 0.6;
  stroke(ctx, points(0, end), theme.flare, 2.5);
  ctx.globalAlpha = 1;
  // The bright part covers the last two and a half months, or seconds of watching.
  const tail = Math.min(end, 150);
  const parts = 6;
  for (let i = 0; i < parts; i++) {
    const [from, to] = [end - tail + Math.floor((tail * i) / parts), end - tail + Math.floor((tail * (i + 1)) / parts)];
    if (to > from) stroke(ctx, points(from, to), theme.flare, 2.5 + ((compact ? 3 : 4.5) * (i + 1)) / parts);
  }
  // One dot a month: close together where the planet is slow, far apart where it is fast.
  for (let t = 0; t < frame.t; t++) disc(ctx, toScreen(run.frames[Math.min(end, Math.round(t * 60))]), compact ? 2.5 : 3.2, "#FFFFFF");
}

/** What became of the planet, once that is certain. */
function outcome(p: OrbitParams, run: SimulationRun, frame: Frame): string | null {
  const lap = measureOrbitPeriod(run);
  if (lap !== null && frame.t >= lap) return `One lap: ${fixed(lap, 1)} month${fixed(lap, 1) === "1.0" ? "" : "s"}`;
  if (frame.t < run.duration - 1e-9) return null;
  const r = Math.hypot(frame.x, frame.y);
  if (r <= STAR_RADIUS * 1.05) return "It fell into the star";
  if (semiMajorAxis(p) === null) return "It escaped for good";
  return r >= EDGE * 0.99 ? "Off the map, but it will be back" : "Still on its first lap";
}

export const orbitScene: Scene = {
  handle: () => null,
  draw(ctx, stage, theme, input) {
    const { params, run, frame, idle, showNumbers, showVectors } = input;
    const { width, height, top, compact } = stage;
    const p = params as OrbitParams;
    const brief = isBrief(stage);
    const view = camera(stage, input);
    const { scale, nearest, planet: planetR, center, toScreen } = view;
    const at = toScreen(frame);
    const r = Math.hypot(frame.x, frame.y);
    // Smaller when zoomed out, so that the launch circle stays clear of it, and when the planet passes close by.
    const starR = Math.min(
      (compact ? 13 : 17) + (compact ? 5 : 8) * Math.cbrt(p.starMass), Math.max(10, p.distance * scale * 0.32), Math.max(compact ? 11 : 15, nearest - planetR),
    );
    const taken: Box[] = [
      [center.x - starR * 1.5, center.y - starR * 1.5, 3 * starR, 3 * starR],
      [at.x - planetR, at.y - planetR, 2 * planetR, 2 * planetR],
    ];

    const step = showNumbers ? paintRings(ctx, stage, theme, view, p.distance, taken) : null;
    const circle: Point[] = Array.from({ length: 73 }, (_, i) => {
      const a = (i * Math.PI) / 36;
      return { x: center.x + Math.cos(a) * p.distance * scale, y: center.y + Math.sin(a) * p.distance * scale };
    });
    stroke(ctx, circle, theme.ink, compact ? 2.5 : 3, { dash: [0, 9] });

    if (!idle) {
      paintTrail(ctx, theme, run, frame, toScreen, compact);
      // Labels also keep off the part of the path just behind the planet.
      const now = frameIndexAt(run.frames, frame.t);
      for (let i = now - 10; i >= Math.max(0, now - 200); i -= 10) {
        const { x, y } = toScreen(run.frames[i]);
        taken.push([x - 5, y - 5, 10, 10]);
      }
    }
    drawSprite(ctx, starFor(p.starMass), center, starR / STAR_R);

    const fell = !idle && frame.t >= run.duration - 1e-9 && r <= STAR_RADIUS * 1.05;
    if (fell) {
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        const ray = (k: number) => ({ x: center.x + Math.cos(a) * starR * k, y: center.y + Math.sin(a) * starR * k });
        stroke(ctx, [ray(1.3), ray(i % 2 ? 1.7 : 2.1)], "#FFF3D6", compact ? 3 : 4);
      }
    }

    // Pull and speed, before the planet, which covers where they start.
    const arrows: { delta: Point; color: string; text: string }[] = [];
    if (showVectors && !fell) {
      // Short enough to leave the star clear at launch.
      const size = Math.max(14, Math.min(compact ? 40 : 58, (p.distance * scale - starR - planetR) * 0.6));
      const v = Math.hypot(frame.vx, frame.vy);
      // True to size next to each other, until close to the star, where the pull would fill the screen.
      const pull = Math.min(size * 2, size * (p.distance / r) ** 2);
      const go = Math.min(size * 2.4, (Math.max(size, 30) * 1.3 * v) / circularSpeed(p));
      arrows.push(
        { delta: { x: (-frame.x / r) * (pull + planetR), y: (frame.y / r) * (pull + planetR) }, color: theme.stored, text: "Gravity" },
        { delta: { x: (frame.vx / v) * (go + planetR), y: (-frame.vy / v) * (go + planetR) }, color: theme.motion, text: brief ? "Speed" : `Speed ${fixed(v, 1)} km/s` },
      );
      for (const { delta, color } of arrows) if (Math.hypot(delta.x, delta.y) > planetR + 5) arrow(ctx, theme, at, delta, color);
    }
    if (!fell) drawSprite(ctx, planetFor(p.distance), at, planetR / 28, Math.atan2(center.y - at.y, center.x - at.x));

    // One line under the picture, and the result.
    const result = idle || !showNumbers ? null : outcome(p, run, frame);
    const note = step === null
      ? "Dots: a perfect circle"
      : idle || brief
        ? `Rings: ${step} AU apart. ${idle ? "Dots: a perfect circle" : "One dot a month"}`
        : `Rings are ${step} AU apart. 1 AU is the distance from the Earth to the Sun. The planet drops a dot every month.`;
    if (!(compact && result)) {
      plate(ctx, theme, note, compact ? width / 2 : 28, height - 13, { align: compact ? "center" : "left", size: compact ? 13 : 15 });
      taken.push([0, height - FOOT, compact ? width : brief ? BRIEF : NOTE, FOOT]);
    }
    if (result) {
      const size = compact ? 19 : 26;
      const style = { size, background: "#FFFFFF", color: "#10282D", within: width };
      ctx.font = `700 ${size}px ${theme.sans}`;
      const w = ctx.measureText(result).width + 16;
      if (compact) {
        plate(ctx, theme, result, width / 2, height - 12, style);
        taken.push([0, height - FOOT, width, FOOT]);
      } else {
        // In whichever upper corner the path leaves free.
        const crossed = (x: number) => run.frames.reduce((n, f, i) => {
          if (i % 12) return n;
          const q = toScreen(f);
          return n + (overlap([q.x - 20, q.y - 20, 40, 40], [x, top, w, 52]) > 0 ? 1 : 0);
        }, 0);
        const x = crossed(28) <= crossed(width - 28 - w) ? 28 : width - 28 - w;
        plate(ctx, theme, result, x + 8, top + 40, { ...style, align: "left" });
        taken.push([x - 10, top, w + 20, 52]);
      }
    }

    for (const { delta } of arrows) taken.push(...boxesAlong(at, delta));
    for (const { delta, color, text } of arrows) {
      const length = Math.hypot(delta.x, delta.y);
      if (length <= planetR + 5) continue;
      const [ux, uy] = [delta.x / length, delta.y / length];
      const tip = { x: at.x + delta.x, y: at.y + delta.y };
      const half = { x: at.x + delta.x * 0.65, y: at.y + delta.y * 0.65 };
      tag(ctx, stage, theme, text, color, taken, (w) => {
        /** Just past a point, in direction (x, y). */
        const past = (from: Point, x: number, y: number) => ({ x: from.x + x * (w / 2 + 14), y: from.y + y * 26 });
        const out = { x: frame.x / r, y: -frame.y / r };
        return [
          past(tip, ux, uy), past(half, -uy, ux), past(half, uy, -ux), past(tip, -uy, ux), past(tip, uy, -ux),
          past({ x: at.x + out.x * planetR, y: at.y + out.y * planetR }, out.x, out.y),
          past({ x: at.x, y: at.y + planetR }, 0, 1), past({ x: at.x, y: at.y - planetR }, 0, -1),
          past({ x: at.x - planetR, y: at.y }, -1, 0), past({ x: at.x + planetR, y: at.y }, 1, 0),
        ];
      });
    }
  },
};

import {
  centripetalForce, circularSpeed, EDGE, FRAME_INTERVAL, frameIndexAt, keplerPeriod, semiMajorAxis, STAR_RADIUS,
  type CircularParams, type OrbitParams,
} from "@/lib/physics";
import { fixed } from "@/lib/lab/format";
import { graphPaper, grip, haloText, niceStep, tickLabel, vector, type Point, type Size, type Theme } from "./draw";
import type { Scene } from "./scene";

const caption = (ctx: CanvasRenderingContext2D, theme: Theme, text: string, x: number, y: number, align: CanvasTextAlign = "center") => {
  ctx.font = `13px ${theme.sans}`;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  haloText(ctx, text, x, y, theme.muted, theme);
};

function cart(ctx: CanvasRenderingContext2D, theme: Theme, left: number, ground: number, w: number, h: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(left, ground - h - 8, w, h, 5);
  ctx.fill();
  ctx.fillStyle = theme.ink;
  for (const x of [left + w * 0.24, left + w * 0.76]) {
    ctx.beginPath();
    ctx.arc(x, ground - 7, 7, 0, Math.PI * 2);
    ctx.fill();
  }
}

function track(ctx: CanvasRenderingContext2D, size: Size, theme: Theme, y: number) {
  ctx.strokeStyle = theme.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, y);
  ctx.lineTo(size.width, y);
  ctx.stroke();
}

export const motionScene: Scene = {
  handle: () => null,
  draw(ctx, size, theme, { params, run, frame, idle, showNumbers, showVectors }) {
    let low = 0;
    let high = 0;
    for (const f of run.frames) {
      low = Math.min(low, f.x);
      high = Math.max(high, f.x);
    }
    // Before a prediction the view must not show how far the cart will go.
    if (!showNumbers) [low, high] = [0, 1];
    const pad = 70;
    const scale = (size.width - 2 * pad) / Math.max(high - low, 1);
    const sx = (x: number) => pad + (x - low) * scale;
    const ground = Math.round(size.height * 0.66);
    graphPaper(ctx, size, theme, { x: sx(0), y: ground }, 80);
    track(ctx, size, theme, ground);

    if (showNumbers) {
      const step = niceStep(110 / scale);
      for (let x = Math.ceil(low / step) * step; x <= high + 1e-9; x += step) {
        ctx.fillStyle = theme.muted;
        ctx.fillRect(sx(x) - 0.75, ground + 4, 1.5, 7);
        caption(ctx, theme, `${tickLabel(x, step)} m`, sx(x), ground + 28);
      }
      caption(ctx, theme, "Dots mark every second", size.width / 2, ground + 56);
    }
    if (!idle) {
      ctx.fillStyle = theme.motion;
      for (let t = 0; t <= frame.t + 1e-9; t++) {
        const f = run.frames[Math.min(run.frames.length - 1, Math.round(t / FRAME_INTERVAL))];
        ctx.beginPath();
        ctx.arc(sx(f.x), ground - 74, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const x = sx(frame.x);
    cart(ctx, theme, x - 34, ground, 68, 30, theme.motion);
    if (showVectors) {
      const top = Math.max(Math.abs(params.velocity), Math.abs(params.velocity + params.acceleration * params.time), 1);
      vector(ctx, size, theme, { x, y: ground - 112 }, { x: (frame.vx / top) * 110, y: 0 }, theme.motion, { symbol: "v", value: `${fixed(frame.vx, 1)} m/s` });
      vector(ctx, size, theme, { x, y: ground - 146 }, { x: params.acceleration * 18, y: 0 }, theme.heat, { symbol: "a", value: `${fixed(params.acceleration, 1)} m/s²` });
    }
  },
};

export const circularScene: Scene = {
  handle: () => null,
  draw(ctx, size, theme, { params, run, frame, idle, showNumbers, showVectors }) {
    const p = params as CircularParams;
    // Longer strings look longer, but short ones stay big enough to see.
    const scale = ((Math.min(size.width, size.height) / 2 - 24) * Math.sqrt(p.radius / 3)) / p.radius;
    const c = { x: size.width / 2, y: size.height / 2 };
    graphPaper(ctx, size, theme, c, 80);
    ctx.strokeStyle = theme.muted;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 6]);
    ctx.beginPath();
    ctx.arc(c.x, c.y, p.radius * scale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    if (!idle) {
      ctx.strokeStyle = theme.motion;
      ctx.lineWidth = 3;
      ctx.beginPath();
      const end = frameIndexAt(run.frames, frame.t);
      for (let i = Math.max(0, end - 25); i <= end; i++) ctx.lineTo(c.x + run.frames[i].x * scale, c.y - run.frames[i].y * scale);
      ctx.stroke();
    }
    const at = { x: c.x + frame.x * scale, y: c.y - frame.y * scale };
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(c.x, c.y);
    ctx.lineTo(at.x, at.y);
    ctx.stroke();
    ctx.fillStyle = theme.ink;
    ctx.beginPath();
    ctx.arc(c.x, c.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = theme.motion;
    ctx.beginPath();
    ctx.arc(at.x, at.y, 9 + 5 * Math.cbrt(p.mass), 0, Math.PI * 2);
    ctx.fill();
    if (showVectors) {
      const force = centripetalForce(p);
      // Compressed, because forces here range over a thousandfold.
      const length = Math.min(p.radius * scale * 0.8, 26 + 26 * Math.log10(1 + force));
      const inward = { x: (-frame.x / p.radius) * length, y: (frame.y / p.radius) * length };
      vector(ctx, size, theme, at, inward, theme.stored, { symbol: "F", value: showNumbers ? `${fixed(force, 1)} N` : undefined });
      vector(ctx, size, theme, at, { x: (frame.vx / p.speed) * (30 + 7 * p.speed), y: (-frame.vy / p.speed) * (30 + 7 * p.speed) },
        theme.motion, { symbol: "v", value: `${fixed(p.speed, 1)} m/s` });
    }
  },
};

const pendulumLayout = (size: Size, length: number) => {
  const pivot = { x: size.width / 2, y: 34 };
  // Square root keeps short strings visible next to 4 m ones.
  const px = (size.height - 90) * Math.sqrt(length / 4);
  return { pivot, px };
};

export const pendulumScene: Scene = {
  handle(size, { params }) {
    const { pivot, px } = pendulumLayout(size, params.length);
    const a = (params.angle * Math.PI) / 180;
    return {
      x: pivot.x + Math.sin(a) * px, y: pivot.y + Math.cos(a) * px, radius: 32,
      drag: (q) => ({ key: "angle", value: Math.round((Math.atan2(q.x - pivot.x, q.y - pivot.y) * 180) / Math.PI) }),
    };
  },
  draw(ctx, size, theme, input) {
    const { params, frame, idle, showVectors } = input;
    const { pivot, px } = pendulumLayout(size, params.length);
    graphPaper(ctx, size, theme, pivot, 80);
    ctx.strokeStyle = theme.muted;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 6]);
    ctx.beginPath();
    ctx.moveTo(pivot.x, pivot.y);
    ctx.lineTo(pivot.x, pivot.y + px + 24);
    ctx.stroke();
    const a = (params.angle * Math.PI) / 180;
    ctx.beginPath();
    ctx.arc(pivot.x, pivot.y, px, Math.PI / 2 - a, Math.PI / 2 + a);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = theme.fill;
    ctx.fillRect(pivot.x - 60, pivot.y - 12, 120, 12);
    const theta = frame.state[0];
    const at = { x: pivot.x + Math.sin(theta) * px, y: pivot.y + Math.cos(theta) * px };
    ctx.strokeStyle = theme.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pivot.x, pivot.y);
    ctx.lineTo(at.x, at.y);
    ctx.stroke();
    const radius = 11 + 9 * Math.cbrt(params.mass / 10);
    ctx.fillStyle = theme.motion;
    ctx.beginPath();
    ctx.arc(at.x, at.y, radius, 0, Math.PI * 2);
    ctx.fill();
    if (showVectors && !idle) {
      const top = Math.sqrt(2 * params.gravity * params.length * (1 - Math.cos(a)));
      vector(ctx, size, theme, at, { x: (frame.vx / top) * 90, y: (-frame.vy / top) * 90 }, theme.motion,
        { symbol: "v", value: `${fixed(Math.hypot(frame.vx, frame.vy), 1)} m/s` });
    }
    if (idle && input.editable) {
      grip(ctx, theme, at, input.dragging);
      caption(ctx, theme, "Drag to lift", at.x, Math.min(size.height - 8, at.y + radius + 22));
    }
  },
};

export const collisionScene: Scene = {
  handle: () => null,
  draw(ctx, size, theme, { params, run, frame, showNumbers, showVectors }) {
    const width = (mass: number) => 46 + 26 * Math.cbrt(mass);
    const w1 = width(params.mass1);
    const w2 = width(params.mass2);
    let low = Infinity;
    let high = -Infinity;
    const crash = run.frames.findIndex((f) => f.state[2] !== params.velocity1);
    // Hold the view on the approach until a prediction is in.
    const seen = showNumbers || crash < 0 ? run.frames : run.frames.slice(0, crash);
    for (const f of [seen[0], seen[Math.max(0, crash - 1)] ?? seen[0], seen[seen.length - 1]]) {
      low = Math.min(low, f.state[0]);
      high = Math.max(high, f.state[1]);
    }
    const scale = (size.width - w1 - w2 - 60) / Math.max(high - low, 1);
    // Positions are of the touching faces, so cart widths never count.
    const face = (x: number) => 30 + w1 + (x - low) * scale;
    const ground = Math.round(size.height * 0.68);
    graphPaper(ctx, size, theme, { x: face(0), y: ground }, 80);
    track(ctx, size, theme, ground);
    const [x1, x2, v1, v2] = frame.state;
    const carts = [
      { left: face(x1) - w1, w: w1, mass: params.mass1, v: v1, color: theme.motion, symbol: "v_1" },
      { left: face(x2), w: w2, mass: params.mass2, v: v2, color: theme.stored, symbol: "v_2" },
    ];
    const top = Math.max(1, ...run.frames.map((f) => Math.max(Math.abs(f.state[2]), Math.abs(f.state[3]))));
    carts.forEach(({ left, w, mass, v, color, symbol }, i) => {
      const h = 26 + 22 * Math.cbrt(mass);
      cart(ctx, theme, left, ground, w, h, color);
      ctx.fillStyle = theme.paper;
      ctx.font = `600 14px ${theme.sans}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`${mass} kg`, left + w / 2, ground - 8 - h / 2);
      if (showVectors) {
        // Two heights, so the arrows never overlap when the carts touch.
        vector(ctx, size, theme, { x: left + w / 2, y: ground - 110 - i * 34 }, { x: (v / top) * 90, y: 0 }, color,
          { symbol, value: `${fixed(v, 1)} m/s` });
      }
    });
  },
};

export const orbitScene: Scene = {
  handle: () => null,
  draw(ctx, size, theme, { params, run, frame, idle, showNumbers, showVectors }) {
    const p = params as OrbitParams;
    const a = semiMajorAxis(p);
    let far = p.distance;
    let left = 0;
    if (showNumbers) {
      // The far side of the ellipse sets the view; escapes use the edge.
      const other = a === null ? EDGE : Math.min(EDGE, 2 * a - p.distance);
      far = Math.max(p.distance, a === null || keplerPeriod(p) === null ? EDGE : p.distance);
      left = other;
    }
    const reach = Math.max(far, left) * 1.04;
    const scale = (Math.min(size.width, size.height) / 2 - 10) / reach;
    const c = { x: size.width / 2, y: size.height / 2 };
    const at = (x: number, y: number): Point => ({ x: c.x + x * scale, y: c.y - y * scale });
    graphPaper(ctx, size, theme, c, niceStep(80 / scale) * scale);

    ctx.strokeStyle = theme.muted;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 6]);
    ctx.beginPath();
    ctx.arc(c.x, c.y, p.distance * scale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    if (!idle) {
      const end = frameIndexAt(run.frames, frame.t);
      const stride = Math.max(1, Math.floor(end / 600));
      ctx.strokeStyle = theme.motion;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i <= end; i += stride) {
        const q = at(run.frames[i].x, run.frames[i].y);
        ctx.lineTo(q.x, q.y);
      }
      ctx.stroke();
    }
    ctx.fillStyle = theme.heat;
    ctx.beginPath();
    ctx.arc(c.x, c.y, Math.max(12 + 5 * Math.cbrt(p.starMass), STAR_RADIUS * scale), 0, Math.PI * 2);
    ctx.fill();
    const planet = at(frame.x, frame.y);
    ctx.fillStyle = theme.motion;
    ctx.beginPath();
    ctx.arc(planet.x, planet.y, 9, 0, Math.PI * 2);
    ctx.fill();
    if (showVectors) {
      const r = Math.hypot(frame.x, frame.y);
      const v = Math.hypot(frame.vx, frame.vy);
      const pull = Math.min(90, 46 * (p.distance / r) ** 2);
      vector(ctx, size, theme, planet, { x: (-frame.x / r) * pull, y: (frame.y / r) * pull }, theme.stored, { symbol: "Gravity" });
      const length = Math.min(110, (60 * v) / circularSpeed(p));
      vector(ctx, size, theme, planet, { x: (frame.vx / v) * length, y: (-frame.vy / v) * length }, theme.motion, { symbol: "v", value: `${fixed(v, 1)} km/s` });
    }
    caption(ctx, theme, "Dashed: a perfect circle. Sizes are not to scale.", 12, size.height - 12, "left");
  },
};

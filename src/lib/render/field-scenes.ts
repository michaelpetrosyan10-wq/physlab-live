import {
  lensImage, refractedAngle, solveCircuit, toRadians,
  type CircuitParams, type LensParams, type RefractionParams,
} from "@/lib/physics";
import { fixed } from "@/lib/lab/format";
import { graphPaper, haloText, type Point, type Theme } from "./draw";
import type { Scene } from "./scene";

const label = (ctx: CanvasRenderingContext2D, theme: Theme, text: string, x: number, y: number, align: CanvasTextAlign = "center", strong = false) => {
  ctx.font = `${strong ? "600 14px" : "13px"} ${theme.sans}`;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  haloText(ctx, text, x, y, strong ? theme.ink : theme.muted, theme);
};

function line(ctx: CanvasRenderingContext2D, color: string, width: number, points: Point[], dash: number[] = []) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.setLineDash(dash);
  ctx.beginPath();
  for (const p of points) ctx.lineTo(p.x, p.y);
  ctx.stroke();
  ctx.setLineDash([]);
}

export const wavesScene: Scene = {
  handle: () => null,
  draw(ctx, size, theme, { params, frame, idle }) {
    const middle = size.height * 0.46;
    // Wide enough for 1.5 m, the longest string.
    const width = (size.width - 80) * (0.35 + 0.65 * (params.length / 1.5));
    const left = (size.width - width) / 2;
    const height = Math.min(90, size.height * 0.24);
    const n = params.harmonic;
    graphPaper(ctx, size, theme, { x: size.width / 2, y: middle }, 80);
    const shape = (swing: number) =>
      Array.from({ length: 241 }, (_, i) => ({
        x: left + (width * i) / 240,
        y: middle - height * swing * Math.sin((n * Math.PI * i) / 240),
      }));
    for (const edge of [1, -1]) line(ctx, theme.muted, 1.5, shape(edge), [3, 6]);
    line(ctx, theme.motion, 2 + 2.5 * Math.sqrt(params.density / 20), shape(idle ? 1 : Math.cos(frame.state[0])));
    for (const x of [left, left + width]) {
      ctx.fillStyle = theme.fill;
      ctx.fillRect(x - 7, middle - 34, 14, 68);
    }
    for (let i = 0; i <= n; i++) {
      ctx.fillStyle = theme.ink;
      ctx.beginPath();
      ctx.arc(left + (width * i) / n, middle, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    label(ctx, theme, n > 1 ? "Black dots never move (nodes)" : "Only the ends stay still", size.width / 2, middle + height + 34);
    label(ctx, theme, "Slowed down so you can see it", size.width / 2, size.height - 14);
  },
};

function bulb(ctx: CanvasRenderingContext2D, theme: Theme, at: Point, power: number, name: string, below: boolean) {
  // Brightness follows power, squashed so dim and bright are both visible.
  const glow = Math.min(1, Math.sqrt(power / 10));
  if (glow > 0.03) {
    const halo = ctx.createRadialGradient(at.x, at.y, 8, at.x, at.y, 26 + 50 * glow);
    halo.addColorStop(0, `rgba(255, 196, 60, ${0.75 * glow})`);
    halo.addColorStop(1, "rgba(255, 196, 60, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(at.x - 80, at.y - 80, 160, 160);
  }
  ctx.beginPath();
  ctx.arc(at.x, at.y, 20, 0, Math.PI * 2);
  ctx.fillStyle = theme.paper;
  ctx.fill();
  ctx.fillStyle = `rgba(255, 196, 60, ${0.15 + 0.85 * glow})`;
  ctx.fill();
  ctx.strokeStyle = theme.ink;
  ctx.lineWidth = 2;
  ctx.stroke();
  const d = 14;
  line(ctx, theme.ink, 2, [{ x: at.x - d, y: at.y - d }, { x: at.x + d, y: at.y + d }]);
  line(ctx, theme.ink, 2, [{ x: at.x - d, y: at.y + d }, { x: at.x + d, y: at.y - d }]);
  label(ctx, theme, name, at.x, at.y + (below ? 46 : -34), "center", true);
}

/** Dots spaced evenly along a path, moved by `shift` pixels. */
function charges(ctx: CanvasRenderingContext2D, color: string, path: Point[], shift: number) {
  const gap = 34;
  let next = ((shift % gap) + gap) % gap;
  ctx.fillStyle = color;
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1];
    const b = path[i];
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    while (next <= length) {
      ctx.beginPath();
      ctx.arc(a.x + ((b.x - a.x) * next) / length, a.y + ((b.y - a.y) * next) / length, 4.5, 0, Math.PI * 2);
      ctx.fill();
      next += gap;
    }
    next -= length;
  }
}

export const circuitScene: Scene = {
  handle: () => null,
  draw(ctx, size, theme, { params, frame, showNumbers }) {
    const p = params as CircuitParams;
    const c = solveCircuit(p);
    const w = Math.min(560, size.width - 90);
    const h = Math.min(260, size.height - 130);
    const x0 = (size.width - w) / 2 + 10;
    const x1 = x0 + w - 20;
    const y0 = (size.height - h) / 2;
    const y1 = y0 + h;
    const my = (y0 + y1) / 2;
    graphPaper(ctx, size, theme, { x: x0, y: y0 }, 80);
    const speed = (current: number) => Math.min(150, 45 * current) * frame.state[0];
    const xm = x0 + (x1 - x0) * 0.55;
    const start = [{ x: x0, y: my }, { x: x0, y: y0 }];
    const finish = [{ x: x0, y: y1 }, { x: x0, y: my }];
    const paths = p.parallel
      ? [
          { path: [...start, { x: xm, y: y0 }, { x: xm, y: y1 }, ...finish], current: c.current1 },
          { path: [...start, { x: x1, y: y0 }, { x: x1, y: y1 }, ...finish], current: c.current2 },
        ]
      : [{ path: [...start, { x: x1, y: y0 }, { x: x1, y: y1 }, ...finish], current: c.current }];
    for (const { path } of paths) line(ctx, theme.ink, 2.5, path);
    for (const { path, current } of paths) charges(ctx, theme.motion, path, speed(current));

    ctx.fillStyle = theme.paper;
    ctx.fillRect(x0 - 22, my - 12, 44, 24);
    line(ctx, theme.ink, 3, [{ x: x0 - 22, y: my - 12 }, { x: x0 + 22, y: my - 12 }]);
    line(ctx, theme.ink, 7, [{ x: x0 - 11, y: my + 12 }, { x: x0 + 11, y: my + 12 }]);
    label(ctx, theme, `${p.voltage} V`, x0 + 32, my + 5, "left", true);

    const power = (n: 1 | 2) => (showNumbers ? (n === 1 ? c.current1 * c.voltage1 : c.current2 * c.voltage2) : 0);
    if (p.parallel) {
      bulb(ctx, theme, { x: xm, y: my }, power(1), `Bulb 1, ${p.resistance1} Ω`, true);
      bulb(ctx, theme, { x: x1, y: my }, power(2), `Bulb 2, ${p.resistance2} Ω`, true);
    } else {
      bulb(ctx, theme, { x: x0 + (x1 - x0) * 0.35, y: y0 }, power(1), `Bulb 1, ${p.resistance1} Ω`, true);
      bulb(ctx, theme, { x: x0 + (x1 - x0) * 0.75, y: y0 }, power(2), `Bulb 2, ${p.resistance2} Ω`, true);
    }
    label(ctx, theme, "Faster dots mean more current", size.width / 2, size.height - 14);
  },
};

const material = (n: number) =>
  n < 1.01 ? "Air" : Math.abs(n - 1.33) < 0.015 ? "Water" : Math.abs(n - 1.5) < 0.03 ? "Glass" : n > 2.4 ? "Diamond" : "Material";

export const refractionScene: Scene = {
  handle(size, { params }) {
    const reach = Math.min(size.height / 2 - 24, size.width / 2 - 40);
    const a = toRadians(params.angle);
    const c = { x: size.width / 2, y: size.height / 2 };
    return {
      x: c.x - Math.sin(a) * reach, y: c.y - Math.cos(a) * reach, radius: 32,
      drag: (q) => ({ key: "angle", value: Math.round((Math.atan2(c.x - q.x, Math.max(1, c.y - q.y)) * 180) / Math.PI) }),
    };
  },
  draw(ctx, size, theme, input) {
    const { params, frame, idle, showNumbers } = input;
    const p = params as RefractionParams;
    const c = { x: size.width / 2, y: size.height / 2 };
    const reach = Math.min(size.height / 2 - 24, size.width / 2 - 40);
    graphPaper(ctx, size, theme, c, 80);
    ctx.fillStyle = theme.motion;
    for (const [n, y] of [[p.index1, 0], [p.index2, c.y]]) {
      ctx.globalAlpha = 0.28 * (n - 1);
      ctx.fillRect(0, y, size.width, c.y);
    }
    ctx.globalAlpha = 1;
    line(ctx, theme.ink, 2, [{ x: 0, y: c.y }, { x: size.width, y: c.y }]);
    line(ctx, theme.muted, 1.5, [{ x: c.x, y: 16 }, { x: c.x, y: size.height - 16 }], [6, 6]);
    label(ctx, theme, `${material(p.index1)} (n = ${fixed(p.index1)})`, 14, 28, "left", true);
    label(ctx, theme, `${material(p.index2)} (n = ${fixed(p.index2)})`, 14, size.height - 16, "left", true);

    const ray = (angle: number, down: boolean, side: 1 | -1, amount: number): Point => ({
      x: c.x + side * Math.sin(toRadians(angle)) * reach * amount,
      y: c.y + (down ? 1 : -1) * Math.cos(toRadians(angle)) * reach * amount,
    });
    const source = ray(p.angle, false, -1, 1);
    // Setting up shows the whole answer in free play, but only the source during a prediction.
    const progress = idle ? (showNumbers ? 1 : 0.5) : frame.state[0];
    const first = Math.min(1, progress * 2);
    line(ctx, theme.heat, 4, [source, { x: source.x + (c.x - source.x) * first, y: source.y + (c.y - source.y) * first }]);
    const second = Math.max(0, progress * 2 - 1);
    if (second > 0) {
      const out = refractedAngle(p);
      // Some light always reflects; draw it faint unless it is all of it.
      ctx.globalAlpha = out === null ? 1 : 0.25;
      line(ctx, theme.heat, out === null ? 4 : 2.5, [c, ray(p.angle, false, 1, second)]);
      ctx.globalAlpha = 1;
      if (out !== null) {
        line(ctx, theme.heat, 4, [c, ray(out, true, 1, second)]);
        const at = ray(out / 2, true, 1, 0.5);
        if (second === 1) label(ctx, theme, `${fixed(out, 1)}°`, at.x + 6, at.y, "left", true);
      }
    }
    const at = ray(p.angle / 2, false, -1, 0.5);
    label(ctx, theme, `${p.angle}°`, at.x - 6, at.y, "right", true);
    if (idle && input.editable) {
      ctx.beginPath();
      ctx.arc(source.x, source.y, input.dragging ? 13 : 10, 0, Math.PI * 2);
      ctx.fillStyle = theme.heat;
      ctx.fill();
      ctx.strokeStyle = theme.ink;
      ctx.lineWidth = 2;
      ctx.stroke();
      label(ctx, theme, "Drag the light", source.x + 18, source.y + 5, "left");
    }
  },
};

export const lensScene: Scene = {
  handle(size, { params }) {
    const { sx, c, scale } = lensLayout(size.width, size.height);
    return {
      x: sx(-params.objectDistance), y: c.y - params.objectHeight * scale * 3, radius: 34,
      drag: (q) => ({ key: "objectDistance", value: Math.round(((c.x - q.x) / scale) * 2) / 2 }),
    };
  },
  draw(ctx, size, theme, input) {
    const { params, frame, idle, showNumbers } = input;
    const p = params as LensParams;
    const { sx, c, scale } = lensLayout(size.width, size.height);
    // Heights are stretched, so a 4 cm object is visible next to a 60 cm distance.
    const sy = (h: number) => c.y - h * scale * 3;
    graphPaper(ctx, size, theme, c, scale * 10);
    line(ctx, theme.ink, 1.5, [{ x: 0, y: c.y }, { x: size.width, y: c.y }]);
    const f = p.diverging ? -p.focalLength : p.focalLength;

    const half = Math.min(size.height * 0.4, 150);
    ctx.fillStyle = theme.motion;
    ctx.globalAlpha = 0.25;
    ctx.beginPath();
    if (p.diverging) {
      ctx.moveTo(c.x - 16, c.y - half);
      ctx.lineTo(c.x + 16, c.y - half);
      ctx.quadraticCurveTo(c.x - 6, c.y, c.x + 16, c.y + half);
      ctx.lineTo(c.x - 16, c.y + half);
      ctx.quadraticCurveTo(c.x + 6, c.y, c.x - 16, c.y - half);
    } else {
      ctx.moveTo(c.x, c.y - half);
      ctx.quadraticCurveTo(c.x + 26, c.y, c.x, c.y + half);
      ctx.quadraticCurveTo(c.x - 26, c.y, c.x, c.y - half);
    }
    ctx.fill();
    ctx.globalAlpha = 1;
    for (const x of [-p.focalLength, p.focalLength]) {
      ctx.fillStyle = theme.ink;
      ctx.beginPath();
      ctx.arc(sx(x), c.y, 4, 0, Math.PI * 2);
      ctx.fill();
      label(ctx, theme, "Focus", sx(x), c.y + 22);
    }

    const object = { x: sx(-p.objectDistance), y: sy(p.objectHeight) };
    const image = lensImage(p);
    const progress = idle ? (showNumbers ? 1 : 0) : frame.state[0];
    const edge = size.width / scale; // beyond the picture, in cm
    // Ray 1 runs level, then through the focus. Ray 2 goes straight through the middle.
    const rays = [
      { at: p.objectHeight, slope: -p.objectHeight / f },
      { at: 0, slope: -p.objectHeight / p.objectDistance },
    ];
    const first = Math.min(1, progress * 2);
    const second = Math.max(0, progress * 2 - 1);
    for (const { at, slope } of rays) {
      if (first === 0) break;
      line(ctx, theme.heat, 2, [object, { x: object.x + (c.x - object.x) * first, y: object.y + (sy(at) - object.y) * first }]);
      if (second === 0) continue;
      const x = edge * second;
      line(ctx, theme.heat, 2, [{ x: c.x, y: sy(at) }, { x: sx(x), y: sy(at + slope * x) }]);
      // A virtual image sits where the outgoing rays only seem to come from.
      if (second === 1 && image && image.distance < 0) {
        line(ctx, theme.heat, 1.5, [{ x: c.x, y: sy(at) }, { x: sx(image.distance), y: sy(at + slope * image.distance) }], [5, 5]);
      }
    }
    const arrow = (x: number, height: number, color: string, name: string, dashed: boolean) => {
      const tip = sy(height);
      const up = Math.sign(c.y - tip) || 1;
      line(ctx, color, 4, [{ x, y: c.y }, { x, y: tip }], dashed ? [7, 7] : []);
      line(ctx, color, 4, [{ x: x - 7, y: tip + up * 9 }, { x, y: tip }, { x: x + 7, y: tip + up * 9 }]);
      if (x > 0 && x < size.width) label(ctx, theme, name, x, Math.min(size.height - 8, Math.max(18, tip - up * 12 + (up < 0 ? 8 : 0))), "center", true);
    };
    arrow(object.x, p.objectHeight, theme.motion, "Object", false);
    if (second === 1) {
      if (image) arrow(sx(image.distance), image.magnification * p.objectHeight, theme.stored, "Image", image.distance < 0);
      if (image && Math.abs(image.distance) * scale > size.width / 2) {
        label(ctx, theme, `Image is off screen, ${fixed(Math.abs(image.distance), 0)} cm away`, size.width / 2, size.height - 14, "center", true);
      }
      if (!image) label(ctx, theme, "The rays leave parallel, so no image forms", size.width / 2, size.height - 14, "center", true);
    }
    if (idle && input.editable) label(ctx, theme, "Drag the object", object.x, c.y + 42);
  },
};

function lensLayout(width: number, height: number) {
  const c = { x: width / 2, y: height / 2 };
  const scale = (width / 2 - 24) / 62;
  return { c, scale, sx: (cm: number) => c.x + cm * scale };
}

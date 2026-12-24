/**
 * The drawing kit behind every illustration on the site: small, pure functions
 * that return SVG markup as strings. The same input always gives the same
 * picture, so art can be drawn once, when the site is built.
 */

export type XY = readonly [x: number, y: number];
export type Random = () => number;
type HeightAt = (x: number) => number;

/** The one orange that marks the moving thing, with its shaded and lit sides. */
export const FLARE = "#FF6B35";
export const FLARE_D = "#D9461A";
export const FLARE_L = "#FFA075";
/** The near-black teal used for outlines and label plates. */
export const INK = "#10282D";

export const r1 = (n: number): number => Math.round(n * 10) / 10;

/** A repeatable stand-in for Math.random. */
export const rng = (seed: number): Random => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

/** `count` positions from `from` to `to`, nudged so they do not look planted. */
export const spread = (from: number, to: number, count: number, seed: number, jitter = 0.8): number[] => {
  const r = rng(seed);
  return Array.from({ length: count }, (_, i) => from + ((to - from) * (i + (r() - 0.5) * jitter)) / Math.max(1, count - 1));
};

/* ---- Basic shapes ---- */

/** Path data through a list of points. */
export const P = (points: readonly XY[], close = true): string =>
  "M" + points.map(([x, y]) => `${r1(x)} ${r1(y)}`).join("L") + (close ? "Z" : "");
export const path = (d: string, fill: string, extra = ""): string => `<path d="${d}" fill="${fill}" ${extra}/>`;
export const line = (d: string, stroke: string, width: number, extra = ""): string =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
export const rect = (x: number, y: number, w: number, h: number, fill: string, rx = 0, extra = ""): string =>
  `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${rx ? `rx="${rx}"` : ""} ${extra}/>`;
export const circ = (x: number, y: number, r: number, fill: string, extra = ""): string =>
  `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" ${extra}/>`;
export const ell = (x: number, y: number, rx: number, ry: number, fill: string, extra = ""): string =>
  `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}" ${extra}/>`;
export const g = (inner: string, attrs = ""): string => `<g ${attrs}>${inner}</g>`;
/** Moves, turns and scales a group. */
export const at = (x: number, y: number, inner: string, scale = 1, turn = 0): string =>
  g(inner, `transform="translate(${r1(x)} ${r1(y)}) rotate(${turn}) scale(${scale})"`);

/**
 * A whole picture. Like a photo set to "cover", it fills any box and is cropped
 * at the top and sides, so its bottom edge always sits on the bottom of the box.
 */
export const svg = (w: number, h: number, body: string, fit = "xMidYMax slice"): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="${fit}">${body}</svg>`;

/* ---- Sky ---- */

export type Stop = readonly [offset: number, color: string];

/** A vertical gradient filling the whole picture. */
export const sky = (w: number, h: number, stops: readonly Stop[]): string => {
  // Named after its own colors, so two pictures on one page can never clash.
  const id = `sky${stops.map(([offset, color]) => `${Math.round(offset * 100)}${color.slice(1)}`).join("")}`;
  const marks = stops.map(([offset, color]) => `<stop offset="${offset}" stop-color="${color}"/>`).join("");
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${marks}</linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${id})"/>`;
};

/** Flat concentric rings of light, with no blur. */
export const halo = (x: number, y: number, r: number, color: string, rings = 3, opacity = 0.14): string =>
  Array.from({ length: rings }, (_, i) => circ(x, y, r * (1 + (rings - i) * 0.55), color, `opacity="${opacity}"`)).join("");

/** A sun, or a moon, with its rings. */
export const sun = (x: number, y: number, r: number, color: string, rings = 2, opacity = 0.16): string =>
  halo(x, y, r, color, rings, opacity) + circ(x, y, r, color);

/** `skip(x, y)` keeps stars out from behind text. */
export const stars = (
  w: number, h: number, count: number, seed: number, fill = "#fff", skip: (x: number, y: number) => boolean = () => false,
): string => {
  const r = rng(seed);
  return Array.from({ length: count }, () => {
    const size = r();
    const x = r() * w;
    const y = r() * h;
    const bright = r();
    if (skip(x, y)) return "";
    return circ(x, y, size > 0.93 ? 1.9 : size > 0.7 ? 1.2 : 0.7, fill, `opacity="${r1(0.35 + bright * 0.65)}"`);
  }).join("");
};

/** A flat-bottomed cloud with a shaded belly. */
export function cloud(x: number, y: number, s: number, top: string, belly: string): string {
  const n = (v: number) => r1(v * s);
  const left = `M${r1(x - 60 * s)} ${r1(y)}`;
  const outline =
    `${left}a${n(14)} ${n(14)} 0 0 1 ${n(4)} ${n(-20)}a${n(20)} ${n(20)} 0 0 1 ${n(26)} ${n(-20)}` +
    `a${n(26)} ${n(26)} 0 0 1 ${n(48)} ${n(-2)}a${n(20)} ${n(20)} 0 0 1 ${n(30)} ${n(20)}a${n(12)} ${n(12)} 0 0 1 ${n(8)} ${n(22)}Z`;
  const shade =
    `${left}q${n(4)} ${n(-9)} ${n(20)} ${n(-7)}q${n(14)} ${n(-12)} ${n(32)} ${n(-4)}` +
    `q${n(20)} ${n(-12)} ${n(38)} ${n(-1)}q${n(20)} ${n(-4)} ${n(26)} ${n(12)}Z`;
  return path(outline, top) + path(shade, belly);
}

/* ---- Land ---- */

/** Height of a rolling hill line at any x. The same numbers give the same hill in `hills`. */
export function hillLine(w: number, base: number, amp: number, seed: number, waves: number): HeightAt {
  const r = rng(seed);
  const parts = Array.from({ length: waves }, (_, i) => ({
    k: ((i + 1) * (0.8 + r() * 0.8) * Math.PI * 2) / w, phase: r() * 7, size: amp / (i + 1),
  }));
  return (x) => base + parts.reduce((sum, { k, phase, size }) => sum + Math.sin(x * k + phase) * size, 0);
}

/** Smooth rolling hills, filled down to `bottom`. */
export function hills(w: number, base: number, amp: number, seed: number, bottom: number, fill: string, waves = 3): string {
  const y = hillLine(w, base, amp, seed, waves);
  const points: XY[] = [];
  for (let x = -4; x <= w + 8; x += 8) points.push([x, y(x)]);
  return path(P([...points, [w + 8, bottom], [-4, bottom]]), fill);
}

/** One faceted mountain. `light` is -1 when the sun is on the left, 1 on the right. */
export function peak(
  cx: number, base: number, h: number, w: number, seed: number, lit: string, shade: string,
  light: -1 | 1 = -1, snow: string | null = null, snowShade = "",
): string {
  const r = rng(seed);
  const n = Math.max(4, Math.round(h / 16));
  const left: XY[] = [];
  const right: XY[] = [];
  const ridge: XY[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const y = base - h + h * t;
    const rough = i === 0 || i === n ? 0 : 1;
    const f = Math.pow(t, 0.92);
    left.push([cx - (w / 2) * f + rough * (r() - 0.5) * w * 0.045, y + rough * (r() - 0.5) * 5]);
    right.push([cx + (w / 2) * f + rough * (r() - 0.5) * w * 0.045, y + rough * (r() - 0.5) * 5]);
    ridge.push([cx + (i % 2 ? 1 : -0.6) * w * 0.055 * f * (0.6 + r()) - light * w * 0.03 * t, y]);
  }
  const dark = light < 0 ? right : left;
  let out = path(P([...left, ...right.slice().reverse()]), lit) + path(P([...ridge, ...dark.slice().reverse()]), shade);
  if (snow) {
    const k = Math.max(2, Math.round(n * 0.4));
    const teeth = 7;
    const zig: XY[] = [];
    for (let i = 1; i < teeth; i++) {
      zig.push([
        left[k][0] + ((right[k][0] - left[k][0]) * i) / teeth,
        left[k][1] + (i % 2 ? h * 0.09 : -h * 0.05) * (0.6 + r() * 0.8),
      ]);
    }
    out += path(P([...left.slice(0, k + 1), ...zig, ...right.slice(0, k + 1).reverse()]), snow);
    const inShade = zig.filter(([x]) => (light < 0 ? x > ridge[k][0] : x < ridge[k][0]));
    if (light > 0) inShade.reverse();
    out += path(P([...ridge.slice(0, k + 1), ...inShade, ...dark.slice(0, k + 1).reverse()]), snowShade);
  }
  return out;
}

/** Outline of a layered pine, growing up from (x, y). */
export function pineD(x: number, y: number, h: number, r: Random = () => 0.5): string {
  const w = h * (0.34 + r() * 0.1);
  const tiers = 4;
  const left: XY[] = [];
  const right: XY[] = [];
  for (let i = 1; i <= tiers; i++) {
    const t = i / tiers;
    const skirt = y - h + h * 0.94 * t;
    left.push([x - w * 0.5 * t * (0.92 + r() * 0.2), skirt], [x - w * 0.24 * t, skirt - h * 0.035]);
    right.push([x + w * 0.5 * t * (0.92 + r() * 0.2), skirt], [x + w * 0.24 * t, skirt - h * 0.035]);
  }
  return P([[x, y - h], ...left, [x - h * 0.02, y + 2], [x + h * 0.02, y + 2], ...right.reverse()]);
}
/** A stand of pines at the given x positions, rooted at `yAt(x)`. */
export function pines(xs: readonly number[], yAt: HeightAt, hMin: number, hMax: number, seed: number, fill: string): string {
  const r = rng(seed);
  return path(xs.map((x) => pineD(x, yAt(x) + 3, hMin + r() * (hMax - hMin), r)).join(""), fill);
}
/** Pines standing along the hill made with the same numbers. */
export const pinesOnHill = (
  xs: readonly number[], hill: readonly [w: number, base: number, amp: number, seed: number, waves?: number],
  hMin: number, hMax: number, seed: number, fill: string, sink = 2,
): string => pines(xs, (x) => hillLine(hill[0], hill[1], hill[2], hill[3], hill[4] ?? 3)(x) + sink, hMin, hMax, seed, fill);

/* ---- Things ---- */

/** The orange ball. */
export const ball = (x: number, y: number, r: number): string =>
  circ(x, y, r, FLARE) +
  path(
    `M${r1(x + r * 0.35)} ${r1(y - r * 0.94)}A${r} ${r} 0 1 1 ${r1(x - r * 0.94)} ${r1(y + r * 0.35)}` +
    `A${r1(r * 1.25)} ${r1(r * 1.25)} 0 0 0 ${r1(x + r * 0.35)} ${r1(y - r * 0.94)}Z`, FLARE_D,
  ) +
  ell(x - r * 0.38, y - r * 0.42, r * 0.22, r * 0.16, "#FFD9C7");

const BARREL = "#23414A";
const BRASS = "#D9A441";

/** The barrel lying level, with its pivot at the origin. */
export const cannonBarrel = (): string =>
  rect(-20, -11, 62, 22, BARREL, 6) + rect(-18, -9, 58, 6, "#3F6974", 3) + rect(38, -13.5, 9, 27, BARREL, 2) +
  rect(38, -11, 9, 6, "#3F6974", 1) + rect(-6, -11, 4, 22, BRASS) + rect(22, -11, 4, 22, BRASS) + circ(-22, 0, 6, BARREL);
/** Wheel and trail of the cannon, with the same origin. Wheels touch the ground at y = 30. */
export const cannonCarriage = (): string =>
  path("M-34 24L-6 -4L10 -4L22 24L12 24L2 8L-20 24Z", "#8A4B2A") + path("M-34 24L-6 -4L-2 -4L-28 24Z", "#B4683B") +
  circ(0, 14, 16, "#4A2716") + circ(0, 14, 12.5, "#B4683B") +
  line("M0 2V26M-12 14H12M-8.5 5.5L8.5 22.5M8.5 5.5L-8.5 22.5", "#4A2716", 2.6) + circ(0, 14, 4, BRASS);
/** The cannon with its muzzle turned up by `deg`. */
export const cannon = (x: number, y: number, deg: number, s = 1): string =>
  at(x, y, g(cannonBarrel(), `transform="rotate(${-deg})"`) + cannonCarriage(), s);

export interface Look {
  top: string;
  legs: string;
  skin: string;
  hair: string;
  pose?: "point" | "tablet" | "stand";
  bag?: string;
  /** Long hair. */
  long?: boolean;
}
/** Students who turn up in several pictures. */
export const PEOPLE = {
  sam: { top: "#F4C14B", legs: "#17394A", skin: "#8D5637", hair: "#1D1512" },
  mia: { top: "#EAF3EC", legs: "#7C3F58", skin: "#E3AC83", hair: "#5B2A17", long: true, bag: "#D9563A" },
} satisfies Record<string, Look>;

/** A small standing person, feet at (x, y), about 54 units tall. A negative scale faces left. */
export function person(x: number, y: number, s: number, look: Look): string {
  const { top, legs, skin, hair, pose = "stand", bag, long = false } = look;
  const arms = {
    point: line("M3 -36L17 -46", top, 4.2) + circ(18, -46.8, 2.2, skin) + line("M-4 -35L-6 -24", top, 4),
    tablet: line("M-3 -35L1 -27L8 -29", top, 4) + rect(6, -35, 9, 7, "#EAF6F2", 1, 'transform="rotate(-14 10 -31)"') + circ(8, -28.5, 2, skin),
    stand: line("M-4 -35L-6 -23", top, 4) + line("M4 -35L6 -23", top, 4),
  };
  return g(
    (bag ? rect(-9, -37, 7, 15, bag, 3) : "") +
    path("M-4.5 -22L-5 0L-1 0L0 -16L1.5 0L5.5 0L4.5 -22Z", legs) + rect(-6, -1.5, 6, 3, "#0D2329", 1.2) + rect(1, -1.5, 6, 3, "#0D2329", 1.2) +
    path("M-6 -20L-5.5 -35Q-5 -40 0 -40Q5 -40 5.5 -35L6 -20Z", top) + arms[pose] +
    rect(-1.8, -44, 3.6, 5, skin) + circ(0, -48, 5.2, skin) +
    path(
      long
        ? "M-5.8 -46Q-7 -55 0 -54.5Q6 -54 5 -49Q0 -52 -2 -47L-3 -38L-7 -38Z"
        : "M-5.6 -46.5Q-6.6 -54.5 0 -54.3Q6.4 -54 5.2 -49Q0 -52 -3 -46Z", hair,
    ),
    `transform="translate(${r1(x)} ${r1(y)}) scale(${s} ${Math.abs(s)})"`,
  );
}

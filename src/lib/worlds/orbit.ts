/** Deep space: a star, a planet, and far-off company. */
import { at, circ, ell, FLARE, g, halo, line, P, path, r1, rng, sky, stars, svg, type XY } from "@/lib/art/kit";
import { palette, SCENERY, type WorldArt, type WorldLook } from "./types";

const DEEP = "#15123F";

/* ---- Worlds and stars, which the scene also uses as sprites ---- */

type StarColors = readonly [lit: string, shade: string, shine: string, glow: string];
/** A star around (0, 0), with four rings of light out to 3.2 times its radius. */
export const star = (r: number, [lit, shade, shine, glow]: StarColors = STARS.sun): string => {
  const k = r / 46;
  return halo(0, 0, r, glow, 4, 0.13) + circ(0, 0, r, lit) +
    path(`M${r1(16 * k)} ${r1(-43 * k)}A${r} ${r} 0 1 1 ${r1(-43 * k)} ${r1(16 * k)}A${r1(58 * k)} ${r1(58 * k)} 0 0 0 ${r1(16 * k)} ${r1(-43 * k)}Z`, shade) +
    ell(-14 * k, -18 * k, 10 * k, 6 * k, shine, `transform="rotate(-30 ${r1(-14 * k)} ${r1(-18 * k)})"`);
};
/** Light stars are red and heavy ones blue-white, as in the real sky. */
export const STARS = {
  dwarf: ["#FF9466", "#E8583A", "#FFD2B8", "#FF7A4D"],
  sun: ["#FFC94A", "#FF9D2E", "#FFE9A6", "#FFB347"],
  giant: ["#EAF4FF", "#A9CBFF", "#FFFFFF", "#8FB8FF"],
} satisfies Record<string, StarColors>;

/** Shade over the left half of a globe of radius 28, with a soft step at its edge. */
const night = (color: string): string =>
  path("M-4 -27.7A28 28 0 0 0 -4 27.7A44 44 0 0 1 -4 -27.7Z", color) + path("M5 -27.5A28 28 0 1 0 5 27.5A46 46 0 0 1 5 -27.5Z", color, 'opacity=".5"');
/** Planets of radius 28 around (0, 0), lit from the right. */
export const PLANETS = {
  inner: circ(0, 0, 28, "#F2D3A2") + path("M-27 -9Q-6 -18 26 -11L28 -3Q0 -9 -28 0ZM-26 10Q4 2 27 9L24 15Q0 9 -23 17Z", "#DDAE78") + night("#6E3F5C"),
  earth: circ(0, 0, 28, "#2F8FD0") + path("M-20 -14q12 -16 28 -8q8 14 -10 18q-16 6 -18 -10ZM2 18q12 -12 22 -4q-2 10 -14 12ZM14 -14q6 -2 9 4q-4 4 -8 2Z", "#7FD08A") +
    path("M-12 -24q14 -6 24 0q-12 5 -24 0ZM0 8q12 -5 22 0q-10 5 -22 0Z", "#EAF7FF") + night("#122A63"),
  mars: circ(0, 0, 28, "#E07A4C") + path("M-28 -4Q-10 -12 12 -4T28 -2V7Q8 10 -4 4T-28 9Z", "#B9502F") + ell(8, 17, 8, 4, "#B9502F") + ell(4, -25, 11, 3.5, "#FFF1E6") + night("#541C22"),
};

/** A path through space on a round picture, for a preset. */
const route = (d: string, planet: string): string =>
  circ(28, 28, 28, "#2C2479") + [[10, 16], [44, 12], [46, 42], [16, 46]].map(([x, y]) => circ(x, y, 1, "#FFF4DA")).join("") + line(d, FLARE, 3.2) + planet;
const small = (x: number, y: number, r: number): string => at(x, y, PLANETS.earth, r / 28);

export const look: WorldLook = {
  // No ground here: space runs straight down into the controls.
  scenes: { base: palette({ sky: "#1B1759", ground: DEEP, edge: DEEP, panel: "#0C0A2B", ink: "#B9B2FF", stored: "#8FE8F0" }) },
  strip: 0,
  thumbs: {
    Earth: at(28, 28, PLANETS.earth),
    "Too slow": route("M44 27Q43 15 27 17Q12 20 13 28Q13 36 27 38Q38 39 42 33", circ(20, 28, 5, "#FFC94A") + small(44, 28, 5)),
    Escape: route("M36 40Q38 30 30 22Q22 14 8 9", circ(26, 40, 5, "#FFC94A") + small(11, 10.5, 5)),
    Mars: at(28, 28, PLANETS.mars),
  },
};

/* ---- The home tile ---- */

const TILT = -14;
/** Turns the planet's day side to the star. */
const TOWARD_STAR = 30;
export const tile: WorldArt["tile"] = () => {
  const [w, h] = [616, 490];
  const [cx, cy, a, b] = [296, 236, 236, 150];
  /** A point on the tilted orbit, `k` times its full size. */
  const onOrbit = (angle: number, k = 1): XY => {
    const [x, y] = [Math.cos(angle) * a * k, Math.sin(angle) * b * k];
    const t = (TILT * Math.PI) / 180;
    return [cx + x * Math.cos(t) - y * Math.sin(t), cy + x * Math.sin(t) + y * Math.cos(t)];
  };
  const ring = (k: number, dash: string) =>
    ell(cx, cy, a * k, b * k, "none", `stroke="#8F86E8" stroke-width="2" stroke-dasharray="${dash}" stroke-linecap="round" transform="rotate(${TILT} ${cx} ${cy})" opacity=".8"`);
  const steps = 23;
  const trail = Array.from({ length: steps + 1 }, (_, i) => onOrbit(2.35 + (i / steps) * 1.75));
  const [px, py] = trail[steps];
  const [mx, my] = onOrbit(0.4, 0.62);
  const system =
    ring(1, "2 9") + ring(0.62, "0") + at(cx, cy, star(46)) +
    trail.slice(1).map((end, i) => line(P([trail[i], end], false), FLARE, 1.5 + (i / steps) * 5, `opacity="${r1(0.25 + (i / steps) * 0.75)}"`)).join("") +
    at(px, py, PLANETS.earth, 25 / 28, TOWARD_STAR) +
    circ(mx, my, 11, "#E3B79A") + path(`M${r1(mx + 3)} ${r1(my - 10.6)}A11 11 0 0 1 ${r1(mx + 3)} ${r1(my + 10.6)}A15 15 0 0 0 ${r1(mx + 3)} ${r1(my - 10.6)}Z`, "#A86F64");
  const giant =
    circ(560, 452, 128, "#7A3E8E") + path("M560 324A128 128 0 0 1 688 452H640A128 128 0 0 0 520 330Z", "#4E2670") +
    path("M436 420Q520 440 684 408L686 424Q520 458 433 436ZM446 480Q540 500 690 470V490H450Z", "#9B56A6");
  return svg(w, h,
    sky(w, h, [[0, "#191654"], [1, DEEP]]) +
    path("M0 120Q120 40 260 90T616 20V200Q460 210 330 260T0 330Z", "#241F6E") + path("M0 190Q160 110 300 150T616 80V130Q470 170 330 200T0 270Z", "#342A8A") +
    stars(w, h, 120, 41, "#FFF4DA", (x, y) => y > 370 && x < 460) + g(giant, 'transform="translate(52 46)"') +
    g(system, 'transform="translate(48 -28) scale(.88)"') + path("M520 32l9 -6l10 5l-2 10l-11 3Z", "#8F86E8"),
  );
};

/* ---- Behind the experiment ---- */

/** A giant with a tilted ring that passes behind and in front of it. About 260 wide. */
const ringed = (): string => {
  const ring = (d: string) => line(d, "#6C5BC0", 13) + line(d, "#9C8CE6", 4.5);
  const [back, front] = ["M-118 0A118 27 0 0 1 118 0", "M118 0A118 27 0 0 1 -118 0"];
  return ring(back) + circ(0, 0, 66, "#8A4A9E") +
    path("M-60 -27Q-10 -14 60 -28L64 -16Q0 -3 -64 -15ZM-66 4Q0 20 66 5L64 17Q0 34 -63 19ZM-50 43Q0 56 50 43L41 52Q0 62 -41 52Z", "#A862B0") +
    path("M30 -58.8A66 66 0 0 1 -34 56.5A88 88 0 0 0 30 -58.8Z", "#55296F", 'opacity=".55"') + path("M30 -58.8A66 66 0 0 1 -34 56.5A72 72 0 0 0 30 -58.8Z", "#55296F", 'opacity=".5"') +
    ring(front);
};
const moon = (x: number, y: number, r: number): string =>
  at(x, y, circ(0, 0, 28, "#8C82D8") + [[-8, -12, 6], [9, 4, 7], [-10, 12, 4], [12, -14, 3]].map(([a, b, c]) => circ(a, b, c, "#6E63BC")).join("") +
    path("M8 -26.8A28 28 0 0 1 8 26.8A40 40 0 0 0 8 -26.8Z", "#3E3488"), r / 28);
/** A loose stream of rocks along a gentle arc. */
const rocks = (x: number, y: number, w: number, count: number, seed: number): string => {
  const r = rng(seed);
  return Array.from({ length: count }, (_, i) => {
    const t = (i + r() * 0.9) / count;
    const rock = path("M-7 -2L-2 -8L6 -5L8 2L2 7L-6 5Z", "#5B50AE") + path("M-7 -2L-2 -8L6 -5L-1 -1Z", "#8F86E8");
    return at(x + t * w, y - Math.sin(t * Math.PI) * 34 + (r() - 0.5) * 38, rock, r1(0.4 + r() ** 3 * 1.7), Math.round(r() * 360));
  }).join("");
};
const comet = (x: number, y: number): string =>
  at(x, y, path("M0 -7Q70 -10 168 -34Q90 2 0 7Z", "#5C6FD0", 'opacity=".55"') + path("M0 -5Q60 -4 112 -12Q60 4 0 5Z", "#A9C4FF", 'opacity=".7"') + circ(0, 0, 7.5, "#E8F2FF"), 1, -16);
/** A distant spiral galaxy, seen from the side. */
const galaxy = (x: number, y: number): string =>
  at(x, y, ell(0, 0, 62, 17, "#5A49B8", 'opacity=".55"') + ell(0, 0, 40, 10, "#8B74D8", 'opacity=".6"') + line("M-52 6Q-20 14 14 7M52 -6Q20 -14 -14 -7", "#B9A6F2", 2.4, 'opacity=".7"') + ell(0, 0, 13, 6, "#FFE9D0"), 1, -24);

export const scenery: WorldArt["scenery"] = {
  base: () => {
    const { w, h } = SCENERY;
    // Behind the question and the readings, only the faintest stars.
    const text = (x: number, y: number) => y < 175 && (x < 860 || x > 960);
    return svg(w, h,
      sky(w, h, [[0, "#1B1759"], [1, DEEP]]) +
      path("M0 200Q300 90 660 170T1500 50V270Q1100 280 800 350T0 450Z", "#211C68") + path("M0 290Q400 190 730 240T1500 140V200Q1130 240 800 290T0 380Z", "#2C2479") +
      path("M0 330Q380 232 700 262T1500 168V182Q1120 226 790 272T0 356Z", "#3A3092", 'opacity=".75"') +
      stars(w, h, 330, 23, "#FFF4DA", text) + stars(w, h, 90, 57, "#BFD4FF", text) +
      galaxy(236, 236) + comet(1130, 232) + rocks(40, 452, 330, 17, 12) + moon(1236, 338, 13) + at(1322, 408, ringed(), 0.86, -17) + moon(1196, 446, 7) +
      // Company for phones, which see only the middle.
      [[562, 236, 5], [958, 262, 4], [540, 452, 4.5], [972, 436, 5.5]].map(([x, y, r]) =>
        path(`M${x} ${y - r * 1.7}Q${x} ${y} ${x + r * 1.7} ${y}Q${x} ${y} ${x} ${y + r * 1.7}Q${x} ${y} ${x - r * 1.7} ${y}Q${x} ${y} ${x} ${y - r * 1.7}Z`, "#FFF4DA")).join(""),
    );
  },
};

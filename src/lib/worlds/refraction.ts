/** A glass by the pool. */
import { at, circ, cloud, ell, FLARE, FLARE_D, FLARE_L, hills, line, path, rect, sky, sun, svg } from "@/lib/art/kit";
import { palette, SCENERY, type WorldArt, type WorldLook } from "./types";

const GROUND = "#07474F";

export const look: WorldLook = {
  scenes: { base: palette({ sky: "#0F5C78", ground: GROUND, edge: "#F7E6CC", panel: "#06303A" }) },
  // The table stands right on the controls, which leaves more room for the light.
  strip: 16,
};

const palm = (): string =>
  path("M0 60Q60 40 130 62L150 78H0Z", "#2E8E7D") + path("M120 78L112 40L118 40L128 78Z", "#7A4A2B") +
  path("M115 40Q92 24 74 40Q94 34 115 40Q100 40 92 56Q104 44 115 40Q134 22 154 38Q134 34 115 40Q134 42 138 58Q128 46 115 40Q112 20 122 14Q124 28 115 40Z", "#1E7364");
const lemon = (): string =>
  circ(0, 0, 22, "#F5B82E") + circ(0, 0, 17.5, "#FFE27A") + [0, 60, 120].map((a) => line("M-17 0H17", "#F5B82E", 2, `transform="rotate(${a})"`)).join("");

export const tile: WorldArt["tile"] = () => {
  const [w, h] = [616, 200];
  const [rim, water] = [14, 68];
  return svg(w, h,
    sky(w, h, [[0, "#FFD8A8"], [0.42, "#FFEBCB"]]) + circ(500, 44, 24, "#FF9E7A") +
    rect(0, 78, w, 100, "#17A3A6") + rect(0, 78, w, 5, "#8FE3D6") +
    line("M20 98H90M130 108H210M40 122H150M420 96H500M530 110H600M450 126H560M10 140H70M500 142H600", "#66D3CB", 3) + palm() +
    rect(0, 158, w, 20, "#F7E6CC") + rect(0, 158, w, 4, "#FFFFFF") + rect(0, 175, w, 27, GROUND) +
    path(`M258 ${water}L268 164Q269 168 274 168H342Q347 168 348 164L358 ${water}Z`, "#5FD3DA") + path(`M330 ${water}H358L348 164Q347 168 342 168H326Z`, "#2FB0BF") + ell(308, water, 50, 7, "#A9F0EC") +
    line("M356 -14L309 66", FLARE, 9) + line("M353 -15L306 65", FLARE_L, 2.4) + line("M299 72L276 158", FLARE_D, 10.5) + line("M296 73L273.5 157", FLARE, 5) +
    path(`M252 ${rim}L258 ${water}H262L256 ${rim}ZM360 ${rim}L358 ${water}H354L356 ${rim}Z`, "#FFFFFF", 'opacity=".85"') +
    ell(308, rim, 54, 7.5, "none", 'stroke="#fff" stroke-width="3" opacity=".9"') + path("M266 80L274 156H280L273 80Z", "#fff", 'opacity=".6"') +
    circ(326, 120, 4, "#D5FAF6") + circ(336, 98, 3, "#D5FAF6") + circ(318, 146, 2.6, "#D5FAF6") + at(362, 26, lemon()),
  );
};

/* ---- Parts the scene places ---- */

/** What the light passes through. Air is not drawn. */
export type Medium = "water" | "glass" | "diamond";

/**
 * Half of a round block, with its flat face on y = 0 and a radius of 100. Light
 * aimed at the middle of the flat face crosses the round side head on, so it
 * only bends at the flat face, as with the blocks used in school labs.
 */
const HALF = "M-100 0A100 100 0 0 0 100 0Z";
const water = (): string =>
  path(HALF, "#35C6D0", 'opacity=".88"') + path("M-94 34A100 100 0 0 0 94 34Q40 46 0 38T-94 34Z", "#17A0B2", 'opacity=".85"') + path("M-71 70A100 100 0 0 0 71 70Q30 80 0 74T-71 70Z", "#0F8399", 'opacity=".8"') +
  [[-46, 30, 4], [-38, 52, 2.6], [-60, 14, 2.4], [58, 26, 3], [48, 50, 4.4], [66, 12, 2]].map(([x, y, r]) => circ(x, y, r, "#D5FAF6", 'opacity=".85"')).join("");
const glass = (): string =>
  path(HALF, "#A9E3DA", 'opacity=".9"') + path("M-100 0A100 100 0 0 0 -20 98L36 0Z", "#C9F2EA", 'opacity=".9"') + path("M100 0A100 100 0 0 1 0 100A112 112 0 0 0 78 0Z", "#6FC0BA", 'opacity=".9"') +
  path("M-62 0L-6 97L10 99.5L-40 0Z", "#EDFFFB", 'opacity=".75"');
const diamond = (): string => {
  const ring = (r: number) => Array.from({ length: 9 }, (_, i) => (i / 8) * Math.PI).map((a) => [Math.cos(a) * r, Math.sin(a) * r] as const);
  const [outer, inner] = [ring(100), ring(56)];
  const face = (points: (readonly [number, number])[], color: string) => path(`M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`, color, `stroke="${color}" stroke-width=".8"`);
  const tones = ["#8E86DC", "#B9C4F6", "#7C93E0", "#D9E2FF", "#9FA5EE", "#E9EEFF", "#A8B8F4", "#D3CCFA"];
  return face(outer, "#A9B2F0") + outer.slice(1).map((p, i) => face([outer[i], p, inner[i + 1], inner[i]], tones[i])).join("") +
    inner.slice(1).map((p, i) => face([inner[i], p, [0, 0]], tones[(i * 3 + 5) % 8])).join("");
};
const FILL = { water, glass, diamond };
const bowlEdge = (): string => line("M-103 0A103 103 0 0 0 103 0", "#FFFFFF", 5, 'opacity=".85"');
const flash = line("M-86 30A92 92 0 0 0 -56 73", "#FFFFFF", 6, 'opacity=".8"');

/** The block under the light, on its stand, whose foot is at y = 118. */
export const lower = (medium: Medium): string => {
  const stand = {
    water: path("M-8 100H8L11 112H-11Z", "#DDF7F4", 'opacity=".9"') + ell(0, 114, 46, 4.6, "#DDF7F4", 'opacity=".95"') + ell(0, 113, 34, 2.2, "#FFFFFF"),
    glass: path("M-58 78Q-56 104 -70 118H70Q56 104 58 78Q0 122 -58 78Z", "#A9652F") + path("M-58 78Q-56 104 -70 118H-54Q-42 104 -44 88Z", "#CF8A4C") + rect(-74, 112, 148, 6, "#7A4A2B", 2),
    diamond: path("M-12 92H12L18 114H-18Z", "#D9A441") + line("M-14 108Q-52 96 -62 72M14 108Q52 96 62 72", "#D9A441", 6) + line("M-16 106Q-52 94 -62 72", "#FFE2A0", 2) + path("M-46 118Q-38 107 0 107T46 118Z", "#A8742A"),
  }[medium];
  const top = medium === "water"
    ? ell(0, 0, 100, 4.5, "#C9F7F2") + bowlEdge() + at(94, -9, lemon(), 0.75)
    : line("M-100 0H100", "#FFFFFF", 3);
  return stand + FILL[medium]() + flash + top;
};
/** The block the light starts in, hanging over y = 0. `legs` hold it up when only air is below. */
export const upper = (medium: Medium, legs: boolean): string =>
  (legs ? line("M-92 0V114M92 0V114", "#A8742A", 7) + line("M-94 2V114M90 2V114", "#FFE2A0", 2) + rect(-104, 112, 24, 6, "#7A4A2B", 2) + rect(80, 112, 24, 6, "#7A4A2B", 2) : "") +
  at(0, 0, `<g transform="scale(1 -1)">${FILL[medium]()}${medium === "water" ? bowlEdge() : ""}${flash}</g>`) +
  line("M-100 0H100", "#FFFFFF", 3) + (legs ? rect(-102, -3, 18, 8, "#D9A441", 2) + rect(84, -3, 18, 8, "#D9A441", 2) : "");
/** A flashlight with its lens at x = 0, shining to the right. It is 70 long. */
export const torch = (): string =>
  path("M-26 -10L-10 -17H0V17H-10L-26 10Z", "#23414A") + rect(-4, -17, 6, 34, "#FFE9A8", 2) + rect(-68, -10, 44, 20, FLARE, 4) + rect(-68, 3, 44, 7, FLARE_D, 3) + rect(-66, -8, 40, 4, FLARE_L, 2) +
  rect(-72, -8, 6, 16, "#23414A", 2) + rect(-52, -14, 13, 6, "#23414A", 2) + path("M-24 -7L-10 -13V-9L-24 -4Z", "#3F6974");

/* ---- Behind the experiment ---- */

/** The far shore, the back edge of the pool, and the table the experiment stands on. */
const [SHORE, POOL, TABLE] = [300, 372, 468];

/** A tall palm, its trunk rooted at (0, 0), about 210 high. */
const bigPalm = (leaf: string, shade: string): string => {
  const frond = (turn: number, s: number, color: string) => at(26, -196, path("M0 0Q40 -34 104 -8Q86 -8 82 2Q72 -8 64 2Q56 -8 46 2Q38 -8 28 4Q16 -4 0 0Z", color), s, turn);
  return path("M-9 0Q-6 -100 20 -198L32 -194Q12 -100 11 0Z", "#7A4A2B") + path("M-9 0Q-6 -100 20 -198L24 -197Q2 -100 -1 0Z", "#A9652F") + line("M-6 -40L10 -36M-3 -80L12 -76M3 -120L18 -116M12 -160L25 -156", "#5E351C", 2.4) +
    [[-150, 0.9], [-24, 1], [40, 0.85]].map(([a, s]) => frond(a, s, shade)).join("") + [[-190, 0.95], [-110, 0.75], [-62, 0.9], [6, 1.05], [150, 0.8]].map(([a, s]) => frond(a, s, leaf)).join("") + circ(22, -190, 6, "#5E351C") + circ(33, -188, 6, "#7A4A2B");
};
const parasol = (): string =>
  rect(-4, -190, 8, 190, "#F7E6CC") + rect(1, -190, 3, 190, "#D9BE98") + path("M-120 -160Q-96 -236 0 -240Q96 -236 120 -160Q100 -172 80 -160Q60 -172 40 -160Q20 -172 0 -160Q-20 -172 -40 -160Q-60 -172 -80 -160Q-100 -172 -120 -160Z", "#FFF6E3") +
  path("M-80 -160Q-68 -222 0 -240Q-34 -218 -40 -160Q-60 -172 -80 -160ZM0 -160Q8 -220 0 -240Q34 -218 40 -160Q20 -172 0 -160ZM80 -160Q70 -222 0 -240Q96 -236 120 -160Q100 -172 80 -160Z", "#E4574C") + circ(0, -242, 5, "#F7E6CC");
const lounger = (): string =>
  path("M0 -34H92L142 -78L150 -70L98 -22H0Z", "#FFF6E3") + path("M0 -28H94L146 -74L150 -70L98 -22H0Z", "#F4B73F") + line("M12 -22V0M84 -22V0M112 -34L124 0", "#A9652F", 5);
/** The drink from the home page. The straw looks bent, and why is what this page is about. */
const drink = (): string =>
  ell(50, 154, 58, 6, "#C9A67B", 'opacity=".7"') + path("M0 54L10 150Q11 154 16 154H84Q89 154 90 150L100 54Z", "#5FD3DA") + path("M72 54H100L90 150Q89 154 84 154H68Z", "#2FB0BF") + ell(50, 54, 50, 7, "#A9F0EC") +
  line("M98 -34L51 52", FLARE, 9) + line("M95 -35L48 51", FLARE_L, 2.4) + line("M41 58L18 144", FLARE_D, 10.5) + line("M38 59L15.5 143", FLARE, 5) +
  path("M-6 0L0 54H4L-2 0ZM102 0L100 54H96L98 0Z", "#FFFFFF", 'opacity=".85"') + ell(50, 0, 54, 7.5, "none", 'stroke="#fff" stroke-width="3" opacity=".9"') + path("M8 66L16 142H22L15 66Z", "#fff", 'opacity=".6"') +
  circ(68, 106, 4, "#D5FAF6") + circ(78, 84, 3, "#D5FAF6") + circ(60, 132, 2.6, "#D5FAF6") + at(104, 12, lemon());
const sunglasses = (): string =>
  ell(48, 2, 58, 4, "#C9A67B", 'opacity=".7"') + line("M4 -20L-14 -34M92 -20L110 -34", "#23414A", 5) + path("M0 -24H42Q44 0 22 0Q0 0 0 -24ZM54 -24H96Q96 0 74 0Q52 0 54 -24Z", "#23414A") + line("M42 -21Q48 -27 54 -21", "#23414A", 5) + path("M7 -20H20L10 -8Q7 -12 7 -20ZM61 -20H74L64 -8Q61 -12 61 -20Z", "#5C8A98");
const lotion = (): string =>
  ell(18, 0, 28, 4, "#C9A67B", 'opacity=".7"') + rect(0, -64, 38, 64, "#FFE27A", 7) + rect(24, -64, 14, 64, "#F5B82E", 6) + rect(9, -80, 20, 18, "#E4574C", 3) + circ(17, -34, 9, "#FFF6E3") + circ(17, -34, 5.5, "#E4574C");

export const scenery: WorldArt["scenery"] = {
  base: () => {
    const { w, h } = SCENERY;
    const glints = "M40 318H130M210 330H330M420 314H500M610 334H760M860 320H930M1010 336H1130M1220 316H1300M1370 332H1470";
    const ripples = "M250 398H380M430 424H560M640 394H760M700 446H860M900 412H1010M1010 440H1120M330 452H420M1130 392H1210";
    const slats = [90, 260, 420, 590, 750, 910, 1080, 1240, 1410].map((x) => line(`M${750 + (x - 750) * 0.94} ${TABLE + 6}L${x} ${h}`, "#D9BE98", 2.4)).join("");
    return svg(w, h,
      sky(w, h, [[0, "#0F5C78"], [0.3, "#1C8299"], [0.46, "#7FCFC6"], [0.57, "#FFE3B8"]]) + cloud(250, 214, 1, "#BFE8E0", "#8FD3CB") +
      sun(1016, 244, 34, "#FFF3D6", 3) +
      hills(w, 292, 14, 9, SHORE, "#57B0A4", 3) + rect(0, SHORE, w, h - SHORE, "#17A3A6") + rect(0, SHORE, w, 4, "#8FE3D6") + line(glints, "#66D3CB", 3) + path("M962 304H1070L1100 350H932Z", "#8FE3D6", 'opacity=".4"') +
      // The pool, sunk into its pale deck.
      rect(0, 350, w, h - 350, "#F7E6CC") + rect(0, 350, w, 4, "#FFFFFF") + path(`M196 ${POOL}H1304L1400 ${TABLE}H100Z`, "#0E8D98") + path(`M196 ${POOL}H1304L1311 ${POOL + 10}H189Z`, "#0A7480") + path(`M470 ${POOL + 10}H700L640 ${TABLE}H350ZM900 ${POOL + 10}H1040L1080 ${TABLE}H900Z`, "#2FB0B6", 'opacity=".55"') + line(ripples, "#7FE0DA", 3.4) +
      at(52, 388, bigPalm("#1E7364", "#15594E"), 0.84) + at(1446, 392, bigPalm("#1E7364", "#15594E"), 0.86) + at(1296, 398, parasol(), 0.84) + at(1186, 400, lounger(), 0.84) +
      rect(0, TABLE, w, h - TABLE, "#EBCFA5") + rect(0, TABLE, w, 5, "#FFF6E3") + slats +
      at(1096, 340, drink(), 0.98) + at(262, 500, sunglasses(), 0.92) + at(396, 494, lotion(), 0.88),
    );
  },
};

/** Chair swing at the night fair. */
import { at, ball, circ, ell, FLARE, halo, line, P, path, PEOPLE, person, pines, r1, rect, sky, spread, stars, svg, type Look, type XY } from "@/lib/art/kit";
import { palette, SCENERY, type WorldArt, type WorldLook } from "./types";

const GROUND = "#2B0F3F";

export const look: WorldLook = {
  scenes: { base: palette({ sky: "#3A1458", ground: GROUND, edge: "#6B1D5E", panel: "#1E0A2E", stored: "#7FE8DF" }) },
  strip: 18,
};

/** A big wheel, 80 across, standing on its legs at y = 60. */
const bigWheel = (): string => {
  const spoke = (i: number) => [Math.cos((i * Math.PI) / 6) * 40, Math.sin((i * Math.PI) / 6) * 40];
  const twelve = Array.from({ length: 12 }, (_, i) => spoke(i));
  return circ(0, 0, 40, "none", 'stroke="#A23272" stroke-width="3"') +
    twelve.slice(0, 6).map(([x, y]) => line(`M${x.toFixed(1)} ${y.toFixed(1)}L${(-x).toFixed(1)} ${(-y).toFixed(1)}`, "#A23272", 1.4)).join("") +
    twelve.map(([x, y]) => circ(x, y, 3.6, "#C84A7C")).join("") + line("M0 0L-20 60M0 0L20 60", "#A23272", 3);
};
const tents = (): string =>
  path("M0 190L0 172L18 160L36 172L36 190ZM222 190V168L246 148L270 168V190ZM264 190V174L284 160L304 174V190Z", "#6B1D5E") +
  path("M246 148L254 168V190H238V168ZM18 160L22 172V190H14V172Z", "#9A3271");
const lights = (points: number[][], r: number): string => points.map(([x, y]) => circ(x, y, r, "#FFD978")).join("");

export const tile: WorldArt["tile"] = () => {
  const [w, h] = [300, 200];
  /** One rider on a chain from the canopy. The nearest one is the ball. */
  const seat = (x: number, y: number, color: string, k = 1) =>
    line(`M${(151 + (x - 151) * 0.46).toFixed(1)} 56L${x} ${y}`, "#F6CFA8", 1.2) +
    (color === FLARE
      ? ball(x, y + 3, 9)
      : rect(x - 5 * k, y, 10 * k, 3, color, 1) + circ(x, y - 7 * k, 3 * k, "#F6CFA8") + rect(x - 3 * k, y - 5 * k, 6 * k, 6 * k, color, 2) +
        line(`M${x + 2} ${y + 2}l${x > 151 ? 5 : -5} 5`, color, 2.4));
  const bulbs = Array.from({ length: 13 }, (_, i) => i / 12).map((t) => circ(97 + 108 * t, 62 - 41.8 * t * (1 - t), 2, "#FFF6CF")).join("");
  return svg(w, h,
    sky(w, h, [[0, "#3A1458"], [0.5, "#7D1F68"], [0.95, "#E0526A"]]) + stars(w, 90, 26, 5) + at(40, 130, bigWheel()) + tents() +
    rect(0, 178, w, 24, GROUND) +
    path("M141 178L145 62H157L161 178Z", "#F3D9B8") + path("M151 62H157L161 178H151Z", "#C98F8A") +
    [84, 106, 128, 150].map((y) => line(`M144 ${y}L158 ${y - 9}`, "#B23A63", 4)).join("") +
    seat(104, 100, "#59C9C1", 0.8) + seat(198, 100, "#F6B73C", 0.8) +
    path("M92 54Q151 30 210 54L206 63Q151 48 96 63Z", "#F4B942") + path("M96 63Q151 48 206 63L203 69Q151 56 99 69Z", "#C7375F") +
    path("M92 54Q120 34 151 24Q182 34 210 54Q151 38 92 54Z", "#E8486B") +
    path("M151 24L141 41Q151 40 161 41ZM128 32L108 47L122 43.5L138 31ZM174 32L194 47L180 43.5L164 31Z", "#FFE3B3") + circ(151, 22, 4.5, "#FFE3B3") +
    bulbs + seat(70, 118, "#59C9C1") + seat(234, 116, FLARE) +
    path("M118 178Q151 168 184 178Z", "#5A1D5A") + line("M0 158Q40 170 84 152M218 150Q262 168 300 152", "#5A1D5A", 1.4) +
    lights([[14, 163.5], [32, 164.5], [50, 162.5], [68, 157.5], [234, 158.5], [252, 161.5], [270, 161.5], [287, 157.5]], 2.4),
  );
};

/** The mast of the ball ride, hanging down from its hub at the origin. */
export const mast = (): string =>
  rect(-9, 0, 18, 460, "#F3D9B8") + rect(1, 0, 8, 460, "#D3A79C") +
  Array.from({ length: 12 }, (_, i) => path(`M-9 ${i * 40 + 34}L9 ${i * 40 + 14}V${i * 40 + 26}L-9 ${i * 40 + 46}Z`, "#B23A63")).join("");
/** The little striped roof that turns on top of the hub. */
export const swingCap = (): string =>
  path("M-46 2Q0 -12 46 2L42 11Q0 -2 -42 11Z", "#F4B942") + path("M-46 2Q-22 -22 0 -28Q22 -22 46 2Q0 -12 -46 2Z", "#E8486B") +
  path("M0 -28L-9 -5Q0 -6 9 -5ZM-14 -23L-31 -2L-20 -4L-6 -26ZM14 -23L31 -2L20 -4L6 -26Z", "#FFE3B3") + circ(0, -29, 4, "#FFE3B3") +
  [-36, -24, -12, 0, 12, 24, 36].map((x) => circ(x, 5.4 - (1 - (x / 46) ** 2) * 6.6, 2.3, "#FFF6CF")).join("");

/** The big wheel lit up for the night, 176 across, standing on y = 116. */
function litWheel(): string {
  const rim = (r: number, n: number, shift = 0): XY[] =>
    Array.from({ length: n }, (_, i) => [Math.cos(((i + shift) * 2 * Math.PI) / n) * r, Math.sin(((i + shift) * 2 * Math.PI) / n) * r]);
  const ring = (r: number, width: number) => circ(0, 0, r, "none", `stroke="#A8356F" stroke-width="${width}"`);
  const cabins = ["#59C9C1", "#F6B73C", "#E8486B", "#F6CFA8"];
  return line("M0 0L-46 116M0 0L46 116M-30 76H30", "#7A2566", 7) + ring(88, 5) + ring(74, 2.4) + ring(30, 2.4) +
    line(rim(88, 12).map(([x, y]) => `M0 0L${r1(x)} ${r1(y)}`).join(""), "#A8356F", 2) +
    rim(81, 24, 0.5).map(([x, y]) => circ(x, y, 2.3, "#FFD978")).join("") +
    rim(88, 12).map(([x, y], i) => line(`M${r1(x)} ${r1(y)}v5`, "#F6CFA8", 1.6) + path(`M${r1(x - 8)} ${r1(y + 10)}q8 -9 16 0Z`, "#FFE3B3") + rect(x - 7, y + 10, 14, 9, cabins[i % 4], 2.5)).join("") +
    circ(0, 0, 9, "#F4B942") + circ(0, 0, 4, "#7A2566");
}

/** A striped tent with a scalloped edge and a lit doorway, standing on y = 0. */
function tent(w: number, h: number, light: string, dark: string, glow = "#FFC861"): string {
  const eave = -h * 0.52;
  const stripes = 8;
  const at8 = (i: number, k: number) => r1((i / stripes - 0.5) * w * k);
  let out = rect(-w * 0.43, eave, w * 0.86, -eave, dark);
  for (let i = 0; i < stripes; i++) {
    const color = i % 2 ? dark : light;
    if (i % 2 === 0) out += rect(at8(i, 0.86), eave, (w * 0.86) / stripes, -eave, light, 0, 'opacity=".55"');
    out += path(`M0 ${-h}Q${at8(i, 0.3)} ${r1(-h * 0.72)} ${at8(i, 1)} ${r1(eave)}H${at8(i + 1, 1)}Q${at8(i + 1, 0.3)} ${r1(-h * 0.72)} 0 ${-h}Z`, color) +
      path(`M${at8(i, 1)} ${r1(eave - 0.5)}H${at8(i + 1, 1)}q0 ${r1(h * 0.09)} ${r1(-w / stripes / 2)} ${r1(h * 0.09)}t${r1(-w / stripes / 2)} ${r1(-h * 0.09)}Z`, color);
  }
  return out + path(`M${-w * 0.1} 0V${r1(eave * 0.62)}Q0 ${r1(eave * 1.02)} ${w * 0.1} ${r1(eave * 0.62)}V0Z`, glow) +
    line(`M0 ${-h}v-16`, "#FFE3B3", 2) + path(`M1 ${-h - 16}l15 5l-15 5Z`, "#F4B942");
}

/** A market stall with an awning, standing on y = 0. */
const stall = (awning: string, goods: string): string =>
  rect(-30, -40, 60, 40, "#4A1450") + rect(-26, -34, 52, 18, "#FFC861") + rect(-32, -17, 64, 17, "#6B1D5E") + rect(-32, -17, 64, 3, "#A8356F") +
  [-18, -8, 3, 14].map((x) => circ(x, -21, 4, goods)).join("") + rect(-34, -50, 68, 6, awning) +
  Array.from({ length: 6 }, (_, i) => path(`M${-36 + i * 12} -44l1 -6h11l1 6q-6.5 9 -13 0Z`, i % 2 ? "#FFE3B3" : awning)).join("");

/** Track of the roller coaster, far behind everything. */
function coaster(color: string, rail: string): string {
  const y = (x: number) => 318 - 62 * Math.sin((x - 560) / 74) * Math.exp(-(((x - 700) / 260) ** 2)) - 24 * Math.sin(x / 41);
  const xs = Array.from({ length: 53 }, (_, i) => 440 + i * 13);
  return line(xs.filter((_, i) => i % 2 === 0).map((x) => `M${x} ${r1(y(x))}V412`).join(""), color, 2.4) +
    line(xs.slice(0, -2).filter((_, i) => i % 2 === 0).map((x) => `M${x} 396L${x + 26} ${r1(Math.min(390, y(x + 26) + 22))}`).join(""), color, 1.4) +
    line(P(xs.map((x) => [x, y(x)] as const), false), rail, 6);
}

const CROWD: Look[] = [
  { ...PEOPLE.sam, pose: "point" }, { ...PEOPLE.mia, pose: "stand" },
  { top: "#59C9C1", legs: "#2B0F3F", skin: "#C98A62", hair: "#2A1512" }, { top: "#E8486B", legs: "#3A1458", skin: "#E3AC83", hair: "#1D1512", long: true },
];

export const scenery: WorldArt["scenery"] = {
  base: () => {
    const { w, h } = SCENERY;
    /** A sagging wire of bulbs, each with one ring of light. */
    const wire = (x0: number, y0: number, x1: number, y1: number, sag: number, n: number) => {
      const bulbs = Array.from({ length: n }, (_, i) => (i + 0.5) / n).map((t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 4 * sag * t * (1 - t) + 6]);
      return line(`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag * 2} ${x1} ${y1}`, "#3A1048", 2.6) +
        bulbs.map(([x, y]) => circ(x, y, 9, "#FFD978", 'opacity=".22"')).join("") + lights(bulbs, 4.2);
    };
    const pole = (x: number, top: number, foot: number) => rect(x - 3, top, 6, foot - top, "#3A1048") + circ(x, top, 5, "#F4B942");
    return svg(w, h,
      sky(w, h, [[0, "#3A1458"], [0.42, "#7D1F68"], [0.8, "#E0526A"]]) +
      stars(w, 320, 130, 5, "#fff", (x, y) => y < 185 && (x < 640 || x > 980)) +
      // The town and its hills behind the fair
      path("M0 380Q160 330 330 366T700 372T1080 356T1500 366V430H0Z", "#A63369") + pines(spread(300, 1240, 34, 7), () => 398, 16, 34, 5, "#8A2A66") +
      coaster("#7A2566", "#9A3271") +
      halo(196, 280, 100, "#FFD978", 2, 0.05) + at(196, 280, litWheel(), 1.14) +
      // The square, with the light of the ride on it
      path("M0 408Q380 396 750 400T1500 408V520H0Z", "#5B1A5C") + path("M0 408Q380 396 750 400T1500 408V413Q1120 402 750 405T0 413Z", "#B0406E") +
      at(1262, 416, tent(250, 176, "#F6CFA8", "#C7375F")) + at(1458, 420, tent(150, 118, "#F4B942", "#7A2566")) + at(1086, 412, tent(112, 92, "#59C9C1", "#2F6E86")) +
      at(424, 414, tent(130, 104, "#F4B942", "#B23A63")) +
      at(540, 412, stall("#E8486B", "#59C9C1"), 0.95) + at(628, 411, stall("#59C9C1", "#E8486B"), 0.82) + at(878, 411, stall("#F4B942", "#B23A63"), 0.82) + at(972, 412, stall("#E8486B", "#F6B73C"), 0.95) +
      ell(750, 478, 430, 44, "#6E2263") + ell(750, 478, 300, 31, "#84296A") + ell(750, 478, 176, 19, "#A23A70") +
      path("M640 474V488A110 14 0 0 0 860 488V474Z", "#B23A63") + ell(750, 474, 110, 14, "#F6CFA8") + ell(750, 474, 84, 10, "#E8A98F") + ell(750, 473, 22, 5, "#7A2566") +
      Array.from({ length: 13 }, (_, i) => (i / 12) * Math.PI).map((a) => circ(750 - Math.cos(a) * 110, 481 + Math.sin(a) * 14, 3.4, "#FFF6CF")).join("") +
      pole(20, 330, 470) + pole(372, 336, 476) + pole(1128, 336, 476) + pole(1482, 330, 470) +
      wire(-60, 322, 20, 330, 14, 3) + wire(20, 330, 372, 336, 34, 10) + wire(1128, 336, 1482, 330, 34, 10) + wire(1482, 330, 1560, 322, 14, 3) +
      ([[566, 470, 0.9, 0], [598, 474, -0.9, 3], [936, 472, -0.9, 0], [906, 466, 0.84, 1], [330, 480, 1, 2], [300, 478, -0.96, 1], [1184, 480, -1, 0], [1216, 482, 1, 3], [90, 466, 0.84, 3], [1400, 468, -0.84, 2]] as const)
        .map(([x, y, s, i]) => ell(x, y + 1, 11, 2.4, "#3F1350") + person(x, y, s, CROWD[i])).join("") +
      path("M0 510Q400 500 750 506T1500 510V520H0Z", "#3F1350"),
    );
  },
};

/** Snow slope at alpenglow. */
import { at, circ, cloud, ell, FLARE, FLARE_D, FLARE_L, hills, line, path, peak, pines, pinesOnHill, rect, sky, spread, stars, svg } from "@/lib/art/kit";
import { palette, SCENERY, type WorldArt, type WorldLook } from "./types";

const GROUND = "#12365E";

export const look: WorldLook = {
  scenes: { base: palette({ sky: "#1B4E86", ground: GROUND, edge: "#FFFFFF", panel: "#0C2440", ink: "#0C2440", stored: "#9BE1FF" }) },
  strip: 18,
};

/** The strapped crate with snow on its lid, 50 wide, standing on y = -2. */
export const crate = (): string =>
  rect(-25, -46, 50, 44, FLARE, 3) + rect(-25, -14, 50, 12, FLARE_D, 2) + rect(-25, -46, 50, 7, FLARE_L, 3) +
  line("M-25 -26H25", FLARE_D, 2.4) + line("M-12 -39V-3M12 -39V-3", FLARE_D, 2.4) +
  path("M-26 -45Q-20 -53 -8 -51Q6 -55 14 -51Q25 -52 26 -44Q14 -41 4 -44Q-10 -41 -26 -45Z", "#FFFFFF");

export const tile: WorldArt["tile"] = () => {
  const [w, h] = [300, 200];
  return svg(w, h,
    sky(w, h, [[0, "#1B4E86"], [0.55, "#6FA9CF"], [0.85, "#F6D3C6"]]) +
    peak(66, 172, 128, 190, 12, "#F7B9A0", "#6E7FB4", -1, "#FFF1E6", "#A9B7DB") + peak(196, 172, 96, 170, 4, "#EFA999", "#64769F", -1, "#FFE9DD", "#9DACD2") +
    pines(spread(-4, 150, 13, 8), () => 160, 22, 40, 9, "#2E5F8A") +
    path("M20 200L300 57V200Z", "#F5FAFE") + path("M20 200L300 57V69L56 200Z", "#FFFFFF") + path("M56 200L300 75V200Z", "#CFE2F2") + path("M130 200Q210 140 300 122V200Z", "#B4CFE8") +
    at(182, 118, ell(2, 0, 30, 3, "#8FB1D3") + crate(), 1, -27) + line("M134 136L118 144M126 128L104 139", "#8FB1D3", 2.4) +
    pines([246, 268, 291], (x) => 205 - (x - 20) * 0.51, 34, 56, 3, "#1D4C78") +
    path("M0 184Q60 174 130 184Q220 196 300 182V202H0Z", GROUND) + pines(spread(4, 84, 6, 2), () => 188, 30, 52, 12, GROUND),
  );
};

/** A log hut with a lit window and smoke from the chimney, about 90 wide, standing on y = 0. */
const hut = (): string =>
  path("M20 -66q-8 -14 4 -24q12 -10 2 -26q-8 -12 4 -22q-2 14 6 24q10 16 -2 28q-10 10 -4 20Z", "#DCE9F5", 'opacity=".8"') +
  rect(-38, -34, 76, 36, "#7A4630") + line("M-38 -26H38M-38 -17H38M-38 -8H38", "#5C3222", 2) + rect(18, -68, 12, 24, "#5B6C8C") + rect(16, -71, 16, 5, "#FFFFFF", 2) +
  path("M-50 -30L0 -66L50 -30L44 -25L0 -56L-44 -25Z", "#3E2318") + path("M-52 -32Q-28 -56 0 -74Q28 -56 52 -32Q46 -27 40 -32Q20 -48 0 -60Q-20 -48 -40 -32Q-46 -27 -52 -32Z", "#FFFFFF") +
  rect(-28, -24, 18, 14, "#FFD978") + line("M-19 -24V-10M-28 -17H-10", "#5C3222", 2) + rect(6, -25, 16, 27, "#3E2318") + circ(18, -11, 1.4, "#FFD978") +
  path("M-46 4Q0 -6 48 4Z", "#FFFFFF");

/** Chairs of a ski lift on their cable, between two pylons. */
const lift = (): string => {
  const cable = (x: number) => 338 - (x - 980) * 0.24 + 0.00055 * (x - 980) * (1420 - x);
  const chairs = [1034, 1110, 1262, 1340];
  return line("M1186 312V452M1172 312H1200", "#3A5E8C", 5) + line(`M960 ${cable(960).toFixed(1)}Q1090 322 1186 312Q1310 280 1520 208`, "#3A5E8C", 2) +
    chairs.map((x) => { const y = x < 1186 ? 338 - (x - 960) * 0.115 : 312 - (x - 1186) * 0.29; return line(`M${x} ${y.toFixed(1)}v20`, "#3A5E8C", 2) + path(`M${x - 10} ${(y + 20).toFixed(1)}h20v4h-18v12h18v4h-20Z`, "#24507F"); }).join("");
};

export const scenery: WorldArt["scenery"] = {
  base: () => {
    const { w, h } = SCENERY;
    const far = [[60, 170, 420, 21], [330, 214, 440, 8], [640, 178, 420, 5], [930, 226, 460, 11], [1220, 180, 420, 3], [1480, 210, 420, 7]];
    const big = [[150, 252, 480, 12, 1], [452, 150, 380, 4, 0], [800, 196, 480, 9, 1], [1100, 146, 380, 6, 0], [1390, 262, 520, 15, 1]];
    const mist = (y: number, amp: number, seed: number, opacity: number) => `<g opacity="${opacity}">${hills(w, y, amp, seed, y + 60, "#F9E4DC", 5)}</g>`;
    return svg(w, h,
      sky(w, h, [[0, "#1B4E86"], [0.36, "#4684B8"], [0.62, "#9CC5DD"], [0.8, "#FBD5C4"]]) + stars(w, 170, 40, 9, "#fff", (x, y) => y < 185 && (x < 700 || x > 960)) +
      cloud(600, 236, 0.7, "#A9CBE0", "#86B2D1") + cloud(1010, 212, 0.5, "#94BEDA", "#79A9CC") + cloud(262, 224, 0.5, "#94BEDA", "#79A9CC") +
      far.map(([x, a, b, seed]) => peak(x, 470, a, b, seed, "#C3CFE6", "#9DB4D6", -1, "#E8EAF4", "#BECDE5")).join("") +
      big.map(([x, a, b, seed, warm]) => warm
        ? peak(x, 474, a, b, seed, "#F7B9A0", "#6E7FB4", -1, "#FFF1E6", "#A9B7DB")
        : peak(x, 474, a, b, seed, "#EFA999", "#64769F", -1, "#FFE9DD", "#9DACD2")).join("") +
      mist(414, 7, 14, 0.55) +
      hills(w, 428, 13, 5, h, "#A6C4E2", 4) + pinesOnHill(spread(6, 1494, 84, 8), [w, 428, 13, 5, 4], 20, 40, 9, "#4A7BA8") +
      lift() +
      hills(w, 452, 10, 33, h, "#C2D9EE", 4) + pinesOnHill([...spread(6, 470, 24, 3), ...spread(1010, 1494, 26, 5)], [w, 452, 10, 33, 4], 30, 58, 12, "#2E5F8A") +
      at(388, 478, hut(), 0.9) +
      // Ski tracks winding down to the hut
      hills(w, 478, 9, 21, h, "#DCE9F5", 4) + line("M560 474Q500 484 470 492T330 512M568 475Q510 486 480 494T346 514", "#B4CFE8", 2) +
      pines([...spread(14, 210, 7, 8), ...spread(1290, 1490, 8, 4)], () => 504, 54, 104, 11, "#1D4C78") +
      pines([64, 1424], () => 508, 120, 136, 5, "#173F67") +
      hills(w, 505, 5, 2, h, "#EDF5FB", 3) + path("M0 512Q200 500 430 510T900 512T1500 506V520H0Z", "#FFFFFF"),
    );
  },
};

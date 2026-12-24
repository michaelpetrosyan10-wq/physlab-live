/** Undergrowth, seen at the height of a beetle. */
import { at, circ, ell, FLARE, FLARE_D, g, hills, line, path, r1, rect, sky, svg } from "@/lib/art/kit";
import { palette, SCENERY, type WorldArt, type WorldLook } from "./types";

const GROUND = "#143C22";
const DARK = "#10231A";

export const look: WorldLook = {
  scenes: { base: palette({ sky: "#1C5A2C", ground: GROUND, edge: "#2A6D2C", panel: "#0D2416", stored: "#9BE1FF" }) },
};

/** A ladybird seen from above, about 60 long. */
export const beetle = (): string =>
  line("M-14 -8L-24 -16M-16 2H-27M-13 11L-22 20M14 -8L24 -16M16 2H27M13 11L22 20M-4 -24Q-6 -34 -13 -35M4 -24Q6 -34 13 -35", DARK, 2.6) +
  ell(0, -18, 9, 8, DARK) + ell(0, 2, 17, 20, FLARE) + path("M0 -18A17 20 0 0 1 0 22Q9 2 0 -18Z", FLARE_D) + path("M17 2A17 20 0 0 1 0 22Q14 16 17 2Z", FLARE_D) +
  line("M0 -17V21", DARK, 2) + [[-8, -5, 3.5], [8, -5, 3.5], [-9, 8, 3], [9, 8, 3]].map(([x, y, r]) => circ(x, y, r, DARK)).join("") + ell(-7, -10, 3.5, 2, "#FFD9C7");

/** A leaf growing from its stem at (x, y): length, half width, direction, and light, dark and vein greens. */
function leaf(x: number, y: number, length: number, width: number, turn: number, [lit, shade, vein]: readonly [string, string, string]): string {
  let veins = "";
  for (let i = 1; i < 7; i++) {
    const t = i / 7;
    const reach = (Math.sin(t * Math.PI) * width * 0.72).toFixed(1);
    const [from, to] = [(length * t).toFixed(1), (length * (t + 0.08)).toFixed(1)];
    veins += `M${from} 0L${to} -${reach}M${from} 0L${to} ${reach}`;
  }
  const curve = (side: number) => `Q${length * 0.35} ${side * width * 1.5}`;
  return at(x, y,
    path(`M0 0${curve(-1)} ${length} 0${curve(1)} 0 0Z`, lit) + path(`M0 0${curve(1)} ${length} 0Z`, shade) +
    line(`M0 0H${length * 0.96}`, vein, 3) + line(veins, vein, 1.4, 'opacity=".7"'), 1, turn);
}

export const tile: WorldArt["tile"] = () => {
  const [w, h] = [616, 200];
  const fresh = ["#5DA23C", "#46872F", "#8CC55B"] as const;
  const glass =
    circ(296, 92, 68, "#5BAA48") + path("M210 104Q296 88 380 92V170H210Z", "#3F8E39") + line("M210 104Q296 88 380 92", "#A2D67C", 7) +
    line("M250 98L270 30M330 91L354 26M262 96L292 170M340 91L372 160", "#A2D67C", 3.5) + at(294, 96, beetle(), 1.75, 58);
  return svg(w, h,
    rect(0, 0, w, h, "#A9CF4B") + circ(110, 30, 60, "#C3DF6D") + circ(560, 60, 80, "#BBD95F") + circ(250, 10, 34, "#CBE57C") +
    leaf(-20, 170, 210, 34, -34, fresh) + leaf(640, 150, 230, 34, 202, fresh) + leaf(470, 210, 170, 26, -66, ["#4F9636", "#3B7A2B", "#84BD55"]) +
    leaf(60, 150, 520, 66, -3, ["#3E8A35", "#2A6D2C", "#79BA55"]) +
    path("M0 186Q60 168 140 182T330 178T520 184T616 172V202H0Z", GROUND) +
    line("M30 184Q34 150 20 128M44 184Q52 160 66 146M560 180Q556 150 570 126M590 178Q596 156 612 146", GROUND, 5) +
    line("M352 142L440 196", "#0D2416", 17) + line("M354 141L438 193", "#8A5628", 12) + line("M352 138L436 189", "#C98A4B", 3.5) +
    circ(296, 92, 80, "#0D2416") + circ(296, 92, 76, "#D9A441") + path("M296 16A76 76 0 0 1 296 168A92 92 0 0 0 296 16Z", "#A8742A") +
    '<clipPath id="glass"><circle cx="296" cy="92" r="68"/></clipPath>' + g(glass, 'clip-path="url(#glass)"') +
    path("M244 60Q258 34 288 30Q264 44 252 68Z", "#fff", 'opacity=".75"') + circ(245, 80, 4, "#fff", 'opacity=".75"') +
    at(462, 118, beetle(), 0.42, 58) + at(176, 128, beetle(), 0.36, 40),
  );
};

/* ---- Parts the scene places ---- */

/** An eye looking to the left, 60 wide, with its pupil at (0, 0). */
export const eye = (): string =>
  path("M-26 2Q-6 -26 30 -14Q18 24 -8 20Q-20 14 -26 2Z", "#FFFFFF") + circ(-9, 1, 13, "#2F7C86") + circ(-12, 1, 6.5, DARK) + circ(-15, -3, 2.4, "#FFFFFF") +
  line("M-26 2Q-6 -26 30 -14", DARK, 5) + line("M-26 2Q-20 14 -8 20Q8 22 18 12", DARK, 3) + line("M-22 -12L-31 -19M-10 -19L-15 -29M5 -21L5 -32", DARK, 3.4);
/** The brass fitting around one end of the glass, 44 wide. The glass starts below y = 0. */
export const rim = (): string => rect(-22, -12, 44, 14, DARK, 6) + rect(-19, -9, 38, 9, "#D9A441", 4) + rect(-17, -8, 26, 3, "#FFE2A0", 1.5);

/* ---- Behind the experiment ---- */

/** A fern frond growing from (0, 0) toward the right, `length` long. */
function fern(length: number, color: string, vein: string): string {
  const y = (t: number) => -Math.sin(t * Math.PI * 0.55) * length * 0.3;
  let out = "";
  for (let i = 1; i <= 15; i++) {
    const t = i / 16;
    const long = length * 0.24 * Math.sin(Math.min(1, t * 1.25 + 0.12) * Math.PI) + 7;
    const [x, top] = [length * t, y(t)];
    for (const side of [-1, 1]) {
      out += path(`M${r1(x)} ${r1(top)}Q${r1(x + long * 0.2)} ${r1(top + side * long * 0.75)} ${r1(x + long * 0.75)} ${r1(top + side * long)}Q${r1(x + long * 0.75)} ${r1(top + side * long * 0.4)} ${r1(x + 9)} ${r1(top)}Z`, color);
    }
  }
  return out + line(`M0 0${Array.from({ length: 16 }, (_, i) => (i + 1) / 16).map((t) => `L${r1(length * t)} ${r1(y(t))}`).join("")}`, vein, 3.4);
}
const mushroom = (cap: string, shade: string): string =>
  path("M-11 0Q-6 -40 -10 -72H12Q8 -40 15 0Z", "#F3E4C4") + path("M2 -72H12Q8 -40 15 0H4Q4 -40 2 -72Z", "#D3BC92") + ell(0, -72, 40, 8, "#C9AE82") + path("M-54 -72Q-50 -122 0 -124Q50 -122 54 -72Q0 -62 -54 -72Z", cap) + path("M18 -121Q50 -114 54 -72Q36 -68 22 -68Q38 -92 18 -121Z", shade) +
  [[-28, -92, 6], [-6, -108, 5], [10, -86, 7], [-12, -80, 4]].map(([x, y, r]) => ell(x, y, r, r * 0.75, "#FFF1D0")).join("");
const snail = (): string =>
  path("M-46 0Q-50 -30 -38 -34Q-28 -34 -28 -18Q-10 -12 40 -10Q58 -6 66 0Z", "#E0BE8A") + line("M-41 -32L-50 -50M-35 -33L-34 -52", "#E0BE8A", 4) + circ(-50, -51, 3.4, DARK) + circ(-34, -53, 3.4, DARK) +
  circ(12, -34, 30, "#8A5628") + circ(12, -34, 25, "#C98A4B") + line("M12 -34q4 -8 10 -2q4 10 -8 14q-18 2 -20 -14q0 -18 20 -20q24 2 24 24", "#8A5628", 5) + path("M-10 -52Q0 -62 14 -60", "none", 'stroke="#F0C48A" stroke-width="4" stroke-linecap="round"');
/** Clover, about 70 high. */
const clover = (color: string, vein: string): string =>
  line("M0 0Q-4 -30 0 -52", color, 5) + [0, 120, 240].map((a) => at(0, -54, path("M0 0Q-26 -12 -18 -30Q-10 -40 0 -30Q10 -40 18 -30Q26 -12 0 0Z", color) + line("M0 -4V-24", vein, 2), 1, a)).join("");
const dew = (x: number, y: number, r: number): string => circ(x, y, r, "#DDF7E8", 'opacity=".8"') + circ(x - r * 0.3, y - r * 0.35, r * 0.32, "#FFFFFF");
const blades = (xs: readonly (readonly [x: number, height: number, lean: number])[], color: string): string =>
  xs.map(([x, height, lean]) => path(`M${x - 7} 524Q${x - 4 + lean * 0.2} ${520 - height * 0.6} ${x + lean} ${520 - height}Q${x + 10 + lean * 0.3} ${520 - height * 0.5} ${x + 9} 524Z`, color)).join("");

export const scenery: WorldArt["scenery"] = {
  base: () => {
    const { w, h } = SCENERY;
    const far = ["#2F7E38", "#286F31", "#459A47"] as const;
    const mid = ["#3E8F3B", "#2D7532", "#74B956"] as const;
    const near = ["#58A640", "#418A33", "#A2D67C"] as const;
    const light = (x: number, wide: number) => path(`M${x} 0H${x + wide}L${x + wide - 210} ${h}H${x - 330}Z`, "#D8F08A", 'opacity=".1"');
    return svg(w, h,
      sky(w, h, [[0, "#1C5A2C"], [0.36, "#2A7434"], [0.78, "#5FA63F"], [1, "#7DB84A"]]) +
      [[260, 250, 120, "#3C8A3B"], [1180, 236, 150, "#3C8A3B"], [560, 330, 90, "#6FB04A"], [930, 300, 120, "#5C9F42"], [760, 210, 54, "#4A9440"], [1040, 398, 60, "#86C255"], [410, 420, 66, "#86C255"]].map(([x, y, r, color]) => circ(+x, +y, +r, String(color), 'opacity=".5"')).join("") +
      at(-30, 430, fern(420, "#2F7E38", "#459A47"), 1, -12) + at(1530, 440, `<g transform="scale(-1 1)">${fern(430, "#2F7E38", "#459A47")}</g>`, 1, 12) +
      leaf(330, 500, 250, 34, -74, far) + leaf(1160, 505, 260, 36, -104, far) + leaf(600, 520, 170, 22, -80, far) + leaf(900, 520, 180, 24, -98, far) +
      light(560, 110) + light(820, 170) + light(1140, 70) +
      hills(w, 474, 12, 5, h, "#2C6B2E", 4) +
      leaf(-70, 400, 400, 60, -24, mid) + leaf(1570, 380, 420, 62, 204, mid) + leaf(-40, 512, 370, 46, -20, near) + leaf(1545, 520, 390, 48, 197, near) +
      dew(120, 346, 7) + dew(196, 312, 5) + dew(1330, 340, 7) + dew(1396, 400, 5) +
      at(1204, 500, mushroom("#9A5068", "#77394E"), 0.92) + at(1262, 506, mushroom("#9A5068", "#77394E"), 0.56) + at(306, 500, snail(), 0.9) +
      at(420, 512, clover("#4C9A45", "#8CC55B"), 0.8) + at(462, 516, clover("#3E8A35", "#79BA55"), 0.62) + at(1080, 514, clover("#4C9A45", "#8CC55B"), 0.76) + at(604, 516, clover("#3E8A35", "#79BA55"), 0.56) + at(952, 516, clover("#3E8A35", "#79BA55"), 0.6) +
      hills(w, 502, 7, 7, h, GROUND, 4) +
      blades([[24, 150, 40], [58, 110, 54], [96, 74, 26], [6, 92, -14], [150, 52, 30], [1476, 150, -42], [1440, 104, -50], [1400, 70, -20], [1496, 90, 10], [1352, 48, -26], [520, 34, 12], [534, 26, -8], [700, 24, 9], [1000, 32, -12], [820, 22, 8]], GROUND),
    );
  },
};

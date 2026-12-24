/** Salt flat at first light: a record car, one marker a second. */
import { at, circ, cloud, ell, FLARE, FLARE_D, FLARE_L, hills, line, P, path, peak, PEOPLE, person, r1, rect, rng, sky, spread, sun, svg, type XY } from "@/lib/art/kit";
import { palette, SCENERY, type WorldArt, type WorldLook } from "./types";

const GROUND = "#3B2A66";

export const look: WorldLook = {
  scenes: { base: palette({ sky: "#43377F", ground: GROUND, edge: "#8A5FA0", panel: "#22163F" }) },
  // Deep enough for the dots that the car drops, and a ruler under them.
  strip: 84,
};

const shell = (): string =>
  path("M0 26Q4 10 40 8Q58 -6 84 -4Q100 -2 106 10Q132 14 136 27Q130 32 118 32L8 32Q0 32 0 26Z", FLARE) +
  path("M0 26L136 27Q130 32 118 32L8 32Q0 32 0 26Z", FLARE_D) +
  path("M62 8Q68 -1 84 0Q95 1 100 10Z", "#2A1D4D") + path("M84 0Q95 1 100 10L92 10Z", "#8FD3E8") +
  path("M0 24L-2 -6L10 -6L26 14Z", FLARE_D) + path("M10 14Q50 9 60 12L60 14Q30 14 10 17Z", FLARE_L);

/** The record car, 136 wide, with its wheels touching the ground at y = 39.5. */
export const car = (): string => shell() + [26, 108].map((x) => circ(x, 30, 9.5, "#1B1233") + circ(x, 30, 4, "#D9CBE8")).join("");

/** The same car up close and without its wheels, which turn by themselves. */
export const carBody = (): string =>
  path("M2 12L-9 9V25L2 23Z", "#2A1D4D") + path("M-9 9L-12 7V27L-9 25Z", "#8C7BB0") + shell() +
  path("M0 -6L10 -6L13 -2L-1.6 -2Z", "#FFF3D6") + path("M66 6Q71 1 80 1.4L77 8Z", "#5A4890") +
  circ(46, 18.5, 7.5, "#FFF3D6") + line("M44.6 15.6L46.8 14.6V22.6", "#2A1D4D", 2.2) +
  line("M60 12L58 26M86 11L88 26", FLARE_D, 1.4) + line("M112 17Q124 18 130 23", FLARE_L, 2) +
  [26, 108].map((x) => path(`M${x - 12.5} 32A12.5 12.5 0 0 1 ${x + 12.5} 32Z`, "#7E2A1E")).join("");

/** One wheel around its own center, with spokes that show it turning. */
export const wheel = (): string =>
  circ(0, 0, 9.5, "#1B1233") + circ(0, 0, 6, "#D9CBE8") + line("M-5 0H5M-2.5 -4.3L2.5 4.3M2.5 -4.3L-2.5 4.3", "#6B5A92", 1.6) + circ(0, 0, 1.8, "#1B1233");

const RIDGE = [[40, 70, 170, 3], [150, 48, 150, 9], [250, 62, 190, 5], [545, 78, 210, 14], [630, 60, 150, 8]];
const range = (points: number[][], base: number) =>
  points.map(([x, h, w, seed]) => peak(x, base, h, w, seed, "#A566A0", "#7C4A90", 1)).join("");

export const tile: WorldArt["tile"] = () => {
  const [w, h] = [616, 200];
  return svg(w, h,
    sky(w, h, [[0, "#5C4A9E"], [0.35, "#A469AE"], [0.6, "#F0918E"], [0.72, "#FFCB98"]]) + sun(430, 128, 26, "#FFF3D6", 3) +
    range(RIDGE, 146) + hills(w, 138, 4, 4, 160, "#6B4188", 2) +
    rect(0, 144, w, 26, "#F6C6B4") + path("M0 144H616V148H0Z", "#FFE0C4") +
    line("M20 152L60 149L98 154L150 150L210 155L260 150M330 154L380 150L440 155L500 150L560 154L610 151M98 154L80 164M210 155L230 165M440 155L420 166", "#DB9C9E", 1.4) +
    rect(0, 163, w, 40, GROUND) + rect(0, 163, w, 2, "#8A5FA0") +
    [112, 140, 192, 268].map((x) => ell(x, 181, 6, 2.6, "#FFE7C2")).join("") +
    line("M258 158H296M238 166H290M272 174H300", "#FFE7C2", 2.4, 'opacity=".75"') +
    ell(362, 179, 74, 4, "#22163F") + at(300, 146, car()),
  );
};

/** Where the salt meets the hills, on the scenery. */
const HORIZON = 392;

/** Dried salt splits into six-sided plates. This is a sheet of them lying flat, seen in perspective. */
function saltPlates(w: number, color: string): string {
  const r = rng(41);
  const rows = 11;
  const columns = 44;
  const nodes = Array.from({ length: rows }, (_, j) =>
    Array.from({ length: columns }, (_, i): XY => {
      const depth = 0.92 + (j + ((i + j) % 2 ? 0.17 : -0.17) + (r() - 0.5) * 0.24) * (0.3 + j * 0.055);
      return [w / 2 + ((i - columns / 2 + 0.5 + (r() - 0.5) * 0.45) * 112) / depth, HORIZON + 126 / depth];
    }));
  return nodes.map((row, j) => {
    const inView = ([x]: XY) => x > -90 && x < w + 90;
    const across = P(row.filter(inView), false);
    const along = row.map((node, i) => ((i + j) % 2 && j + 1 < rows && inView(node) ? P([node, nodes[j + 1][i]], false) : "")).join("");
    return line(across + along, color, r1(3.4 / (1 + j * 0.42)));
  }).join("");
}

/** The timing crew's camp, about 200 wide, standing on y = 0. */
const camp = (): string =>
  ell(70, 2, 150, 5, "#DDA3A0") +
  // Timing tower
  line("M-36 0L-28 -74M4 0L-4 -74M-34 -18L0 -36M2 -18L-31 -36M-32 -40L-3 -58M0 -40L-29 -58", "#5B3A7E", 3) +
  rect(-40, -96, 48, 24, "#4A2D70", 2) + rect(-36, -92, 40, 12, "#FFE7C2", 1) + path("M-46 -96L-16 -110L14 -96Z", "#7C4A90") +
  // Shade and truck
  line("M40 0V-34M112 0V-34", "#5B3A7E", 3) + path("M32 -32L50 -52H102L120 -32Z", "#FFF3E2") + path("M76 -52H102L120 -32H76Z", "#E8C4BE") +
  path(`M32 -32${"q5.5 8 11 0".repeat(8)}Z`, "#FFF3E2") +
  path("M140 -8V-34H188V-8ZM188 -8V-24H200L208 -14V-8Z", "#6B4188") + path("M191 -21H199L205 -14H191Z", "#CBB6E0") + rect(140, -34, 48, 6, "#8A5FA0") +
  [152, 198].map((x) => circ(x, -7, 7, "#2A1D4D") + circ(x, -7, 2.6, "#CBB6E0")).join("") +
  rect(58, -15, 34, 3, "#5B3A7E") + line("M62 -12V0M88 -12V0", "#5B3A7E", 2) + rect(66, -24, 12, 9, "#4A2D70", 1) +
  person(28, 1, 0.62, { ...PEOPLE.mia, pose: "tablet" }) + person(102, 1, 0.62, PEOPLE.sam);

/** A small flag marking the edge of the course. */
const flag = (x: number, y: number, s: number): string =>
  at(x, y, ell(5, 0, 9, 1.8, "#DDA3A0") + line("M0 0V-34", "#5B3A7E", 2.4) + path("M1 -34L19 -28L1 -21Z", "#FFF3E2"), s);

export const scenery: WorldArt["scenery"] = {
  base: () => {
    const { w, h } = SCENERY;
    const [sunX, sunY] = [1010, 352];
    const far = [[180, 74, 420, 5], [470, 58, 360, 9], [720, 82, 420, 3], [940, 50, 320, 7], [1230, 86, 460, 12], [1450, 70, 380, 4]];
    const streak = (x: number, y: number, long: number, color: string) =>
      path(`M${x} ${y}q${long * 0.2} -9 ${long * 0.42} -4q${long * 0.2} -8 ${long * 0.58} 4q${-long * 0.3} 6 ${-long * 0.5} 3q${-long * 0.3} 5 ${-long * 0.5} -3Z`, color);
    return svg(w, h,
      sky(w, h, [[0, "#43377F"], [0.3, "#7E55A4"], [0.52, "#D9789A"], [0.66, "#F7A088"], [0.76, "#FFD3A0"]]) +
      sun(sunX, sunY, 46, "#FFF3D6", 4, 0.13) +
      streak(60, 214, 250, "#B5699F") + streak(250, 236, 170, "#C9759E") + streak(620, 196, 210, "#A9649F") + streak(1130, 218, 280, "#BC6C9E") +
      streak(780, 258, 190, "#F0A096") + streak(430, 282, 220, "#EE9A93") + streak(1230, 268, 230, "#F0A096") +
      cloud(1400, 250, 0.5, "#D886A2", "#B5699F") +
      far.map(([x, a, b, seed]) => peak(x, 396, a, b, seed, "#D98CA6", "#BF749F", x < sunX ? 1 : -1)).join("") +
      range([[70, 156, 400, 3], [330, 92, 360, 9], [1330, 168, 440, 14], [1500, 120, 380, 8]], 400) +
      peak(560, 400, 60, 240, 5, "#A566A0", "#7C4A90", 1) + peak(1130, 400, 52, 230, 6, "#A566A0", "#7C4A90", -1) +
      hills(w, 389, 5, 4, 402, "#6B4188", 2) +
      rect(0, HORIZON, w, h - HORIZON, "#F6C6B4") + rect(0, HORIZON, w, 9, "#FFE3C6") +
      // Thin water far out mirrors the sky, and the low sun lights a path across the salt.
      path("M330 402Q520 397 760 401T1240 400Q1120 407 900 406T560 408Q420 408 330 402Z", "#FFD9A8") +
      path(`M${sunX - 40} 401H${sunX + 40}L${sunX + 26} 407H${sunX - 26}Z`, "#FFF3D6") +
      path(`M${sunX - 60} 414H${sunX + 60}L${sunX + 190} ${h}H${sunX - 190}Z`, "#FBD3BA") + path(`M${sunX - 24} 412H${sunX + 24}L${sunX + 74} ${h}H${sunX - 74}Z`, "#FFDFC4") +
      saltPlates(w, "#E5A9A4") +
      spread(60, 1440, 7, 6, 0.4).map((x) => flag(x, 418, 0.62)).join("") + at(612, 426, camp(), 0.82) +
      path(P([[0, h - 12], [w, h - 12], [w, h], [0, h]]), "#E9AFA8") + path(P([[0, h - 12], [w, h - 12], [w, h - 9], [0, h - 9]]), "#FFE3C6"),
    );
  },
};

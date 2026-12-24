/** Sunny workshop: a spring on the bench, and everything needed to build one. */
import { at, circ, ell, FLARE, FLARE_D, FLARE_L, hills, line, path, rect, svg } from "@/lib/art/kit";
import { palette, SCENERY, type WorldArt, type WorldLook } from "./types";

const GROUND = "#54300F";
const WALL = "#F2B632";
const BROWN = "#3B2208";
const [STEEL, STEEL_L, STEEL_D] = ["#5C6B70", "#93A6AB", "#3C4A50"];
const [WOOD, WOOD_L, WOOD_D] = ["#A8641F", "#C98A3A", "#7A4A12"];

export const look: WorldLook = {
  scenes: { base: palette({ sky: WALL, ground: GROUND, edge: "#8F5520", title: BROWN, ink: BROWN, panel: BROWN }) },
  // Deep enough for the oil trough in the bench, with a ruler under it.
  strip: 78,
};

/* ---- Parts the scene moves about ---- */

/** The weight, 100 wide, standing on y = 0. Its wheels are drawn apart, so that they can turn. */
export const block = (): string =>
  rect(-50, -100, 100, 94, FLARE, 7) + path("M26 -100H43Q50 -100 50 -93V-13Q50 -6 43 -6H26Z", FLARE_D) + path("M-50 -87V-93Q-50 -100 -43 -100H26V-87Z", FLARE_L) +
  rect(-50, -18, 76, 12, FLARE_D, 0, 'opacity=".45"') + [[-40, -78], [16, -78], [-40, -26], [16, -26]].map(([x, y]) => circ(x, y, 3.2, "#A93410")).join("");
/** One wheel around its own center, radius 10. */
export const wheel = (): string => circ(0, 0, 10, "#23333A") + circ(0, 0, 6.4, STEEL_L) + line("M-6 0H6M0 -6V6", STEEL_D, 2) + circ(0, 0, 2.2, "#23333A");
/** The iron post that holds the end of the spring: 50 wide with its face at x = 0, standing on y = 0. */
export const post = (): string =>
  path("M-50 0L-22 -92H-10V0Z", "#23414A") + path("M-38 -8L-22 -62V-8Z", WALL) + rect(-14, -124, 14, 124, "#2F525C", 2) + rect(-5, -124, 5, 124, "#4F7C88", 2) +
  rect(-54, -9, 60, 9, "#1B343B", 2) + [-42, -22].map((x) => rect(x, -13, 9, 5, STEEL_L, 1)).join("") + circ(-8, -112, 2.6, STEEL_L) + circ(-8, -20, 2.6, STEEL_L);

/* ---- The home tile ---- */

const workshopWindow = (): string =>
  rect(150, 14, 122, 84, "#FFF3D0") + rect(155, 19, 112, 74, "#8FD0DE") + path("M155 80Q190 58 222 74Q244 62 267 70V93H155Z", "#5BA88B") +
  circ(240, 38, 9, "#FFF9E2") + rect(209, 14, 5, 84, "#FFF3D0") + rect(150, 53, 122, 5, "#FFF3D0") + rect(144, 97, 134, 7, "#C98A1E");
const tools = (): string =>
  rect(24, 26, 104, 5, "#8A5210") + [[40, 40], [62, 30], [82, 46]].map(([x, l]) => line(`M${x} 30V${30 + l}`, "#7A4A12", 4)).join("") +
  path("M31 66h18v10h-18Z", "#5C6B70") + path("M56 52h12l-2 20h-8Z", "#C2452A") + circ(82, 80, 7, "none", 'stroke="#5C6B70" stroke-width="5"') +
  line("M106 30V56M100 56H112L106 76Z", "#5C6B70", 4);

export const tile: WorldArt["tile"] = () => {
  const [w, h] = [300, 200];
  const [coils, x0, x1, y] = [9, 38, 168, 146];
  const pitch = (x1 - x0) / coils;
  let back = "";
  let front = "";
  for (let i = 0; i < coils; i++) {
    const a = x0 + pitch * i;
    back += line(`M${(a + pitch * 0.45).toFixed(1)} ${y + 15}L${(a + pitch).toFixed(1)} ${y - 15}`, "#2C4B55", 4);
    front += line(`M${a.toFixed(1)} ${y - 15}L${(a + pitch * 0.45).toFixed(1)} ${y + 15}`, "#6D98A3", 5.5);
  }
  return svg(w, h,
    rect(0, 0, w, h, WALL) + workshopWindow() + path("M60 104L118 104L82 176H12Z", "#FFCF5C") + path("M128 104L186 104L158 176H88Z", "#FFCF5C") + tools() +
    rect(0, 172, w, 30, GROUND) + rect(0, 172, w, 5, "#8F5520") + rect(14, 112, 16, 60, "#23414A", 2) + rect(14, 112, 5, 60, "#47707B", 2) +
    line(`M30 ${y}H38M168 ${y}H178`, "#2C4B55", 5) + back + front +
    rect(176, 120, 56, 52, FLARE, 5) + rect(218, 120, 14, 52, FLARE_D, 4) + rect(180, 123, 38, 6, FLARE_L, 3) + circ(178, y, 4, "#2C4B55") +
    line("M246 134h18M246 146h26M246 158h14", "#B97A14", 3),
  );
};

/* ---- Behind the experiment ---- */

/** A board of tools, 330 by 200. */
const toolBoard = (): string => {
  const holes = Array.from({ length: 7 * 11 }, (_, i) => circ(24 + (i % 11) * 28.2, 20 + Math.floor(i / 11) * 27, 1.8, "#C9861B")).join("");
  const hook = (x: number, y: number) => circ(x, y, 3.4, STEEL_D);
  const hammer = rect(-4, 0, 8, 92, WOOD, 3) + rect(-4, 0, 3, 92, WOOD_L, 2) + path("M-24 -6H14Q24 -4 26 6L20 8Q16 6 12 10H-24Z", STEEL) + rect(-28, -8, 9, 20, STEEL_D, 2);
  const saw = path("M0 0L112 6L112 14L4 44Z", STEEL_L) + path("M4 44L112 14L112 18L5 49Z", STEEL) + line("M12 40l4 6l4 -8l4 6l4 -8l4 6l4 -8l4 6l4 -8l4 6l4 -8l4 6l4 -8l4 6l4 -8l4 6", STEEL_D, 1.6) +
    path("M8 -6Q-32 -12 -36 14Q-38 46 -8 54Q10 56 6 44L4 2ZM-6 6Q-22 4 -23 18Q-24 38 -8 41Q-4 40 -5 30Z", "#B5482A", 'fill-rule="evenodd"');
  const wrench = path("M-6 14Q-14 6 -10 -6L-4 2H4L10 -6Q14 6 6 14L6 78Q14 84 9 96L3 90H-3L-9 96Q-14 84 -6 78Z", STEEL) + path("M-6 14L-2 16V76L-6 78Z", STEEL_L);
  const driver = (color: string) => rect(-7, 0, 14, 38, color, 6) + rect(-7, 0, 5, 38, "#FFFFFF", 3, 'opacity=".3"') + rect(-2.4, 38, 4.8, 40, STEEL) + path("M-4 74H4L2 86H-2Z", STEEL_D);
  const pliers = line("M-4 34Q-20 58 -12 92M4 34Q20 58 12 92", "#2E7F86", 9) + path("M-9 36L-7 2Q-2 -4 0 0Q2 -4 7 2L9 36Q0 44 -9 36Z", STEEL) + circ(0, 30, 4, STEEL_L);
  const coil = circ(0, 0, 24, "none", `stroke="${WOOD_D}" stroke-width="5"`) + circ(0, 0, 17, "none", `stroke="${WOOD}" stroke-width="4"`) + line("M20 14Q30 30 22 44", WOOD_D, 5);
  return rect(6, 7, 330, 200, "#C98A1E", 6) + rect(0, 0, 330, 200, "#E3A02B", 6) + rect(6, 6, 318, 188, "#EFB23C", 4) + holes +
    hook(48, 28) + at(48, 34, hammer) + hook(98, 28) + at(98, 40, wrench, 1.05) + [["#C2452A", 146], ["#2E7F86", 172], ["#FFF3D0", 198]].map(([c, x]) => at(+x, 34, driver(String(c)))).join("") +
    rect(136, 50, 72, 6, WOOD_D, 2) + hook(252, 40) + at(252, 60, coil) + hook(304, 28) + at(302, 34, pliers) + at(196, 138, saw, 0.98);
};

/** The window onto the hills, 330 by 220 without its sill. */
const bigWindow = (): string => {
  const pane = rect(0, 0, 300, 190, "#8FD0DE") + rect(0, 84, 300, 106, "#BDE6E2") + circ(222, 60, 40, "#FFF9E2", 'opacity=".35"') + circ(222, 60, 25, "#FFF9E2") +
    `<path d="M24 62a10 10 0 0 1 8 -14a15 15 0 0 1 28 -4a12 12 0 0 1 16 18Z" fill="#EAF8F6"/>` +
    hills(300, 122, 14, 6, 190, "#93CDB0", 2) + hills(300, 140, 12, 15, 190, "#5BA88B", 2) + hills(300, 164, 8, 3, 190, "#3D8A70", 3) +
    [40, 58, 250, 266].map((x, i) => path(`M${x} ${134 - (i % 2) * 6}l11 34h-22Z`, "#2F6F5E")).join("");
  return `<svg x="15" y="15" width="300" height="190" viewBox="0 0 300 190">${pane}</svg>` +
    path("M0 0H330V220H0ZM15 15V205H315V15Z", "#FFF3D0", 'fill-rule="evenodd"') + rect(159, 15, 12, 190, "#FFF3D0") + rect(15, 104, 300, 10, "#FFF3D0") +
    rect(0, 212, 330, 8, "#E6CF96") + rect(168, 15, 3, 190, "#E6CF96") + rect(15, 111, 300, 3, "#E6CF96") +
    rect(-16, 220, 362, 14, WOOD_L, 3) + rect(-16, 229, 362, 6, WOOD_D, 2) +
    // On the sill: a plant and a jar of brushes.
    at(62, 220, path("M-18 -28H18L13 0H-13Z", "#C2452A") + rect(-21, -34, 42, 9, "#DB6244", 2) + path("M0 -34Q-30 -46 -28 -74Q-4 -66 0 -34Q-8 -76 8 -96Q20 -68 2 -34Q10 -62 34 -66Q34 -40 0 -34Z", "#2F7A5C") + line("M0 -36Q0 -60 6 -84", "#58A67F", 2.2)) +
    at(262, 220, line("M-6 -30L-14 -66M2 -30V-72M8 -30L18 -62", WOOD_D, 4) + path("M-19 -78L-9 -80L-10 -62H-17Z", "#2C4B55") + path("M-4 -88H8L7 -70H-3Z", "#C2452A") + path("M14 -76L25 -70L19 -58L13 -61Z", "#FFF9E2") + rect(-16, -36, 32, 36, "#DDF1EE", 4, 'opacity=".85"') + rect(-16, -18, 32, 18, "#7FC0C6", 3));
};

/** A shelf of supplies, 400 wide, with its top at y = 0. */
const shelf = (): string => {
  const tin = (x: number, w: number, h: number, color: string, band: string) => rect(x, -h, w, h, color, 3) + rect(x, -h + 10, w, h * 0.4, band) + rect(x - 2, -h - 3, w + 4, 6, STEEL_L, 2);
  const books = [["#2E7F86", 18, 56], ["#FFF3D0", 13, 50], ["#C2452A", 20, 60], ["#3D5F8A", 14, 48]] as const;
  let x = 24;
  const row = books.map(([color, w, h]) => { const out = rect(x, -h, w, h, color, 1.5) + rect(x, -h + 8, w, 4, BROWN, 0, 'opacity=".25"') + rect(x, -14, w, 3, BROWN, 0, 'opacity=".25"'); x += w; return out; }).join("");
  const jar = rect(202, -44, 34, 44, "#E8F6F2", 5, 'opacity=".8"') + rect(200, -51, 38, 9, "#C2452A", 2) + [[210, -8], [220, -11], [229, -7], [214, -18], [225, -20], [209, -27]].map(([a, b]) => circ(a, b, 4.2, STEEL)).join("");
  const radio = rect(258, -50, 78, 50, "#2E7F86", 7) + rect(258, -50, 78, 9, "#4FA5AB", 5) + circ(281, -21, 14, "#1F5A60") + circ(281, -21, 9, "#FFF3D0") + rect(303, -34, 26, 10, "#FFF3D0", 2) + circ(309, -13, 4, "#F4C14B") + circ(323, -13, 4, "#F4C14B") + line("M326 -50L346 -86", STEEL_D, 2.6);
  return line("M46 12L46 40M354 12L354 40M46 38L78 12M354 38L322 12", WOOD_D, 5) + row + path("M94 0L108 -54L121 -51L110 0Z", "#8A5210") +
    tin(134, 40, 42, "#4F7C88", "#FFF3D0") + jar + radio + tin(352, 30, 34, "#C2452A", "#FFCF5C") + rect(0, 0, 400, 12, WOOD_L, 2) + rect(0, 7, 400, 7, WOOD_D, 2);
};

const toolbox = (): string =>
  path("M34 -56V-78H106V-56", "none", `stroke="${STEEL_D}" stroke-width="7" stroke-linejoin="round"`) + line("M88 -56L122 -92", WOOD, 8) + line("M52 -56L40 -86", STEEL_L, 6) +
  rect(0, -58, 140, 58, "#2E7F86", 5) + rect(0, -58, 140, 16, "#4FA5AB", 5) + rect(0, -44, 140, 4, "#1F5A60") + rect(60, -50, 20, 16, "#F4C14B", 2) + rect(0, -8, 140, 8, "#1F5A60", 3);
const oilCan = (): string =>
  line("M8 -44L58 -78", STEEL_D, 5) + path("M-26 0V-34Q-24 -44 -6 -50H6Q24 -44 26 -34V0Z", "#F4C14B") + path("M10 -48Q24 -44 26 -34V0H12Z", "#D99A22") + rect(-8, -56, 16, 8, STEEL, 2) +
  path("M0 -32Q12 -18 0 -10Q-12 -18 0 -32Z", BROWN) + line("M-26 -30Q-44 -30 -42 -14Q-40 -4 -26 -6", STEEL_D, 5);
const vise = (): string =>
  rect(-4, -14, 108, 14, "#1B343B", 3) + path("M6 -14L14 -40H54L62 -14Z", "#2F525C") + rect(0, -62, 34, 30, "#3C6672", 4) + rect(66, -62, 24, 40, "#3C6672", 4) + rect(30, -66, 10, 18, STEEL_L, 2) + rect(60, -66, 10, 18, STEEL_L, 2) +
  rect(34, -44, 34, 9, STEEL) + rect(90, -46, 30, 9, STEEL, 3) + line("M116 -62V-22", STEEL_L, 5) + circ(116, -64, 5, STEEL_D) + circ(116, -20, 5, STEEL_D);
const mug = (): string => circ(20, -17, 10, "none", 'stroke="#FFF3D0" stroke-width="5"') + rect(-18, -36, 36, 36, "#FFF9E8", 5) + rect(-18, -24, 36, 8, "#C2452A") + path("M8 -36H13Q18 -36 18 -31V-5Q18 0 13 0H8Z", "#E6CF96");
/** A curl of planed wood. */
const shaving = (x: number, y: number, s: number): string => at(x, y, line("M0 0Q-10 -12 2 -15Q14 -14 9 -4Q3 1 1 -6", "#F3C98B", 3.4), s);

/** Where the wall meets the back of the bench. */
const BENCH = 446;

export const scenery: WorldArt["scenery"] = {
  base: () => {
    const { w, h } = SCENERY;
    const boards = [150, 322, 470, 640, 790, 962, 1110, 1290, 1420].map((x) => rect(x, 0, 2.5, BENCH, "#E0A226")).join("");
    const beam = (x: number, wide: number) => path(`M${x} 0H${x + wide}L${x + wide - 330} ${BENCH}H${x - 330}Z`, "#FFD466", 'opacity=".55"');
    const bench =
      rect(0, BENCH, w, h - BENCH, "#B26F28") + rect(0, BENCH, w, 5, "#8A5210") + path(`M560 ${BENCH + 5}H820L700 ${h}H330Z`, "#CC8A3A") + path(`M900 ${BENCH + 5}H1040L950 ${h}H760Z`, "#CC8A3A") +
      line(`M0 466H410M470 466H1090M1160 466H${w}M0 488H250M330 488H930M1010 488H${w}M90 508H700M790 508H1370`, "#9A5C1E", 2);
    const shade = (x: number, y: number, r: number) => ell(x, y, r, 6, "#8A5210", 'opacity=".55"');
    return svg(w, h,
      rect(0, 0, w, h, WALL) + boards + beam(760, 170) + beam(990, 90) + beam(1120, 40) +
      at(84, 192, toolBoard()) + at(428, 294, shelf(), 0.88) + at(1100, 178, bigWindow(), 1.02) + bench +
      shade(170, 484, 96) + at(100, 484, toolbox()) + shade(56, 494, 34) + at(58, 493, oilCan(), 0.8) +
      shade(1206, 482, 74) + at(1150, 482, vise(), 1.02) + shade(1370, 478, 32) + at(1370, 477, mug()) +
      [[262, 498, 0.9], [1086, 474, 0.9], [1120, 500, 1], [1310, 498, 0.8]].map(([x, y, s]) => shaving(x, y, s)).join(""),
    );
  },
};

/** A workbench at night, with a battery and two bulbs. */
import { at, circ, ell, FLARE, FLARE_D, FLARE_L, halo, line, path, rect, sky, stars, svg } from "@/lib/art/kit";
import { palette, SCENERY, type WorldArt, type WorldLook } from "./types";

const GROUND = "#101A3D";

export const look: WorldLook = {
  scenes: { base: palette({ sky: "#1D2C5E", ground: GROUND, edge: "#B06A3A", panel: "#0B1433", heat: "#FFC24A" }) },
};

/** A lamp in its holder, about 80 tall, standing on y = 15. */
const bulb = (x: number, y: number): string => at(x, y,
  halo(0, -22, 24, "#FFC24A", 4, 0.13) + rect(-9, 2, 18, 13, "#8C97AD", 2) + line("M-9 6H9M-9 10.5H9", "#5C6785", 2) +
  path("M-9 3Q-10 -5 -17 -12A22 22 0 1 1 17 -12Q10 -5 9 3Z", "#FFE08A") + path("M9 3Q10 -5 17 -12A22 22 0 0 0 8 -43A34 34 0 0 1 2 3Z", "#FFC24A") +
  line("M-6 2L-8 -18L-3 -13L0 -20L3 -13L8 -18L6 2", "#FFFBEA", 2.6));
/** Drawn rather than typed, because pictures cannot use the site's fonts. */
const nineVolts = line("M147 124A5.5 5.5 0 1 0 145 128Q147 126 147 121Q148 135 139 135M154 118L160 135L166 118", "#FFFFFF", 3);
const battery = (): string =>
  rect(108, 108, 66, 42, "#2B3440", 4) + rect(108, 108, 20, 42, FLARE, 4) + rect(174, 119, 7, 20, "#C9D2DE", 1) + rect(112, 111, 60, 6, "#FFFFFF", 3, 'opacity=".22"') + nineVolts;
const nightWindow = (): string =>
  rect(20, 14, 86, 76, "#131F49", 3) + rect(26, 20, 74, 64, "#0B1433") + circ(80, 38, 10, "#F3EFD6") + circ(76, 35, 9, "#0B1433") +
  [[36, 30], [48, 52], [60, 28], [88, 66], [40, 72]].map(([x, y]) => circ(x, y, 1.2, "#fff")).join("") + rect(61, 20, 4, 64, "#131F49");
const shelf = (): string =>
  rect(478, 56, 138, 6, "#4A5C97", 1) + rect(490, 22, 24, 34, "#3B5AA8", 2) + rect(490, 28, 24, 6, "#89A2E0") + rect(518, 30, 18, 26, "#8A4C7E", 2) +
  path("M546 56V34Q546 26 556 26Q566 26 566 34V56Z", "#2F7C86") + rect(574, 18, 11, 38, "#C0643B", 1) + rect(587, 24, 10, 32, "#D9A441", 1);

export const tile: WorldArt["tile"] = () => {
  const [w, h] = [616, 200];
  return svg(w, h,
    rect(0, 0, w, h, "#1D2C5E") + path("M120 0H500L560 170H60Z", "#26396F") + nightWindow() + shelf() +
    rect(0, 150, w, 52, "#7B4526") + rect(0, 150, w, 5, "#B06A3A") + line("M0 162Q200 158 616 163M0 170H616", "#643519", 1.6) + rect(0, 176, w, 26, GROUND) +
    path("M200 150H290V156H190ZM330 150H420V156H320Z", "#FFC24A", 'opacity=".5"') + battery() +
    line("M181 129Q200 128 206 138T232 142", FLARE, 4) + line("M262 142H352", FLARE, 4) +
    line("M382 142Q430 140 432 154Q432 168 400 168L120 168Q88 168 88 148Q88 129 108 129", "#4FB3BF", 4) +
    rect(228, 132, 38, 18, "#E9DCC3", 3) + rect(348, 132, 38, 18, "#E9DCC3", 3) + bulb(247, 118) + bulb(367, 118),
  );
};

/* ---- Parts the scene places ---- */

const holder = (): string =>
  ell(0, 0, 38, 7, "#3A1D10", 'opacity=".45"') + rect(-34, -20, 68, 20, "#CDBB9A", 4) + rect(-34, -20, 68, 14, "#F1E6CF", 4) +
  [-26, 26].map((x) => circ(x, -13, 4.2, "#D9A441") + line(`M${x - 2.4} -15L${x + 2.4} -11`, "#7A4E12", 1.6)).join("") +
  rect(-14, -40, 28, 22, "#8C97AD", 3) + rect(-14, -40, 9, 22, "#C9D2DE", 3) + line("M-14 -34H14M-14 -28.5H14M-14 -23H14", "#5C6785", 2.2);
const GLASS = "M-13 -40Q-14 -52 -25 -63A34 34 0 1 1 25 -63Q14 -52 13 -40Z";
const shine = path("M-21 -101Q-28 -90 -25 -76Q-20 -78 -19 -84Q-18 -94 -12 -100Q-16 -106 -21 -101Z", "#FFFFFF", 'opacity=".75"');
const GLOW = { off: ["#5E72AC", "#4A5C97"], dim: ["#E39A45", "#BF6E2B"], on: ["#FFE08A", "#FFC24A"] } as const;
/** A bulb in its holder, 124 tall and standing on y = 0: dark, glowing faintly, or shining. */
export const lamp = (state: keyof typeof GLOW): string =>
  holder() + path(GLASS, GLOW[state][0]) + path("M13 -40Q14 -52 25 -63A34 34 0 0 0 9 -119Q34 -84 2 -40Z", GLOW[state][1]) + shine;
/** The battery lying down, 118 long around x = 0 and standing on y = 0, with its + end on the right. */
export const cell = (): string =>
  ell(0, 0, 66, 7, "#3A1D10", 'opacity=".45"') + rect(52, -36, 9, 20, "#C9D2DE", 2) + rect(52, -36, 9, 7, "#FFFFFF", 2) + rect(-60, -38, 6, 24, "#8C97AD", 1) +
  rect(-55, -52, 108, 52, "#2B3440", 7) + path("M53 -45V-7Q53 0 46 0H24V-52H46Q53 -52 53 -45Z", FLARE) + path("M53 -12V-7Q53 0 46 0H24V-12Z", FLARE_D) + rect(24, -49, 27, 7, FLARE_L, 3) +
  rect(-51, -49, 75, 7, "#5A6878", 3) + rect(-55, -12, 79, 12, "#1D242D", 6) + line("M38.5 -33V-19M31.5 -26H45.5", "#FFFFFF", 4) + line("M-46 -26H-36", "#FFFFFF", 4);

/* ---- Behind the experiment ---- */

/** The back edge of the bench. */
const BENCH = 330;

/** The window, 250 by 220, onto roofs under the moon. */
const bigWindow = (): string => {
  const roofs = path("M0 190V142L34 118L68 142V128H92V104L128 84L164 104V136H186V120H202V136H230V190Z", "#101C46") + path("M0 190V164H60V150H112V168H168V156H230V190Z", "#0B1433") +
    [[104, 116], [122, 116], [104, 132], [26, 146], [138, 132], [196, 146], [80, 160], [184, 168]].map(([x, y]) => rect(x, y, 9, 10, "#FFC24A")).join("");
  const pane = sky(230, 190, [[0, "#0B1433"], [1, "#2C3F80"]]) + stars(230, 110, 34, 12) + halo(176, 46, 22, "#F3EFD6", 3, 0.09) + circ(176, 46, 22, "#F3EFD6") + circ(168, 40, 5, "#DDD6B4") + circ(183, 53, 3.5, "#DDD6B4") + roofs;
  return rect(-12, -12, 274, 234, "#16224F", 5) + rect(0, 0, 250, 210, "#5A6BA8", 3) + `<svg x="10" y="10" width="230" height="190" viewBox="0 0 230 190">${pane}</svg>` +
    rect(120, 10, 10, 190, "#5A6BA8") + rect(10, 100, 230, 8, "#5A6BA8") + rect(120, 10, 3, 190, "#7C8CC6") + rect(-20, 210, 290, 13, "#5A6BA8", 3) + rect(-20, 218, 290, 6, "#3A4A86", 2) +
    at(36, 210, path("M-16 -26H16L12 0H-12Z", "#8A4C7E") + rect(-19, -32, 38, 8, "#A5609A", 2) + path("M0 -32Q-26 -40 -26 -62Q-6 -56 0 -32Q-6 -66 8 -82Q18 -60 2 -32Q10 -54 28 -56Q28 -36 0 -32Z", "#2F7C86"));
};
/** Two shelves of parts, 330 wide, hung from y = 0. */
const shelves = (): string => {
  const drawer = (x: number, color: string) => rect(x, -52, 46, 52, "#3A4A86", 3) + [0, 1].map((i) => rect(x + 4, -48 + i * 24, 38, 20, color, 2) + rect(x + 16, -40 + i * 24, 14, 5, "#1D2C5E", 2)).join("");
  const jar = (x: number, color: string) => rect(x, -40, 30, 40, "#A9BBEA", 5, 'opacity=".55"') + rect(x + 3, -22, 24, 20, color, 3) + rect(x - 2, -47, 34, 9, "#D9A441", 2);
  const board = (y: number) => rect(0, y, 330, 9, "#7B8AC4", 2) + rect(0, y + 6, 330, 6, "#3A4A86", 2);
  const radio = rect(0, -58, 92, 58, "#2F7C86", 7) + rect(0, -58, 92, 9, "#52A3AC", 5) + circ(26, -26, 17, "#1D4F5A") + circ(26, -26, 11, "#3A8A95") + rect(50, -40, 34, 12, "#FFE9BC", 2) + circ(58, -14, 5, "#D9A441") + circ(76, -14, 5, "#D9A441") + line("M78 -58L98 -96", "#A9BBEA", 3);
  return at(0, 0, board(0) + drawer(14, "#C0643B") + drawer(66, "#D9A441") + drawer(118, "#52A3AC") + jar(182, "#C0643B") + jar(222, "#8FD0DE") + rect(272, -62, 15, 62, "#8A4C7E", 1) + rect(288, -54, 18, 54, "#3B5AA8", 1) + rect(288, -46, 18, 5, "#A9BBEA")) +
    at(0, 112, board(0) + at(18, 0, radio) + rect(140, -28, 84, 28, "#D9A441", 3) + rect(140, -28, 84, 9, "#F1C468", 3) + rect(172, -16, 20, 7, "#7A4E12", 2) + jar(244, "#D9A441") + path("M290 0V-30Q290 -40 302 -40Q314 -40 314 -30V0Z", "#8A4C7E"));
};
/** A plan of the circuit pinned to the wall. */
const plan = (): string =>
  rect(0, 0, 170, 116, "#2E4585", 2) + rect(6, 6, 158, 104, "none", 0, 'stroke="#6F86CB" stroke-width="1.5"') +
  line("M30 58V28H62M108 28H140V88H30V70M22 58H38M26 70H34", "#A9BBEA", 2.6) + circ(74, 28, 11, "none", 'stroke="#A9BBEA" stroke-width="2.6"') + circ(97, 28, 11, "none", 'stroke="#A9BBEA" stroke-width="2.6"') +
  line("M66 20L82 36M82 20L66 36M89 20L105 36M105 20L89 36", "#A9BBEA", 2) + circ(85, 2, 4, "#C0643B");
/** Tools on a rail, 190 wide. */
const rail = (): string =>
  rect(0, 0, 190, 8, "#5A6BA8", 3) + [22, 62, 98, 134, 170].map((x) => line(`M${x} 4V14`, "#7B8AC4", 3)).join("") +
  rect(15, 14, 14, 34, "#C0643B", 6) + rect(19.5, 48, 5, 34, "#7B8AC4") + rect(55, 14, 14, 28, "#D9A441", 6) + rect(59.5, 42, 5, 26, "#7B8AC4") +
  line("M94 40Q82 58 88 78M102 40Q114 58 108 78", "#C0643B", 7) + path("M91 40L93 16Q98 11 103 16L105 40Q98 46 91 40Z", "#8C97AD") +
  circ(134, 33, 17, "none", 'stroke="#2F7C86" stroke-width="9"') + path("M163 14H177L180 74Q170 82 160 74Z", "#3A4A86") + path("M166 66H174L170 90Z", "#7B8AC4");
/** A meter with its leads, 90 wide. */
const meter = (): string =>
  line("M30 0Q20 22 60 24T130 12", "#C0392B", 4) + line("M60 0Q60 34 100 36T160 26", "#1B2540", 4) + rect(0, -112, 92, 112, "#D9A441", 9) + rect(0, -112, 14, 112, "#F1C468", 9) + rect(10, -102, 72, 34, "#1D3B36", 3) +
  line("M56 -92V-78M66 -92V-78M20 -85H44", "#8FE3B0", 3.4) + circ(46, -38, 21, "#2B3440") + line("M46 -38L58 -51", "#FFFFFF", 4) + circ(24, -9, 4.5, "#C0392B") + circ(66, -9, 4.5, "#1B2540");
const iron = (): string =>
  path("M-40 0L-30 -34H34L44 0Z", "#3A4A86") + rect(-22, -46, 46, 14, "#8C97AD", 3) + line("M2 -44L62 -104", "#2F7C86", 14) + line("M-4 -38L10 -52", "#C9D2DE", 7) + line("M66 -108Q96 -140 130 -96T176 -20", "#1B2540", 5) + line("M-34 -6H38", "#5A6BA8", 3);
const spool = (color: string, dark: string): string =>
  ell(0, -2, 34, 9, "#8A5628") + rect(-24, -44, 48, 42, color) + line("M-24 -36H24M-24 -28H24M-24 -20H24M-24 -12H24", dark, 2.4) + ell(0, -46, 34, 9, "#C98A4B") + ell(0, -46, 9, 3, "#643519");
const mug = (): string => circ(26, -24, 13, "none", 'stroke="#C9D2DE" stroke-width="6"') + rect(-24, -50, 50, 50, "#E8EDF8", 6) + path("M12 -50H20Q26 -50 26 -44V-6Q26 0 20 0H10Z", "#B7C2DE") + rect(-24, -34, 50, 10, "#2F7C86");

export const scenery: WorldArt["scenery"] = {
  base: () => {
    const { w, h } = SCENERY;
    const boards = [250, 430, 610, 890, 1070, 1250].map((x) => rect(x, 0, 2.5, BENCH, "#1A2755", 0, 'opacity=".7"')).join("");
    const seams = [-900, -620, -360, -120, 120, 360, 620, 900].map((x) => line(`M${750 + x * 0.78} ${BENCH + 8}L${750 + x * 1.16} ${h}`, "#643519", 2.4)).join("");
    const bench =
      rect(0, BENCH, w, h - BENCH, "#7B4526") + path(`M430 ${BENCH}H1070L1250 ${h}H250Z`, "#8D522D") + path(`M560 ${BENCH}H940L1030 ${h}H470Z`, "#9A5C33") + seams +
      line("M60 372H190M1290 392H1430M210 470H280M1330 486H1460M20 446H120", "#643519", 2) + rect(0, BENCH, w, 9, "#5A2F18") + rect(0, BENCH + 7, w, 3, "#B06A3A");
    const shade = (x: number, y: number, r: number) => ell(x, y, r, r * 0.13, "#4A2614", 'opacity=".6"');
    return svg(w, h,
      rect(0, 0, w, h, "#1D2C5E") + path(`M430 0H1070L1210 ${BENCH}H290Z`, "#223467") + path(`M570 0H930L1010 ${BENCH}H490Z`, "#26396F") + boards +
      at(66, 186, bigWindow(), 0.61) + at(300, 206, rail(), 0.9) + at(1130, 226, shelves(), 0.98) + at(800, 214, plan(), 0.86) + bench +
      shade(122, 420, 54) + at(122, 420, spool("#4FB3BF", "#2F7C86")) + shade(56, 392, 42) + at(56, 392, spool("#C0643B", "#8A3C22"), 0.82) + shade(150, 490, 44) + at(146, 490, mug(), 0.95) +
      shade(1310, 432, 60) + at(1310, 432, iron(), 0.95) + shade(1420, 486, 62) + at(1376, 486, meter(), 0.95),
    );
  },
};

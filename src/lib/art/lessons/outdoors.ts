/** Lesson pictures set under an open sky. See frame.ts for how they are cropped. */
import { crate } from "@/lib/worlds/incline";
import { car } from "@/lib/worlds/motion";
import {
  at, ball, circ, cloud, ell, FLARE, FLARE_D, FLARE_L, halo, hills, line, P, path, peak, PEOPLE, person, pines, pinesOnHill,
  r1, rect, rng, spread, stars, sun, type XY,
} from "../kit";
import { canvas, H, W } from "./frame";

const range = (points: number[][], base: number, lit: string, shade: string, light: -1 | 1, snow: string | null = null, snowShade = "") =>
  points.map(([x, h, w, seed]) => peak(x, base, h, w, seed, lit, shade, light, snow, snowShade)).join("");

/** A camp kettle: what boils off spreads out as it rises. */
export const heat = (): string => {
  const r = rng(12);
  // Molecules leave the spout packed together and drift apart.
  const steam = Array.from({ length: 34 }, (_, i) => {
    const t = i / 33;
    const x = 552 + Math.sin(t * 5) * 46 + (r() - 0.5) * (20 + t * 230) + t * 40;
    const y = 548 - t * 275 + (r() - 0.5) * 26;
    return i === 21 ? ball(x, y, 13) : circ(x, y, 5 + r() * 5, "#FFE9D6", `opacity="${r1(0.95 - t * 0.55)}"`);
  }).join("");
  const flame = (x: number, s: number, color: string) => at(x, 806, path("M0 0C-52 -8 -58 -56 -30 -92C-28 -70 -18 -62 -10 -60C-22 -104 2 -138 20 -158C18 -122 58 -98 54 -48C52 -14 30 0 0 0Z", color), s);
  const kettle =
    line("M388 560Q388 480 450 480Q512 480 512 560", "#1B0C20", 9) +
    path("M360 580Q356 556 384 550H516Q544 556 540 580L556 676Q556 700 530 700H370Q344 700 344 676Z", "#5E7F8C") +
    path("M470 550H516Q544 556 540 580L556 676Q556 700 530 700H470Q500 640 470 550Z", "#3B5A69") + rect(376, 540, 148, 14, "#86A6AE", 7) + circ(450, 534, 9, "#86A6AE") +
    path("M536 604L580 552L568 540L606 540L600 566L590 560L552 640Z", "#5E7F8C") + rect(372, 572, 58, 10, "#A9C6CC", 5);
  return canvas(
    [[0, "#3A1744"], [0.34, "#6E2450"], [0.62, "#C2504C"], [0.8, "#F6A55F"]], stars(W, 330, 70, 5, "#FFE9D6", (x, y) => y < 230 && x < 640) +
    circ(748, 176, 34, "#FFE3C2") + circ(734, 166, 31, "#4A1A47") +
    range([[90, 220, 400, 4], [330, 150, 340, 9], [840, 260, 460, 6]], 740, "#8A3357", "#6A2750", -1) + hills(W, 706, 16, 8, H, "#54204A") +
    pinesOnHill([...spread(10, 270, 14, 4), ...spread(670, 890, 12, 7)], [W, 706, 16, 8], 44, 96, 3, "#431A42", 6) +
    hills(W, 786, 8, 5, H, "#371438", 2) + halo(450, 740, 90, "#FF9A4A", 3, 0.12) +
    line("M300 812L452 392L606 812", "#1B0C20", 12) + line("M452 400V484", "#1B0C20", 5) + steam +
    flame(404, 0.8, "#D9461A") + flame(500, 0.78, "#D9461A") + flame(450, 1.02, FLARE) + flame(446, 0.6, "#FFC24A") + flame(452, 0.3, "#FFF1C2") + kettle +
    line("M366 822L536 796M360 798L540 824", "#5B2A1E", 20) + circ(362, 798, 10, "#C98A62") + circ(538, 797, 10, "#C98A62") +
    person(232, 826, 2.35, { ...PEOPLE.sam, pose: "point" }) + person(690, 828, -2.25, PEOPLE.mia) +
    path(`M0 826Q220 806 450 822T900 822V${H}H0Z`, "#2A1030"),
  );
};

/** The record car crossing the salt flat, one marker for every second. */
export const motion = (): string => canvas(
  [[0, "#43377F"], [0.3, "#8E5BA6"], [0.54, "#F0918E"], [0.68, "#FFCB98"]], sun(620, 520, 74, "#FFF3D6", 3) +
  cloud(730, 186, 0.8, "#8C6DB4", "#7558A2") + cloud(170, 372, 0.7, "#E3A0B0", "#C78099") + cloud(820, 340, 0.5, "#E3A0B0", "#C78099") +
  range([[60, 190, 400, 3], [270, 130, 340, 9], [800, 230, 460, 14]], 626, "#A566A0", "#7C4A90", 1) + hills(W, 612, 7, 4, 640, "#6B4188", 2) +
  rect(0, 620, W, 170, "#F6C6B4") + rect(0, 620, W, 8, "#FFE0C4") +
  line("M0 652L120 642L240 660L390 644L560 662L700 646L900 658M240 660L196 706L300 742M560 662L622 706L560 752M196 706L30 716M622 706L800 700L900 716M300 742L560 752L700 764M300 742L190 782", "#DB9C9E", 3) +
  rect(0, 772, W, 128, "#3B2A66") + rect(0, 772, W, 6, "#8A5FA0") + [60, 118, 206, 324].map((x) => ell(x, 838, 13, 5, "#FFE7C2")).join("") +
  line("M300 730H372M262 752H356M326 774H384", "#FFE7C2", 5, 'opacity=".8"') + ell(560, 828, 168, 9, "#22163F") + at(402, 734, car(), 2.35),
);

/** A crate let go at the top of a snow slope. */
export const slopes = (): string => {
  const slope = (x: number) => 520 + (x - 200) * 0.42;
  const cabin = at(706, 236, line("M0 -34V-14", "#17324F", 4) + rect(-30, -14, 60, 42, "#F4C14B", 9) + rect(-22, -6, 44, 17, "#1E4C86", 4) + rect(-30, 14, 60, 5, "#D9982E"));
  return canvas(
    [[0, "#1E4C86"], [0.4, "#4E93C6"], [0.72, "#CFE9F2"]], line("M900 120L520 330", "#17324F", 3, 'opacity=".8"') + cabin +
    cloud(150, 330, 0.8, "#B9DDEE", "#8FC1DC") + cloud(560, 392, 0.55, "#D6ECF4", "#A9D2E6") +
    range([[170, 330, 520, 5], [520, 220, 420, 9], [820, 380, 560, 14]], 760, "#5F8FBF", "#3D6A9F", 1, "#FFFFFF", "#CFE2F0") +
    pines(spread(420, 890, 24, 5), (x) => 700 - Math.abs(x - 600) * 0.02, 50, 96, 9, "#2F6A84") +
    path(`M0 436Q110 470 200 520L880 806V${H}H0Z`, "#F4FBFF") + path(`M0 470Q110 510 200 566L820 826L900 836V${H}H0Z`, "#D3E7F4") +
    path(`M0 640Q240 690 420 770T900 850V${H}H0Z`, "#A9CDE6") + path(`M0 762Q260 780 460 830T900 872V${H}H0Z`, "#143A66") +
    line(`M236 ${slope(236)}L404 ${slope(404)}`, "#A9CDE6", 6) + line(`M214 ${slope(214) + 14}L372 ${slope(372) + 14}`, "#BFDCEE", 4) +
    at(470, slope(470), crate(), 1.75, 23) + line("M330 470H378M300 496H362M322 524H372", "#FFFFFF", 5, 'opacity=".9"') +
    pines([44, 104, 160], (x) => 474 + x * 0.36, 110, 168, 4, "#1D4D63") + pines([640, 742, 838], () => 866, 90, 150, 6, "#10304F"),
  );
};

/** One orange arc, drawn over and over by somebody on a swing. */
export const swing = (): string => {
  const top: XY = [470, 356];
  const length = 356;
  const on = (deg: number): XY => [top[0] + Math.sin((deg * Math.PI) / 180) * length, top[1] + Math.cos((deg * Math.PI) / 180) * length];
  const [x, y] = on(34);
  const [a, b] = [on(-36), on(36)];
  return canvas(
    [[0, "#FBD48A"], [0.4, "#FFE9BD"], [0.72, "#FFF6DF"]], sun(230, 520, 62, "#FF9E6B", 3, 0.13) +
    cloud(740, 196, 0.95, "#FFF3D6", "#F3C97E") + cloud(108, 330, 0.7, "#FFFFFF", "#F6DDA6") +
    range([[120, 190, 460, 5], [700, 230, 520, 11]], 720, "#9CCBA4", "#74B08F", -1) + hills(W, 676, 18, 6, H, "#5FA98A") +
    pinesOnHill([...spread(0, 210, 11, 5), ...spread(690, 900, 12, 3)], [W, 676, 18, 6], 40, 84, 7, "#3F8C74", 6) +
    hills(W, 762, 10, 12, H, "#2F7763", 2) +
    // The oak and its long branch.
    path("M96 846Q142 700 122 520L96 390L150 366L182 440Q206 350 330 332L560 326L566 346L340 366Q232 384 214 520Q198 700 238 846Z", "#6B4226") +
    path("M170 846Q196 690 186 520Q196 400 330 366L340 366Q232 384 214 520Q198 700 238 846Z", "#4F2E19") +
    [[60, 352, 90], [168, 330, 96], [288, 336, 78], [120, 410, 70], [390, 330, 54], [14, 412, 66]].map(([cx, cy, r]) => circ(cx, cy, r, "#3F8C74")).join("") +
    [[40, 332, 56], [150, 302, 64], [276, 312, 50], [388, 316, 32]].map(([cx, cy, r]) => circ(cx, cy, r, "#62B08E")).join("") +
    line(`M${r1(a[0])} ${r1(a[1])}A${length} ${length} 0 0 0 ${r1(b[0])} ${r1(b[1])}`, "#3A230C", 4, 'stroke-dasharray="1 13" opacity=".75"') +
    [-30, -12, 6].map((deg, i) => circ(...on(deg), 9 + i * 2, FLARE, `opacity="${r1(0.2 + i * 0.16)}"`)).join("") +
    line(`M${top[0]} ${top[1] - 20}L${r1(x)} ${r1(y)}`, "#3A230C", 4) +
    at(x, y, rect(-34, -2, 68, 9, FLARE, 4) +
      path("M-10 -4L-14 -58Q-12 -74 4 -74Q20 -74 20 -58L16 -4Z", "#D9563A") + line("M14 -58L2 -96", "#D9563A", 10) + circ(1, -99, 5, "#8D5637") +
      line("M8 -8L52 0L64 36", "#17394A", 13) + rect(56, 32, 22, 9, "#0D2329", 4) + circ(6, -90, 14, "#8D5637") + path("M-9 -88Q-12 -108 6 -108Q24 -106 20 -94Q6 -98 -2 -82Z", "#1D1512"), 1, -30) +
    path(`M0 838Q220 818 450 836T900 832V${H}H0Z`, "#173F3C") + person(720, 850, -2.2, { ...PEOPLE.mia, pose: "tablet" }),
  );
};

/** A balloon where the blue of the day meets the red of the evening. */
export const skies = (): string => {
  const balloon =
    path("M-92 -20Q-92 -128 0 -128Q92 -128 92 -20Q92 40 22 104H-22Q-92 40 -92 -20Z", FLARE) + path("M30 -122Q92 -104 92 -20Q92 40 22 104H8Q54 20 30 -122Z", FLARE_D) +
    path("M-30 -122Q-60 20 -10 104H10Q60 20 30 -122Q0 -134 -30 -122Z", "#FFE7C2") + path("M8 -128Q24 -128 30 -122Q60 20 10 104H4Q34 0 8 -128Z", "#F2C48B") +
    line("M-20 104L-14 140M20 104L14 140", "#3A230C", 3) + rect(-18, 138, 36, 28, "#8A5628", 5) + rect(-20, 136, 40, 7, "#B4783B", 3);
  return canvas(
    [[0, "#1D5A9A"], [0.16, "#2465A3"], [0.38, "#4C9CCB"], [0.55, "#BFE0D6"], [0.68, "#FFD9A0"], [0.78, "#FF9E6B"]], sun(236, 640, 58, "#FFF3D6", 3) +
    cloud(730, 190, 0.8, "#7DB9DD", "#5B9FCB") + cloud(180, 366, 1, "#D8EEF2", "#A9D3E0") + cloud(800, 432, 0.7, "#F4F3E2", "#CFE0CE") + cloud(96, 520, 0.6, "#FFE3BE", "#F2BE93") +
    range([[90, 160, 380, 4], [400, 190, 460, 8], [770, 270, 520, 2]], 776, "#8C7FAE", "#6B6399", -1, "#FFE9D0", "#CDB2BE") +
    hills(W, 742, 16, 9, H, "#4E8F88") + pinesOnHill(spread(0, 900, 40, 6), [W, 742, 16, 9], 26, 58, 4, "#397670", 5) +
    path("M0 806Q240 780 520 800T900 788V900H0Z", "#F2B98C") + line("M120 816H330M210 830H400M560 812H720M600 828H680", "#FFE7C2", 4) +
    path(`M0 846Q220 824 470 842T900 834V${H}H0Z`, "#153B57") + pines([30, 82, 760, 814, 872], () => 852, 70, 130, 8, "#153B57") + at(520, 480, balloon, 1.12) + at(300, 420, balloon, 0.3),
  );
};

/** A river that is slow above the fall and fast below it. */
export const water = (): string => {
  const r = rng(31);
  const falls = Array.from({ length: 15 }, (_, i) => line(`M${382 + i * 13} ${r1(452 + r() * 30)}V${r1(690 + r() * 30)}`, i % 3 ? "#D5FAF6" : "#FFFFFF", r1(3 + r() * 5), `opacity="${r1(0.5 + r() * 0.5)}"`)).join("");
  const foam = spread(368, 584, 15, 4).map((x, i) => circ(x, 738 + (i % 3) * 5, 13 + r() * 13, i % 2 ? "#FFFFFF" : "#D5FAF6")).join("");
  return canvas(
    [[0, "#0F6478"], [0.2, "#187485"], [0.34, "#3AACAE"], [0.5, "#A9E6D4"]], sun(690, 300, 44, "#FFF3D6", 3) + cloud(150, 330, 0.7, "#8FD8CF", "#63BDBB") +
    range([[200, 170, 420, 6], [560, 130, 380, 3], [820, 190, 400, 12]], 470, "#63B7A2", "#459A8D", 1) + hills(W, 432, 10, 5, 520, "#2F8574") +
    pinesOnHill([...spread(0, 350, 18, 7), ...spread(600, 900, 16, 2)], [W, 432, 10, 5], 40, 92, 5, "#1F6B62", 6) +
    path("M352 440H604L596 470H364Z", "#5FD3DA") + rect(364, 452, 228, 300, "#3FB8C4") + falls +
    // Cliffs on both sides.
    path("M0 446L300 440L364 452L356 520L378 566L352 640L370 752H0Z", "#7A5A4A") + path("M300 440L364 452L356 520L378 566L352 640L370 752H300L322 640L296 560Z", "#5A3F38") +
    path("M0 446L300 440L364 452L340 470L210 464L120 480L0 470Z", "#3F9C74") + line("M40 540L180 530L240 560M20 640L150 650M210 620L286 610", "#5A3F38", 6) +
    path("M900 440L640 438L592 452L604 530L580 590L606 660L590 752H900Z", "#8A6A55") + path("M640 438L592 452L604 530L580 590L606 660L590 752H640L650 640L630 560Z", "#5A3F38") +
    path("M900 440L640 438L592 452L616 470L760 462L900 474Z", "#4DAE80") + line("M700 550L820 540M740 640L880 652", "#5A3F38", 6) +
    rect(0, 744, W, 156, "#17959C") + path("M250 752Q470 716 700 752L820 900H150Z", "#2FB0B4") + foam +
    line("M60 790H200M30 826H150M690 786H850M720 828H880M250 800Q330 788 400 802M520 796Q600 784 660 800M200 850H330", "#8FE3D6", 5) +
    // A paper boat, turned by the current.
    at(590, 842, path("M-74 -18H74L46 22H-46Z", FLARE) + path("M0 -18H74L46 22H10Z", FLARE_D) + path("M-40 -18L0 -84L40 -18Z", "#FFF1E0") + path("M0 -84L40 -18H6Z", "#F2C48B"), 1, 5) +
    line("M430 852Q470 836 500 850M470 872Q520 858 556 872", "#FFFFFF", 5) + path(`M0 884Q240 866 480 880T900 876V${H}H0Z`, "#083F49"),
  );
};

/** An engine on a stone viaduct: heat in, work out. */
export const engine = (): string => {
  const deck = 640;
  const arch = (x: number) => path(`M${x} 900V760A56 56 0 0 1 ${x + 112} 760V900Z`, "#D98E3F");
  const wheel = (x: number, y: number, r: number) => {
    const spokes = [0, 45, 90, 135].map((a) => {
      const [c, s] = [Math.cos((a * Math.PI) / 180) * r * 0.7, Math.sin((a * Math.PI) / 180) * r * 0.7];
      return `M${r1(x - c)} ${r1(y - s)}L${r1(x + c)} ${r1(y + s)}`;
    });
    return circ(x, y, r, "#1E1512") + circ(x, y, r * 0.78, FLARE_D) + circ(x, y, r * 0.6, "#1E1512") + line(spokes.join(""), FLARE_D, 4) + circ(x, y, r * 0.2, "#F4C14B");
  };
  const locomotive =
    rect(-8, 48, 330, 20, "#1E1512", 4) + rect(76, -26, 218, 80, "#23414A", 34) + rect(76, -26, 218, 26, "#3F6974", 13) + [128, 184, 240].map((x) => rect(x, -26, 9, 80, "#D9A441")).join("") +
    circ(296, 14, 40, "#16303A") + circ(300, 14, 24, "#3F6974") + path("M236 -26L230 -86H222L218 -100H284L280 -86H272L268 -26Z", "#16303A") + rect(216, -104, 70, 12, "#D9A441", 4) +
    path("M150 -26Q150 -58 172 -58Q194 -58 194 -26Z", "#D9A441") +
    path("M-8 54V-70H88V54Z", FLARE) + path("M56 54V-70H88V54Z", FLARE_D) + rect(-22, -84, 124, 18, "#1E1512", 7) + rect(8, -50, 40, 40, "#FFE7C2", 5) + rect(8, -50, 40, 10, "#F2C48B", 3) +
    path("M322 68L362 92H300Z", "#D9461A") + [26, 104, 182].map((x) => wheel(x, 74, 34)).join("") + [252, 300].map((x) => wheel(x, 86, 21)).join("") + line("M26 86H200L270 66", "#C9D2DE", 9);
  const steam = [[498, 446, 30], [456, 408, 42], [396, 380, 52], [320, 366, 58], [236, 372, 60], [150, 392, 54], [72, 420, 46]];
  return canvas(
    [[0, "#F9D98A"], [0.42, "#FFE9B8"], [0.7, "#FFD08A"]], sun(676, 250, 54, "#FFFAE6", 3, 0.3) + cloud(820, 400, 0.7, "#FFF6DC", "#F6CF86") +
    range([[120, 250, 460, 3], [420, 190, 420, 7], [780, 300, 520, 10]], 780, "#E8A95A", "#CE8A43", 1, "#FFF6DC", "#F5D9A0") +
    hills(W, 730, 18, 4, H, "#B5742F") + pinesOnHill(spread(0, 900, 34, 9), [W, 730, 18, 4], 40, 80, 3, "#8F5722", 6) +
    path(`M0 ${deck}H900V900H0Z`, "#A8662B") + [18, 172, 326, 480, 634, 788].map(arch).join("") + rect(0, deck, W, 22, "#C98A4B") + rect(0, deck + 22, W, 8, "#7B4526") +
    path("M0 830Q120 812 240 836T520 838T900 822V900H0Z", "#6B3D17") + path("M0 870Q240 850 480 868T900 862V900H0Z", "#46260F") +
    steam.map(([x, y, r]) => circ(x, y + 10, r, "#F0D3A0")).join("") + steam.map(([x, y, r]) => circ(x, y, r, "#FFFFFF")).join("") + rect(0, deck - 7, W, 7, "#46260F") + at(256, deck - 114, locomotive),
  );
};

/** Franklin's kite, under a cloud that is about to let go. */
export const storm = (): string => {
  const r = rng(8);
  const rain = Array.from({ length: 70 }, () => `M${r1(r() * 940)} ${r1(430 + r() * 400)}l-9 26`).join("");
  const bolt: XY[] = [[640, 380], [572, 520], [628, 512], [560, 640], [612, 634], [540, 800], [704, 590], [644, 598], [708, 470], [654, 480], [712, 380]];
  const core: XY[] = [[668, 380], [604, 506], [660, 500], [588, 700], [676, 566], [628, 572], [690, 452], [632, 460], [690, 380]];
  return canvas(
    [[0, "#26304F"], [0.4, "#3E5277"], [0.72, "#7F95A8"], [0.86, "#C8C9B4"]], halo(640, 560, 120, "#FFF3B0", 3, 0.07) +
    cloud(700, 220, 1.5, "#3A4768", "#2C3756") + cloud(170, 372, 2.1, "#53668A", "#3F5074") + cloud(760, 392, 2.7, "#5E7296", "#45587D") + cloud(452, 366, 1.9, "#6D82A3", "#4E6288") +
    line(rain, "#BFD2E0", 2.5, 'opacity=".55"') + range([[110, 150, 400, 6], [820, 190, 460, 4]], 806, "#4A6480", "#38506E", 1) + hills(W, 784, 14, 7, H, "#2F4560") +
    path(P(bolt), "#FFE07A") + path(P(core), "#FFFBE0") +
    pinesOnHill([...spread(300, 520, 9, 5), ...spread(760, 900, 8, 2)], [W, 784, 14, 7], 36, 76, 4, "#22354F", 6) +
    line("M214 716Q330 640 352 520", "#EAF3EC", 3) + line("M352 520Q330 566 356 590T342 660", "#F4C14B", 5) + path("M342 566l22 10l-18 14ZM346 612l22 10l-18 14Z", FLARE_L) +
    at(372, 456, path("M0 -86L58 0L0 92L-58 0Z", FLARE) + path("M0 -86L58 0L0 92Z", FLARE_D) + line("M0 -86V92M-58 0H58", "#FFE7C2", 4), 1, 18) +
    path(`M0 806Q200 782 420 812T900 822V${H}H0Z`, "#161F38") +
    at(690, 834, rect(-52, -70, 104, 74, "#0D1428") + path("M-66 -66L0 -118L66 -66Z", "#0D1428") + rect(-24, -48, 22, 26, "#FFC24A", 2) + rect(10, -48, 22, 26, "#FFC24A", 2) + line("M0 -118V-160", "#C9D2DE", 4)) +
    person(196, 812, 2.2, { ...PEOPLE.sam, pose: "point" }),
  );
};

/** Pylons striding down a valley to a town that has its lights on. */
export const power = (): string => {
  const pylon = (x: number, y: number, s: number, color: string) => at(x, y,
    line("M-46 0L-12 -250L0 -300L12 -250L46 0M-40 -44L30 -118M40 -44L-30 -118M-29 -124L22 -186M29 -124L-22 -186M-74 -250H74M-56 -196H56M-74 -250L-12 -270M74 -250L12 -270M-56 -196L-16 -216M56 -196L16 -216", color, 7), s);
  const sag = (x1: number, y1: number, x2: number, y2: number, drop: number) => `M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + drop} ${x2} ${y2}`;
  const r = rng(17);
  const town = spread(556, 884, 13, 3, 0.5).map((x, i) => {
    const [h, w] = [40 + r() * 74, 22 + r() * 12];
    const lit = Array.from({ length: Math.floor(h / 17) }, (_, k) => [0.24, 0.62].map((f) => (r() > 0.3 ? rect(x + w * f, 712 - h + 9 + k * 16, 5, 7, "#FFC24A") : "")).join("")).join("");
    return rect(x, 712 - h, w, h + 30, i % 2 ? "#1A2856" : "#22336B") + lit;
  }).join("");
  return canvas(
    [[0, "#152650"], [0.42, "#2B4B86"], [0.7, "#7C8FC4"], [0.79, "#F0B79A"]], stars(W, 420, 110, 9, "#FFF4DA", (x, y) => y < 240 && x < 600) +
    circ(742, 190, 40, "#FFF3D6") + circ(758, 178, 9, "#EAD9B0") + circ(730, 204, 6, "#EAD9B0") +
    range([[130, 260, 480, 7], [430, 170, 400, 3], [760, 240, 520, 12]], 720, "#5670B0", "#3E5593", 1, "#DCE6FA", "#A9BAE2") + hills(W, 700, 14, 3, H, "#2A3F7C") +
    halo(720, 690, 90, "#FFC24A", 3, 0.09) + town + pinesOnHill(spread(330, 560, 14, 5), [W, 700, 14, 3], 30, 60, 6, "#1F3069", 6) +
    path("M0 750Q300 708 560 740T900 746V900H0Z", "#1A2A5C") +
    line(sag(336, 506, 441, 617, 26) + sag(313, 573, 450, 644, 24) + sag(152, 506, 441, 617, 60) + sag(-10, 410, 152, 506, 40) + sag(-10, 500, 175, 573, 40), "#0B1433", 3.5) +
    line(sag(515, 617, 640, 664, 14) + sag(506, 644, 640, 680, 12), "#0B1433", 2.5) + pylon(478, 742, 0.5, "#0B1433") + pylon(244, 816, 1.24, "#0B1433") +
    // The energy travels along the wire.
    halo(388, 575, 11, FLARE, 3, 0.2) + ball(388, 575, 14) + halo(71, 478, 8, FLARE, 3, 0.2) + ball(71, 478, 11) + ball(578, 648, 7) +
    path(`M0 818Q260 786 520 820T900 812V${H}H0Z`, "#101A3D") + pines([30, 86, 640, 700, 836, 884], () => 826, 56, 110, 3, "#101A3D"),
  );
};

/** A mast sending rings of waves over the hills. */
export const radio = (): string => {
  const [x, y] = [470, 452];
  const rings = [70, 129, 188, 247].map((r, i) => circ(x, y, r, "none", `stroke="${i % 2 ? "#FFE3B0" : "#FFFFFF"}" stroke-width="5" opacity="${r1(0.85 - i * 0.15)}"`)).join("");
  const struts = Array.from({ length: 9 }, (_, i) => {
    const [a, b] = [i / 9, (i + 1) / 9];
    const [w, v] = [8 + a * 50, 8 + b * 50];
    const [p, q] = [y + 30 + a * 336, y + 30 + b * 336];
    return `M${r1(x - w)} ${r1(p)}L${r1(x + v)} ${r1(q)}M${r1(x + w)} ${r1(p)}L${r1(x - v)} ${r1(q)}M${r1(x - v)} ${r1(q)}H${r1(x + v)}`;
  }).join("");
  return canvas(
    [[0, "#134A55"], [0.34, "#2C8480"], [0.58, "#A8CFA0"], [0.74, "#FBE0A0"]], stars(W, 300, 60, 4, "#E8FFF2", (px, py) => py < 230 && px < 620) +
    circ(760, 176, 30, "#FFF6D6") + circ(748, 168, 27, "#1B5D65") + circ(x, y, 247, "#FFFFFF", 'opacity=".05"') + circ(x, y, 129, "#FFFFFF", 'opacity=".07"') +
    range([[120, 200, 420, 8], [740, 260, 540, 5]], 790, "#7FBF9B", "#56A08A", 1, "#FFF6D6", "#C6E2B6") + rings + hills(W, 752, 20, 14, H, "#2F8074") +
    pinesOnHill([...spread(0, 300, 16, 8), ...spread(640, 900, 13, 4)], [W, 752, 20, 14], 40, 88, 2, "#23695F", 6) +
    line(`M${x - 8} ${y + 30}L${x - 58} 818M${x + 8} ${y + 30}L${x + 58} 818${struts}`, "#0D3138", 6) + line(`M${x} ${y}V${y + 40}`, "#0D3138", 8) + halo(x, y, 14, FLARE, 3, 0.2) + ball(x, y, 17) +
    path(`M0 822Q230 788 470 804T900 828V${H}H0Z`, "#0D3138") +
    at(706, 832, rect(-56, -58, 112, 62, "#F7E7BC") + path("M-72 -54L0 -104L72 -54Z", "#B2452F") + path("M0 -104L72 -54H0Z", "#8E3524") + rect(-36, -40, 28, 26, "#FFC24A", 2) + rect(12, -42, 26, 46, "#7B4526", 2) +
      line("M30 -80V-128M14 -128H48M20 -114H42", "#0D3138", 5)) +
    person(262, 826, 2.2, { ...PEOPLE.mia, pose: "tablet" }),
  );
};

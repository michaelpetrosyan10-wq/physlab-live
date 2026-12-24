/** Lesson pictures of rooms, caves, space and things too small to see. See frame.ts for how they are cropped. */
import { at, ball, circ, ell, FLARE, FLARE_D, FLARE_L, g, halo, hills, line, P, path, r1, rect, rng, spread, stars, type XY } from "../kit";
import { canvas, H, W } from "./frame";

const rad = (deg: number) => (deg * Math.PI) / 180;
/** `flip` of -1 turns a drawing to face the other way. */
const mirror = (inner: string, flip: 1 | -1): string => g(inner, `transform="scale(${flip} 1)"`);
/** An outline of a circle or ellipse. */
const ring = (x: number, y: number, rx: number, ry: number, color: string, width: number, extra = "") =>
  ell(x, y, rx, ry, "none", `stroke="${color}" stroke-width="${width}" ${extra}`);

/** A spinning top on a table at the fair. */
export const spin = (): string => {
  const bulbs = (y: number, drop: number) => spread(20, 880, 19, 3, 0).map((x, i) => circ(x, y + drop * (1 - ((x - 450) / 450) ** 2), 7, i % 3 ? "#FFE3A3" : "#FF9BC2")).join("");
  const wheel = at(170, 556,
    ring(0, 0, 190, 190, "#A63C82", 9) + ring(0, 0, 160, 160, "#A63C82", 4) +
    line(Array.from({ length: 6 }, (_, i) => { const [c, s] = [Math.cos(rad(i * 30)) * 190, Math.sin(rad(i * 30)) * 190]; return `M${r1(-c)} ${r1(-s)}L${r1(c)} ${r1(s)}`; }).join(""), "#A63C82", 4) +
    Array.from({ length: 12 }, (_, i) => circ(Math.cos(rad(i * 30)) * 190, Math.sin(rad(i * 30)) * 190, 15, i % 2 ? "#F4C14B" : "#5FD3DA")).join("") + line("M0 0L-90 300M0 0L90 300", "#A63C82", 9));
  const tent = at(752, 720,
    path("M-150 0V-110H150V0Z", "#F7E7BC") + [-120, -60, 0, 60, 120].map((x) => rect(x - 14, -110, 28, 110, "#D44E8D")).join("") +
    path("M-176 -104Q-40 -150 0 -260Q40 -150 176 -104Z", "#D44E8D") + path("M-60 -104Q-14 -170 0 -260Q14 -170 60 -104Z", "#F7E7BC") + line("M0 -260V-300", "#F7E7BC", 5) + path("M0 -300L40 -286L0 -270Z", "#F4C14B"));
  const top =
    path("M-14 -196H14V-96H-14Z", "#F7E7BC") + path("M2 -196H14V-96H2Z", "#D9B988") + circ(0, -202, 21, "#F4C14B") +
    path("M-168 -52Q-160 -104 0 -108Q160 -104 168 -52Q150 40 14 128H-14Q-150 40 -168 -52Z", FLARE) +
    path("M60 -103Q160 -96 168 -52Q150 40 14 128H4Q96 30 60 -103Z", FLARE_D) + path("M-165 -30Q0 20 165 -30L152 8Q0 58 -152 8Z", "#FFE7C2") + path("M78 -10Q130 -18 165 -30L152 8Q120 20 80 27Z", "#E9BE8C") +
    ell(0, -84, 118, 17, FLARE_L) + ell(0, -87, 40, 7, FLARE_D) + path("M-14 124H14L3 168H-3Z", "#4A5C66");
  return canvas(
    [[0, "#5A1650"], [0.45, "#9A2A6B"], [0.8, "#F0728A"]], line("M0 286Q450 390 900 286", "#320F38", 3) + bulbs(286, 52) +
    [[718, 176, "#5FD3DA"], [782, 158, "#F4C14B"], [752, 206, "#FF9BC2"]].map(([x, y, color]) => line(`M${x} ${Number(y) + 30}Q${x} 268 752 292`, "#320F38", 3) + ell(Number(x), Number(y), 25, 31, String(color)) + ell(Number(x) - 8, Number(y) - 12, 5, 8, "#FFFFFF", 'opacity=".55"')).join("") +
    wheel + tent + hills(W, 716, 8, 4, H, "#6B1C5C") + rect(0, 760, W, 140, "#7B3A3A") + rect(0, 760, W, 9, "#C98A4B") + line("M0 806Q450 796 900 808M0 846H900", "#5E2A33", 4) +
    ell(462, 806, 150, 18, "#4A1A33") + at(450, 632, top, 1, 9) +
    line("M214 560Q190 610 226 660M184 540Q148 616 196 692M690 640Q712 590 676 544M722 658Q752 588 706 518", "#FFE7C2", 7, 'opacity=".85"') + path("M0 878H900V900H0Z", "#320F38"),
  );
};

/** The orbit from the gravity lesson, in the same deep sky as the orbit experiment. */
export const space = (): string => {
  const [cx, cy, a, b, turn] = [450, 560, 268, 190, -16];
  const onOrbit = (deg: number, k = 1): XY => {
    const [x, y] = [Math.cos(rad(deg)) * a * k, Math.sin(rad(deg)) * b * k];
    return [cx + x * Math.cos(rad(turn)) - y * Math.sin(rad(turn)), cy + x * Math.sin(rad(turn)) + y * Math.cos(rad(turn))];
  };
  const steps = 26;
  const trail = Array.from({ length: steps + 1 }, (_, i) => onOrbit(100 + (i / steps) * 128));
  const [ex, ey] = trail[steps];
  const [mx, my] = onOrbit(28, 0.6);
  const earth = circ(0, 0, 34, "#2F8FD0") + path("M-24 -17q17 -17 31 -3q3 17 -14 20q-17 0 -17 -17ZM-7 17q17 -10 27 0q-10 17 -24 10Z", "#7FD08A") + path("M10 -32.5A34 34 0 0 1 10 32.5A46 46 0 0 0 10 -32.5Z", "#14407E");
  const orbit = (k: number, extra: string) => ring(cx, cy, a * k, b * k, "#8F86E8", 3, `transform="rotate(${turn} ${cx} ${cy})" ${extra}`);
  return canvas(
    [[0, "#1B1759"], [1, "#100D33"]], path("M0 240Q180 120 400 200T900 60V330Q660 340 480 430T0 560Z", "#241F6E") + path("M0 350Q240 230 440 290T900 170V250Q680 300 480 360T0 470Z", "#322887") +
    stars(W, H, 260, 23, "#FFF4DA", (x, y) => y < 215 && x < 620) +
    circ(850, 900, 170, "#7A3E8E") + path("M850 730A170 170 0 0 1 1020 900H930A170 170 0 0 0 800 736Z", "#4E2670") + path("M684 866Q790 894 1010 850L1016 876Q790 920 680 892Z", "#9B56A6") +
    path("M770 190l14 -10l17 9l-4 16l-18 5Z", "#5B50AE") + path("M770 190l14 -10l17 9l-16 4Z", "#8F86E8") +
    orbit(1, 'stroke-dasharray="2 12" stroke-linecap="round"') + orbit(0.6, 'opacity=".7"') + halo(cx, cy, 58, "#FFB347", 4, 0.13) + circ(cx, cy, 58, "#FFC94A") +
    path(`M${cx + 20} ${cy - 54.4}A58 58 0 1 1 ${cx - 54.4} ${cy + 20}A73 73 0 0 0 ${cx + 20} ${cy - 54.4}Z`, "#FF9D2E") + ell(cx - 18, cy - 24, 13, 8, "#FFE9A6", `transform="rotate(-30 ${cx - 18} ${cy - 24})"`) +
    trail.slice(1).map((end, i) => line(P([trail[i], end], false), FLARE, r1(2 + (i / steps) * 7), `opacity="${r1(0.25 + (i / steps) * 0.75)}"`)).join("") + at(ex, ey, earth) +
    circ(mx, my, 15, "#E3B79A") + path(`M${r1(mx + 4)} ${r1(my - 14.4)}A15 15 0 0 1 ${r1(mx + 4)} ${r1(my + 14.4)}A20 20 0 0 0 ${r1(mx + 4)} ${r1(my - 14.4)}Z`, "#A86F64"),
  );
};

/** A clock with hands at the given angles, measured clockwise from twelve. */
const clock = (r: number, hour: number, minute: number): string => {
  const mark = (deg: number, from: number, to: number) => `M${r1(Math.sin(rad(deg)) * r * from)} ${r1(-Math.cos(rad(deg)) * r * from)}L${r1(Math.sin(rad(deg)) * r * to)} ${r1(-Math.cos(rad(deg)) * r * to)}`;
  return circ(0, 0, r, "#D9A441") + circ(0, 0, r * 0.9, "#FFF3D6") + path(`M0 ${-r * 0.9}A${r * 0.9} ${r * 0.9} 0 0 1 0 ${r * 0.9}A${r * 1.5} ${r * 1.5} 0 0 0 0 ${-r * 0.9}Z`, "#F2DDA8") +
    line(Array.from({ length: 12 }, (_, i) => mark(i * 30, i % 3 ? 0.74 : 0.66, 0.8)).join(""), "#23414A", r * 0.045) + line(mark(hour, 0, 0.42), "#23414A", r * 0.07) + line(mark(minute, 0, 0.64), "#23414A", r * 0.05) + circ(0, 0, r * 0.07, FLARE);
};
/** A rocket passes a huge clock, with a clock of its own that runs behind. */
export const relativity = (): string => {
  const r = rng(6);
  const streaks = Array.from({ length: 46 }, () => {
    const [x, y, l] = [r() * 900, 250 + r() * 620, 20 + r() * 90];
    return `M${r1(x)} ${r1(y)}l${r1(-l)} ${r1(l * 0.36)}`;
  }).join("");
  const rocket =
    path("M-150 -20Q-210 -8 -262 6Q-206 14 -150 26Z", "#FFE07A") + path("M-150 -40Q-250 -26 -330 4Q-250 26 -150 42Q-190 2 -150 -40Z", "#FFC24A", 'opacity=".75"') +
    path("M-120 -52L-176 -104H-104L-40 -52ZM-120 52L-176 104H-104L-40 52Z", FLARE_D) + path("M-150 -48H40Q130 -44 186 0Q130 44 40 48H-150Q-168 0 -150 -48Z", "#F4F6FB") +
    path("M-160 12Q20 24 186 0Q130 44 40 48H-150Q-158 30 -160 12Z", "#C3CCE6") + path("M92 -36Q144 -26 186 0Q144 26 92 36Q108 0 92 -36Z", FLARE) + path("M103 8Q150 8 186 0Q144 26 92 36Q100 22 103 8Z", FLARE_D) + rect(-164, -34, 18, 68, "#3B4C85", 5) +
    circ(-2, 0, 41, "#3B4C85") + at(-2, 0, clock(34, 330, 20));
  return canvas(
    [[0, "#122A5C"], [0.5, "#27509A"], [0.82, "#8A6BC4"], [1, "#E08BB0"]], stars(W, 420, 90, 14, "#FFFFFF", (x, y) => y < 250 && x < 640) + circ(772, 182, 26, "#E3B79A") + ring(772, 182, 46, 11, "#FFF3D6", 5, 'transform="rotate(-20 772 182)"') +
    halo(470, 520, 178, "#FFF3D6", 2, 0.09) + at(470, 520, clock(196, 312, 60)) + line(streaks, "#FFFFFF", 3, 'opacity=".55"') +
    at(438, 632, rocket, 1.06, -20) + path(`M0 850Q230 800 480 822T900 806V${H}H0Z`, "#1C2F6B") + path(`M0 884Q230 846 480 860T900 850V${H}H0Z`, "#0D1C44") + [[150, 852, 34], [360, 846, 22], [640, 838, 30], [790, 834, 18]].map(([x, y, w]) => ell(x, y, w, w * 0.26, "#14235A")).join(""),
  );
};

/** Dice and coins in the air above a game table. */
export const chance = (): string => {
  /** A die seen from one corner, `s` along each edge. Pips are [face, u, v] with u and v from -1 to 1. */
  const die = (s: number, [lit, left, right]: string[], pip: string, pips: [number, number, number][]) => {
    const [c, h] = [s * 0.866, s * 0.5];
    // For each face: its middle, then half of each edge.
    const axes: [XY, XY, XY][] = [[[0, -h], [c / 2, h / 2], [-c / 2, h / 2]], [[-c / 2, h / 2], [c / 2, h / 2], [0, s / 2]], [[c / 2, h / 2], [c / 2, -h / 2], [0, s / 2]]];
    return path(P([[0, -s], [c, -h], [0, 0], [-c, -h]]), lit) + path(P([[-c, -h], [0, 0], [0, s], [-c, h]]), left) + path(P([[c, -h], [0, 0], [0, s], [c, h]]), right) +
      pips.map(([face, u, v]) => {
        const [o, a, b] = axes[face];
        const [x, y] = [o[0] + (a[0] * u + b[0] * v) * 0.62, o[1] + (a[1] * u + b[1] * v) * 0.62];
        return face === 0 ? ell(x, y, s * 0.1, s * 0.06, pip) : ell(x, y, s * 0.07, s * 0.1, pip, `transform="rotate(${face === 1 ? -30 : 30} ${r1(x)} ${r1(y)})"`);
      }).join("");
  };
  const five = (face: number): [number, number, number][] => [[face, -1, -1], [face, 1, -1], [face, 0, 0], [face, -1, 1], [face, 1, 1]];
  const coin = (x: number, y: number, r: number, flat: number, turn: number) => at(x, y,
    ell(0, r * 0.13, r, r * flat, "#A96F1F") + ell(0, 0, r, r * flat, "#F4C14B") + ring(0, 0, r * 0.76, r * flat * 0.76, "#D9982E", r * 0.07) + path(`M0 ${-r * 0.48 * flat}L${r * 0.16} ${-r * 0.12 * flat}L${r * 0.5} ${-r * 0.1 * flat}L${r * 0.22} ${r * 0.14 * flat}L${r * 0.32} ${r * 0.5 * flat}L0 ${r * 0.28 * flat}L${-r * 0.32} ${r * 0.5 * flat}L${-r * 0.22} ${r * 0.14 * flat}L${-r * 0.5} ${-r * 0.1 * flat}L${-r * 0.16} ${-r * 0.12 * flat}Z`, "#FFE7A3"), 1, turn);
  const pile = (x: number, n: number) => Array.from({ length: n }, (_, i) => coin(x + (i % 2) * 4, 800 - i * 15, 46, 0.34, 0)).join("");
  const pawn = (x: number, y: number, s: number, color: string, shade: string) => at(x, y,
    path("M-36 0Q-34 -20 -20 -28Q-10 -60 -12 -78H12Q10 -60 20 -28Q34 -20 36 0Z", color) + path("M4 0Q14 -40 4 -78H12Q10 -60 20 -28Q34 -20 36 0Z", shade) + circ(0, -96, 25, color) + path("M8 -120A25 25 0 0 1 8 -72A34 34 0 0 0 8 -120Z", shade) + rect(-18, -78, 36, 9, shade, 4), s);
  return canvas(
    [[0, "#0E4B45"], [0.6, "#1B7263"], [1, "#2B8E74"]], path("M422 -260H457L860 760H60Z", "#FFF3D6", 'opacity=".07"') + path("M447 -211L690 760H230Z", "#FFF3D6", 'opacity=".07"') +
    coin(752, 190, 40, 0.8, -24) + line("M170 560Q240 330 410 356", "#CFE7DC", 5, 'stroke-dasharray="1 15"') + line("M790 640Q770 420 620 392", "#CFE7DC", 5, 'stroke-dasharray="1 15"') +
    path("M0 730Q450 690 900 730V900H0Z", "#0F5A4C") + path("M0 730Q450 690 900 730V746Q450 706 0 746Z", "#D9A441") + path("M0 850Q450 822 900 850V900H0Z", "#0A3431") +
    [[262, 800, 74], [560, 816, 96], [712, 812, 60], [430, 822, 60]].map(([x, y, w]) => ell(x, y, w, 14, "#0A4038")).join("") +
    pile(262, 7) + pile(364, 3) + pawn(712, 814, 1.15, "#8FE8F0", "#37AEBE") + pawn(790, 800, 0.95, "#F4C14B", "#D9982E") + at(556, 730, die(94, ["#FFFFFF", "#E3EDE8", "#BBD0C9"], "#10282D", [[0, 0, 0], ...five(1), [2, -1, -1], [2, 1, 1]])) +
    at(490, 448, die(88, [FLARE_L, FLARE, FLARE_D], "#FFF3E0", [[0, -1, -1], [0, 1, 1], [1, 0, 0], ...five(2)]), 1, 17) + coin(262, 420, 46, 0.6, -28) + coin(660, 560, 38, 0.34, 34) + coin(350, 586, 32, 0.9, 12),
  );
};

/** Window light through a prism on a desk. */
export const light = (): string => {
  const [ix, iy, ox, oy] = [402, 620, 512, 640];
  const rainbow = ["#E5484D", "#FF8A3D", "#FFD24A", "#4FC27F", "#3FA7E0", "#5B5FD0", "#8E4EC6"];
  const [y0, y1] = [560, 762];
  const band = (i: number) => y0 + ((y1 - y0) * i) / rainbow.length;
  const fan = rainbow.map((c, i) => path(P([[ox - 6 + i * 2, oy - 14 + i * 5], [900, band(i)], [900, band(i + 1)], [ox - 4 + i * 2, oy - 9 + i * 5]]), c, 'opacity=".92"')).join("");
  const book = (x: number, y: number, w: number, color: string, dark: string) => rect(x, y, w, 26, color, 5) + rect(x, y + 19, w, 7, dark, 3) + rect(x + 16, y, 9, 26, "#FFE7C2");
  return canvas(
    [[0, "#0F4C63"], [0.6, "#1B7086"], [1, "#24869A"]],
    // The window, with a bright afternoon outside.
    rect(40, 338, 214, 230, "#FFF3D6", 6) + rect(54, 352, 186, 202, "#9FDDE6") + path("M54 480Q110 440 160 466T240 450V554H54Z", "#4FAE8C") + circ(100, 398, 26, "#FFFAE6") + rect(142, 352, 10, 202, "#FFF3D6") + rect(54, 446, 186, 10, "#FFF3D6") + rect(28, 560, 238, 16, "#E0A860", 4) +
    // A shelf with a small globe.
    rect(640, 236, 220, 12, "#E0A860", 3) + rect(660, 168, 26, 68, "#D9563A", 3) + rect(690, 180, 20, 56, "#F4C14B", 3) + rect(714, 160, 24, 76, "#5FD3DA", 3) + circ(804, 192, 30, "#2F8FD0") + path("M784 180q14 -16 30 -4q4 14 -10 18q-16 2 -20 -14Z", "#7FD08A") + line("M804 224V234M784 236H824", "#8A5628", 6) +
    path(P([[240, 520], [ix + 10, iy - 10], [ix, iy + 10], [240, 556]]), "#FFFFFF", 'opacity=".94"') + path(P([[240, 470], [ix + 40, iy - 60], [ix - 30, iy + 60], [240, 560]]), "#FFFFFF", 'opacity=".1"') + fan +
    // The glass itself.
    path("M456 466L592 740H320Z", "#CFF5F5", 'opacity=".5"') + path("M456 466L592 740H500Z", "#8FDCE6", 'opacity=".55"') + path(P([[ix + 4, iy - 12], [ox, oy - 14], [ox + 8, oy + 20], [ix - 2, iy + 10]]), "#FFFFFF", 'opacity=".75"') + line("M456 466L592 740H320Z", "#FFFFFF", 7) + line("M438 538L360 698", "#FFFFFF", 6, 'opacity=".7"') +
    rect(0, 740, W, 160, "#A8662B") + rect(0, 740, W, 10, "#E0A860") + line("M0 786Q400 776 900 790M0 826H900", "#8A4F1E", 5) + ell(456, 756, 160, 9, "#7B4526") +
    book(60, 716, 188, "#D9563A", "#A63A22") + book(80, 690, 152, "#2F7C86", "#1E5963") + ball(292, 726, 17) + path("M0 860H900V900H0Z", "#0A3546"),
  );
};

/** A tuning fork on its box, ringing on a stage. */
export const sound = (): string => {
  const drape = (flip: 1 | -1) => at(flip > 0 ? 0 : W, 0, mirror(
    path("M0 -260H178V0Q196 300 120 520Q96 640 116 800H0Z", "#B3262E") + path("M46 -260H84V0Q92 320 58 560Q44 700 54 800H22Q18 640 32 520Q58 300 46 0V-260ZM130 -260H178V0Q196 300 120 520Q96 640 116 800H96Q80 640 104 500Q150 300 130 0V-260Z", "#7E1620") + rect(0, 548, 112, 16, "#F4C14B", 7), flip));
  const waves = [0, 1, 2, 3].map((i) => {
    const [r, o] = [150 + i * 62, r1(0.9 - i * 0.2)];
    const [c, s] = [Math.cos(rad(38)) * r, Math.sin(rad(38)) * r];
    return line(`M${r1(450 + c)} ${r1(470 - s)}A${r} ${r} 0 0 1 ${r1(450 + c)} ${r1(470 + s)}M${r1(450 - c)} ${r1(470 - s)}A${r} ${r} 0 0 0 ${r1(450 - c)} ${r1(470 + s)}`, "#FFE3B0", 8 - i, `opacity="${o}"`);
  }).join("");
  return canvas(
    [[0, "#4A1220"], [0.6, "#7A2233"], [1, "#A6403E"]], path("M450 -190L760 790H140Z", "#FFE3B0", 'opacity=".12"') + path("M450 -148L640 790H260Z", "#FFE3B0", 'opacity=".12"') + waves + drape(1) + drape(-1) +
    rect(0, 770, W, 130, "#B4683B") + rect(0, 770, W, 10, "#E8A95A") + line("M120 780L40 860M300 780L262 860M450 780V860M600 780L638 860M780 780L860 860", "#8A4B2A", 5) + ell(450, 806, 250, 22, "#7A3F22") +
    // The box doubles the sound; its open end is dark.
    path("M260 700H640L670 672H290Z", "#E8A95A") + rect(260, 700, 380, 96, "#C9803F", 4) + path("M640 700L670 672V768L640 796Z", "#8A4B2A") + rect(286, 720, 328, 56, "#3B1712", 6) + line("M260 712H640", "#E0A05A", 5) +
    // Where the prongs have just been, then the fork.
    line("M376 300Q352 420 402 516M524 300Q548 420 498 516", FLARE_L, 13, 'opacity=".4"') + line("M424 304Q408 420 412 516M476 304Q492 420 488 516", FLARE_L, 9, 'opacity=".28"') +
    line("M450 690V566M450 566Q400 566 400 500V300M450 566Q500 566 500 500V300", FLARE_D, 34) + line("M444 690V566M446 562Q395 560 395 500V300M452 562Q494 560 494 500V300", FLARE, 21) + line("M390 306V480M489 306V480", "#FFD9C7", 5) + rect(420, 664, 60, 14, "#F4C14B", 6) +
    path("M0 870H900V900H0Z", "#33100F"),
  );
};

/** A horseshoe magnet over a sheet of iron filings, each one laid along the field. */
export const magnet = (): string => {
  const poles: [number, number, 1 | -1][] = [[338, 610, 1], [562, 610, -1]];
  const r = rng(77);
  // Sorted into a few strengths, so the file holds a few long paths instead of hundreds.
  const strengths = [1, 0.75, 0.5, 0.28].map((opacity) => ({ opacity, d: "" }));
  for (let i = 0; i < 760; i++) {
    const [x, y] = [r() * 900, 300 + r() * 570];
    let [fx, fy] = [0, 0];
    for (const [px, py, q] of poles) {
      const d = Math.hypot(x - px, y - py) ** 3 + 1;
      fx += (q * (x - px)) / d;
      fy += (q * (y - py)) / d;
    }
    const near = Math.min(...poles.map(([px, py]) => Math.hypot(x - px, y - py)));
    // The magnet covers the middle, and the pattern thins out with distance.
    if ((y < 622 && x > 272 && x < 628) || r() * 420 < near - 110) continue;
    const k = Math.max(9, 26 - near * 0.045) / 2 / Math.hypot(fx, fy);
    strengths[Math.min(3, Math.floor(near / 95))].d += `M${Math.round(x - fx * k)} ${Math.round(y - fy * k)}L${Math.round(x + fx * k)} ${Math.round(y + fy * k)}`;
  }
  const filings = strengths.map(({ opacity, d }) => line(d, opacity === 1 ? "#FFFFFF" : "#CDEAF3", 4, `opacity="${opacity}"`)).join("");
  const needle = at(748, 772, ell(0, 0, 66, 60, "#D9A441") + ell(0, 0, 54, 49, "#FFF3D6") + path("M-40 -10L6 -11L0 11Z", FLARE) + path("M40 10L-6 11L0 -11Z", "#23414A") + circ(0, 0, 6, "#D9A441"));
  return canvas(
    [[0, "#123E57"], [0.5, "#1D6280"], [1, "#2A7E9C"]], circ(450, 600, 380, "#5FC3DB", 'opacity=".08"') + circ(450, 600, 260, "#5FC3DB", 'opacity=".1"') +
    line("M720 160h70M720 190h110M720 220h50", "#5FA8BF", 9, 'opacity=".55"') + line("M700 150V232", "#5FA8BF", 5, 'opacity=".55"') + filings +
    path("M284 612V432A166 166 0 0 1 616 432V612H508V440A58 58 0 0 0 392 440V612Z", FLARE) + path("M450 266A166 166 0 0 1 616 432V612H572V432Q572 310 450 266Z", FLARE_D) +
    path("M392 440A58 58 0 0 1 508 440V452A58 58 0 0 0 392 452Z", "#A8330F") + line("M314 420A138 138 0 0 1 410 306", "#FFC19F", 13) +
    rect(284, 552, 108, 66, "#E6EDF0") + rect(508, 552, 108, 66, "#E6EDF0") + rect(364, 552, 28, 66, "#A9BCC4") + rect(580, 552, 36, 66, "#A9BCC4") + needle + path(`M0 880H900V${H}H0Z`, "#0C2C40"),
  );
};

/** A cave of crystals, and the pattern of atoms that makes them. */
export const crystal = (): string => {
  const spike = (x: number, y: number, s: number, turn: number, [lit, dark, tip]: readonly string[]) => at(x, y,
    path("M-34 0L-40 -150L-6 -214L32 -164L34 0Z", lit) + path("M-6 -214L32 -164L34 0H0L-4 -148Z", dark) + path("M-40 -150L-6 -214L-4 -148Z", tip) + line("M-24 -20L-28 -128", tip, 5, 'opacity=".7"'), s, turn);
  const violet = ["#A98BF5", "#6E4FD0", "#E0D3FF"];
  const teal = ["#7FE6E0", "#2E9FB0", "#D8FFFB"];
  const pink = ["#FF9BC2", "#C9478C", "#FFDCE9"];
  // A small cube of the lattice, seen from one side.
  const node = (i: number, j: number, k: number): XY => [i * 78 + k * 40, -j * 78 - k * 30];
  const grid = [0, 1, 2];
  const bonds = grid.flatMap((k) => grid.flatMap((a) => [[node(0, a, k), node(2, a, k)], [node(a, 0, k), node(a, 2, k)], [node(a, k, 0), node(a, k, 2)]])).map(([a, b]) => P([a, b], false)).join("");
  const atoms = [2, 1, 0].flatMap((k) => grid.flatMap((j) => grid.map((i) => {
    const [x, y] = node(i, j, k);
    const small = (i + j + k) % 2 === 1;
    return i === 1 && j === 1 && k === 0 ? ball(x, y, 20) : circ(x, y, small ? 12 : 18, small ? "#8FE8F0" : "#FFFFFF") + circ(x - 4, y - 5, small ? 4 : 6, "#FFFFFF", small ? "" : 'opacity="0"');
  }))).join("");
  return canvas(
    [[0, "#2B1B57"], [1, "#4A35A0"]], path("M170 900Q110 560 270 400Q440 270 620 390Q800 540 730 900Z", "#5E48BE") + path("M250 900Q200 620 320 486Q450 370 570 480Q700 610 650 900Z", "#7D68DA") +
    path("M0 0H900V176L862 236L812 186L770 214L724 180L664 204L604 172L520 190L436 166L352 196L286 172L232 262L190 194L130 236L84 380L40 300L0 420Z", "#24164C") + spike(770, 200, 0.42, 172, pink) + spike(690, 186, 0.3, 190, teal) +
    path("M0 330Q120 430 100 600T150 900H0Z", "#33206A") + path("M900 340Q790 450 800 620T750 900H900Z", "#33206A") +
    spike(120, 850, 1.7, -14, violet) + spike(60, 850, 1.1, -26, teal) + spike(220, 860, 1.05, 10, pink) + spike(790, 850, 1.75, 13, teal) + spike(860, 850, 1.15, 26, violet) + spike(690, 860, 0.95, -10, violet) + spike(290, 866, 0.6, 22, teal) + spike(620, 866, 0.55, -22, pink) +
    at(344, 738, line(bonds, "#D9CEFF", 6) + atoms, 1.1) + path(`M0 836Q230 812 460 832T900 830V${H}H0Z`, "#1B1140"),
  );
};

/** One source, two gaps, and the stripes that build up beyond them. */
export const quantum = (): string => {
  const [wall, a, b] = [664, 372, 528];
  const r = rng(5);
  const rings = [a, b].map((x) => Array.from({ length: 8 }, (_, i) => {
    const q = 30 + i * 36;
    return line(`M${x - q} ${wall}A${q} ${q} 0 0 1 ${x + q} ${wall}`, i % 2 ? "#8FE8F0" : "#FFFFFF", 5, `opacity="${r1(0.85 - i * 0.09)}"`);
  }).join("")).join("");
  // Each hit is a single electron; together they follow the two-hole pattern.
  const hits: string[] = [];
  while (hits.length < 430) {
    const x = r();
    const u = (x - 0.5) * 6;
    if (r() < Math.exp((-u * u) / 2.4) * Math.cos(u * 3.3) ** 2) hits.push(circ(70 + x * 760, 296 + r() * 62, 3.4, "#FFE07A"));
  }
  return canvas(
    [[0, "#1A1E55"], [0.6, "#2B2F86"], [1, "#3A3CA6"]], path("M0 420Q240 330 470 400T900 350V520Q640 500 470 560T0 600Z", "#343A9A", 'opacity=".5"') + stars(W, 250, 30, 9, "#FFFFFF", (x, y) => x < 660 || y < 90) +
    circ(766, 178, 15, "#8FE8F0") + ring(766, 178, 58, 20, "#B9B2FF", 4, 'transform="rotate(28 766 178)"') + ring(766, 178, 58, 20, "#B9B2FF", 4, 'transform="rotate(-32 766 178)"') +
    rect(50, 284, 800, 88, "#0E1034", 14) + hits.join("") + rings +
    path(`M0 ${wall}H${a - 20}V${wall + 30}H0ZM${a + 20} ${wall}H${b - 20}V${wall + 30}H${a + 20}ZM${b + 20} ${wall}H900V${wall + 30}H${b + 20}Z`, "#EAF0FF") + path(`M0 ${wall + 20}H${a - 20}V${wall + 30}H0ZM${a + 20} ${wall + 20}H${b - 20}V${wall + 30}H${a + 20}ZM${b + 20} ${wall + 20}H900V${wall + 30}H${b + 20}Z`, "#A9B0E8") +
    line(`M450 790L${a} ${wall + 40}M450 790L${b} ${wall + 40}`, FLARE_L, 5, 'stroke-dasharray="1 14"') + halo(450, 800, 26, FLARE, 3, 0.18) + ball(450, 800, 30) + path(`M0 872Q230 852 460 866T900 864V${H}H0Z`, "#121540"),
  );
};

/** An atom, with its electrons drawn as clouds and one caught in the act. */
export const atom = (): string => {
  const [x, y] = [450, 580];
  const lobe = (turn: number, color: string, opacity: number) => at(x, y, path("M0 0C-96 -70 -92 -236 0 -262C92 -236 96 -70 0 0ZM0 0C-96 70 -92 236 0 262C92 236 96 70 0 0Z", color, `opacity="${opacity}"`), 1, turn);
  const nucleus = [[-16, -12, 0], [14, -16, 1], [20, 10, 0], [-6, 16, 1], [-24, 8, 1], [2, -2, 0], [4, 24, 0]].map(([dx, dy, kind]) => circ(x + dx, y + dy, 17, kind ? "#F4C14B" : "#FF9BA8") + circ(x + dx - 5, y + dy - 6, 5, "#FFFFFF", 'opacity=".6"')).join("");
  const r = rng(21);
  const cloudDots = Array.from({ length: 240 }, () => { const [q, t] = [90 + (r() + r() + r()) * 76, r() * Math.PI * 2]; return circ(x + Math.cos(t) * q, y + Math.sin(t) * q * 0.94, 2 + r() * 2, "#D5FAF6", `opacity="${r1(0.25 + r() * 0.55)}"`); }).join("");
  const orbit = (turn: number) => ring(x, y, 286, 92, "#FFFFFF", 4, `opacity=".75" transform="rotate(${turn} ${x} ${y})"`);
  const on = (deg: number, turn: number): XY => { const [u, v] = [Math.cos(rad(deg)) * 286, Math.sin(rad(deg)) * 92]; return [x + u * Math.cos(rad(turn)) - v * Math.sin(rad(turn)), y + u * Math.sin(rad(turn)) + v * Math.cos(rad(turn))]; };
  return canvas(
    [[0, "#0D3B52"], [0.6, "#14607A"], [1, "#1C7F92"]], circ(x, y, 330, "#5FD3DA", 'opacity=".09"') + circ(x, y, 240, "#5FD3DA", 'opacity=".1"') +
    at(766, 184, circ(-30, 10, 22, "#8FE8F0", 'opacity=".85"') + circ(30, 14, 22, "#8FE8F0", 'opacity=".85"') + circ(0, -8, 34, "#FF9BA8")) + [[120, 420, 16], [196, 780, 11], [786, 470, 13], [820, 760, 20], [86, 640, 9]].map(([px, py, q]) => circ(px, py, q, "#7FD6E0", 'opacity=".35"')).join("") +
    lobe(90, "#3FC1CF", 0.42) + lobe(0, "#7C7BEA", 0.5) + cloudDots + [0, 60, 120].map((t) => orbit(t - 14)).join("") + circ(x, y, 52, "#0D3B52", 'opacity=".5"') + nucleus +
    circ(...on(214, 46), 15, "#8FE8F0") + circ(...on(20, 106), 15, "#8FE8F0") + halo(...on(-38, -14), 17, FLARE, 3, 0.2) + ball(...on(-38, -14), 22) + path(`M0 872Q230 850 460 866T900 860V${H}H0Z`, "#09283A"),
  );
};

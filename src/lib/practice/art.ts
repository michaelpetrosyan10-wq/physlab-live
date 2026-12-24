/** The pictures of the practice room, drawn like those of the lessons: a square with a stretch of plain sky above it. Import this only from the server. */
import {
  at, ball, circ, cloud, ell, FLARE, FLARE_D, g, hills, line, path, peak, PEOPLE, person, pines, pinesOnHill, rect, spread, stars, sun,
} from "@/lib/art/kit";
import { canvas, H, W } from "@/lib/art/lessons/frame";
import type { RoomId } from "./rooms";

const WOOD = "#B4683B", WOOD_D = "#8A4B2A", WOOD_L = "#D08A55", DARK = "#10282D";

/** A trail that goes on from hill to hill, and somebody at a signpost who has to choose. */
const problems = (): string => {
  const sign = (y: number, color: string, turn: number, left = false) => at(0, y, path(left ? "M-96 -17H14V17H-96L-116 0Z" : "M-14 -17H96L116 0L96 17H-14Z", color), 1, turn);
  return canvas(
    [[0, "#14505A"], [0.42, "#3E8D82"], [0.66, "#F0C987"], [0.76, "#FBE5B4"]],
    sun(640, 512, 60, "#FFF6D6", 3) + cloud(760, 190, 0.8, "#4F9A90", "#3C827C") + cloud(210, 330, 0.6, "#7DB59A", "#63A08C") +
    [[90, 210, 380, 3], [330, 270, 430, 9], [820, 300, 480, 14]].map(([x, h, w, seed]) => peak(x, 650, h, w, seed, "#5BA58F", "#3B8579", 1, "#FFF6D6", "#BFE0C4")).join("") +
    hills(W, 640, 14, 5, H, "#2F7F70") + pinesOnHill(spread(10, 890, 34, 8), [W, 640, 14, 5], 20, 44, 5, "#266B61", 4) +
    line("M700 640Q640 652 672 668T600 700T690 742T520 800T470 900", "#F6DDA6", 7) +
    hills(W, 716, 18, 11, H, "#1F6459", 2) + line("M672 714Q560 728 604 752T560 790T450 900", "#F6DDA6", 16) +
    pines([44, 96, 150, 788, 846], () => 742, 90, 150, 6, "#164E48") +
    path(`M0 806Q240 768 470 800T900 790V${H}H0Z`, "#0C333B") + path("M560 794Q470 812 420 850T330 900H560Q560 850 640 797Z", "#F6DDA6") +
    at(292, 640, rect(-9, -60, 18, 236, WOOD_D, 4) + sign(-24, WOOD_L, -4) + sign(24, "#F4C14B", 5, true) + sign(70, "#EAF3EC", -3)) +
    person(420, 818, 2.7, { ...PEOPLE.mia, pose: "tablet" }) + ball(604, 800, 15),
  );
};

/** A ladder from a grain of sand to the stars, with something on it at every rung. */
const sizes = (): string => {
  const rung = Array.from({ length: 15 }, (_, i) => { const y = 846 - i * 50, w = 66 - i * 2.6; return line(`M${470 - w} ${y}H${470 + w}`, "#F6DDA6", 9 - i * 0.3); }).join("");
  const planet = circ(660, 330, 62, "#E0694A") + path("M602 352Q660 384 718 352A62 62 0 0 1 602 352Z", "#B2452F") + line("M572 356Q660 398 752 300", "#F6DDA6", 7);
  return canvas(
    [[0, "#231A5C"], [0.5, "#4A3A9E"], [0.78, "#C9729A"], [0.92, "#F7B98A"]],
    stars(W, 520, 90, 5, "#EDE8FF", (x, y) => y < 230 && x < 640) + circ(756, 170, 40, "#FFF3D6") + circ(744, 158, 9, "#EBD9AE") + circ(768, 186, 6, "#EBD9AE") +
    planet + peak(170, 800, 260, 420, 9, "#6D58BE", "#4B3A98", 1, "#FFFFFF", "#D5D0F3") + peak(800, 800, 170, 330, 4, "#6D58BE", "#4B3A98", 1, "#FFFFFF", "#D5D0F3") +
    hills(W, 792, 10, 5, H, "#2E2168", 2) + pinesOnHill(spread(610, 890, 12, 4), [W, 792, 10, 5, 2], 40, 82, 3, "#241956", 6) +
    line("M400 860L437 110", "#C98A4B", 13) + line("M540 860L503 110", "#A96F35", 13) + rung +
    person(470, 598, 2.1, { ...PEOPLE.sam, pose: "point" }) +
    // A mouse, a beetle, a grain and an atom, each with a rung to itself.
    at(262, 776, ell(0, 0, 34, 20, "#C9BFE8") + circ(30, -12, 14, "#C9BFE8") + circ(24, -26, 8, "#F0A9B8") + circ(36, -14, 2.4, DARK) + line("M-32 4Q-64 8 -70 -16", "#F0A9B8", 4)) +
    at(646, 770, ell(0, 0, 22, 15, FLARE) + path("M0 -15V15", "none", 'stroke="#10282D" stroke-width="3"') + circ(-24, 0, 8, DARK) + circ(-6, -5, 3, DARK) + circ(8, 5, 3, DARK) + line("M-10 14V22M10 14V22", DARK, 3)) +
    path(`M0 852Q240 836 470 846T900 844V${H}H0Z`, "#17113F") + [[300, 868], [332, 878], [610, 872], [650, 884]].map(([x, y]) => circ(x, y, 5, "#F6DDA6")).join("") +
    at(470, 876, ell(0, 0, 40, 12, "none", 'stroke="#8FE8F0" stroke-width="3"') + g(ell(0, 0, 40, 12, "none", 'stroke="#8FE8F0" stroke-width="3"'), 'transform="rotate(62)"') + circ(0, 0, 7, FLARE)),
  );
};

/** An old balance with an apple on one side and a clock on the other: they can never be equal. */
const cannot = (): string => {
  const pan = (x: number, y: number, thing: string) => at(x, y, line("M0 -196L-92 0M0 -196L92 0", "#F4C14B", 5) + thing + path("M-104 -4H104Q88 48 0 48T-104 -4Z", "#D9A441") + path("M0 48Q88 48 104 -4H60Q50 40 0 48Z", "#A8742A"));
  const apple = at(0, -54, path("M0 -34C-20 -52 -62 -44 -60 0C-58 40 -26 56 0 48C26 56 58 40 60 0C62 -44 20 -52 0 -34Z", "#D9463A") + path("M0 48C26 56 58 40 60 0C62 -30 44 -44 26 -42C46 -20 40 30 0 48Z", "#A92C28") + line("M0 -34Q2 -54 14 -62", WOOD_D, 6) + path("M12 -56Q34 -76 56 -62Q38 -42 12 -56Z", "#6CB07A") + ell(-30, -12, 9, 14, "#F0897A"));
  const marks = Array.from({ length: 12 }, (_, i) => at(0, 0, rect(-2.5, -46, 5, i % 3 ? 8 : 13, DARK, 2), 1, i * 30)).join("");
  const clock = at(0, -62, line("M-34 46L-46 62M34 46L46 62", "#23414A", 9) + circ(-38, -48, 16, "#E9B04A") + circ(38, -48, 16, "#E9B04A") + circ(0, 0, 60, "#23414A") + circ(0, 0, 51, "#FFF6E2") + marks + line("M0 0V-32M0 0L22 12", DARK, 6) + circ(0, 0, 6, FLARE));
  const shelf = (y: number) => rect(0, y, W, 16, "#8A3A22") + rect(0, y + 16, W, 7, "#5B1F14");
  const book = (x: number, w: number, h: number, color: string) => rect(x, 418 - h, w, h, color, 3) + rect(x, 432 - h, w, 7, "#F6DDA6");
  return canvas(
    [[0, "#6B2418"], [1, "#94402A"]],
    Array.from({ length: 10 }, (_, i) => rect(i * 90, 0, 45, H, "#FFFFFF", 0, 'opacity=".035"')).join("") + shelf(418) +
    book(24, 30, 120, "#2F7F8A") + book(58, 24, 98, "#F4C14B") + book(86, 34, 132, "#4B3A98") + book(792, 28, 116, "#3FA08C") + book(824, 36, 94, "#E0694A") + book(862, 26, 124, "#23414A") +
    rect(0, 806, W, 94, "#3E130C") + rect(0, 798, W, 14, "#A8552F") +
    path("M392 806Q396 770 450 762Q504 770 508 806Z", "#D9A441") + path("M450 762Q504 770 508 806H470Z", "#A8742A") + rect(438, 330, 24, 440, "#F4C14B", 6) + rect(452, 330, 10, 440, "#C98F2E", 4) +
    line("M206 412L694 332", "#F4C14B", 16) + circ(450, 372, 24, "#D9A441") + circ(450, 372, 10, "#6B2418") + path("M450 330L436 288Q450 270 464 288Z", "#D9A441") +
    pan(206, 610, apple) + pan(694, 530, clock),
  );
};

/** A hammer and a feather let go together on the Moon. */
const believe = (): string => canvas(
  [[0, "#111733"], [0.7, "#1D2750"], [1, "#2B3766"]],
  stars(W, 640, 130, 9, "#FFFFFF", (x, y) => y < 230 && x < 640) +
  circ(740, 172, 54, "#3C8FD0") + path("M700 136Q730 128 742 150Q734 176 706 180Q690 164 700 136ZM752 176Q784 168 790 190Q776 216 752 214Q742 192 752 176Z", "#6CB07A") + path("M786 144A54 54 0 0 1 706 214Q768 210 786 144Z", "#22649C") + line("M716 212Q742 200 764 220", "#EAF6F2", 6) +
  peak(120, 700, 130, 460, 3, "#8E97B4", "#5E6788", 1) + peak(820, 700, 170, 520, 8, "#8E97B4", "#5E6788", 1) +
  hills(W, 690, 10, 4, H, "#A9B1C9", 2) + [[120, 740, 54, 12], [640, 730, 40, 9], [800, 778, 70, 15], [380, 786, 46, 10]].map(([x, y, a, b]) => ell(x, y, a, b, "#8790AD") + ell(x, y + 3, a * 0.84, b * 0.7, "#747D9C")).join("") +
  // Both have fallen just as far.
  line("M352 306V520M566 306V520", "#FFFFFF", 5, 'stroke-dasharray="1 17" opacity=".75"') + line("M300 640H640", "#FFFFFF", 0) +
  at(352, 574, rect(-9, -30, 18, 104, WOOD, 6) + rect(-9, -30, 7, 104, WOOD_L, 4) + rect(-50, -58, 100, 40, "#5E7F8C", 7) + rect(-50, -58, 100, 14, "#A9C6CC", 7) + path("M50 -58H34V-18H50L72 -30V-46Z", "#3B5A69")) +
  at(566, 584, path("M0 -84C38 -50 40 20 6 66C-34 30 -38 -40 0 -84Z", "#EAF3EC") + path("M0 -84C38 -50 40 20 6 66Z", "#C9D8E6") + line("M0 -78Q8 0 8 92", "#8E97B4", 5) + line("M6 -10L28 -26M7 16L30 2M4 -34L-20 -44M6 0L-24 -14M8 28L-14 20", "#8E97B4", 3), 1, 14) +
  person(200, 824, 2.4, { top: "#EAF3EC", legs: "#D3DCE6", skin: "#F4C14B", hair: "#F4C14B", pose: "point" }) + circ(200, 709, 17, "#EAF3EC") + ell(204, 709, 11, 10, "#F4A62A") + rect(178, 730, 13, 38, "#C9D3E2", 4) +
  path(`M0 822Q220 804 450 818T900 814V${H}H0Z`, "#2B3350"),
);

/** Two friends on a bench under a tree. What one says in lines, the other sees as an arc. */
const say = (): string => {
  const bubble = (x: number, y: number, w: number, h: number, tail: string, inner: string) => rect(x, y, w, h, "#FFFFFF", 26) + path(tail, "#FFFFFF") + inner;
  return canvas(
    [[0, "#F6C987"], [0.55, "#FBE3B0"], [0.8, "#FFF3D6"]],
    sun(170, 470, 58, "#FFF9E6", 3) + cloud(770, 180, 0.7, "#FFF1CF", "#F2D79C") + peak(720, 720, 210, 480, 6, "#A9CFA0", "#7DB08E", -1) + peak(200, 720, 130, 360, 11, "#A9CFA0", "#7DB08E", -1) +
    hills(W, 704, 12, 7, H, "#5F9F78") + pinesOnHill([...spread(10, 220, 9, 3), ...spread(660, 890, 12, 5)], [W, 704, 12, 7], 34, 74, 4, "#427F63", 6) + hills(W, 776, 10, 12, H, "#35654B", 2) +
    bubble(168, 250, 282, 156, "M360 400L396 462L408 396Z", line("M206 300H388M206 330H412M206 360H330", "#35654B", 9)) +
    bubble(486, 290, 236, 150, "M548 434L530 486L596 432Z", line("M524 402Q602 262 684 402", "#14606B", 6, 'stroke-dasharray="1 14"') + ball(636, 336, 14) + line("M516 408H694", "#14606B", 5)) +
    rect(262, 706, 390, 22, WOOD, 6) + rect(262, 706, 390, 7, WOOD_L, 4) + rect(262, 640, 390, 20, WOOD, 6) + rect(262, 672, 390, 20, WOOD, 6) + rect(290, 632, 14, 200, WOOD_D, 4) + rect(610, 632, 14, 200, WOOD_D, 4) +
    person(386, 832, 3, { ...PEOPLE.sam, pose: "point" }) + person(536, 832, -3, { ...PEOPLE.mia, bag: undefined }) +
    path(`M0 824Q240 806 450 818T900 812V${H}H0Z`, "#23402F"),
  );
};

/** Shelves with something from every part of the course in its own jar. */
const formulas = (): string => {
  const jar = (x: number, y: number, thing: string, glow = "#BFE8DC") => at(x, y,
    rect(-56, -150, 112, 150, glow, 16, 'opacity=".28"') + at(0, -72, thing) + rect(-56, -150, 14, 150, "#FFFFFF", 7, 'opacity=".35"') + rect(-46, -172, 92, 26, WOOD_L, 7) + rect(-46, -156, 92, 10, WOOD_D, 4) + rect(-34, -36, 68, 24, "#F6EBCB", 3) + line("M-22 -24H22", DARK, 4));
  const spring = line("M0 -56V-44L-22 -36L22 -24L-22 -12L22 0L0 8V18", "#EAF3EC", 6) + ball(0, 34 - 6, 17);
  const magnet = path("M-34 26V-14A34 34 0 0 1 34 -14V26H14V-14A14 14 0 0 0 -14 -14V26Z", "#E0694A") + rect(-34, 12, 20, 18, "#EAF3EC") + rect(14, 12, 20, 18, "#EAF3EC");
  const atom = [0, 60, 120].map((turn) => g(ell(0, 0, 42, 15, "none", 'stroke="#8FE8F0" stroke-width="4"'), `transform="rotate(${turn})"`)).join("") + circ(0, 0, 10, FLARE);
  const lens = ell(0, 0, 14, 46, "#8FE8F0") + line("M-46 -20H0L44 12M-46 20H0L44 -12", "#F4C14B", 4);
  const planet = circ(0, 0, 25, "#F4C14B") + path("M-23 10A25 25 0 0 0 23 10Q0 22 -23 10Z", "#C98F2E") + ell(0, 2, 46, 11, "none", 'stroke="#EAF3EC" stroke-width="5" transform="rotate(-14)"');
  const flame = path("M0 34C-32 30 -34 0 -18 -20C-16 -8 -10 -4 -6 -4C-12 -30 4 -46 14 -56C12 -34 34 -20 30 6C28 26 16 34 0 34Z", FLARE) + path("M0 34C-16 32 -16 14 -6 2C-2 12 4 8 6 -8C18 4 18 32 0 34Z", "#FFC24A");
  const crystal = path("M0 -46L26 -16L16 36H-16L-26 -16Z", "#B9AFFF") + path("M0 -46L26 -16L16 36H0Z", "#8E6FE0") + path("M0 -46L-6 -12L0 36", "none", 'stroke="#fff" stroke-width="2"');
  const bolt = path("M8 -48L-26 6H-4L-12 44L28 -14H4Z", "#F4C14B");
  const shelf = (y: number) => rect(110, y, 680, 20, WOOD) + rect(110, y, 680, 6, WOOD_L) + rect(110, y + 20, 680, 8, "#4A2716");
  return canvas(
    [[0, "#0F4A46"], [1, "#16605A"]],
    circ(450, 560, 420, "#FFFFFF", 'opacity=".03"') + circ(450, 560, 300, "#FFFFFF", 'opacity=".03"') +
    rect(82, 264, 736, 560, "#4A2716", 10) + rect(110, 288, 680, 520, "#0A3432") +
    jar(212, 470, spring) + jar(370, 470, magnet) + jar(528, 470, atom) + jar(686, 470, lens) + shelf(470) + jar(212, 686 - 24, planet) + jar(370, 662, flame) + jar(528, 662, crystal) + jar(686, 662, bolt) + shelf(662) +
    rect(130, 700, 200, 96, WOOD, 6) + rect(350, 700, 200, 96, WOOD, 6) + rect(570, 700, 200, 96, WOOD, 6) + [230, 450, 670].map((x) => rect(x - 40, 722, 80, 30, "#F6EBCB", 3) + circ(x, 774, 8, "#F4C14B")).join("") +
    rect(0, 824, W, 76, "#0A3230") + rect(0, 818, W, 10, "#2C7A70"),
  );
};

/** Sheets on a school desk, one of them half worked out. */
const worksheet = (): string => {
  const sheet = (color: string, inner: string) => rect(-170, -220, 340, 440, "#0B2A27", 6, 'opacity=".25" transform="translate(8 10)"') + rect(-170, -220, 340, 440, color, 6) + inner;
  const row = (y: number, w: number) => line(`M-108 ${y}H${w}`, "#7F9599", 7);
  const n = (y: number) => circ(-136, y, 11, "#14606B");
  const work = n(-162) + row(-162, 120) + row(-138, 60) + line("M-104 -84L-10 -84L-104 -20Z", "#10282D", 5) + line("M20 -76H112M20 -50H84M20 -24H100", "#D9461A", 5) + n(26) + row(26, 124) + row(50, 30) + line("M-108 90H-20", "#10282D", 4) + n(136) + row(136, 104) + row(160, 70);
  return canvas(
    [[0, "#1F6B62"], [1, "#1F6B62"]],
    Array.from({ length: 10 }, (_, i) => rect(i * 90, 0, 45, 470, "#FFFFFF", 0, 'opacity=".04"')).join("") + circ(756, 168, 50, "#C98A4B") + circ(756, 168, 41, "#FFF6E2") + line("M756 168V140M756 168L776 178", DARK, 5) +
    path(`M0 470H900V${H}H0Z`, "#C98A4B") + rect(0, 462, W, 16, "#E0A860") + line("M0 580H900M0 700H900M0 812H900", "#B5783C", 4) +
    at(560, 630, sheet("#DDEBE6", row(-160, 110) + row(-134, 80)), 0.94, 11) + at(390, 620, sheet("#FFFFFF", work), 0.98, -6) +
    at(668, 690, g(rect(-150, -13, 230, 26, FLARE) + rect(-150, -13, 230, 9, "#FFA075") + rect(-150, 5, 230, 8, FLARE_D) + path("M80 -13L122 0L80 13Z", "#F6DDA6") + path("M108 -4.500L122 0L108 4.500Z", DARK) + rect(-172, -13, 24, 26, "#A9C6CC") + rect(-196, -13, 26, 26, "#F0A9B8", 8), 'transform="rotate(-128)"')) +
    path(`M0 850Q240 838 450 846T900 842V${H}H0Z`, "#123F3A"),
  );
};

/** A packed rucksack beside the trail, with the map of the way so far. */
const safe = (): string => {
  const pack = path("M-96 0Q-112 -10 -108 -60L-96 -190Q-88 -250 0 -250T96 -190L108 -60Q112 -10 96 0Z", FLARE) + path("M30 -248Q90 -238 96 -190L108 -60Q112 -10 96 0H50Q70 -120 30 -248Z", FLARE_D) +
    path("M-100 -176Q-60 -140 0 -140T100 -176L92 -214Q70 -252 0 -252T-92 -214Z", "#23414A") + rect(-14, -156, 28, 46, "#F4C14B", 5) + rect(-7, -136, 14, 16, "#23414A", 2) + rect(-70, -96, 140, 78, "#FFA075", 14) + rect(-70, -96, 140, 20, "#23414A", 8) +
    line("M-34 -250Q-34 -286 0 -286T34 -250", "#23414A", 11);
  const roll = rect(-128, -26, 256, 52, "#6CC5D0", 26) + circ(128, 0, 26, "#3F9DB0") + circ(128, 0, 13, "#6CC5D0") + rect(-74, -28, 14, 56, "#23414A") + rect(50, -28, 14, 56, "#23414A");
  const map = path("M-150 -86L-50 -104L50 -86L150 -104V70L50 88L-50 70L-150 88Z", "#FBF3DA") + path("M-50 -104L50 -86V88L-50 70Z", "#EFE0B4") + line("M-126 54Q-90 10 -40 24T36 -10T112 -56", FLARE, 7, 'stroke-dasharray="1 15"') + path("M112 -60V-92L136 -84L112 -74", FLARE) + circ(-126, 54, 8, DARK) + path("M-104 -30L-84 -62L-64 -30ZM64 44L84 12L104 44Z", "#4F9F88");
  return canvas(
    [[0, "#1C4C7A"], [0.45, "#5E9AC0"], [0.7, "#F3CF9E"], [0.8, "#FCE7BF"]],
    sun(230, 520, 54, "#FFF6D6", 3) + cloud(760, 180, 0.8, "#6FA5C6", "#588FB4") + peak(640, 700, 300, 560, 9, "#6B97BE", "#46749F", -1, "#FFFFFF", "#CFE2F0") + peak(140, 700, 170, 420, 4, "#6B97BE", "#46749F", -1, "#FFFFFF", "#CFE2F0") +
    line("M640 412V376", DARK, 4) + path("M640 374L666 383L640 393Z", FLARE) + hills(W, 690, 12, 5, H, "#3F7F78") + pinesOnHill(spread(10, 890, 26, 6), [W, 690, 12, 5], 34, 78, 4, "#2F6A67", 6) + hills(W, 768, 10, 9, H, "#1F5058", 2) +
    at(356, 832, pack, 1.12) + at(356, 540, roll, 0.9) + at(636, 792, map, 1.02, 5) + path(`M0 842Q240 824 450 836T900 832V${H}H0Z`, "#112F4E"),
  );
};

export const ROOM_ART: Record<RoomId, () => string> = { problems, sizes, cannot, believe, say, formulas, worksheet, safe };

/** Pictures for pages that are not one experiment: the home hero, the lesson peaks and the classroom. */
import {
  at, cannonBarrel, cannonCarriage, circ, cloud, ell, FLARE, hills, INK, line, path, peak, PEOPLE, person, pines, pinesOnHill, rect, sky, spread, stars, sun, svg,
} from "./kit";

/** The page color of the home page, which the hero's foreground runs into. */
export const NIGHT = "#0C2A30";
/** The hero is drawn on this canvas; the live shot uses the same units. */
export const HERO = { w: 1500, h: 760, cannon: { x: 712, y: 640 } };

/** A green dawn over a lake. Everything here stays still. */
export const heroScenery = (): string => {
  const { w, h } = HERO;
  const bars = (list: number[][], height: number, color: string) => list.map(([x, y, a]) => rect(x - a / 2, y, a, height, color, height / 2)).join("");
  return svg(w, h,
    sky(w, h, [[0, "#0D4350"], [0.5, "#19666C"], [0.63, "#6DB592"], [0.72, "#F3DF9C"], [0.8, "#FBE9B4"]]) +
    stars(w, 230, 70, 77, "#E8FFF2", (x, y) => (x < 760 && y > 24) || y < 62 || (x < 950 && y > 70)) +
    sun(1010, 470, 62, "#FFF6D6", 4, 0.13) + cloud(1330, 250, 0.9, "#4D9A8E", "#3A8580") + cloud(1190, 395, 0.55, "#D9E2A8", "#B7D3A0") +
    [[60, 150, 400, 3], [330, 140, 360, 7], [600, 120, 330, 12], [1240, 200, 380, 5], [1460, 250, 420, 9]].map(([x, a, b, seed]) =>
      peak(x, 590, a, b, seed, "#8FC79B", "#62A98F", x < 1010 ? 1 : -1, x === 60 || x > 1200 ? "#FFF6D6" : null, "#BFE0B4")).join("") +
    [[190, 150, 380, 21], [470, 118, 330, 4], [800, 84, 300, 16], [1130, 96, 310, 8], [1360, 150, 360, 2]].map(([x, a, b, seed]) =>
      peak(x, 606, a, b, seed, "#4F9F88", "#357F78", x < 1010 ? 1 : -1)).join("") +
    hills(w, 590, 12, 6, h, "#2C7A70") + pinesOnHill(spread(0, 1500, 74, 14), [w, 590, 12, 6], 18, 40, 5, "#24695F", 4) +
    // A lake with broken sunlight on it.
    path("M520 652Q640 612 860 610T1500 622V700H480Z", "#7DBC9C") + path("M520 652Q640 612 860 610T1500 622V632Q1100 616 860 620Q660 624 520 652Z", "#B9DDB0") +
    bars([[1010, 617, 118], [1004, 625, 92], [1018, 633, 132], [1000, 641, 84], [1012, 649, 104], [1006, 657, 66]], 4.6, "#FFF1C2") +
    bars([[820, 634, 60], [1180, 640, 84], [1290, 630, 60], [790, 650, 40], [1120, 658, 54]], 3, "#A9D6AE") +
    hills(w, 668, 12, 31, h, "#17544F", 2) + pinesOnHill([...spread(0, 420, 24, 3), ...spread(1240, 1500, 15, 6)], [w, 668, 12, 31, 2], 34, 86, 8, "#134A47", 6),
  );
};

/** What stands in front of the shot: the near hill and trees, then the crew. The barrel is drawn apart, as it turns. */
export const heroFront = {
  hill: (): string =>
    path(`M0 716Q220 688 430 690Q560 690 640 668Q720 648 800 672Q900 706 1060 708Q1300 700 1500 722V${HERO.h}H0Z`, NIGHT) +
    pines([24, 66, 118, 1392, 1440, 1486], (x) => (x < 200 ? 706 : 720), 70, 120, 4, NIGHT),
  barrel: cannonBarrel,
  carriage: cannonCarriage,
  crew: (): string => person(628, 675, 1.5, { ...PEOPLE.sam, legs: "#2B6F86", pose: "point" }) + person(584, 684, 1.42, { ...PEOPLE.mia, pose: "tablet" }),
};

/** Three mountains, one for each part of the course, as tall as its lesson count. */
export const lessonPeaks = (): string => {
  const [w, h, base] = [1240, 330, 300];
  const pale = (x: number, y: number, s: number) => cloud(x, y, s, "#FDEBB4", "#F4D98E");
  const flag = (x: number, y: number) => line(`M${x} ${y}V${y - 32}`, INK, 3.5) + path(`M${x} ${y - 33}L${x + 24} ${y - 25}L${x} ${y - 16}Z`, FLARE);
  return svg(w, h,
    circ(985, 92, 34, "#FFF6D6") + pale(80, 86, 0.8) + pale(690, 70, 0.7) + pale(1180, 150, 0.6) +
    [[90, 120, 260, 3], [480, 130, 300, 8], [830, 110, 280, 4], [1190, 90, 260, 6]].map(([x, a, b, seed]) => peak(x, base, a, b, seed, "#EFC777", "#E3B566", 1)).join("") +
    peak(262, base, 260, 500, 14, "#3FA08C", "#23766F", 1, "#FFFFFF", "#CFE7DC") + peak(742, base, 210, 420, 6, "#E0694A", "#B2452F", 1, "#FFFFFF", "#F3D3C4") + peak(1102, base, 105, 250, 9, "#6C5FC7", "#4A3E9E", 1, "#FFFFFF", "#D5D0F3") +
    path(`M0 ${base - 8}Q200 ${base - 22} 420 ${base - 6}T860 ${base - 10}T${w} ${base - 8}V${h}H0Z`, NIGHT) +
    pines([...spread(8, 120, 7, 2), ...spread(440, 540, 7, 5), ...spread(905, 985, 5, 9), 1210, 1228], () => base, 26, 58, 7, NIGHT) +
    flag(262, 41) + flag(742, 91) + flag(1102, 196),
  );
};

interface Kid {
  x: number;
  shirt: string;
  skin: string;
  hair: string;
  long?: boolean;
}
/** A class from the back row. The writing on the board is added by the page, in the site fonts. */
export const classroom = (): string => {
  const [w, h] = [700, 460];
  const kid = (y: number, s: number, { x, shirt, skin, hair, long }: Kid) => at(x, y,
    path("M-40 60Q-42 14 -14 8H14Q42 14 40 60Z", shirt) + rect(-8, -4, 16, 16, skin, 5) + ell(0, -22, 20, 23, hair) +
    (long ? path("M-20 -24Q-26 16 -14 24H14Q26 16 20 -24Z", hair) : path("M-17 -10Q-12 6 0 6T17 -10Z", skin)) + circ(-20, -16, 4, skin) + circ(20, -16, 4, skin), s);
  const desk = (y: number, s: number) => (x: number) => at(x, y,
    rect(-64, 0, 128, 9, "#E0A860", 3) + rect(-64, 6, 128, 5, "#A96F35", 2) + rect(-27, -36, 54, 36, "#122F33", 4) + rect(-23, -32, 46, 28, "#6CC5D0", 2) + circ(4, -20, 4, FLARE), s);
  const back: Kid[] = [
    { x: 166, shirt: "#D9563A", skin: "#8D5637", hair: "#1D1512" }, { x: 316, shirt: "#F4C14B", skin: "#E3AC83", hair: "#5B2A17", long: true },
    { x: 526, shirt: "#6C5FC7", skin: "#C98A62", hair: "#24130D" }, { x: 668, shirt: "#EAF3EC", skin: "#8D5637", hair: "#1D1512", long: true },
  ];
  const front: Kid[] = [
    { x: 62, shirt: "#2F8FD0", skin: "#E3AC83", hair: "#C98A4B", long: true }, { x: 262, shirt: "#EAF3EC", skin: "#C98A62", hair: "#24130D" },
    { x: 584, shirt: "#F4C14B", skin: "#8D5637", hair: "#1D1512" },
  ];
  return svg(w, h,
    rect(0, 0, w, h, "#1F6B62") +
    rect(24, 46, 104, 190, "#F7E7BC") + rect(32, 54, 88, 174, "#8FD0C6") + path("M32 180Q70 150 120 172V228H32Z", "#4B9C74") + circ(92, 92, 15, "#FFF6D6") + rect(72, 54, 7, 174, "#F7E7BC") + rect(32, 136, 88, 7, "#F7E7BC") +
    rect(168, 34, 500, 246, "#C98A4B", 6) + rect(180, 46, 476, 222, "#0F3A38", 2) + rect(180, 262, 476, 10, "#8A5628") +
    line("M214 240Q290 150 372 240", "#9FC9BC", 3, 'stroke-dasharray="1 9"') + circ(330, 206, 8, FLARE) + line("M470 238H620M470 238V214M620 214Q560 206 520 226T470 236", "#9FC9BC", 3) +
    [196, 344, 492, 636].map(desk(338, 0.8)).join("") + back.map((k) => kid(344, 0.8, k)).join("") +
    [100, 300, 540].map(desk(424, 1.15)).join("") + front.map((k) => kid(432, 1.18, k)).join(""),
  );
};

/** Pictures served from /art that belong to no single world. */
export const PICTURES: Record<string, () => string> = { hero: heroScenery, peaks: lessonPeaks, classroom };

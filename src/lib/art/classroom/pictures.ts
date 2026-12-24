/** The classroom behind the teacher page and the students' join screens. Drawn at build time, served from /teacher/art. */
import { at, circ, cloud, ell, FLARE, g, INK, line, path, rect, stars, svg } from "../kit";
import { chair, desk, pupil, PUPILS } from "./pupils";

/** The wall fills its box and keeps its middle, where the board hangs. */
const WALL = { w: 1500, h: 620, skirting: 560 };
const FRAME = "#F7E7BC";

interface Light {
  wall: string;
  panel: string;
  floor: string;
  sky: string;
  hill: string;
  view: string;
}
const DAY: Light = {
  wall: "#1F6B62", panel: "#1D665D", floor: "#174F4B", sky: "#8FD0C6", hill: "#4B9C74",
  view: circ(66, 44, 16, "#FFF6D6") + cloud(30, 78, 0.34, "#E4F5EE", "#BFE3DA"),
};
const EVENING: Light = {
  wall: "#234F60", panel: "#214B5B", floor: "#17343F", sky: "#2B2F6B", hill: "#1D2350",
  view: stars(100, 110, 26, 5, "#FFF6D6") + circ(64, 42, 15, "#FFF1C2") + circ(57, 38, 13, "#2B2F6B"),
};

/** A tall window, 116 by 216, with its top left corner at (x, y). */
const pane = (x: number, y: number, light: Light): string =>
  at(x, y,
    rect(0, 0, 116, 216, FRAME, 3) +
    `<svg x="8" y="8" width="100" height="200" viewBox="0 0 100 200">${rect(0, 0, 100, 200, light.sky) + light.view + path("M0 160Q34 124 62 142T100 128V200H0Z", light.hill)}</svg>` +
    rect(54, 8, 8, 200, FRAME) + rect(8, 92, 100, 8, FRAME) + rect(-8, 212, 132, 11, "#D9BE84", 3));

const clock = (x: number, y: number, hour: number): string =>
  at(x, y,
    circ(0, 0, 40, "#C98A4B") + circ(0, 0, 33, "#FFF8E4") +
    Array.from({ length: 12 }, (_, i) => line(i % 3 ? "M0 -28V-25" : "M0 -28V-22", INK, i % 3 ? 2 : 3.4, `transform="rotate(${i * 30})"`)).join("") +
    line("M0 0V-15", INK, 4, `transform="rotate(${hour * 30})"`) + line("M0 0V-22", INK, 3) + circ(0, 0, 3.6, INK));

/** Books, a globe and a spring on a shelf. The middle of the shelf is at (x, y). */
const shelf = (x: number, y: number): string => {
  const book = (left: number, height: number, width: number, color: string) => rect(left, -height, width, height, color, 1.5) + rect(left, -height + 8, width, 4, "#FFFFFF55");
  return at(x, y,
    book(-62, 50, 13, "#D9563A") + book(-48, 58, 11, "#F4C14B") + book(-36, 46, 14, "#6C5FC7") + book(-21, 54, 10, "#8FD0C6") +
    line("M28 -3V-9M16 -3H40", "#A96F35", 5) + circ(28, -30, 21, "#2F8FD0") + path("M14 -40Q22 -50 32 -47Q34 -38 26 -34Q18 -30 14 -40ZM30 -26Q40 -30 46 -24Q42 -14 34 -12Q28 -18 30 -26Z", "#7CC58B") +
    line("M28 -55A25 25 0 0 1 28 -5", "#D9A441", 3) +
    rect(-72, 0, 144, 9, "#C98A4B", 3) + path("M-56 9H-46V22ZM56 9H46V22Z", "#A96F35"));
};

/** A poster of an orbit. */
const poster = (x: number, y: number): string =>
  at(x, y,
    rect(0, 0, 118, 158, "#F7E7BC", 2) + rect(7, 7, 104, 144, "#241C66") + circ(59, 72, 17, "#FFC24A") + circ(59, 72, 27, "#FFC24A", 'opacity=".18"') +
    g(ell(59, 72, 45, 24, "none", 'stroke="#B9B2FF" stroke-width="2" stroke-dasharray="0 6" stroke-linecap="round"'), 'transform="rotate(-18 59 72)"') +
    circ(98, 50, 7, FLARE) + rect(24, 122, 70, 5, "#B9B2FF", 2.5) + rect(38, 134, 42, 5, "#6C5FC7", 2.5));

const wall = (light: Light, things = ""): string => {
  const { w, h, skirting } = WALL;
  const boards = Array.from({ length: 16 }, (_, i) => rect(i * 100 + 2, 0, 48, skirting, light.panel)).join("");
  return svg(w, h,
    rect(0, 0, w, h, light.wall) + boards +
    things +
    rect(0, skirting - 14, w, 14, "#C98A4B") + rect(0, skirting, w, h - skirting, light.floor));
};

const furniture = (light: Light, hour: number): string =>
  [30, 190, 350, 1346].map((x) => pane(x, 150, light)).join("") + clock(1096, 170, hour) + shelf(1096, 350) + poster(1196, 150);

/** Two rows of desks across the whole width. The middle seat of the front row is at x = 750. */
const ROWS = { w: 1500, h: 250 };
type Seating = "all" | "free-seat" | "nobody";

const rows = (seating: Seating): string => {
  const seat = (x: number, y: number, s: number, i: number, taken: boolean) => at(x, y, (taken ? pupil(PUPILS[i % PUPILS.length]) : "") + chair(), s);
  const back = [90, 255, 420, 585, 750, 915, 1080, 1245, 1410];
  const front = [30, 210, 390, 570, 750, 930, 1110, 1290, 1470];
  const clear = seating === "nobody";
  return svg(ROWS.w, ROWS.h,
    back.map((x) => desk(x + 34, 108, 0.82, clear)).join("") +
    back.map((x, i) => seat(x, 112, 0.82, i + 5, !clear)).join("") +
    front.map((x) => desk(x + 44, 206, 1.16, clear)).join("") +
    front.map((x, i) => seat(x, 214, 1.2, i, seating === "all" || (seating === "free-seat" && x !== 750))).join(""));
};

export const CLASSROOM_ART = {
  day: () => wall(DAY, furniture(DAY, 10)),
  evening: () => wall(EVENING, furniture(EVENING, 7)),
  bare: () => wall(DAY),
  class: () => rows("all"),
  "free-seat": () => rows("free-seat"),
  empty: () => rows("nobody"),
} satisfies Record<string, () => string>;

export type ClassroomArt = keyof typeof CLASSROOM_ART;

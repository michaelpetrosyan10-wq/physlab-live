/** Crystal mine: two carts, one rail. */
import { at, circ, ell, FLARE, FLARE_D, FLARE_L, halo, line, P, path, PEOPLE, person, rect, rng, spread, svg, type Look, type XY } from "@/lib/art/kit";
import { palette, SCENERY, type WorldArt, type WorldLook } from "./types";

const GROUND = "#08262F";
const GREEN = "#49C27F";

export const look: WorldLook = {
  scenes: { base: palette({ sky: "#0E4351", ground: GROUND, edge: "#C9DCDD", panel: "#061B22", motion: "#FFB08F", stored: "#8FEFB5" }) },
  // Room under the rail for sleepers and for the dots that the carts drop.
  strip: 68,
};

const PINK = ["#FF8FB8", "#D44E8D", "#FFD0E0"] as const;
const BLUE = ["#8CF0F0", "#37AEBE", "#D8FFFB"] as const;
/** One crystal growing from (x, y), leaning by `turn` degrees. */
const crystal = (x: number, y: number, s: number, turn: number, [lit, dark, tip]: readonly [string, string, string]): string =>
  at(x, y, path("M-8 0L-10 -26L-2 -38L8 -28L8 0Z", lit) + path("M-2 -38L8 -28L8 0L0 0L-1 -26Z", dark) + path("M-10 -26L-2 -38L-1 -26Z", tip), s, turn);

type CartKind = "orange" | "green";
/** How far each load rises above the rim, from nearly empty to heaped. */
const LOADS = [
  "M-28 -36L-14 -42L2 -40L16 -43L29 -36Z",
  "M-29 -36L-21 -47L-8 -44L2 -51L14 -45L23 -46L30 -36Z",
  "M-31 -36L-25 -50L-13 -52L-3 -61L11 -57L20 -50L27 -48L32 -36Z",
  "M-32 -36L-28 -53L-18 -58L-10 -70L4 -73L14 -64L24 -58L29 -46L33 -36Z",
];
const LOAD_SHADE = [
  "M2 -40L16 -43L29 -36H6Z", "M2 -51L14 -45L23 -46L30 -36H8L-4 -40Z", "M-3 -61L11 -57L20 -50L27 -48L32 -36H10L6 -46Z", "M4 -73L14 -64L24 -58L29 -46L33 -36H12L8 -52Z",
];

/** A cart of ore without its wheels, 74 wide. It stands on y = 6 once they are on. `load` runs from 0 to 3. */
export const cartBody = (kind: CartKind, load: number): string => {
  const orange = kind === "orange";
  const [side, dark, rim, gem] = orange ? [FLARE, FLARE_D, FLARE_L, PINK] : [GREEN, "#23875B", "#9BE8B5", BLUE];
  const top = [-38, -44, -50, -58][load];
  return crystal(-15, top + 8, 0.42 + load * 0.08, -14, gem) + crystal(12, top + 10, 0.34 + load * 0.07, 16, gem) +
    path(LOADS[load], "#7F9FA8") + path(LOAD_SHADE[load], "#5C7A84") + path("M-20 -40l7 -4l6 4ZM4 -39l6 -4l8 4Z", "#A9C2C8") +
    path("M-34 -34H34L26 -6H-26Z", side) + path("M12 -34H34L26 -6H9Z", dark) + path("M-34 -34H34L33 -30.4H-33Z", dark, 'opacity=".45"') +
    line("M-19 -30L-16 -9M19 -30L16 -9", orange ? "#A93410" : "#17613F", 2.2) +
    rect(-37, -39, 74, 7, rim, 2.4) + rect(14, -39, 23, 7, orange ? "#FF7F4F" : "#6FD798", 2.4) + rect(-29, -7, 58, 5, "#0A1A20", 2);
};
/** One wheel around its own center, radius 8, with spokes that show it turning. */
export const cartWheel = (): string =>
  circ(0, 0, 8, "#0A1A20") + circ(0, 0, 5.6, "#9DB7BD") + line("M-5 0H5M-2.5 -4.3L2.5 4.3M2.5 -4.3L-2.5 4.3", "#3E5961", 1.7) + circ(0, 0, 1.8, "#0A1A20");

/** The cart of the home tile. */
const mineCart = (kind: CartKind): string => cartBody(kind, 1) + [-15, 15].map((x) => circ(x, -2, 8, "#0A1A20") + circ(x, -2, 3, "#9DB7BD")).join("");

/* ---- The home tile ---- */

/** Three layers of rock around the light at the end of the tunnel, on 300 by 200. */
const cave = (): string =>
  rect(0, 0, 300, 200, "#9BE8CF") + rect(0, 0, 300, 200, "#4FBFB2", 0, 'opacity=".6"') +
  path("M0 0H300V200H0ZM92 200Q78 120 104 74Q132 38 172 48Q214 60 214 118Q220 170 206 200Z", "#1F7F86", 'fill-rule="evenodd"') +
  path("M0 0H300V200H0ZM56 200Q48 130 76 70Q104 22 164 26Q232 30 240 100Q250 160 242 200Z", "#155E6B", 'fill-rule="evenodd"') +
  path("M0 0H300V200H0ZM24 200Q22 150 38 104Q52 30 110 14L122 30L134 8Q180 0 206 14L214 40L228 20Q262 50 266 100L256 124L272 140Q276 180 272 200Z", "#0E4351", 'fill-rule="evenodd"');

export const tile: WorldArt["tile"] = () => {
  const [w, h] = [300, 200];
  return svg(w, h,
    cave() + crystal(44, 170, 1.05, 18, PINK) + crystal(32, 172, 0.7, -6, PINK) + crystal(262, 168, 1, -18, BLUE) + crystal(276, 172, 0.7, 10, BLUE) +
    crystal(196, 16, 0.65, 176, PINK) + crystal(82, 22, 0.7, 192, BLUE) +
    rect(0, 176, w, 26, GROUND) + spread(6, 296, 13, 3, 0).map((x) => rect(x - 8, 174, 16, 6, "#7A4B2B", 1)).join("") + rect(0, 170, w, 4, "#C9DCDD") +
    at(98, 164, mineCart("orange")) + at(206, 164, mineCart("green")) + line("M52 132H36M52 144H28M52 156H40", "#D8FFFB", 2.5),
  );
};

/* ---- Behind the experiment ---- */

/** A rough arch of rock, open below, as a list of points. `rx` by `ry` is the size of the opening. */
const arch = (cx: number, base: number, rx: number, ry: number, seed: number, rough: number, count = 22): XY[] => {
  const r = rng(seed);
  return Array.from({ length: count + 1 }, (_, i): XY => {
    const a = Math.PI * (1 - i / count);
    const k = i === 0 || i === count ? 1 : 1 + (r() - 0.5) * rough;
    return [cx + Math.cos(a) * rx * k, base - Math.sin(a) ** 0.72 * ry * k];
  });
};
const cavern = (cx: number, rx: number, ry: number, seed: number, rough: number, color: string, count?: number): string =>
  path(P(arch(cx, SCENERY.h, rx, ry, seed, rough, count)), color);

/** A stalactite hanging from y, lit on its left side. */
const spike = (x: number, y: number, w: number, long: number, lit: string, shade: string): string =>
  path(`M${x - w} ${y}L${x - w * 0.3} ${y + long * 0.6}L${x} ${y + long}L${x + w * 0.35} ${y + long * 0.5}L${x + w} ${y}Z`, lit) +
  path(`M${x + w * 0.1} ${y}L${x} ${y + long}L${x + w * 0.35} ${y + long * 0.5}L${x + w} ${y}Z`, shade);

/** A bunch of crystals on a flat ring of their own light. */
const cluster = (x: number, y: number, s: number, colors: typeof PINK | typeof BLUE): string =>
  at(x, y, ell(0, -26, 74, 58, colors[0], 'opacity=".08"') + ell(0, -20, 52, 40, colors[0], 'opacity=".1"') +
    crystal(-30, 2, 1, -24, colors) + crystal(27, 2, 1.12, 20, colors) + crystal(-11, 2, 1.7, -6, colors) + crystal(13, 2, 1.35, 8, colors) + crystal(-44, 3, 0.55, -36, colors) + crystal(43, 3, 0.6, 34, colors), s);

/** A lamp on a hook, hanging from y = 0. */
const lantern = (x: number, y: number): string =>
  at(x, y, halo(0, 40, 17, "#FFD98A", 3, 0.13) + line("M0 0V20", "#3A2415", 3) + path("M-9 26Q0 12 9 26Z", "#3A2415") + rect(-11, 26, 22, 28, "#FFE9A8", 3) + rect(-5, 32, 10, 19, "#FFB648", 5) +
    line("M-11 26V54M11 26V54M0 26V31", "#3A2415", 2.6) + rect(-13, 53, 26, 6, "#3A2415", 2));

/** One of the timber posts that hold up the roof. */
const prop = (x: number, top: number): string =>
  rect(x - 15, top, 30, SCENERY.h - top, "#7A4B2B") + rect(x - 15, top, 8, SCENERY.h - top, "#A36A3E") + rect(x + 9, top, 6, SCENERY.h - top, "#55321B") +
  line(`M${x + 1} ${top + 40}V${top + 130}M${x + 5} ${top + 170}V${top + 262}`, "#55321B", 2);

const miner = (x: number, y: number, s: number, who: Look): string =>
  at(x, y, ell(0, 1, 13, 2.6, "#061B22", 'opacity=".45"') + person(0, 0, 1, who) + path("M-6.6 -50.5Q-6 -58.5 0 -58.5Q6 -58.5 6.6 -50.5L9 -49.5V-48.4H-7Z", "#F4C14B") + circ(5, -53.5, 2.3, "#FFF9E2") + circ(5, -53.5, 5, "#FFF3C4", 'opacity=".35"'), s);

const pebbles = (seed: number): string => {
  const r = rng(seed);
  return spread(20, 1480, 26, seed).map((x) => {
    const s = 0.5 + r() * 0.9;
    return at(x, 500 + r() * 14, path("M-11 4L-8 -4L1 -7L9 -3L12 4Z", "#1C5966") + path("M1 -7L9 -3L12 4H2Z", "#114450"), s);
  }).join("");
};

/** The floor of the cave starts here. */
const FLOOR = 474;

export const scenery: WorldArt["scenery"] = {
  base: () => {
    const { w, h } = SCENERY;
    const beamY = 218;
    // Far off, light falls through a hole in the roof onto a lake.
    const lake =
      path(`M430 430H1080V${h}H400Z`, "#58C4B7") + path("M650 430H850L900 474H590Z", "#C9F7E2") +
      line("M470 442H560M610 450H680M812 444H890M930 454H1020M520 462H600M700 462H800M860 466H930", "#A9EFD6", 3) +
      [[520, 1.1], [556, 0.7], [946, 1.2], [986, 0.8], [905, 0.6]].map(([x, s]) => at(x, 432, path("M-14 0L-9 -34L0 -58L9 -30L15 0Z", "#4BB5AC") + path("M0 -58L9 -30L15 0H2Z", "#3AA09B"), s)).join("");
    return svg(w, h,
      rect(0, 0, w, h, "#0E4351") + cavern(750, 700, 420, 5, 0.09, "#125160", 26) + cavern(750, 590, 372, 11, 0.09, "#17636F") + cavern(745, 474, 330, 3, 0.1, "#1F7F86") + cavern(750, 372, 290, 8, 0.09, "#35A3A1") +
      cavern(748, 300, 252, 4, 0.08, "#7ED9C6", 18) + `<clipPath id="far"><path d="${P(arch(748, h, 300, 252, 4, 0.08, 18))}"/></clipPath><g clip-path="url(#far)">` +
      path(`M700 200H800L900 ${h}H600Z`, "#A9EFD6") + path(`M728 200H776L836 ${h}H664Z`, "#D3FAEA") + lake + "</g>" +
      // Teeth of rock at each depth.
      [[500, 268, 14, 44], [548, 246, 10, 30], [958, 250, 12, 40], [1004, 280, 14, 34]].map(([x, y, a, b]) => spike(x, y - 22, a, b, "#1F7F86", "#17636F")).join("") +
      [[340, 246, 20, 70], [394, 220, 13, 42], [1112, 222, 16, 58], [1160, 250, 20, 48]].map(([x, y, a, b]) => spike(x, y - 26, a, b, "#17636F", "#125160")).join("") +
      [[60, 190, 30, 92], [118, 190, 18, 50], [1400, 190, 26, 78], [1456, 190, 34, 110]].map(([x, y, a, b]) => spike(x, y, a, b, "#0B3844", "#08303B")).join("") +
      // Veins of crystal in the walls.
      [[262, 330, 0.62, 70, BLUE], [1236, 326, 0.66, -74, PINK], [96, 372, 0.6, 60, PINK], [1404, 372, 0.6, -58, BLUE]].map(([x, y, s, turn, c]) =>
        at(Number(x), Number(y), crystal(-9, 0, 1, -22, c as typeof PINK) + crystal(9, 0, 0.8, 18, c as typeof PINK) + crystal(0, 3, 1.3, 0, c as typeof PINK), Number(s), Number(turn))).join("") +
      path(P([[0, FLOOR + 6], [180, FLOOR - 4], [420, FLOOR + 4], [700, FLOOR], [980, FLOOR + 4], [1290, FLOOR - 5], [w, FLOOR + 5], [w, h], [0, h]]), "#0C3A46") +
      path(P([[380, FLOOR + 3], [700, FLOOR], [1010, FLOOR + 4], [1150, h], [240, h]]), "#13505C") + path(P([[560, FLOOR + 2], [700, FLOOR], [860, FLOOR + 2], [960, h], [470, h]]), "#1C6772") +
      cluster(420, 482, 0.6, BLUE) + cluster(1084, 482, 0.6, PINK) + // Both stand clear of the place where the carts usually meet.
      `<g transform="translate(1836 0) scale(-1 1)">${miner(918, 494, 1.12, { ...PEOPLE.sam, pose: "point" })}</g>` + miner(972, 494, 1.12, { ...PEOPLE.mia, pose: "tablet" }) +
      pebbles(9) +
      prop(236, beamY + 14) + prop(1264, beamY + 14) + line(`M250 ${beamY + 72}L306 ${beamY + 20}M1250 ${beamY + 72}L1194 ${beamY + 20}`, "#7A4B2B", 14) +
      rect(150, beamY - 8, 1200, 28, "#7A4B2B", 3) + rect(150, beamY - 8, 1200, 7, "#8F5A33", 3) + rect(150, beamY + 14, 1200, 6, "#55321B", 3) +
      line(`M330 ${beamY + 6}H520M640 ${beamY + 9}H820M930 ${beamY + 5}H1130`, "#55321B", 2) + [236, 1264].map((x) => circ(x - 6, beamY + 5, 3, "#C9DCDD") + circ(x + 6, beamY + 5, 3, "#C9DCDD")).join("") +
      lantern(452, beamY + 18) + lantern(1048, beamY + 18) +
      cluster(112, 512, 1.55, PINK) + cluster(1388, 512, 1.6, BLUE) + crystal(214, 518, 1.3, 24, BLUE) + crystal(1284, 518, 1.2, -24, PINK),
    );
  },
};

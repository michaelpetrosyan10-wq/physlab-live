/** A guitar in a warm room at night, close up. */
import { at, circ, FLARE, FLARE_D, FLARE_L, halo, line, path, rect, sky, svg } from "@/lib/art/kit";
import { palette, SCENERY, type WorldArt, type WorldLook } from "./types";

const GROUND = "#3D1512";
const NECK = "#4B1D17";

export const look: WorldLook = {
  scenes: { base: palette({ sky: "#2A0D0B", ground: GROUND, edge: "#6E3024", panel: "#1E0807" }) },
  // Room for the length of the string under it.
  strip: 60,
};

const grain = (rows: number, w: number, top: number): string =>
  Array.from({ length: rows }, (_, i) => top + i * 23).map((y, i) =>
    line(`M0 ${y}Q${w / 4} ${y - 6 + (i % 3) * 5} ${w / 2} ${y + 2}T${w} ${y - 2}`, "#CF7429", 2.4)).join("");
/** The sound hole and its inlaid ring, 188 across. */
const soundHole = (x: number, y: number): string =>
  circ(x, y, 94, "#7A2E17") + circ(x, y, 88, "#F3C98B") + circ(x, y, 82, "#7A2E17") + circ(x, y, 74, "#2A0D0B") +
  Array.from({ length: 40 }, (_, i) => (i / 40) * Math.PI * 2)
    .map((a, i) => circ(x + Math.cos(a) * 85, y + Math.sin(a) * 85, 2.2, i % 2 ? "#1F7D7A" : "#A8311F")).join("");
const fret = (x: number, y: number, h: number): string => rect(x, y, 5, h, "#D8C5A0") + rect(x, y, 2, h, "#FFF1D0");
/** The strings that are not being played, thickest at the top. */
const stillStrings = (ys: number[], w: number, k = 1): string =>
  ys.map((y, i) => line(`M0 ${y + 2.5 * k}H${w}`, "#260A08", 2 * k, 'opacity=".5"') +
    line(`M0 ${y}H${w}`, i > 1 ? "#E8D9BC" : "#C9A36A", (1.6 + (3 - i) * 0.6) * k)).join("");

export const tile: WorldArt["tile"] = () => {
  const [w, h] = [616, 200];
  // The plucked string is a one-loop envelope, drawn as stacked arcs.
  const arc = (a: number) => `M36 90Q326 ${90 - a * 2} 616 90`;
  return svg(w, h,
    rect(0, 0, w, h, "#E08A3C") + grain(9, w, 8) + soundHole(470, 92) + path("M412 46A74 74 0 0 1 528 46A90 90 0 0 0 412 46Z", "#170605") +
    rect(0, 10, 356, 160, NECK) + rect(0, 10, 356, 5, "#6E3024") + [34, 92, 154, 220, 290].map((x) => fret(x, 10, 160)).join("") +
    [124, 256].map((x) => circ(x, 90, 8, "#F3E4C4")).join("") + rect(350, 10, 8, 160, "#2A0D0B") + stillStrings([34, 62, 118, 146], w) +
    path("M36 90Q326 -86 616 90Q326 266 36 90Z", FLARE, 'opacity=".26"') + [-30, -16, 16, 30].map((a) => line(arc(a), "#FFC19F", 1.6, 'opacity=".8"')).join("") +
    line(arc(44), FLARE, 5) + line(arc(-44), FLARE_L, 2) + rect(0, 172, w, 30, GROUND),
  );
};

/* ---- Parts the scene places, because they follow the length of the string ---- */

/** Half the height of the neck in these drawings. */
export const NECK_HALF = 84;
/** Heights of the strings that are not played, from the middle of the neck, thickest first. */
export const STILL = [-58, -29, 29, 58];
/** Where the played string is wound up, from the nut. */
export const PEG = { x: -124, y: -6 };

/** The end of the neck with its tuning pegs. The nut is at x = 0 and the strings run in from the right. */
export const headstock = (): string => {
  const pegs = [[-56, -58], [-190, -29], [-190, 29], [-56, 58]] as const;
  const knob = (x: number, side: number) =>
    rect(x - 4, side > 0 ? 74 : -98, 8, 24, "#C9A36A") + rect(x - 17, side > 0 ? 94 : -122, 34, 28, "#F3E4C4", 9) + rect(x - 17, side > 0 ? 110 : -106, 34, 12, "#D3B98C", 6);
  return [-190, -124, -56].map((x) => knob(x, -1)).join("") + [-190, -56].map((x) => knob(x, 1)).join("") +
    path("M0 -80Q-22 -80 -34 -92H-226Q-262 -92 -270 -60Q-256 -34 -278 0Q-256 34 -270 60Q-262 92 -226 92H-34Q-22 80 0 80Z", "#6B2C1B") +
    path("M0 -80Q-22 -80 -34 -92H-226Q-262 -92 -270 -60L-268 -52Q-256 -80 -226 -80H-30Q-18 -70 0 -70Z", "#94452A") +
    path("M-34 92H-226Q-262 92 -270 60L-268 52Q-256 80 -226 80H-30L0 72V80Q-22 80 -34 92Z", "#4B1D17") +
    line("M-244 -14Q-232 -30 -220 -14T-196 -14T-172 -14", "#E0A24E", 4) + line("M-244 14Q-232 -2 -220 14T-196 14T-172 14", "#B9793A", 3) +
    pegs.map(([x, y]) => line(`M0 ${y}L${x} ${y}`, "#260A08", 3, 'opacity=".5" transform="translate(0 3)"') + line(`M0 ${y}L${x} ${y}`, "#D9C59E", 2.4)).join("") +
    line(`M0 0L${PEG.x} ${PEG.y}`, "#D9C59E", 2.8) + pegs.map(([x, y]) => circ(x, y, 11, "#2A0D0B") + circ(x, y, 8.5, "#D8C5A0") + circ(x - 2, y - 2, 3.5, "#FFF6DF")).join("") +
    circ(PEG.x, PEG.y, 15, "#2A0D0B");
};
/** The sound hole with the guard beside it that catches the pick. */
export const hole = (): string =>
  path("M-30 92Q36 104 96 30Q150 60 142 128Q128 176 62 170Q-4 160 -30 92Z", "#5A2013") + path("M-14 100Q40 112 100 48Q128 72 122 112Q60 132 -14 100Z", "#7A2E17") +
  soundHole(0, 0) + path("M-52 -52A74 74 0 0 1 60 -44A88 88 0 0 0 -52 -52Z", "#170605");
/** The bridge. The strings end on its white saddle, at x = 0. */
export const bridge = (): string =>
  path("M-16 -112Q-20 -84 -30 -76V76Q-20 84 -16 112Q18 122 34 104Q30 84 44 76V-76Q30 -84 34 -104Q18 -122 -16 -112Z", "#3A130D") +
  path("M-16 -112Q-20 -84 -30 -76V76L-24 80V-72Q-14 -82 -10 -114Z", "#7B3520") + rect(-4, -76, 9, 152, "#FFF6DF", 3) + rect(2, -76, 3, 152, "#D3B98C") +
  [...STILL, 0].map((y) => line(`M0 ${y}H26`, "#D9C59E", 2.4) + circ(27, y, 6.5, "#F3E4C4") + circ(27, y, 2.4, "#3A130D")).join("");
/** A finger reaching up from below, pressing the string down just left of x = 0. */
export const finger = (): string =>
  path("M-37 -4Q-37 -25 -18 -25Q1 -25 1 -4L7 96Q14 190 26 240H-72Q-52 170 -40 96Z", "#6E3E26") + path("M-34 -4Q-34 -22 -18 -22Q-3 -22 -3 -4L2 96Q8 190 18 240H-66Q-47 170 -36 96Z", "#9A6240") +
  path("M-34 -4Q-34 -22 -18 -22Q-12 -22 -10 -20Q-24 -12 -23 6L-26 96Q-36 180 -52 240H-66Q-47 170 -36 96Z", "#B57B54") +
  path("M-27 -5Q-27 -18 -18 -18Q-9 -18 -9 -5V4Q-18 10 -27 4Z", "#E9BFA0") + line("M-33 52Q-18 58 -2 52M-33 60Q-18 65 -2 59", "#7E4B2E", 2);

/* ---- Behind the experiment ---- */

/** A guitar amplifier, 190 by 210, standing on y = 0. */
const amp = (): string =>
  rect(-6, -216, 202, 216, "#3B1510", 10) + rect(0, -210, 190, 204, "#5A2418", 8) + rect(10, -158, 170, 142, "#7C4A2C", 4) +
  Array.from({ length: 11 }, (_, i) => line(`M${14 + i * 16} -156V-18`, "#6B3C22", 3)).join("") + circ(95, -87, 54, "#633620") + circ(95, -87, 34, "#54290F", 'opacity=".6"') +
  rect(10, -202, 170, 34, "#D9A441", 3) + [30, 56, 82, 108].map((x) => circ(x, -185, 8, "#2A0D0B") + line(`M${x} -185L${x + 4} -191`, "#F3E4C4", 2)).join("") +
  halo(154, -185, 6, "#FF9A5C", 3, 0.25) + circ(154, -185, 6, "#FFD9B0") + rect(60, -228, 70, 12, "#2A0D0B", 6);
/** A framed record on the wall. */
const record = (x: number, y: number, label: string): string => at(x, y,
  rect(-54, -54, 108, 108, "#8A4A2A", 3) + rect(-47, -47, 94, 94, "#F0D9B2") + circ(0, 0, 40, "#24100E") +
  [34, 28, 22].map((r) => circ(0, 0, r, "none", 'stroke="#4A2622" stroke-width="1.6"')).join("") + circ(0, 0, 14, label) + circ(0, 0, 2.6, "#F0D9B2"));
/** A string of small lamps hanging between two points. */
const garland = (x0: number, x1: number, y: number, sag: number, count: number): string => {
  const drop = (t: number) => y + sag * 4 * t * (1 - t);
  return line(`M${x0} ${y}Q${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}`, "#1B0706", 3) +
    Array.from({ length: count }, (_, i) => (i + 0.5) / count).map((t) => [x0 + (x1 - x0) * t, drop(t) + 11] as const)
      .map(([x, cy]) => halo(x, cy, 9, "#FFB45C", 3, 0.13) + rect(x - 3, cy - 12, 6, 7, "#1B0706") + circ(x, cy, 7, "#FFD68A") + circ(x - 2, cy - 2, 2.4, "#FFF6DF")).join("");
};
/** The body of the guitar, coming in from the right. */
const BODY = "M872 530V318Q872 214 980 192Q1090 172 1206 206Q1330 240 1400 180Q1440 146 1510 140V530Z";

export const scenery: WorldArt["scenery"] = {
  base: () => {
    const { w, h } = SCENERY;
    const boards = [118, 268, 424, 566, 720, 884, 1030, 1190, 1346].map((x) => rect(x, 0, 3, h, "#2A0D0B", 0, 'opacity=".35"')).join("");
    return svg(w, h,
      sky(w, h, [[0, "#2A0D0B"], [0.34, "#40150F"], [0.7, "#6B2718"], [1, "#7C3019"]]) + boards +
      circ(300, 400, 330, "#A8482A", 'opacity=".22"') + circ(300, 400, 220, "#C9643A", 'opacity=".2"') +
      record(500, 280, FLARE_D) + record(630, 274, "#1F7D7A") + record(760, 284, "#D9A441") + garland(-20, 410, 174, 26, 8) + circ(410, 174, 5, "#1B0706") +
      rect(0, 486, w, 40, "#3A130D") + rect(0, 486, w, 4, "#8A3C22") + at(26, 500, amp(), 1.12) +
      path(BODY, "#1B0706", 'opacity=".45" transform="translate(-14 10)"') + path(BODY, "#E08A3C") +
      `<clipPath id="body"><path d="${BODY}"/></clipPath><g clip-path="url(#body)">` +
      path("M860 130H1510V300Q1180 250 872 372Z", "#EDA052") + path("M860 530V470Q1200 520 1510 430V530Z", "#C9742C") + grain(17, w, 160) + "</g>" +
      line(BODY, "#FBE3B4", 7) + line(BODY, "#7A2E17", 2, 'transform="translate(6 6)"'),
    );
  },
};

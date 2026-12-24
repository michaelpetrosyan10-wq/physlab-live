/** The highland range, and three other places to fire a cannon. */
import {
  at, ball, cannon, circ, cloud, ell, FLARE, hills, line, P, path, peak, PEOPLE, person, pines, pinesOnHill, rect, sky, spread, stars, sun, svg, type XY,
} from "@/lib/art/kit";
import type { Params } from "@/lib/lab/types";
import { palette, SCENERY, type WorldArt, type WorldLook } from "./types";

const GROUND = "#17493C";

/** The same shadow falls across every little globe. */
const globe = (surface: string, shadow: string, opacity: number) =>
  surface + path("M36 1A28 28 0 0 1 36 55A40 40 0 0 0 36 1Z", shadow, `opacity="${opacity}"`);
const disc = (color: string) => circ(28, 28, 28, color);

function place({ gravity, airDensity, diameter, mass }: Params): string {
  if (gravity < 2.7 && airDensity < 0.02) return "moon";
  if (gravity < 6 && airDensity < 0.3) return "mars";
  return diameter >= 0.2 && mass <= 0.5 ? "beach" : "earth";
}

export const look: WorldLook = {
  scenes: {
    earth: palette({ sky: "#0D5A7A", ground: GROUND, edge: "#5DAF6E" }),
    mars: palette({ sky: "#7A2C1C", ground: "#5A2015", edge: "#E98A54" }),
    moon: palette({ sky: "#0B0F22", ground: "#2C3247", edge: "#D7DBE6" }),
    beach: palette({ sky: "#0F5C78", ground: "#5C3A1B", edge: "#FFF0C6" }),
  },
  pick: place,
  thumbs: {
    Earth: globe(disc("#2F8FD0") + path("M8 22q12 -14 26 -6q6 14 -10 18q-14 4 -16 -12ZM26 44q12 -8 22 0q-6 12 -18 10Z", "#7FD08A"), "#14407E", 0.55),
    Mars: globe(disc("#D9693F") + path("M4 20Q20 14 40 22T56 24V32Q36 34 24 28T1 32Z", "#B14E2C") + ell(20, 42, 7, 4, "#B14E2C"), "#6B2413", 0.6) + ell(28, 3, 9, 3, "#FFF1E6"),
    Moon: globe(disc("#C9CEDC") + [[18, 20, 6], [32, 38, 8], [14, 38, 3.5], [34, 13, 3.5]].map(([x, y, r]) => circ(x, y, r, "#A3AABF")).join(""), "#4C5470", 0.7),
    "Beach ball":
      disc("#9ADBE0") +
      path("M28 28Q14 12 20 1A28 28 0 0 1 44 5Q40 18 28 28ZM28 28Q48 24 56 32A28 28 0 0 1 40 53Q38 38 28 28ZM28 28Q22 46 10 49A28 28 0 0 1 1 22Q14 20 28 28Z", FLARE) + circ(28, 28, 4, "#F4C14B"),
  },
};

const SNOW = "#F6FFFA";
const SNOW_SHADE = "#C7E4E6";

export const tile: WorldArt["tile"] = () => {
  const [w, h] = [616, 490];
  // The trail widens as it comes toward us.
  const steps = 30;
  const near: XY[] = [];
  const far: XY[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const [x, y] = [92 + 318 * t, 392 - 540 * t + 322 * t * t];
    const [dx, dy] = [318, -540 + 644 * t];
    const k = (1.4 + 19 * Math.pow(t, 2.2)) / Math.hypot(dx, dy);
    near.push([x - dy * k, y + dx * k]);
    far.push([x + dy * k, y - dx * k]);
  }
  return svg(w, h,
    sky(w, h, [[0, "#0E6C97"], [0.4, "#3FA9C4"], [0.66, "#D4F0DC"]]) + sun(120, 104, 32, "#FFF6D5") +
    cloud(560, 330, 0.9, "#E4F6F1", "#B4DEDF") + cloud(250, 250, 0.55, "#DDF3F1", "#A9D7DF") + cloud(560, 70, 0.6, "#8CCBDA", "#6BB6CB") +
    peak(70, 386, 120, 280, 7, "#7DB9BE", "#5798A8", -1, SNOW, SNOW_SHADE) + peak(250, 386, 84, 240, 3, "#8CC5C4", "#63A5AF") +
    peak(450, 386, 124, 300, 11, "#7DB9BE", "#5798A8", -1, SNOW, SNOW_SHADE) + peak(610, 386, 90, 220, 5, "#8CC5C4", "#63A5AF") +
    hills(w, 372, 9, 5, h, "#7FC08F") + hills(w, 390, 8, 21, h, "#4B9C74") + pinesOnHill(spread(200, 610, 34, 3), [w, 390, 8, 21], 12, 24, 6, "#2F7D62") +
    path("M616 408Q470 394 380 410Q300 424 210 420Q320 440 440 434Q560 428 616 436Z", "#BFEDE4") +
    path("M0 404Q80 392 160 412Q260 440 400 442Q520 440 616 434V490H0Z", "#1F6149") + pines(spread(420, 610, 9, 8), () => 448, 30, 58, 5, GROUND) +
    path("M0 452Q200 436 330 450Q480 462 616 446V492H0Z", GROUND) + path(P([...near, ...far.reverse()]), "#FFFFFF") +
    [[520, 204, 6.5], [556, 232, 5.6], [586, 264, 4.8], [610, 298, 4.2]].map(([x, y, r]) => circ(x, y, r, "#FFFFFF")).join("") +
    ball(424, 172, 74) + cannon(80, 398, 59, 0.62) + person(42, 410, 0.68, { ...PEOPLE.sam, pose: "point" }),
  );
};

const boulder = (x: number, y: number, s: number, dark: string, lit: string): string =>
  at(x, y, path("M-24 4L-18 -14L-2 -20L16 -12L24 4Z", dark) + path("M-18 -14L-2 -20L16 -12L0 -8Z", lit), s);
/** A shallow crater. `near` puts the lit rim on the near side. */
const crater = (x: number, y: number, a: number, k: number, dark: string, rim: string, near: boolean): string => {
  const sweep = near ? [0, 1] : [1, 0];
  return ell(x, y, a, a * k, dark) + path(`M${x - a} ${y}A${a} ${a * k} 0 0 ${sweep[0]} ${x + a} ${y}A${a} ${a * (k - 0.04)} 0 0 ${sweep[1]} ${x - a} ${y}Z`, rim);
};
const mesa = (x: number, y: number, a: number, h: number, lit: string, shade: string, band: string): string => {
  const p = (points: XY[]) => P(points.map(([u, v]) => [x + a * u, y - h * v] as const));
  return path(p([[0, 0], [0.12, 0.4], [0.15, 1], [0.62, 1.04], [0.86, 1], [0.89, 0.42], [1, 0]]), lit) +
    path(p([[0, 0], [0.12, 0.4], [0.15, 1], [0.4, 1.02], [0.36, 0.5], [0.42, 0]]), shade) +
    path(p([[0.14, 0.8], [0.875, 0.8], [0.88, 0.68], [0.13, 0.68]]), band);
};

export const scenery: WorldArt["scenery"] = {
  earth: () => {
    const { w, h } = SCENERY;
    return svg(w, h,
      sky(w, h, [[0, "#0D5A7A"], [0.36, "#1A7B9C"], [0.72, "#8FD3D3"], [0.9, "#E6F5D8"]]) + sun(1408, 270, 42, "#FFF6D5") +
      cloud(118, 262, 0.95, "#CFEBEE", "#93CAD6") + cloud(232, 226, 0.5, "#A9D7E0", "#7DBCCB") + cloud(640, 330, 0.5, "#CDEBEA", "#A6D9DB") + cloud(905, 318, 0.7, "#DDF3EE", "#B2DEDD") +
      [[150, 190, 380, 7], [420, 130, 320, 3], [760, 170, 400, 11], [1080, 125, 330, 5], [1390, 140, 400, 13]].map(([x, a, b, seed], i) =>
        i % 2 ? peak(x, 470, a, b, seed, "#8CC5C4", "#63A5AF", 1) : peak(x, 470, a, b, seed, "#7DB9BE", "#5798A8", 1, SNOW, SNOW_SHADE)).join("") +
      hills(w, 438, 16, 5, h, "#7FC08F", 4) + hills(w, 462, 12, 21, h, "#4B9C74", 4) + pinesOnHill(spread(20, 1480, 70, 3), [w, 462, 12, 21, 4], 18, 38, 6, "#2F7D62") +
      path("M1500 486Q1200 470 1000 486Q860 500 700 494Q900 516 1180 508Q1380 502 1500 510Z", "#BFEDE4") +
      hills(w, 500, 7, 2, h, "#2E7D5B", 3) + pines([...spread(330, 460, 6, 8), ...spread(1330, 1490, 8, 4)], () => 512, 46, 84, 11, "#1F6149"),
    );
  },
  mars: () => {
    const { w, h } = SCENERY;
    return svg(w, h,
      sky(w, h, [[0, "#7A2C1C"], [0.36, "#A64328"], [0.72, "#E89A5E"], [0.92, "#FBD9A2"]]) +
      circ(1412, 268, 20, "#FFF8E6") + [64, 53, 42, 31].map((r) => circ(1412, 268, r, "#CFE6F2", 'opacity=".16"')).join("") +
      line("M120 210Q300 190 520 214M700 180Q860 166 1040 186", "#C9653D", 10, 'opacity=".6"') +
      peak(1010, 480, 210, 760, 4, "#D9784A", "#BC5E3A", 1) +
      mesa(60, 480, 300, 130, "#CF6A40", "#AD5030", "#B85936") + mesa(520, 480, 210, 84, "#CF6A40", "#AD5030", "#B85936") + mesa(1240, 480, 330, 150, "#C4603A", "#9E452A", "#AB4F30") +
      hills(w, 466, 10, 8, h, "#B9542F", 4) + [[260, 478, 60], [820, 482, 84], [1180, 476, 46]].map(([x, y, a]) => crater(x, y, a, 0.13, "#8E3A20", "#E08A58", false)).join("") +
      hills(w, 496, 8, 12, h, "#933B22", 4) + [[380, 506, 1], [410, 510, 0.6], [980, 508, 1.3], [1430, 508, 1.5], [700, 510, 0.7]].map(([x, y, s]) => boulder(x, y, s, "#6E2A18", "#C4603A")).join(""),
    );
  },
  moon: () => {
    const { w, h } = SCENERY;
    const earthrise =
      circ(1210, 220, 62, "#2F8FD0") + path("M1170 190q26 -26 54 -8q12 22 -14 34q-26 8 -40 -26ZM1196 250q24 -14 44 0q-12 24 -34 14ZM1236 176q16 4 24 20l-18 4Z", "#7FD08A") +
      line("M1156 218Q1190 206 1228 222M1190 262Q1226 252 1262 252M1180 176Q1206 168 1230 172", "#FFFFFF", 5) + path("M1232 162A62 62 0 0 1 1232 278A84 84 0 0 0 1232 162Z", "#0B0F22", 'opacity=".72"');
    return svg(w, h,
      rect(0, 0, w, h, "#0B0F22") + stars(w, 400, 230, 19, "#FFFFFF", (x, y) => y < 185 && (x < 640 || x > 980)) + at(196, 56, earthrise) +
      path("M-10 520V430Q120 330 300 400Q420 440 520 420Q700 350 880 410Q1000 450 1120 420Q1320 340 1510 410V520Z", "#7E869E") +
      path("M-10 430Q120 330 300 400Q230 390 190 430Q120 380 -10 460ZM520 420Q700 350 880 410Q760 400 720 440Q640 400 520 420ZM1120 420Q1320 340 1510 410V440Q1420 390 1330 430Q1260 390 1120 420Z", "#AEB5C8") +
      hills(w, 462, 12, 9, h, "#9CA3B8", 4) + [[230, 482, 70], [640, 474, 46], [900, 490, 96], [1330, 480, 64]].map(([x, y, a]) => crater(x, y, a, 0.14, "#6B7289", "#E3E7F0", true)).join("") +
      hills(w, 500, 7, 4, h, "#7E869E", 4) + [[420, 512, 0.8], [1080, 512, 1.1], [1450, 512, 0.9]].map(([x, y, s]) => boulder(x, y, s, "#5A6178", "#D7DBE6")).join(""),
    );
  },
  beach: () => {
    const { w, h } = SCENERY;
    return svg(w, h,
      sky(w, h, [[0, "#0F5C78"], [0.36, "#187E95"], [0.7, "#8ADBD0"], [0.85, "#FFF3CF"]]) + sun(1404, 278, 46, "#FFF6D5", 2, 0.18) +
      cloud(130, 262, 0.9, "#CFEBEC", "#96CFD4") + cloud(860, 330, 0.6, "#E2F6F0", "#B4E0DC") +
      rect(0, 400, w, 130, "#149A9F") + rect(0, 400, w, 6, "#8FE8D8") + line("M80 422H230M420 432H560M700 420H900M1050 436H1200M1290 422H1440M260 446H380M820 448H960", "#5FD0C8", 4) +
      path("M900 402Q1010 356 1140 372Q1250 384 1330 402Z", "#2E8E7D") + path("M900 402Q1010 356 1140 372Q1060 376 1000 402Z", "#4BB08D") +
      path("M640 402L640 340Q700 366 706 396L640 396ZM632 402V352Q604 380 600 396H632Z", "#FFFFFF") + path("M590 400H722L704 418H606Z", FLARE) +
      path("M0 474Q300 452 700 470T1500 462V520H0Z", "#E9FBF4") + path("M0 482Q300 462 700 478T1500 470V520H0Z", "#F7DDA0") + hills(w, 504, 5, 3, h, "#EBC981", 3) +
      path("M1380 512Q1396 420 1440 340L1454 346Q1416 430 1404 512Z", "#8A5628") +
      path("M1448 344Q1370 280 1300 330Q1372 310 1448 344Q1380 330 1340 400Q1396 350 1448 344Q1470 270 1540 280Q1480 300 1448 344Q1500 330 1540 380Q1490 350 1448 344Q1440 270 1390 250Q1430 300 1448 344Z", "#1E7364") +
      line("M330 512L300 400", "#FFFFFF", 6) + path("M206 440Q230 366 304 372Q372 378 400 418Q300 400 206 440Z", "#F4C14B") + path("M270 418Q270 376 304 372Q330 384 336 404Q302 402 270 418Z", "#FFFFFF"),
    );
  },
};

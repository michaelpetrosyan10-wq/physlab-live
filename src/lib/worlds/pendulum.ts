/** Inside the clock tower. */
import { at, ball, circ, ell, line, P, path, PEOPLE, person, r1, rect, svg, type XY } from "@/lib/art/kit";
import { palette, SCENERY, type WorldArt, type WorldLook } from "./types";

const GROUND = "#0C2F2A";
const WALL = "#174D42";

export const look: WorldLook = {
  scenes: { base: palette({ sky: WALL, ground: GROUND, edge: "#2B7461", panel: "#082420", stored: "#A9E8FF" }) },
  strip: 18,
};

/** A toothed wheel turning about its own center. `turn` names a CSS animation from MOVING. */
function gear(x: number, y: number, r: number, teeth: number, fill: string, hole: string, turn = ""): string {
  const edge: XY[] = [];
  for (let i = 0; i < teeth; i++) {
    for (const [offset, k] of [[-0.28, 0.86], [-0.17, 1], [0.17, 1], [0.28, 0.86]]) {
      const a = ((i + offset) * 2 * Math.PI) / teeth;
      edge.push([x + Math.cos(a) * r * k, y + Math.sin(a) * r * k]);
    }
  }
  const spokes = Array.from({ length: 5 }, (_, i) => {
    const a = (i * 2 * Math.PI) / 5;
    return line(`M${x} ${y}L${r1(x + Math.cos(a) * r * 0.68)} ${r1(y + Math.sin(a) * r * 0.68)}`, fill, r * 0.13);
  }).join("");
  return `<g class="${turn}" style="transform-origin:${x}px ${y}px">` +
    path(P(edge), fill) + circ(x, y, r * 0.62, hole) + spokes + circ(x, y, r * 0.2, fill) + circ(x, y, r * 0.08, hole) + "</g>";
}

/** Motion inside the picture itself. It stops for people who ask for less movement. */
const MOVING = `<style>.swing{animation:sw 2.6s ease-in-out infinite alternate}@keyframes sw{from{transform:rotate(-20deg)}to{transform:rotate(20deg)}}
.spin{animation:sp 14s linear infinite}.nips{animation:sp 11s linear infinite reverse}@keyframes sp{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>`;

const bricks = (rows: number, columns: number): string =>
  Array.from({ length: rows }, (_, i) =>
    Array.from({ length: columns }, (_, j) => ((i * 7 + j * 5) % 4 === 0 ? rect(j * 58 - (i % 2) * 28, i * 34 + 6, 50, 26, "#1E5B4E", 3) : "")).join(""),
  ).join("");

export const tile: WorldArt["tile"] = () => {
  const [w, h] = [300, 490];
  const rod = 196;
  const [dx, dy] = [Math.sin(0.36) * rod, Math.cos(0.36) * rod];
  const hours = Array.from({ length: 12 }, (_, i) =>
    rect(146, 46, 8, i % 3 ? 14 : 22, "#6D4318", 0, `transform="rotate(${i * 30} 150 128)"`)).join("");
  return svg(w, h,
    MOVING + rect(0, 0, w, h, WALL) + bricks(13, 6) + path("M92 180L-30 462H222L214 180Z", "#2B7461") + path("M120 200L64 462H196L190 200Z", "#3B8A70") +
    circ(150, 128, 104, "#0E3831") + circ(150, 128, 95, "#C8923B") + circ(150, 128, 89, "#FFE9A8") + path("M150 39A89 89 0 0 1 150 217A120 120 0 0 0 150 39Z", "#FBD37A") +
    hours + line("M150 128L118 78", "#4A2B10", 7) + line("M150 128L205 104", "#4A2B10", 5) + line("M61 128H239M150 39V217", "#C8923B", 2.5) +
    gear(44, 262, 46, 12, "#B07A2C", WALL, "spin") + gear(258, 246, 36, 10, "#8A5C22", WALL, "nips") + gear(268, 318, 40, 11, "#C8923B", WALL, "spin") +
    rect(0, 222, w, 16, "#5B3517") + rect(0, 222, w, 5, "#8A5628") + rect(138, 214, 24, 34, "#C8923B", 3) + rect(138, 214, 8, 34, "#F0C368", 3) +
    path(`M${r1(150 - dx)} ${r1(240 + dy)}A${rod} ${rod} 0 0 0 ${r1(150 + dx)} ${r1(240 + dy)}`, "none", 'stroke="#F6E3AE" stroke-width="2.5" stroke-dasharray="1 9" stroke-linecap="round"') +
    rect(0, 462, w, 30, GROUND) + rect(0, 462, w, 4, "#2B7461") +
    `<g class="swing" style="transform-origin:150px 240px">` + line(`M150 240V${240 + rod}`, "#F0C368", 5) + ball(150, 240 + rod, 27) +
    circ(150, 240 + rod, 27, "none", 'stroke="#F0C368" stroke-width="4"') + "</g>" + circ(150, 240, 6, "#5B3517"),
  );
};

/** The brass block that holds the pivot, which is at the origin. */
export const bearing = (): string =>
  rect(-26, -24, 52, 14, "#8A5C22", 3) + path("M-20 -12H20L15 14Q0 24 -15 14Z", "#C8923B") + path("M-20 -12H-8L-6 18Q-12 17 -15 14Z", "#F0C368") +
  circ(0, 2, 8, "#5B3517") + circ(0, 2, 4, "#F0C368") + [-20, 20].map((x) => circ(x, -17, 3, "#F0C368")).join("");

/** The great glass dial, seen from inside the tower with the evening behind it. */
function dial(x: number, y: number, r: number): string {
  const spoke = (i: number, from: number, to: number) => {
    const a = (i * Math.PI) / 6;
    return `M${r1(x + Math.sin(a) * from)} ${r1(y - Math.cos(a) * from)}L${r1(x + Math.sin(a) * to)} ${r1(y - Math.cos(a) * to)}`;
  };
  const twelve = Array.from({ length: 12 }, (_, i) => i);
  const ring = (k: number, width: number, color: string) => circ(x, y, r * k, "none", `stroke="${color}" stroke-width="${width}"`);
  return circ(x, y, r * 1.62, "#3B8A70", 'opacity=".4"') + circ(x, y, r * 1.36, "#5FAE86", 'opacity=".32"') +
    circ(x, y, r * 1.12, "#0E3831") + circ(x, y, r * 1.05, "#C8923B") + circ(x, y, r, "#FFE9A8") +
    path(`M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}A${r1(r * 1.35)} ${r1(r * 1.35)} 0 0 0 ${x} ${y - r}Z`, "#FBD98B") +
    circ(x, y, r * 0.66, "#FFF1C4") +
    line(twelve.map((i) => spoke(i, r * 0.2, r)).join(""), "#D7A856", 2.4) + ring(0.66, 3.5, "#C8923B") + ring(0.2, 3, "#C8923B") +
    line(twelve.map((i) => spoke(i, r * (i % 3 ? 0.76 : 0.72), r * 0.93)).join(""), "#8A5C22", 9, 'style="stroke-linecap:butt"') +
    line(spoke(10.2, 0, r * 0.52), "#8A5C22", 9) + line(spoke(2.2, 0, r * 0.8), "#8A5C22", 6) + circ(x, y, 10, "#8A5C22") + circ(x, y, 4, "#F0C368");
}

/** A narrow arched window onto the evening sky, with its foot at (x, y). */
const lancet = (x: number, y: number, s: number): string =>
  at(x, y,
    path("M-30 0V-96Q-30 -134 0 -150Q30 -134 30 -96V0Z", "#0E3831") + path("M-22 -6V-94Q-22 -124 0 -138Q22 -124 22 -94V-6Z", "#F9C98A") +
    path("M-22 -6V-94Q-22 -124 0 -138Q22 -124 22 -94V-70Q0 -78 -22 -62Z", "#8FC7B4") + path("M-22 -6V-30L-10 -42L0 -32L10 -46L22 -34V-6Z", "#4B9C74") +
    line("M0 -138V-6M-22 -48H22M-22 -92H22", "#0E3831", 4) + rect(-36, -4, 72, 9, "#2B7461", 2), s);

export const scenery: WorldArt["scenery"] = {
  base: () => {
    const { w, h } = SCENERY;
    const [cx, cy, r] = [750, 338, 142];
    /** A brass weight on its chain, hanging from the beams. */
    const weight = (x: number, y: number) =>
      line(`M${x} 0V${y}`, "#2B7461", 3, 'stroke-dasharray="7 6"') + circ(x, y, 5, "#F0C368") + rect(x - 15, y + 4, 30, 66, "#C8923B", 5) + rect(x - 15, y + 4, 10, 66, "#F0C368", 5) +
      rect(x - 15, y + 16, 30, 4, "#8A5C22") + rect(x - 15, y + 54, 30, 4, "#8A5C22");
    const boards = Array.from({ length: 19 }, (_, i) => 750 + (i - 9) * 74);
    return svg(w, h,
      rect(0, 0, w, h, WALL) + bricks(15, 27) +
      path("M560 0L300 520H1200L940 0Z", "#1D5A4B", 'opacity=".7"') +
      lancet(452, 420, 1.2) + lancet(1048, 420, 1.2) +
      dial(cx, cy, r) +
      // The works on both sides
      line("M196 0V340M1322 0V320", "#10392F", 12) +
      gear(196, 316, 104, 18, "#8A5C22", WALL) + gear(330, 408, 62, 12, "#C8923B", WALL) + gear(62, 424, 74, 13, "#B07A2C", WALL) + gear(70, 236, 54, 11, "#6E4A1E", WALL) +
      gear(1322, 300, 116, 19, "#8A5C22", WALL) + gear(1180, 402, 66, 12, "#C8923B", WALL) + gear(1452, 424, 78, 13, "#B07A2C", WALL) + gear(1462, 226, 58, 11, "#6E4A1E", WALL) +
      weight(388, 268) +
      // Floor, lit by the dial
      rect(0, 474, w, 46, "#10392F") + rect(0, 474, w, 5, "#2B7461") + ell(750, 500, 330, 20, "#1C5647") + ell(750, 500, 210, 13, "#2F7A60") +
      line(boards.map((x) => `M${r1(750 + (x - 750) * 0.93)} 480L${r1(750 + (x - 750) * 1.16)} 520`).join(""), "#0C2F2A", 2) +
      ell(527, 501, 16, 3, "#0C2F2A") + person(527, 500, 1.18, { ...PEOPLE.sam, pose: "point" }) +
      ell(974, 502, 16, 3, "#0C2F2A") + person(974, 501, -1.14, { ...PEOPLE.mia, pose: "tablet" }) +
      rect(0, 514, w, 6, "#0A2824"),
    );
  },
};

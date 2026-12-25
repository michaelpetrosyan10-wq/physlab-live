/** The things in the sketches: flat shapes, about one unit large, standing on (0, 0) or centered there. y goes up. */

import type { Thing } from "@/lib/lessons/sketch";
import type { V, V3 } from "./geo";

/** "x" is a line color, "x.fill" a bold flat color and "x.soft" a pale one. "main" is the color of the thing, which an author can change. */
export interface Layer {
  d?: string;
  /** A disc: middle and radius. */
  c?: V3;
  fill?: string;
  line?: string;
  w?: number;
  /** Letters on it, in the size of a label. */
  text?: string;
  at?: V;
}
export interface ThingArt {
  color: string;
  /** Where forces act, and how far it reaches from there: right, up. */
  middle: V;
  half: V;
  layers: Layer[];
}

const SUN_RAYS = Array.from({ length: 12 }, (_, i) => {
  const at = (r: number, a: number) => `${(r * Math.cos(a)).toFixed(3)} ${(r * Math.sin(a)).toFixed(3)}`;
  const a = (i * Math.PI) / 6;
  return `M${at(0.56, a - 0.11)} L${at(0.72, a)} L${at(0.56, a + 0.11)} Z`;
}).join("");
const wheel = (x: number, y: number, r: number): Layer[] => [{ c: [x, y, r], fill: "dark", line: "board", w: 1.5 }, { c: [x, y, r * 0.42], fill: "light" }];

export const THINGS: Record<Thing, ThingArt> = {
  block: { color: "gold.fill", middle: [0, 0.5], half: [0.5, 0.5], layers: [{ d: "M-.5 0H.5V1H-.5Z", fill: "main" }] },
  crate: { color: "gold.fill", middle: [0, 0.5], half: [0.5, 0.5], layers: [{ d: "M-.5 0H.5V1H-.5Z", fill: "main" }, { d: "M-.5 .2H.5M-.5 .8H.5M-.34 .2L.34 .8", line: "dark", w: 2.4 }, { d: "M-.5 0H.5V1H-.5Z", line: "dark", w: 2.4 }] },
  ball: { color: "orange.fill", middle: [0, 0], half: [0.5, 0.5], layers: [{ c: [0, 0, 0.5], fill: "main" }] },
  car: {
    color: "orange.fill", middle: [0, 0.5], half: [1, 0.5],
    layers: [
      { d: "M-1 .2V.48Q-1 .6 -.88 .62L-.64 .66L-.4 .94Q-.34 1 -.24 1H.16Q.26 1 .34 .94L.64 .64L.88 .58Q1 .55 1 .42V.2Z", fill: "main" },
      { d: "M-.48 .66L-.27 .9H-.06V.66ZM.03 .66V.9H.17L.45 .66Z", fill: "light" }, ...wheel(-0.56, 0.2, 0.2), ...wheel(0.56, 0.2, 0.2),
    ],
  },
  "car-above": {
    color: "orange.fill", middle: [0, 0], half: [1, 0.42],
    layers: [
      { d: "M-.88 -.42H.62Q1 -.4 1 -.16V.16Q1 .4 .62 .42H-.88Q-1 .42 -1 .3V-.3Q-1 -.42 -.88 -.42Z", fill: "main" },
      { d: "M.12 -.31Q.24 0 .12 .31L.38 .36Q.54 0 .38 -.36ZM-.72 -.33Q-.62 0 -.72 .33L-.54 .3Q-.47 0 -.54 -.3Z", fill: "dark" },
    ],
  },
  person: {
    color: "blue.fill", middle: [0, 0.95], half: [0.3, 0.9],
    layers: [
      { d: "M-.19 0H-.02V.66H.02V0H.19V.9H-.19Z", fill: "person" },
      { d: "M-.29 .72Q-.32 .72 -.32 .8V1.22Q-.32 1.42 -.12 1.42H.12Q.32 1.42 .32 1.22V.8Q.32 .72 .29 .72H.21V1.1H.19V.78H-.19V1.1H-.21V.72Z", fill: "main" },
      { c: [0, 1.63, 0.18], fill: "skin" },
    ],
  },
  weight: { color: "gold.fill", middle: [0, 0.33], half: [0.34, 0.33], layers: [{ c: [0, 0.64, 0.1], line: "ink", w: 3 }, { d: "M-.36 .06Q-.36 0 -.3 0H.3Q.36 0 .36 .06L.28 .5Q.27 .57 .2 .57H-.2Q-.27 .57 -.28 .5Z", fill: "main" }] },
  wheel: {
    color: "blue.fill", middle: [0, 0], half: [0.5, 0.5],
    layers: [{ c: [0, 0, 0.5], fill: "main" }, { c: [0, 0, 0.39], fill: "board" }, { d: "M-.4 0H.4M0 -.4V.4M-.28 -.28L.28 .28M-.28 .28L.28 -.28", line: "main", w: 3 }, { c: [0, 0, 0.09], fill: "main" }],
  },
  boat: { color: "orange.fill", middle: [0, 0], half: [1, 0.35], layers: [{ d: "M-.9 -.34Q.3 -.44 1 0Q.3 .44 -.9 .34Q-1 0 -.9 -.34Z", fill: "main" }, { d: "M-.68 -.2Q.1 -.24 .44 0Q.1 .24 -.68 .2Z", fill: "light" }] },
  plane: {
    color: "orange.fill", middle: [0, 0], half: [1, 0.3],
    layers: [{ d: "M-.98 .08L-1.06 .5H-.84L-.52 .12Z", fill: "main" }, { d: "M-1 .02Q-.9 .16 -.6 .16H.56Q1 .15 1 .02Q1 -.12 .66 -.14H-.7Q-.95 -.1 -1 .02Z", fill: "main" }, { d: "M.2 -.02L-.36 -.4H-.12L.48 -.02Z", fill: "dark" }],
  },
  jet: { color: "orange.fill", middle: [0, 0], half: [1, 0.5], layers: [{ d: "M1 0Q.6 .12 .3 .13L-.62 .62L-.86 .6L-.42 .12L-.7 .1L-.95 .26H-1L-.9 0L-1 -.26H-.95L-.7 -.1L-.42 -.12L-.86 -.6L-.62 -.62L.3 -.13Q.6 -.12 1 0Z", fill: "main" }] },
  rocket: {
    color: "blue.fill", middle: [0, 0.7], half: [0.3, 0.75],
    layers: [{ d: "M-.2 .06L-.42 -.12V.22L-.2 .5ZM.2 .06L.42 -.12V.22L.2 .5Z", fill: "person" }, { d: "M-.22 0V.86Q-.2 1.24 0 1.5Q.2 1.24 .22 .86V0Z", fill: "main" }, { c: [0, 0.86, 0.11], fill: "light" }],
  },
  train: {
    color: "green.fill", middle: [0, 0.55], half: [1, 0.5],
    layers: [{ d: "M-1 .18V.92Q-1 1 -.92 1H.46Q.84 .98 1 .42V.18Z", fill: "main" }, { d: "M-.86 .58H-.5V.84H-.86ZM-.36 .58H0V.84H-.36ZM.14 .58H.78Q.68 .82 .44 .84H.14Z", fill: "light" }, ...wheel(-0.62, 0.16, 0.16), ...wheel(-0.16, 0.16, 0.16), ...wheel(0.6, 0.16, 0.16)],
  },
  balloon: { color: "orange.fill", middle: [0, 0], half: [0.42, 0.5], layers: [{ d: "M0 -.5L-.08 -.62H.08Z", fill: "main" }, { d: "M0 .5C.3 .5 .42 .28 .42 .06C.42 -.2 .16 -.44 0 -.52C-.16 -.44 -.42 -.2 -.42 .06C-.42 .28 -.3 .5 0 .5Z", fill: "main" }] },
  sun: { color: "gold.fill", middle: [0, 0], half: [0.7, 0.7], layers: [{ d: SUN_RAYS, fill: "main" }, { c: [0, 0, 0.47], fill: "main" }] },
  planet: { color: "blue.fill", middle: [0, 0], half: [0.5, 0.5], layers: [{ c: [0, 0, 0.5], fill: "main" }, { d: "M-.44 .23Q-.1 .3 0 .1Q.14 -.06 -.08 -.14Q-.24 -.2 -.2 -.42Q-.5 -.26 -.5 0Q-.5 .13 -.44 .23ZM.2 .45Q.42 .36 .49 .08Q.3 .04 .22 .18Q.1 .3 .2 .45Z", fill: "green.fill" }] },
  moon: { color: "quiet.fill", middle: [0, 0], half: [0.5, 0.5], layers: [{ c: [0, 0, 0.5], fill: "main" }, { c: [-0.16, 0.14, 0.12], fill: "quiet.soft" }, { c: [0.18, -0.12, 0.09], fill: "quiet.soft" }] },
  lamp: { color: "gold.fill", middle: [0, 0], half: [0.36, 0.45], layers: [{ d: "M-.15 -.28H.15V-.5Q.15 -.56 .09 -.56H-.09Q-.15 -.56 -.15 -.5Z", fill: "quiet.fill" }, { d: "M-.15 -.28Q-.17 -.16 -.28 -.06C-.5 .2 -.3 .52 0 .52C.3 .52 .5 .2 .28 -.06Q.17 -.16 .15 -.28Z", fill: "main" }] },
  eye: { color: "blue.fill", middle: [0, 0], half: [0.55, 0.3], layers: [{ d: "M-.55 0Q0 .52 .55 0Q0 -.52 -.55 0Z", fill: "light", line: "dark", w: 2.4 }, { c: [0, 0, 0.2], fill: "main" }, { c: [0, 0, 0.09], fill: "dark" }] },
  source: { color: "quiet.fill", middle: [-0.6, 0], half: [0.6, 0.38], layers: [{ d: "M-1.1 -.38H-.28V-.15H0V.15H-.28V.38H-1.1Z", fill: "main" }] },
  detector: { color: "purple.fill", middle: [0.35, 0], half: [0.4, 0.42], layers: [{ d: "M.6 -.09H.95V.09H.6Z", fill: "quiet.fill" }, { d: "M0 -.42V.42H.26Q.68 .38 .68 0Q.68 -.38 .26 -.42Z", fill: "main" }] },
  magnet: {
    color: "orange.fill", middle: [0, 0], half: [1, 0.3],
    layers: [{ d: "M-1 -.3H0V.3H-1Z", fill: "blue.fill" }, { d: "M0 -.3H1V.3H0Z", fill: "main" }, { text: "S", at: [-0.72, 0] }, { text: "N", at: [0.72, 0] }],
  },
  compass: { color: "orange.fill", middle: [0, 0], half: [0.5, 0.5], layers: [{ c: [0, 0, 0.5], fill: "light", line: "dark", w: 3 }, { d: "M.4 0L0 .12V-.12Z", fill: "main" }, { d: "M-.4 0L0 .12V-.12Z", fill: "blue.fill" }] },
  clock: { color: "light", middle: [0, 0], half: [0.5, 0.5], layers: [{ c: [0, 0, 0.5], fill: "main", line: "dark", w: 3 }, { d: "M0 .43V.34M0 -.43V-.34M.43 0H.34M-.43 0H-.34", line: "dark", w: 2.4 }, { d: "M0 0V.3", line: "orange.fill", w: 4 }, { c: [0, 0, 0.05], fill: "dark" }] },
  flame: { color: "orange.fill", middle: [0, 0.4], half: [0.3, 0.45], layers: [{ d: "M0 .95C.02 .62 .34 .56 .34 .28C.34 .08 .18 0 0 0C-.18 0 -.34 .08 -.34 .28C-.34 .44 -.22 .5 -.18 .66C-.06 .6 -.02 .76 0 .95Z", fill: "main" }, { d: "M0 .46C.02 .32 .16 .28 .16 .16C.16 .06 .08 .03 0 .03C-.08 .03 -.16 .06 -.16 .16C-.16 .26 -.02 .3 0 .46Z", fill: "gold.fill" }] },
  // The right hand from the front: its wrist comes from the right, four fingers curl toward us, and the thumb is up.
  hand: {
    color: "skin", middle: [0, 0], half: [0.6, 0.55],
    layers: [
      { d: "M.42 -.44H.98V.36H.42Z", fill: "blue.fill" },
      { d: "M-.3 .3C-.34 .42 -.22 .6 -.2 .78L-.17 1.06C-.15 1.24 .11 1.24 .12 1.05C.13 .84 .16 .72 .24 .62C.36 .5 .52 .46 .62 .36V-.4Q.4 -.56 .1 -.54H-.3Z", fill: "main", line: "dark", w: 2.6 },
      ...[0.23, -0.02, -0.27, -0.5].map((y, i): Layer => {
        const [x0, x1] = [[-0.5, 0.3], [-0.55, 0.34], [-0.52, 0.3], [-0.44, 0.2]][i];
        const [low, high] = [y - 0.01, y + (i === 3 ? 0.21 : 0.24)];
        const m = (low + high) / 2;
        return { d: `M${x0 + 0.12} ${low}H${x1 - 0.12}Q${x1} ${low} ${x1} ${m}Q${x1} ${high} ${x1 - 0.12} ${high}H${x0 + 0.12}Q${x0} ${high} ${x0} ${m}Q${x0} ${low} ${x0 + 0.12} ${low}Z`, fill: "main", line: "dark", w: 2.6 };
      }),
    ],
  },
  water: { color: "orange.fill", middle: [0, 0], half: [0.6, 0.5], layers: [{ c: [0.46, -0.36, 0.25], fill: "light", line: "dark", w: 2 }, { c: [-0.46, -0.36, 0.25], fill: "light", line: "dark", w: 2 }, { c: [0, 0, 0.42], fill: "main" }] },
  meter: { color: "light", middle: [0, 0], half: [0.5, 0.5], layers: [{ c: [0, 0, 0.5], fill: "main", line: "dark", w: 3 }, { d: "M0 -.22L.2 .3", line: "orange.fill", w: 4 }, { c: [0, -0.22, 0.06], fill: "dark" }] },
  plate: { color: "quiet.fill", middle: [0, 0], half: [1, 0.08], layers: [{ d: "M-1 -.08H1V.08H-1Z", fill: "main" }] },
  mirror: { color: "blue.fill", middle: [0, 0], half: [1, 0.08], layers: [{ d: "M-1 -.14H1V0H-1Z", fill: "quiet.soft" }, { d: "M-1 0H1", line: "main", w: 6 }] },
};

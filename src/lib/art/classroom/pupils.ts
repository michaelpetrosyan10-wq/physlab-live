/**
 * Students seen from the back row. Small enough to send to the browser, where the
 * live room seats them as they join.
 */
import { at, circ, ell, FLARE, line, path, rect } from "../kit";

type Hair = "short" | "long" | "bun" | "puffs" | "curls" | "tail" | "scarf";

interface Pupil {
  shirt: string;
  skin: string;
  /** For a scarf, the color of the cloth. */
  hair: string;
  style: Hair;
}

const HEAD = (color: string) => ell(0, -22, 20, 23, color);
const NAPE = (skin: string) => path("M-15 -7Q0 0 15 -7Q11 6 0 6T-15 -7Z", skin);

const HAIR: Record<Hair, (hair: string, skin: string) => string> = {
  short: (hair, skin) => HEAD(hair) + NAPE(skin),
  long: (hair) => HEAD(hair) + path("M-20 -24Q-26 16 -14 24H14Q26 16 20 -24Z", hair),
  bun: (hair, skin) => circ(0, -47, 9, hair) + HEAD(hair) + NAPE(skin),
  puffs: (hair, skin) => circ(-18, -40, 11, hair) + circ(18, -40, 11, hair) + HEAD(hair) + NAPE(skin),
  curls: (hair, skin) =>
    NAPE(skin) + [[-15, -34], [0, -41], [15, -34], [-20, -21], [20, -21], [-13, -10], [13, -10], [0, -9], [0, -22]].map(([x, y]) => circ(x, y, 11.5, hair)).join(""),
  tail: (hair, skin) => HEAD(hair) + NAPE(skin) + ell(0, -2, 7, 21, hair) + rect(-7, -21, 14, 5, "#F4C14B", 2.5),
  scarf: (cloth) => ell(0, -22, 21, 24, cloth) + path("M-21 -24Q-29 6 -25 22Q0 30 25 22Q29 6 21 -24Z", cloth) + line("M9 -6Q16 8 11 23", "#0000002E", 3),
};

/** Twelve classmates, in seating order. */
export const PUPILS: readonly Pupil[] = [
  { shirt: "#D9563A", skin: "#8D5637", hair: "#1D1512", style: "short" },
  { shirt: "#F4C14B", skin: "#E3AC83", hair: "#5B2A17", style: "long" },
  { shirt: "#6C5FC7", skin: "#C98A62", hair: "#24130D", style: "short" },
  { shirt: "#EAF3EC", skin: "#6B3F28", hair: "#1D1512", style: "puffs" },
  { shirt: "#2F8FD0", skin: "#E3AC83", hair: "#C98A4B", style: "tail" },
  { shirt: "#17394A", skin: "#C98A62", hair: "#E58A9B", style: "scarf" },
  { shirt: "#F4C14B", skin: "#6B3F28", hair: "#1D1512", style: "curls" },
  { shirt: "#EAF3EC", skin: "#E3AC83", hair: "#A5552C", style: "bun" },
  { shirt: "#D9563A", skin: "#C98A62", hair: "#24130D", style: "long" },
  { shirt: "#2F8FD0", skin: "#8D5637", hair: "#1D1512", style: "short" },
  { shirt: "#6C5FC7", skin: "#E3AC83", hair: "#8A4B2A", style: "curls" },
  { shirt: "#F4C14B", skin: "#C98A62", hair: "#24130D", style: "bun" },
];

/** One student from behind: hair top at y = -56, shoulders at y = 8, with (0, 0) at the neck. */
export function pupil({ shirt, skin, hair, style }: Pupil): string {
  const ears = style === "scarf" ? "" : circ(-20, -16, 4, skin) + circ(20, -16, 4, skin);
  return path("M-40 60Q-42 14 -14 8H14Q42 14 40 60Z", shirt) + rect(-8, -4, 16, 16, skin, 5) + HAIR[style](hair, skin) + ears;
}

/** The back of a wooden chair, seen from behind. It stands in front of whoever sits on it. */
export const chair = (): string =>
  rect(-32, 26, 64, 13, "#E0A860", 5) + rect(-32, 46, 64, 13, "#C98A4B", 5) + rect(-29, 26, 7, 60, "#A96F35", 3) + rect(22, 26, 7, 60, "#A96F35", 3);

/** A desk, with an open laptop running the class experiment unless it is `clear`. */
export const desk = (x: number, y: number, s: number, clear = false): string =>
  at(x, y,
    rect(-64, 0, 128, 9, "#E0A860", 3) + rect(-64, 6, 128, 5, "#A96F35", 2) + (clear ? rect(-57, 9, 7, 80, "#A96F35") + rect(50, 9, 7, 80, "#A96F35") : rect(-27, -36, 54, 36, "#122F33", 4) + rect(-23, -32, 46, 28, "#6CC5D0", 2) +
    path("M-23 -9Q0 -16 23 -9V-4H-23Z", "#3E9A78") + circ(4, -20, 4, FLARE)), s);

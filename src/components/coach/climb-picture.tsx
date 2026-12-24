"use client";

import { cloud, FLARE, hills, INK, peak, person, pines, rect, sky, spread, sun } from "@/lib/art/kit";
import type { Level } from "@/lib/coach/types";
import type { WayUp } from "@/lib/study/coach-memory";

/** The three levels in plain words. */
export const LEVELS: Record<Level, string> = { 1: "First steps", 2: "Like the lesson", 3: "A stretch" };

const [W, H] = [900, 1160];
/** One ledge of the mountain for each level. Everything that matters lies in the middle, because narrow screens crop the sides. */
const LEDGE = { from: 212, wide: 158, low: 1070, up: 92 };
const left = (level: Level) => LEDGE.from + (level - 1) * LEDGE.wide;
const top = (level: Level) => LEDGE.low - (level - 1) * LEDGE.up;

/** The land behind, in the colors of the lesson list. Drawn once. */
const LAND = [
  sky(W, H, [[0, "#FBD48A"], [0.45, "#FBD48A"], [0.72, "#FDE9B8"], [1, "#FDE9B8"]]),
  sun(700, 500, 48, "#FFF6D6", 3, 0.2), cloud(170, 560, 1, "#FDEBB4", "#F4D98E"), cloud(640, 660, 0.8, "#FDEBB4", "#F4D98E"),
  peak(90, 980, 300, 420, 3, "#EFC777", "#E3B566", 1), peak(820, 980, 340, 460, 8, "#EFC777", "#E3B566", -1),
  peak(560, 1000, 420, 620, 14, "#5FAE99", "#3B8C83", 1, "#FFFFFF", "#D8EBE0"), peak(130, 1020, 250, 460, 6, "#7DBBA4", "#58A08F", 1),
  hills(W, 990, 14, 6, H, "#2C7A70"), pines([...spread(6, 196, 9, 3), ...spread(715, 896, 9, 5)], () => 1012, 46, 104, 7, "#1F655D"),
].join("");
/** The mountain itself, and the ground that the page goes on from. */
const ROCK = [
  `<path d="M150 ${H}L${LEDGE.from} ${LEDGE.low}H${left(2)}V${top(2)}H${left(3)}V${top(3)}H${left(3) + LEDGE.wide}Q${left(3) + LEDGE.wide + 60} ${top(3) + 120} 780 ${H}Z" fill="#173F3C"/>`,
  ([1, 2, 3] as const).map((level) => rect(left(level) - 3, top(level) - 4, LEDGE.wide + 6, 10, "#4F9F7C", 5)).join(""),
  rect(0, H - 16, W, 20, "#173F3C"),
].join("");
const CLIMBER = person(0, 0, 1.95, { top: FLARE, legs: "#17394A", skin: "#8D5637", hair: "#1D1512", bag: "#F4C14B" });

interface Props {
  way: WayUp;
  goal: Level;
}

/** The way back up as a small climb. Two flags go up at the goal, one for each right answer in a row. */
export function ClimbPicture({ way: { at, lights }, goal }: Props) {
  const said = `You are at the level “${LEVELS[at]}”. The goal is two right in a row at the level “${LEVELS[goal]}”. ${lights === 0 ? "None yet." : lights === 1 ? "You have one." : "You have both."}`;
  return (
    <svg role="img" aria-label={said} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="block size-full">
      <g dangerouslySetInnerHTML={{ __html: LAND + ROCK }} />
      {([1, 2, 3] as const).map((level) => (
        <g key={level} opacity={level > goal && level !== at ? 0.55 : 1}>
          {LEVELS[level].split(/ (?=\S+$)/).map((words, i) => (
            <text key={words} x={left(level) + LEDGE.wide / 2} y={top(level) + 42 + i * 29} textAnchor="middle" fontSize="28" fontWeight="700" fill="#fff" className="font-display">{words}</text>
          ))}
        </g>
      ))}
      {[0, 1].map((n) => {
        const x = left(goal) + 80 + n * 38, y = top(goal) - 4, up = n < lights;
        return (
          <g key={n}>
            <path d={`M${x} ${y}V${y - 96}`} stroke={INK} strokeWidth="5" strokeLinecap="round" />
            {/* A flag that is not won yet is only drawn where it will be. */}
            <path d={`M${x} ${y - 95}l31 13l-31 13z`} fill={up ? FLARE : "none"} stroke={INK} strokeWidth={up ? 0 : 2.5} strokeDasharray="1 6" strokeLinecap="round" />
          </g>
        );
      })}
      <g className="transition-[translate] duration-700" style={{ translate: `${left(at) + 38}px ${top(at) - 4}px` }} dangerouslySetInnerHTML={{ __html: CLIMBER }} />
    </svg>
  );
}

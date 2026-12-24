/** The id of a made problem says how to make it again: "new:slope.two-points:2:81723" is lesson, idea, level and number. No screen code here. */
import type { Level } from "./types";

export const madeId = (lesson: string, idea: string, level: Level, seed: number): string => `new:${lesson}.${idea}:${level}:${seed}`;
export const isMade = (id: string): boolean => id.startsWith("new:");
export function readMade(id: string): { lesson: string; idea: string; level: Level; seed: number } | null {
  const m = /^new:([a-z0-9-]+)\.([a-z0-9-]+):([123]):(\d{1,9})$/.exec(id);
  return m && { lesson: m[1], idea: m[2], level: Number(m[3]) as Level, seed: Number(m[4]) };
}

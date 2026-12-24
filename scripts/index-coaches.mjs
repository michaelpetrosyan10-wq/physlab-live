/** Writes src/lib/coach/index.ts: which lessons have a coach, and how to load each one only when it is needed. */
import { readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const at = (path) => fileURLToPath(new URL(`../src/lib/coach/${path}`, import.meta.url));
const slugs = readdirSync(at("lessons")).filter((f) => f.endsWith(".ts")).map((f) => f.slice(0, -3)).sort();
writeFileSync(at("index.ts"), `/* Written by scripts/index-coaches.mjs. Do not edit. */
import type { LessonCoach } from "./types";

/** One file for each lesson. It is loaded when someone asks why an answer was wrong, and not before. */
const COACHES: Record<string, () => Promise<{ coach: LessonCoach }>> = {
${slugs.map((slug) => `  "${slug}": () => import("./lessons/${slug}"),`).join("\n")}
};

export const hasCoach = (lesson: string): boolean => Object.hasOwn(COACHES, lesson);
export const loadCoach = async (lesson: string): Promise<LessonCoach | null> => (hasCoach(lesson) ? (await COACHES[lesson]()).coach : null);
`);
console.log(`${slugs.length} lessons have a coach`);

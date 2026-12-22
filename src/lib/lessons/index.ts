import { PART_1 } from "./part1";
import { PART_1B } from "./part1b";
import { PART_1C } from "./part1c";
import { PART_1D } from "./part1d";
import type { Lesson } from "./types";

export * from "./types";

/** Finished lessons, in teaching order. See docs/course-plan.md for the topics covered. */
export const COURSE_PARTS: { title: string; lessons: Lesson[] }[] = [
  { title: "Motion, light and heat", lessons: [...PART_1, ...PART_1B, ...PART_1C, ...PART_1D] },
];

export const LESSONS = COURSE_PARTS.flatMap((part) => part.lessons);

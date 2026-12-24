import type { LessonCoach } from "@/lib/coach/types";
import type { Lesson } from "@/lib/lessons/types";
import { keyOf } from "./keys";
import { isQuestion, type Question } from "./questions";

/** What /lessons/why/<lesson> holds: one lesson's questions, for a review that is opened by its address. */
export interface AskedFile {
  title: string;
  questions: { key: string; step: Question }[];
  /** The key of each other step by its title, to send someone back to it. */
  steps: Record<string, string>;
  /** Titles of the earlier lessons that this lesson's coach sends people to. */
  before: Record<string, string>;
}

export function askedFile(lesson: Lesson, coach: LessonCoach | null, course: readonly Lesson[]): AskedFile {
  const wanted = new Set(coach?.ideas.flatMap((idea) => idea.before?.lesson ?? []));
  return {
    title: lesson.title,
    questions: lesson.steps.flatMap((step) => (isQuestion(step) ? [{ key: keyOf(step), step }] : [])),
    steps: Object.fromEntries(lesson.steps.flatMap((step) => (isQuestion(step) ? [] : [[step.title, keyOf(step)]]))),
    before: Object.fromEntries(course.filter(({ slug }) => wanted.has(slug)).map(({ slug, title }) => [slug, title])),
  };
}

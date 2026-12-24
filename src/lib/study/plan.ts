import { topicOf } from "@/lib/art/lessons/map";
import type { Topic } from "@/lib/art/lessons/topics";
import type { Lesson } from "@/lib/lessons/types";
import { deeperParts } from "./deeper";
import { keyOf } from "./keys";
import { allBefore, buildsOn, helpedBy, onMainRoad } from "./path";
import { sameIdea, spareQuestions, type Link } from "./questions";
import { sittings, stepMinutes, type Sitting } from "./sittings";
import { textsOf, wordsOf, type Word } from "./words";

export interface LessonLink {
  slug: string;
  title: string;
}

/** Everything a teacher prepares around one lesson. Made when the site is built, so the browser gets only this lesson's part. */
export interface Plan {
  keys: string[];
  /** For each step, the first step of its deeper part, or -1. */
  part: number[];
  sittings: Sitting[];
  /** Minutes for each deeper part, by its first step. */
  deeper: Record<number, number>;
  buildsOn: LessonLink[];
  helpedBy: LessonLink[];
  /** Lessons whose questions suit a warm-up, nearest first. */
  before: string[];
  /** Keys of the questions that may come back on another day. */
  spare: string[];
  sameIdea: Record<string, Link[]>;
  words: Word[];
  /** The next lesson of the main road, when that is not simply the next lesson. */
  roadNext: (LessonLink & { question: string; topic: Topic }) | null;
  /** The lesson that the text calls "the last lesson", when the main road went past it. */
  roadGap: (LessonLink & { says: string }) | null;
}

/** How lessons speak of the ones right before them, and how far back that is. */
const SAYS: [says: string, back: number][] = [["the last lesson", 1], ["two lessons ago", 2]];

export function planFor(lesson: Lesson, course: readonly Lesson[]): Plan {
  const { slug, steps, minutes } = lesson;
  const part = deeperParts(steps), each = stepMinutes(steps, minutes);
  const deeper: Record<number, number> = {};
  part.forEach((head, i) => {
    if (head >= 0) deeper[head] = (deeper[head] ?? 0) + each[i];
  });
  for (const head in deeper) deeper[head] = Math.max(1, Math.round(deeper[head]));
  const links = (slugs: readonly string[]) => course.filter((l) => slugs.includes(l.slug)).map(({ slug, title }) => ({ slug, title }));
  const here = course.indexOf(lesson);
  const next = course.findIndex((l, i) => i > here && onMainRoad(l.slug));
  const text = steps.flatMap((step, i) => (part[i] < 0 ? textsOf(step) : [])).join("\n").toLowerCase();
  const [says, back] = SAYS.find(([says, back]) => here >= back && !onMainRoad(course[here - back].slug) && new RegExp(`\\b${says}\\b`).test(text)) ?? [];
  return {
    keys: steps.map(keyOf),
    part,
    sittings: sittings(lesson),
    deeper,
    buildsOn: links(buildsOn(slug)),
    helpedBy: links(helpedBy(slug)),
    before: allBefore(slug).slice(0, 12),
    spare: spareQuestions(lesson).map(({ key }) => key),
    sameIdea: sameIdea(lesson, course),
    words: wordsOf(lesson, course),
    roadNext: next > here + 1 ? { slug: course[next].slug, title: course[next].title, question: course[next].question, topic: topicOf(course[next].slug) } : null,
    roadGap: onMainRoad(slug) && says && back ? { says, ...links([course[here - back].slug])[0] } : null,
  };
}

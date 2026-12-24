"use client";

import { useEffect, useMemo, useState } from "react";
import { hasCoach, loadCoach } from "@/lib/coach";
import { isMade } from "@/lib/coach/id";
import type { About, Idea, LessonCoach } from "@/lib/coach/types";
import { aboutOf, ideaOf, type Asked } from "@/lib/study/coach-lines";
import { remade } from "@/lib/study/coach-make";
import type { AskedFile } from "@/lib/study/coach-file";

const once = <T>(load: (lesson: string) => Promise<T | null>) => {
  const known = new Map<string, Promise<T | null>>();
  /** Fetched once. Null when that failed; the next call tries again. */
  return (lesson: string): Promise<T | null> => {
    const old = known.get(lesson);
    if (old) return old;
    const file = load(lesson).catch(() => null).then((result) => {
      if (!result) known.delete(lesson);
      return result;
    });
    known.set(lesson, file);
    return file;
  };
};

export const fetchCoach = once<LessonCoach>(loadCoach);
/** Every question of a lesson, with the names and places the coach needs around it. A few kilobytes. */
export const fetchAsked = once<AskedFile>(async (lesson) => {
  const answer = await fetch(`/lessons/why/${lesson}.json`);
  return answer.ok ? ((await answer.json()) as AskedFile) : null;
});

interface Loaded<T> {
  got: Record<string, T>;
  /** Those that did not arrive. */
  failed: boolean;
  again: () => void;
}
/** Several files at once. Ask only for those that are needed now. */
function useFiles<T>(load: (lesson: string) => Promise<T | null>, lessons: readonly string[]): Loaded<T> {
  const [all, setAll] = useState<Record<string, T | null>>({});
  const [round, setRound] = useState(0);
  const list = lessons.join();
  useEffect(() => {
    let wanted = true;
    for (const lesson of list.split(",").filter(Boolean)) void load(lesson).then((file) => wanted && setAll((old) => ({ ...old, [lesson]: file })));
    return () => {
      wanted = false;
    };
  }, [load, list, round]);
  const got = useMemo(() => Object.fromEntries(Object.entries(all).flatMap(([lesson, file]) => (file ? [[lesson, file]] : []))), [all]);
  return {
    got, failed: lessons.some((lesson) => all[lesson] === null),
    again: () => {
      setAll({});
      setRound((n) => n + 1);
    },
  };
}

export function useCoach(lesson: string | undefined): { coach: LessonCoach | undefined; failed: boolean; again: () => void } {
  const { got, failed, again } = useFiles(fetchCoach, lesson && hasCoach(lesson) ? [lesson] : []);
  return { coach: lesson ? got[lesson] : undefined, failed, again };
}
export function useCoaches(lessons: readonly string[]) {
  const { got, failed, again } = useFiles(fetchCoach, lessons);
  return { coaches: got, failed, again };
}
export function useAsked(lesson: string | undefined): { file: AskedFile | undefined; failed: boolean; again: () => void } {
  const { got, failed, again } = useFiles(fetchAsked, lesson ? [lesson] : []);
  return { file: lesson ? got[lesson] : undefined, failed, again };
}

/** A question with everything the coach knows about it. */
export interface Known extends Asked {
  coach: LessonCoach;
  about: About;
  idea: Idea;
}
/** Null when the coach does not know this question, as after a change to the course. */
export function knownFrom(coach: LessonCoach, file: AskedFile | undefined, id: string): Known | null {
  const made = isMade(id) ? remade(coach, id) : null;
  const step = made?.step ?? file?.questions.find((q) => q.key === id)?.step;
  const about = aboutOf(coach, id, made), idea = ideaOf(coach, about);
  return step && about && idea ? { id, lesson: coach.lesson, step, coach, about, idea } : null;
}

"use client";
import { useEffect, useState } from "react";
import { fetchCoach } from "@/components/coach/load";
import type { LessonCoach } from "@/lib/coach/types";

interface Coaches {
  /** The ones that have arrived, in the order they were asked for. */
  coaches: LessonCoach[];
  /** All have arrived or failed. */
  settled: boolean;
  failed: boolean;
  again: () => void;
}
const NONE: LessonCoach[] = [];

/** Several coaches, one after another, so that the first problem need not wait for all of them. */
export function useCoaches(lessons: readonly string[]): Coaches {
  const key = lessons.join(",");
  const [round, setRound] = useState(0);
  const [got, setGot] = useState<{ key: string; coaches: LessonCoach[]; settled: boolean; failed: boolean }>({ key: "", coaches: NONE, settled: false, failed: false });
  useEffect(() => {
    let wanted = true;
    void (async () => {
      const coaches: LessonCoach[] = [];
      const slugs = key ? key.split(",") : [];
      let failed = false;
      for (const [i, slug] of slugs.entries()) {
        const coach = await fetchCoach(slug);
        if (!wanted) return;
        if (coach) coaches.push(coach);
        else failed = true;
        setGot({ key, coaches: [...coaches], settled: i === slugs.length - 1, failed });
      }
    })();
    return () => { wanted = false; };
  }, [key, round]);
  const now = got.key === key ? got : { coaches: NONE, settled: key === "", failed: false };
  return { coaches: now.coaches, settled: now.settled, failed: now.failed, again: () => setRound(round + 1) };
}

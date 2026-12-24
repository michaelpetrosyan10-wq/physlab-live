/** The addresses of the coach's two pages. Each one can be opened again, and knows where the learner came from. */
import type { Habit, Level } from "@/lib/coach/types";

const WHY = "/lessons/why";
export const MORE = "/lessons/more";
export const isCoachPage = (path: string): boolean => path === WHY || path === MORE;

const address = (path: string, query: Record<string, string | number | undefined>) =>
  `${path}?${new URLSearchParams(Object.entries(query).flatMap(([k, v]) => (v === undefined || v === "" ? [] : [[k, String(v)]])))}`;

/** Looks back at one answer to one question. A right answer that was a guess has the same address. */
export const whyHref = (of: { lesson: string; id: string; given: number }, back?: string) => address(WHY, { lesson: of.lesson, q: of.id, a: of.given, back });
/** New problems on one idea. Without the idea it is the one behind the question in `from`. */
export const moreHref = (want: { lesson: string; idea?: string; level?: Level; from?: string }, back?: string) => address(MORE, { ...want, back });
export const habitHref = (habit: Habit, back?: string) => address(MORE, { habit, back });

/** Only a page of this site. */
export const safeBack = (back: string | null): string | undefined => (back && /^\/(?![/\\])[^\s\\]*$/.test(back) && back.length < 900 ? back : undefined);
/** The page where it all began, however many of the coach's pages lie between. */
export function homeOf(href: string): string | undefined {
  let at: string | undefined = href;
  while (at && isCoachPage(at.split(/[?#]/)[0])) at = safeBack(new URLSearchParams(at.split("#")[0].split("?")[1]).get("back"));
  return at;
}
/** Where a way back leads, in words. */
export function backName(back: string): string {
  const [path] = back.split(/[?#]/);
  return path === MORE ? "the new problems" : path === WHY ? "looking back" : path === "/lessons/review" ? "the review" : path.startsWith("/practice") ? "the practice room" : path.startsWith("/lessons/") ? "the lesson" : "all lessons";
}

import type { Step } from "@/lib/lessons/types";

/** What a step is known by: its heading or its question. */
export const nameOf = (step: Step): string => (step.kind === "read" || step.kind === "try" ? step.title : step.question);

/**
 * A short key made from a step's own words. It stays the same when steps are
 * added around it, and when only signs or capitals change.
 */
export function keyOf(step: Step): string {
  let hash = 2166136261;
  for (const char of `${step.kind} ${nameOf(step)}`.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()) {
    hash = Math.imul(hash ^ char.codePointAt(0)!, 16777619);
  }
  return (hash >>> 0).toString(36);
}

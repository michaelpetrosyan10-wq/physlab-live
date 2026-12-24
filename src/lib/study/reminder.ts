import type { Step } from "@/lib/lessons/types";
import { deeperParts } from "./deeper";
import { nameOf } from "./keys";

/** What a returning learner is told: what they read last, and what comes next. */
export function reminder(steps: readonly Step[], at: number): [before: string, next: string] {
  const part = deeperParts(steps);
  const titles = steps.slice(0, at).filter((step, i) => part[i] < 0 && (step.kind === "read" || step.kind === "try")).map(nameOf);
  const [last, one] = [titles.at(-1), titles.at(-2)];
  const before = last ? `Last time you read ${one ? `“${one}” and ` : ""}“${last}”.` : "You have only just begun.";
  const step = steps[at];
  const next = step.kind === "ask" || step.kind === "number" ? `Next comes a question${last ? " about it" : ""}.` : `Next comes “${nameOf(step)}”.`;
  return [before, next];
}

import type { Step } from "@/lib/lessons/types";
import { deeperParts } from "./deeper";

/** One part of a lesson, to do without getting up: the steps `from` up to, not including, `to`. */
export interface Sitting {
  from: number;
  to: number;
  /** Without the deeper parts, which have their own times. */
  minutes: number;
}

/** What a sitting aims for. */
const MINUTES = 12;
/** Extra seconds for thinking, working out or playing, on top of reading. */
const EXTRA = { read: 0, work: 40, ask: 30, number: 75, try: 90 };
const WORDS_PER_SECOND = 2.6;

const words = (text: string) => text.split(/\s+/).length;
function seconds(step: Step): number {
  const text =
    step.kind === "read" ? step.body.join(" ")
    : step.kind === "work" ? [...step.body, ...step.lines.flatMap((line) => [line.do, line.why]), step.end ?? ""].join(" ")
    : step.kind === "try" ? `${step.body.join(" ")} ${step.saw}`
    : step.kind === "number" ? `${step.question} ${step.why}`
    // Nobody reads the reply to every choice.
    : `${step.question} ${step.options.map((o) => o.text).join(" ")} ${step.options[step.answer].why}`;
  return words(text) / WORDS_PER_SECOND + EXTRA[step.kind];
}

/** Minutes for each step, so that they add up to what the lesson says. */
export function stepMinutes(steps: readonly Step[], minutes: number): number[] {
  const each = steps.map(seconds);
  const total = each.reduce((a, b) => a + b, 0);
  return each.map((s) => (s / total) * minutes);
}

/** First words that lean on the step before, so a pause there would tear a thought apart. */
const LEANS = /^(So|But|And|Then|Now|That|This|These|Here|It|They|Both|Why)\b/;

/** How bad it is to stop before step `i`. 0 is a natural place; Infinity is never. */
function roughness(steps: readonly Step[], part: readonly number[], i: number): number {
  const next = steps[i], before = steps[i - 1];
  if (part[i] >= 0) return Infinity;
  let bad = 0;
  if (next.kind === "ask" || next.kind === "number") bad += 40;
  else if (LEANS.test(next.body[0])) bad += 1;
  if (next.kind === "try") bad += 1;
  // After an answered question or an experiment an idea is complete.
  if (before.kind === "read" && part[i - 1] < 0) bad += 2;
  return bad;
}

/** Divides a lesson into sittings of about 10 to 15 minutes, at the most natural places. */
export function sittings({ steps, minutes }: { steps: readonly Step[]; minutes: number }): Sitting[] {
  const part = deeperParts(steps);
  const each = stepMinutes(steps, minutes);
  /** Main steps count whole, deeper ones half: some readers take them and some do not. */
  const upTo = [0];
  each.forEach((m, i) => upTo.push(upTo[i] + (part[i] < 0 ? m : m / 2)));

  // best[i]: the cheapest way to divide the steps before i, and where its last sitting begins.
  const best: { cost: number; from: number }[] = [{ cost: 0, from: 0 }];
  for (let to = 1; to <= steps.length; to++) {
    const place = to === steps.length ? 0 : roughness(steps, part, to);
    let choice = { cost: Infinity, from: 0 };
    for (let from = 0; from < to; from++) {
      const off = (upTo[to] - upTo[from] - MINUTES) / 2;
      const cost = best[from].cost + off * off + place;
      if (cost < choice.cost) choice = { cost, from };
    }
    best.push(choice);
  }

  const parts: Sitting[] = [];
  for (let to = steps.length; to > 0; to = best[to].from) {
    const { from } = best[to];
    const main = each.slice(from, to).reduce((sum, m, i) => sum + (part[from + i] < 0 ? m : 0), 0);
    parts.unshift({ from, to, minutes: Math.max(1, Math.round(main)) });
  }
  return parts;
}

/** The sitting that step `i` belongs to. The end of the lesson belongs to the last one. */
export const sittingAt = (parts: readonly Sitting[], i: number): number => {
  const found = parts.findIndex(({ to }) => i < to);
  return found < 0 ? parts.length - 1 : found;
};

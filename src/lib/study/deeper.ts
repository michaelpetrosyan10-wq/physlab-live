import type { Step } from "@/lib/lessons/types";
import { nameOf } from "./keys";

const TITLE = /^Going deeper:\s*/i;
const FOR_READERS = /^For those who went deeper/i;

/**
 * Questions that can only be answered after the deeper step before them, though
 * their text does not say so. Known by their first words.
 */
const NEED_IT = [
  "Take G M = 1 again. A planet starts",
  "You spin the same wheel twice as fast",
  "In nitrogen each atom is 14 times",
  "Air streams straight out from a point",
  "Try some numbers. The ring carries",
  "In a row of magnets that squeeze and spread",
  "We passed over the orders 2, 3 and 5",
  "In some metal I times D is 0.8",
  "A stream of 4 m/s flows past a round post",
  "Imagine a world with time and only two directions",
  "Cut the ring of four open",
  "Two deuterons together have the total spin 2",
  "An electron has l = 3 and m = 0",
  "You walk along a string that ends in a soft wall",
  "On the great circle, half of the lift",
  "Why must the state with the lowest average energy",
];

export const isDeeper = (step: Step): boolean => (step.kind === "read" || step.kind === "work") && TITLE.test(step.title);

/** "Going deeper: where the 6 comes from" as a heading of its own. */
export const deeperTitle = (step: Step): string => {
  const title = nameOf(step).replace(TITLE, "");
  return title.charAt(0).toUpperCase() + title.slice(1);
};

/**
 * For each step, the first step of the deeper part it belongs to, or -1 for the
 * main lesson. A deeper part is one or more steps called "Going deeper" and the
 * questions that need them. The main lesson can be followed without it.
 */
export function deeperParts(steps: readonly Step[]): number[] {
  let head = -1;
  return steps.map((step, i) => {
    if (isDeeper(step)) {
      if (i === 0 || !isDeeper(steps[i - 1])) head = i;
      return head;
    }
    const needs = FOR_READERS.test(nameOf(step)) || NEED_IT.some((start) => nameOf(step).startsWith(start));
    return needs ? head : -1;
  });
}

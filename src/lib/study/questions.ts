import type { Lesson, Step } from "@/lib/lessons/types";
import { deeperParts } from "./deeper";
import { IDEAS } from "./ideas";
import { keyOf } from "./keys";

export type Question = Extract<Step, { kind: "ask" | "number" }>;
export const isQuestion = (step: Step): step is Question => step.kind === "ask" || step.kind === "number";

/** A question that can be asked outside its lesson. */
export interface Spare {
  key: string;
  step: Question;
}

/** What /lessons/questions/<lesson>.json holds. */
export interface SpareFile {
  title: string;
  questions: Spare[];
}

/** Words that point back to the step before, or to something on the screen. */
const POINTS_BACK =
  /\b(this (lesson|step|graph|table|formula)|graph|slider|above|again|still|now|earlier|another|from this|our|we (found|saw|used|took|wrote|had|counted|passed)|last|same (car|ball|block|wheel|atom|crate|bent)|the table|just|step|before|instead|once more|even so|so why|why then|back to|picture|these|in (such|that)|such (an?|atoms))\b/i;

/** Others that need their lesson around them, though no single word shows it. Known by their first words. */
const NEEDS_ITS_LESSON = [
  "At which point is the pendulum", "How fast is the falling stone", "The gaps between the dots", "Why does the idea of a rain",
  "You float inside that hollow", "Look at the piece from", "With 63 steps around", "Each of the two had", "What would happen to the leaning top",
  "At which moment is the block's", "The formula says that pushing", "A current with a peak of 2 A flows", "You block everything except",
  "The sending rod stands", "You look at the two dots", "You double γ from 2000", "A chemist makes a chain", "A cell in your brain", "The bell says",
  "Take the rule at its word", "Someone wants to stop the trembling", "The hiker takes", "Leave out the third", "Why can't the tiny ratchet",
  "Everything is at one temperature", "Real sound is faster", "At one moment, the curve", "A stronger push", "Why were two decays", "Half lined up",
  "The two clips lie", "The heater gives off", "So how much more", "When we counted pairs", "The same small current", "What does it tell us that",
  "The plates carry 6", "Seen from a negative charge", "A negative charge beside", "Do the ends of", "You turn on the hidden", "You set the flux",
  "Someone wants to explain", "Water carries dissolved", "The sliding bar", "Does the wheel turn", "Must we add", "Behind such", "Where in that argument",
  "Why do we see the ball", "In empty space a round wave", "Does the factor 1/", "Suppose news took no time", "At 100 MHz the field", "At some frequency the edge",
  "Could the airplane", "What does the odd factor", "You swap the two voltages", "A hot stove plate", "What did two separate lines", "Could the neighbors",
  "You reverse the current in the coil, and", "On the great circle", "After 1 second the motion", "Which cylinder should", "Slower electrons, pushed",
  "At a dark stripe", "Suppose g were", "The chance to find the nitrogen", "A molecule flies through the box", "Why must the box", "A beam brings",
  "Try the machines", "The two levels lie", "The frequency is 1,420", "Measure all energies", "In a very weak field, how", "In a row the electron",
  "In a row A is", "Take |a|²", "Light that shakes in the plane of the two", "Test the general", "Use the recipe", "The state of these", "The current in the coil is switched",
  "How many such", "The ship flies at speed v", "The skater spins", "In another level pipe", "Why does the energy grow as the ball",
  "What does it mean that a theory gives infinity here", "Why do the flows between neighboring", "The gap is already wide", "In the simple theory, 83%",
  "In a strip, the edge", "There are 0.7 volts", "In germanium ε is 16", "From one atom to the next, the hand", "Suppose each atom feels only",
  "Why not also add the arrows for", "Try it on the wave", "Take λ = 40 nm", "Each time you raise the lamps", "A very thin coil has a cross-section",
];

const APPROVED = new Set(IDEAS.flat().map(([slug, start]) => `${slug} ${start}`));
const approved = (slug: string, question: string) =>
  [...APPROVED].some((entry) => entry.startsWith(`${slug} `) && question.startsWith(entry.slice(slug.length + 1)));

/** The questions of a lesson that make sense on another day, on another page. Never one about a deeper part. */
export function spareQuestions({ slug, steps }: Pick<Lesson, "slug" | "steps">): Spare[] {
  const part = deeperParts(steps);
  const all = steps.flatMap((step, i) => (isQuestion(step) && part[i] < 0 ? [{ key: keyOf(step), step }] : []));
  const spare = all.filter(({ step: { question } }) =>
    approved(slug, question) || (!POINTS_BACK.test(question) && !NEEDS_ITS_LESSON.some((start) => question.startsWith(start))));
  // Choosing and working out in turn, so that a short review has both.
  const asks = spare.filter(({ step }) => step.kind === "ask"), numbers = spare.filter(({ step }) => step.kind === "number");
  return Array.from({ length: Math.max(asks.length, numbers.length) }, (_, i) => [asks[i], numbers[i]]).flat().filter(Boolean);
}

/** Where a second question on the same idea is found. */
export type Link = [slug: string, key: string];

/**
 * For each question of a lesson, other questions on the same idea: first from
 * earlier lessons, nearest first, then from later ones, if this lesson is
 * enough to answer them, and last from this lesson, because its answer was
 * read only minutes ago. Never one that waits further on in the same lesson.
 */
export function sameIdea(lesson: Lesson, course: readonly Lesson[]): Record<string, Link[]> {
  const here = course.indexOf(lesson);
  const place = (slug: string) => course.findIndex((l) => l.slug === slug);
  const turn = (at: number) => (at < here ? 0 : at > here ? 1 : 2);
  const find = (slug: string, start: string, from?: string) => {
    const at = place(slug);
    const step = course[at]?.steps.findIndex((s) => isQuestion(s) && s.question.startsWith(start)) ?? -1;
    return step < 0 ? [] : [{ slug, at, step, from: from ? place(from) : 0, key: keyOf(course[at].steps[step]) }];
  };
  const links: Record<string, Link[]> = {};
  for (const group of IDEAS) {
    if (!group.some(([slug]) => slug === lesson.slug)) continue;
    const found = group.flatMap((question) => find(...question));
    for (const own of found.filter(({ at }) => at === here)) {
      const others = found
        .filter((q) => q !== own && q.from <= here && (q.at !== here || q.step < own.step))
        .sort((a, b) => turn(a.at) - turn(b.at) || Math.abs(a.at - here) - Math.abs(b.at - here));
      if (others.length > 0) links[own.key] = others.map(({ slug, key }) => [slug, key]);
    }
  }
  return links;
}

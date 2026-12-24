/** The rules in check.ts guard every answer. Here each of them meets a problem that breaks it, and must say so. */
import { describe, expect, it } from "vitest";
import { ideaMakesGoodProblems } from "./check";
import type { Idea, LessonCoach, Made } from "./types";

/** How far does something go at a steady speed? */
const plain = (v: number, t: number): Made => ({
  question: `A cart rolls at ${v} m/s for ${t} seconds. How far does it go?`,
  right: { text: `${v * t} m`, value: v * t, why: "Speed times time." },
  wrong: (v % 2 ? [v * t * 2, v * t * 3, v + t] : [v / t, v + t, v * t * 2]).map((value) => ({ text: `${value.toFixed(3)} m`, value, why: "Not this one.", mistake: "m", work: ["A line."] })),
  typed: { unit: "m", hint: "Speed times time." },
  solution: [`Every second it goes ${v} m.`, `In ${t} seconds that is ${v} × ${t}.`, `So it goes ${v * t} m.`],
  sense: "A walk across a street.",
  proof: () => { let x = 0; for (let i = 0; i < t * 100; i++) x += v / 100; return x; },
});
const idea: Omit<Idea, "make"> = { id: "i", name: "n", spot: "s", teach: [], plan: [], say: { ask: "a", points: [], model: "m" }, step: "s" };
const prove = (change: (made: Made) => Made, concept = false) => () => {
  const whole: Idea = { ...idea, ...(concept && { concept: true as const }), make: (r) => change(plain(r.int(6, 40), r.int(6, 40))) };
  const coach: LessonCoach = { lesson: "l", mistakes: [{ id: "m", habit: "sums", name: "n", thinking: "t", why: [], fix: "f", always: "a" }], ideas: [whole], questions: {} };
  ideaMakesGoodProblems(coach, whole);
};
const everyWrong = (change: Partial<Made["wrong"][number]>) => (m: Made): Made => ({ ...m, wrong: m.wrong.map((w) => ({ ...w, ...change })) });

describe("the rules for new problems", () => {
  it("let good problems pass, typed and to choose from", () => {
    expect(prove((m) => m)).not.toThrow();
    expect(prove((m) => ({ ...m, typed: undefined }))).not.toThrow();
  });
  it.each<[string, (m: Made) => Made, RegExp]>([
    ["a wrong key", (m) => ({ ...m, right: { ...m.right, value: (m.right.value as number) * 1.02 } }), /the proof gives/],
    ["a key that is no number", (m) => ({ ...m, right: { ...m.right, value: NaN } }), /no fair problem|the proof gives|cannot be the answer/],
    ["a proof in words where one can calculate", (m) => ({ ...m, proof: "It has to be so because everything else would be very strange." }), /only an idea without calculations/],
    ["wrong numbers that count as right", (m) => ({ ...m, wrong: m.wrong.map((w) => ({ ...w, value: (m.right.value as number) * 1.01 })) }), /no fair problem/],
    ["a solution of one line", (m) => ({ ...m, solution: m.solution.slice(0, 1) }), /lines in the solution: 1/],
    ["a mistake that does not exist", everyWrong({ mistake: "nothing" }), /no such mistake: nothing/],
    ["work without lines", everyWrong({ work: [] }), /0 lines/],
    ["a hole in the text", (m) => ({ ...m, question: `${m.question} undefined` }), /broken text/],
    ["a long number", (m) => ({ ...m, sense: "It is 0.30000000000000004 m." }), /long unrounded number/],
    ["a hyphen for a minus", everyWrong({ why: "That gives -3." }), /a hyphen where/],
    ["thousands without commas", (m) => ({ ...m, sense: "About 12000 m." }), /without commas/],
    ["a power of ten with a caret", (m) => ({ ...m, sense: "About 10^5 m." }), /power of ten/],
    ["1 seconds", (m) => ({ ...m, question: `${m.question} It takes 1 seconds.` }), /in the plural/],
    ["signs of another site", (m) => ({ ...m, question: `${m.question} $x$` }), /does not read/],
    ["always the same problem", (m) => ({ ...m, question: "How far?" }), /only 1 different/],
  ])("catch %s", (_name, change, says) => expect(prove(change)).toThrow(says));
  it("catch a choice that says one number and means another", () =>
    expect(prove((m) => ({ ...m, typed: undefined, right: { ...m.right, text: "5.5 m" } }))).toThrow(/the choice says 5\.5 m/));
  it("catch a right choice that is always the longest one", () => {
    const choices = (more: string) => (m: Made): Made => ({ ...m, typed: undefined, right: { ...m.right, text: `${m.right.value} m${more}` }, wrong: [1, 2, 3].map((n) => ({ ...m.wrong[0], text: `${(m.right.value as number) + n * 1000} m`, value: (m.right.value as number) + n * 1000 })) });
    expect(prove(choices(", because the push goes on all the way"))).toThrow(/clearly the longest one/);
    expect(prove(choices(""))).not.toThrow(/clearly the longest one/);
  });
  it("asks fewer situations of an idea without calculations, but not too few", () => {
    const situations = (n: number) => (m: Made): Made => ({ ...m, question: `Situation ${(m.right.value as number) % n}?`, proof: "It has to be so because everything else would be very strange." });
    expect(prove(situations(20), true)).not.toThrow();
    expect(prove(situations(8), true)).toThrow(/at least 14/);
  });
});

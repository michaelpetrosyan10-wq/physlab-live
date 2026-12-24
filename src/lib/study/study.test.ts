import { describe, expect, it } from "vitest";
import { LESSONS, type Lesson, type Step } from "@/lib/lessons";
import { deeperParts, deeperTitle, isDeeper } from "./deeper";
import { IDEAS } from "./ideas";
import { keyOf, nameOf } from "./keys";
import { allBefore, buildsOn, helpedBy, linkedLessons, onMainRoad, supports } from "./path";
import { findPlace, isPlace, type Place } from "./place";
import { isQuestion, sameIdea, spareQuestions } from "./questions";
import { sittingAt, sittings, stepMinutes } from "./sittings";
import { findWords, wordAt, wordsOf } from "./words";
import { OTHER_SENSE, SYMBOLS, WORDS } from "./words-data";

const slugs = LESSONS.map(({ slug }) => slug);
const read = (title: string, text = "Some words about it."): Step => ({ kind: "read", title, body: [text] });
const ask = (question: string): Step => ({ kind: "ask", question, answer: 0, options: [{ text: "Yes", why: "Right." }, { text: "No", why: "No." }] });

describe.each(LESSONS)("$slug", (lesson) => {
  const { steps, minutes } = lesson;
  const part = deeperParts(steps), parts = sittings(lesson);

  it("has a key of its own for every step", () => expect(new Set(steps.map(keyOf)).size).toBe(steps.length));

  it("divides into sittings of about 10 to 15 minutes at natural places", () => {
    expect(parts[0].from).toBe(0);
    expect(parts.at(-1)!.to).toBe(steps.length);
    parts.slice(1).forEach(({ from }, i) => {
      expect(from).toBe(parts[i].to);
      // Never before a question, and never inside a deeper part.
      expect(isQuestion(steps[from])).toBe(false);
      expect(part[from]).toBe(-1);
    });
    const each = stepMinutes(steps, minutes);
    expect(each.reduce((a, b) => a + b)).toBeCloseTo(minutes);
    for (const { from, to, minutes: main } of parts) {
      expect(main).toBeGreaterThanOrEqual(6);
      expect(main).toBeLessThanOrEqual(16);
      // Someone who opens every deeper part, each with its own time on the door, stays a little longer.
      expect(each.slice(from, to).reduce((a, b) => a + b)).toBeLessThan(23);
    }
  });

  it("can be followed without its deeper parts", () => {
    expect(part[0]).toBe(-1);
    part.forEach((head, i) => {
      if (isDeeper(steps[i])) expect(head).toBeGreaterThan(0);
      if (head >= 0) expect(isDeeper(steps[head]) && head <= i).toBe(true);
    });
  });

  it("has questions for other days, none of them about a deeper part", () => {
    const spare = spareQuestions(lesson);
    expect(spare.length).toBeGreaterThanOrEqual(3);
    for (const { key } of spare) expect(part[steps.findIndex((s) => keyOf(s) === key)]).toBe(-1);
  });
});

describe("deeper parts", () => {
  it("take the questions that need them along", () => {
    const steps = [read("One"), read("Going deeper: why it is so"), ask("For those who went deeper: why?"), ask("What is it?")];
    expect(deeperParts(steps)).toEqual([-1, 1, 1, -1]);
    expect(deeperTitle(steps[1])).toBe("Why it is so");
  });
  it("find every question known by its first words", () => {
    const inside = LESSONS.flatMap(({ steps }) => steps.filter((s, i) => isQuestion(s) && deeperParts(steps)[i] >= 0));
    expect(inside.length).toBeGreaterThanOrEqual(23);
    expect(LESSONS.flatMap(({ steps }) => steps.filter(isDeeper)).length).toBeGreaterThanOrEqual(80);
  });
});

describe("the place in a lesson", () => {
  const keys = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
  const starts = [0, 4, 8];
  it("follows the step when others are added or moved", () => {
    expect(findPlace([3, 10, "d", "c"], keys, starts)).toBe(3);
    expect(findPlace([3, 10, "d", "c"], ["x", "y", ...keys], starts)).toBe(5);
    expect(findPlace([5, 10, "a", "z"], ["a", "b", "c", "d", "e", "a"], starts)).toBe(5);
  });
  it("goes by the step before when the step itself was rewritten", () => {
    expect(findPlace([3, 10, "gone", "c"], keys, starts)).toBe(3);
    expect(findPlace([9, 10, "gone", "j"], keys, starts)).toBe(9);
  });
  it("lands close, and rather early, for old places without keys", () => {
    expect(findPlace([5, 10], keys, starts)).toBe(5);
    expect(findPlace([5, 9], keys, starts)).toBe(4);
    expect(findPlace([4, 20], keys, starts)).toBe(0);
    for (let step = 1; step < 14; step++) {
      const at = findPlace([step, 14], Array.from({ length: 30 }, (_, i) => String(i)), [0, 8, 15, 23]);
      expect(at).toBeLessThanOrEqual((step / 14) * 30);
      expect(at).toBeGreaterThan((step / 14) * 30 - 5);
    }
  });
  it("knows a damaged one", () => {
    expect(([[3, 10], [3, 10, "k"], [3, 10, "k", "j"]] satisfies Place[]).every(isPlace)).toBe(true);
    for (const bad of [null, 5, [], [0, 9], [9, 9], [-1, 9], [1.5, 9], ["1", 9], [1, 9, 4]]) expect(isPlace(bad)).toBe(false);
  });
  it("tells which sitting it is in", () => {
    const parts = [{ from: 0, to: 4, minutes: 10 }, { from: 4, to: 9, minutes: 12 }];
    expect([0, 3, 4, 8, 9].map((i) => sittingAt(parts, i))).toEqual([0, 0, 1, 1, 1]);
  });
});

describe("the path", () => {
  it("names every lesson, and only earlier ones to build on", () => {
    expect(linkedLessons().toSorted()).toEqual(slugs.toSorted());
    for (const slug of slugs) for (const before of [...buildsOn(slug), ...helpedBy(slug)]) expect(slugs.indexOf(before)).toBeOneOf(slugs.slice(0, slugs.indexOf(slug)).map((_, i) => i));
  });
  it("has a main road that needs nothing beside it", () => {
    const road = slugs.filter(onMainRoad);
    expect(road.length).toBeGreaterThanOrEqual(35);
    expect(road.length).toBeLessThanOrEqual(50);
    for (const slug of road) for (const before of allBefore(slug)) expect(onMainRoad(before), `${slug} needs ${before}`).toBe(true);
  });
  it("knows what rests on what", () => {
    expect(allBefore("momentum")).toEqual(expect.arrayContaining(["newtons-laws", "describing-motion"]));
    expect(supports().get("newtons-laws")).toBeGreaterThan(80);
    expect(supports().get("superconductivity")).toBeUndefined();
  });
});

describe("a second question on the same idea", () => {
  it("knows each question by its first words", () => {
    for (const [slug, start, from = slug] of IDEAS.flat()) {
      expect(slugs.slice(0, slugs.indexOf(slug) + 1)).toContain(from);
      const { steps } = LESSONS.find((l) => l.slug === slug)!;
      expect(steps.filter((s) => isQuestion(s) && s.question.startsWith(start)), `${slug}: ${start}`).toHaveLength(1);
    }
  });
  it("is always there to be fetched, and never waits later in the same lesson", () => {
    let count = 0;
    for (const lesson of LESSONS) {
      const at = (key: string) => lesson.steps.findIndex((s) => keyOf(s) === key);
      for (const [key, links] of Object.entries(sameIdea(lesson, LESSONS))) {
        count += 1;
        for (const [slug, other] of links) {
          const from = IDEAS.flat().find(([s, start, f]) => f && s === slug && keyOf(LESSONS.find((l) => l.slug === s)!.steps.find((q) => nameOf(q).startsWith(start))!) === other)?.[2];
          if (from) expect(slugs.indexOf(from)).toBeLessThanOrEqual(slugs.indexOf(lesson.slug));
          expect(spareQuestions(LESSONS.find((l) => l.slug === slug)!).map((q) => q.key)).toContain(other);
          if (slug === lesson.slug) expect(at(other)).toBeLessThan(at(key));
        }
        // One from this lesson was answered minutes ago, so any other comes before it.
        const own = links.findIndex(([slug]) => slug === lesson.slug);
        if (own >= 0) expect(links.slice(own).every(([slug]) => slug === lesson.slug)).toBe(true);
      }
    }
    expect(count).toBeGreaterThanOrEqual(400);
    expect(new Set(IDEAS.flat().map(([slug, start]) => `${slug} ${start}`)).size, "no question in two groups").toBe(IDEAS.flat().length);
  });
});

describe("words and symbols", () => {
  const momentum = { forms: ["momentum"], symbol: false, meanings: [] };
  const angular = { forms: ["angular momentum"], symbol: false, meanings: [] };
  const p = { forms: ["p"], symbol: true, meanings: [] };
  const words = [momentum, angular, p];
  it("finds whole words, the longest first", () => {
    expect(findWords("Momentum, angular momentum and momentums.", words).map(({ from, word }) => [from, word])).toEqual([[0, momentum], [10, angular]]);
  });
  it("finds what is under a finger, letters only in formulas", () => {
    expect(wordAt("The momentum p", 6, false, words)).toBe(momentum);
    expect(wordAt("The momentum p", 1, false, words)).toBeUndefined();
    expect(wordAt("p", 1, true, words)).toBe(p);
    expect(wordAt("p", 0, false, words)).toBeUndefined();
  });
  it("comes from lessons that exist, and explains only what an earlier lesson did", () => {
    for (const [, , slug] of [...WORDS, ...SYMBOLS]) expect(slugs).toContain(slug);
    for (const lesson of LESSONS) {
      for (const { forms, meanings } of wordsOf(lesson, LESSONS)) {
        const places = meanings.map(({ slug }) => slugs.indexOf(slug));
        expect(Math.max(...places)).toBeLessThanOrEqual(slugs.indexOf(lesson.slug));
        expect(Math.min(...places)).toBeLessThan(slugs.indexOf(lesson.slug));
        // Every card can lead to the step that explains it.
        for (const { slug, at } of meanings) expect(LESSONS[slugs.indexOf(slug)].steps.map(keyOf), `${forms[0]} in ${slug}`).toContain(at);
      }
    }
  });
  it("gives a letter only the meanings that hold in the lesson", () => {
    for (const slug of [...SYMBOLS.flatMap(([, , , where]) => where?.replace(/^-/, "").split(" ") ?? []), ...Object.keys(OTHER_SENSE)]) expect(slugs).toContain(slug);
    const cards = (slug: string, form: string) =>
      wordsOf(LESSONS[slugs.indexOf(slug)], LESSONS).find(({ forms }) => forms[0] === form)?.meanings.map((m) => m.means.split(/[ ,:.]/)[0]);
    expect(cards("work", "h")).toEqual(["Height"]);
    expect(cards("resonance", "h")).toEqual(["Planck's"]);
    expect(cards("ac-circuits", "I")).toEqual(["Electric"]);
    expect(cards("tensors", "I")).toEqual(["Moment"]);
    expect(cards("brownian-motion", "I")).toEqual(["Brightness", "Electric"]);
    expect(cards("describing-motion", "c")).toBeUndefined();
  });
  it("tells both meanings when a lesson gives an old word a new one, and leaves out a sense that would mislead", () => {
    const card = (slug: string, form: string) => wordsOf(LESSONS[slugs.indexOf(slug)], LESSONS).find(({ forms }) => forms[0] === form);
    expect(card("dielectrics", "polarization")?.meanings.map(({ slug }) => slug)).toEqual(["dielectrics", "polarization"]);
    expect(card("polarization", "linear")).toBeUndefined();
    expect(card("modes", "linear")).toBeDefined();
  });
  it("takes no unit for a symbol", () => {
    const forms = (slug: string) => wordsOf(LESSONS[slugs.indexOf(slug)], LESSONS).filter(({ symbol }) => symbol).map((word) => word.forms[0]);
    for (const slug of ["work", "resonance", "elasticity"]) expect(forms(slug)).not.toContain("N");
    for (const slug of ["fields", "waves-in-space"]) expect(forms(slug)).not.toContain("m");
    expect(forms("gases")).toEqual(expect.arrayContaining(["N", "m"]));
    expect(forms("amplitudes")).toContain("m");
  });
  it("takes no plain word for a symbol", () => {
    const lesson: Lesson = { ...LESSONS[60], steps: [read("A ball", "I saw a ball, e.g. a red one.")] };
    expect(wordsOf(lesson, [...LESSONS.slice(0, 60), lesson])).toEqual([]);
  });
});

it("reads the names of steps", () => expect([nameOf(read("One")), nameOf(ask("Two?"))]).toEqual(["One", "Two?"]));

describe("a calculation shown line by line", () => {
  const work: Step = { kind: "work", title: "One", body: ["Given."], lines: [{ do: "2 + 2 = 4", why: "Counting." }, { do: "4 / 2 = 2", why: "Sharing the momentum.", ask: "What is half of it?" }], end: "Two." };
  it("keeps the key, and so the saved places, of the text it was made from", () => expect(keyOf(work)).toBe(keyOf(read("One"))));
  it("can be a deeper part, and is read when time is counted", () => {
    expect(isDeeper({ ...work, title: "Going deeper: why" })).toBe(true);
    expect(stepMinutes([work, read("Two", "One word.")], 10)[0]).toBeGreaterThan(5);
  });
});

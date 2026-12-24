import { describe, expect, it } from "vitest";
import { make } from "@/lib/coach/build";
import { coach as newton } from "@/lib/coach/lessons/newtons-laws";
import { coach as vectors } from "@/lib/coach/lessons/vectors";
import { random } from "@/lib/coach/random";
import type { Habit, Level } from "@/lib/coach/types";
import { LESSONS } from "@/lib/lessons";
import type { Question } from "./questions";
import { backName, habitHref, homeOf, moreHref, safeBack, whyHref } from "./coach-address";
import { askedFile } from "./coach-file";
import { answerText, askBefore, beginning, comesOutAt, likely, readGiven, shownNumber } from "./coach-lines";
import { alike, begin, fresh, habitSet, markOf, put, remade, returning, sameTwice, SET, tempts } from "./coach-make";
import {
  answerClimb, confirmSlip, EMPTY, explainSlip, goOn, keepAnswer, MOST, moveRepair, noteSlip, onward, openTalk, parseMemory, saveRepair, saveSaid, saveTalk, talkOf, unsureClimb, wayUp,
  type Memory, type Slip, type Talk,
} from "./coach-memory";
import { inCommon, whereItBit } from "./coach-pattern";
import { breakTitle, comfort, find, GUESS, keepInMind, knewHow, read, reasonOf, saysTheSame, straight } from "./coach-talk";
import { dayOf, dueLessons, finished, GAPS, ideaCard, nextDue, parseCards, readIdeaCard, remembered, repaired, REVIEW_SIZE, share, warmUp, type Cards } from "./review";

const NOW = new Date(2026, 11, 24, 12).getTime(), TODAY = dayOf(new Date(NOW)), DAY = 86_400_000;
const lesson = LESSONS.find((l) => l.slug === "newtons-laws")!, file = askedFile(lesson, newton, LESSONS);
const step = (start: string): { key: string; step: Question } => file.questions.find((q) => q.step.question.startsWith(start))!;
const dice = (seed: number) => {
  const r = random(seed);
  return () => r.int(0, 999_999) / 1_000_000;
};
const idea = (id: string) => newton.ideas.find((i) => i.id === id)!;

describe("what is known about a wrong answer", () => {
  const force = step("What force gives a 4 kg box"), about = newton.questions[force.key];
  it("comes with every question of the lesson, its steps, and the earlier lessons", () => {
    expect(file.title).toBe(lesson.title);
    expect(file.questions.length).toBe(Object.keys(newton.questions).length);
    for (const i of newton.ideas) expect(file.steps[i.step], i.step).toBeTruthy();
    for (const i of newton.ideas) if (i.before) expect(file.before[i.before.lesson]).toBeTruthy();
  });
  it("names the thinking when the answer tells it", () => {
    const now = read(force.step, about, newton, idea("total-force"), 39.2, undefined);
    expect([now.kind, now.mistake?.id, now.settled, now.choose]).toEqual(["wrong", "mass-is-weight", false, undefined]);
    expect(now.parts).toEqual(["think", "break", "see", "idea", "way", "say", "next"]);
    expect(reasonOf(force.step, about, newton, 39.2)).toMatchObject({ idea: "total-force", level: 1, mistake: "mass-is-weight", habit: "names" });
  });
  it("never pretends when it does not", () => {
    const now = read(force.step, about, newton, idea("total-force"), 7.7, undefined);
    expect([now.finding.found, now.mistake, now.settled]).toEqual(["unclear", undefined, false]);
    expect(now.choose!.length).toBeGreaterThan(1);
    expect(now.parts).not.toContain("break");
    expect(reasonOf(force.step, about, newton, 7.7)).toEqual({ idea: "total-force", level: 1 });
  });
  it("offers other thoughts after a no, and goes on with the one they choose", () => {
    const no = read(force.step, about, newton, idea("total-force"), 39.2, { was: "no" });
    expect(no.mistake).toBeUndefined();
    expect(no.choose!.map((m) => m.id)).not.toContain("mass-is-weight");
    const chosen = read(force.step, about, newton, idea("total-force"), 39.2, { was: "no", mistake: "upside-down" });
    expect([chosen.mistake?.id, chosen.settled]).toEqual(["upside-down", true]);
    expect(chosen.parts).toContain("break");
    const guess = read(force.step, about, newton, idea("total-force"), 39.2, { was: "no", mistake: GUESS });
    expect([guess.mistake, guess.settled]).toEqual([undefined, true]);
  });
  it("takes a hint from the size of a number, as a question and not as a fact", () => {
    const now = read(force.step, about, newton, idea("total-force"), 1200, undefined);
    expect([now.finding.found, now.habit, now.settled]).toEqual(["shape", "units", false]);
    expect(reasonOf(force.step, about, newton, 1200).habit).toBe("units");
    // Twice the right number can come about in many ways, so it counts only after a yes.
    expect(reasonOf(force.step, about, newton, 24)).toEqual({ idea: "total-force", level: 1 });
    expect(likely(newton, about, undefined, "part").length).toBeLessThanOrEqual(4);
  });
  it("knows a number from the middle of the right way, and never one that stands in the question", () => {
    const car = step("A 1,200 kg car at 20 m/s"), braking = newton.questions[car.key], rate = idea("momentum-rate");
    const lines = { ...braking, solution: ["It loses 20 / 5 = 4 m/s every second.", "So the force is 1,200 × 4 = 4,800 N."], typed: [] };
    const now = read(car.step, lines, newton, rate, 4, undefined);
    expect([now.finding, now.habit, now.mistake, now.settled]).toEqual([{ found: "way", line: 0 }, "reading", undefined, false]);
    expect(straight(car.step, now.finding, 4)).toContain("line 1");
    // It counts as a habit only when they say that they stopped there.
    expect(reasonOf(car.step, lines, newton, 4)).toEqual({ idea: "momentum-rate", level: 2 });
    expect(find(car.step, lines, 20).found).not.toBe("way");
    expect(find(car.step, lines, 4800).found).toBe("unclear");
    expect(read(car.step, lines, newton, rate, 4, { was: "no" }).choose!.length).toBeGreaterThan(0);
  });
  it("knows a number from the middle of a wrong way", () => {
    const box = step("You push a 10 kg box");
    const found = find(box.step, newton.questions[box.key], 70);
    expect(found).toMatchObject({ found: "known", miss: { mistake: "lost-direction", work: ["50 + 20 = 70 N"] } });
    expect(reasonOf(box.step, newton.questions[box.key], newton, 70).habit).toBe("direction");
  });
  it("tells a number that was worked out from one that only got a name", () => {
    const at = (line: string, given: number) => comesOutAt([line], given);
    expect([at("Two forces: 50 × 9.8 = 490 N down.", 490), at("At t = 2 it is there.", 2), at("4² = 16, and 16 + 9 = 25.", 16), at("3² + 4² = 9 + 16 = 25", 9), at("4 × 10⁻³⁰ / 2 = 2 × 10⁻³⁰", 2e-30)]).toEqual([0, -1, 0, -1, 0]);
    expect([comesOutAt(["5 × 2 = 10 N"], 10, "A 10 kg box"), comesOutAt(["5 × 2 = 10 N"], 9.7), comesOutAt([], 3)]).toEqual([-1, -1, -1]);
  });
  it("goes straight to the calculation when only the calculation slipped", () => {
    const at = (given: number) => straight(force.step, find(force.step, about, given), given) !== undefined;
    expect([at(12000), at(-12), at(12.9), at(24), at(39.2), at(7.7)]).toEqual([true, true, true, false, false, false]);
  });
  it("begins with the idea after a guess", () => {
    const parts = (mistake: string) => read(force.step, about, newton, idea("total-force"), 7.7, { mistake }).parts.slice(1, 3);
    expect([parts(GUESS), parts("other")]).toEqual([["idea", "see"], ["see", "idea"]]);
    expect(keepInMind("wrong", force.step)).not.toBe(keepInMind("wrong", step("A spacecraft is coasting").step));
  });
  it("teaches without a mistake when a right answer was a guess", () => {
    const now = read(force.step, about, newton, idea("total-force"), 12, undefined);
    expect([now.kind, now.settled, now.mistake, now.parts[0]]).toEqual(["guessed", true, undefined, "see"]);
  });
  it("does not say that a true number from the middle breaks somewhere", () => {
    const by = (habit: Habit) => newton.mistakes.find((m) => m.habit === habit)!;
    expect([breakTitle(by("reading")), breakTitle(by("everyday"))]).toEqual(["Why that is not the answer yet", "Where that thinking breaks"]);
    expect(comfort(by("part"))).not.toBe(comfort(by("everyday")));
  });
  it("does not say the same thing twice", () => {
    const sign = newton.mistakes.find((m) => m.id === "sign-in-front")!;
    expect([saysTheSame(["There is a minus in front, and minus means to the left."], sign.thinking), saysTheSame(["Tiny loop, weak field, tiny voltage"], sign.thinking), saysTheSame(["4 × 9.8 = 39.2"], sign.thinking)]).toEqual([true, false, false]);
    expect([beginning("How far?"), beginning(`${"word ".repeat(30)}end`).length < 90, beginning(`${"word ".repeat(30)}end`).endsWith("word …")]).toEqual(["How far?", true, true]);
  });
  it("starts from the beginning after a guess", () => {
    expect([knewHow(undefined, { given: 1 }), knewHow({ mistake: GUESS }, { given: 1 }), knewHow(undefined, undefined)]).toEqual([true, false, false]);
  });
});

describe("what is asked before a line is shown", () => {
  const typed = (question: string): Question => ({ kind: "number", question, answer: 1, unit: "N", hint: "", why: "" });
  it("leaves out the calculation and its result", () => {
    expect(askBefore(typed("A 4 kg box at 3 m/s²?"), ["One each.", "There are 4 kilograms: 4 × 3 = 12 N."], 1)).toEqual({ how: "number", lead: "There are 4 kilograms:", unit: "N", key: 12, sum: "4 × 3" });
    expect(askBefore(typed("?"), ["The total is m a, so a = 640 / 1,600 = 0.4 m/s²."], 0)).toMatchObject({ lead: "The total is m a, so a =", key: 0.4, unit: "m/s²" });
    expect(askBefore(typed("?"), ["Heat of the engine = 12 − 2.5 − 2 = 7.5 million J."], 0)).toMatchObject({ lead: "Heat of the engine =", key: 7.5, unit: "million J" });
    expect(askBefore(typed("?"), ["In 8,760 hours: 0.9216 × 8,760 = 8,070 watt-hours = 8.07 kWh."], 0)).toMatchObject({ key: 8070, unit: "watt-hours" });
    // A line without words would be a riddle.
    expect(askBefore(typed("?"), ["v² = 2 × 9.8 × 0.6 = 11.76, so v = 3.43 m/s."], 0)).toMatchObject({ lead: "v² = 2 × 9.8 × 0.6 =", unit: "", key: 11.76 });
    expect(askBefore(typed("?"), ["Two forces act: the weight, 50 × 9.8 = 490 N down, and the push."], 0)).toMatchObject({ lead: "Two forces act: the weight,", key: 490 });
  });
  it("asks for nothing that stands on the page already or was not worked out", () => {
    for (const line of ["So a = 5 m/s.", "It has 4 m/s east and 3 m/s north.", "(1/16)^(8/4) = 0.0039", "= 4 i, and 2 × 2 = 4 i", "So E = 0.001 × 9 × 10¹⁶ = 9 × 10¹³ J."]) expect(askBefore(typed("?"), [line], 0).how, line).toBe("think");
    expect(askBefore(typed("It is 12 N."), ["There are 4: 4 × 3 = 12 N."], 0).how).toBe("think");
  });
  it("ends a question with choices with the choice", () => {
    const choice: Question = { kind: "ask", question: "?", options: [{ text: "a", why: "" }, { text: "b", why: "" }], answer: 0 };
    expect([askBefore(choice, ["One.", "Two."], 0).how, askBefore(choice, ["One.", "Two."], 1).how]).toEqual(["think", "choice"]);
  });
  it("asks for true numbers in many new problems, without giving them away", () => {
    let asked = 0;
    for (const coach of [newton, vectors]) for (const { id } of coach.ideas) for (const level of [1, 2, 3] as Level[]) for (let seed = 1; seed < 9; seed++) {
      const { step: q, about } = make(coach, id, level, seed);
      about.solution.forEach((line, k) => {
        const ask = askBefore(q, about.solution, k);
        if (ask.how !== "number") return;
        asked++;
        expect(line.startsWith(ask.lead), line).toBe(true);
        expect(ask.lead.length, line).toBeGreaterThan(1);
        expect(Number.isFinite(ask.key) && ask.key !== 0, line).toBe(true);
        expect(ask.unit.length, `${line} | ${ask.unit}`).toBeLessThan(40);
      });
    }
    expect(asked).toBeGreaterThan(100);
  });
});

describe("answers in an address", () => {
  const ask: Question = { kind: "ask", question: "?", options: [{ text: "a", why: "" }], answer: 0 }, number: Question = { kind: "number", question: "?", answer: 1, unit: "%", hint: "", why: "" };
  it("must make sense", () => {
    expect([readGiven(ask, "0"), readGiven(ask, "1"), readGiven(ask, "0.5"), readGiven(ask, ""), readGiven(ask, null), readGiven(number, "-2.5"), readGiven(number, "x")]).toEqual([0, null, null, null, null, -2.5, null]);
  });
  it("are shown as people write them", () => {
    expect([39.2, -3, 0.1 + 0.2, 24000, 1234, 3e-9, 0.75].map(shownNumber)).toEqual(["39.2", "−3", "0.3", "24,000", "1234", "3 × 10⁻⁹", "0.75"]);
    expect([answerText(number, 5), answerText({ ...number, unit: "m/s" }, 5), answerText(ask, 0)]).toEqual(["5%", "5 m/s", "a"]);
  });
  it("lead back only to this site", () => {
    expect(["/lessons/a#at-b", "//evil.example", "https://evil.example", "/\\evil", "javascript:alert(1)", "/a b", null].map(safeBack)).toEqual(["/lessons/a#at-b", ...Array(6).fill(undefined)]);
    const back = "/lessons/newtons-laws#at-1x";
    const why = new URL(whyHref({ lesson: "newtons-laws", id: "new:newtons-laws.total-force:2:5", given: -2.5 }, back), "http://x");
    expect([why.pathname, why.searchParams.get("q"), why.searchParams.get("a"), why.searchParams.get("back")]).toEqual(["/lessons/why", "new:newtons-laws.total-force:2:5", "-2.5", back]);
    const inner = moreHref({ lesson: "newtons-laws", from: "1x" }, back), outer = new URL(whyHref({ lesson: "a", id: "b", given: 1 }, inner), "http://x");
    expect(safeBack(outer.searchParams.get("back"))).toBe(inner);
    expect([outer.pathname + outer.search, inner, back, "/lessons/more?idea=x", "/lessons/why?back=//evil.example"].map(homeOf)).toEqual([back, back, back, undefined, undefined]);
    expect([back, inner, "/lessons/review", habitHref("part"), "/lessons"].map(backName)).toEqual(["the lesson", "the new problems", "the review", "the new problems", "all lessons"]);
  });
});

describe("the memory of misses", () => {
  const of = { id: "k1", lesson: "newtons-laws", given: 39.2 };
  it("notes a miss once, learns its reason later, and keeps what the learner says", () => {
    let m = noteSlip(noteSlip(EMPTY, of, NOW), { ...of, given: 7 }, NOW + 1000);
    expect(m.slips).toHaveLength(1);
    m = explainSlip(m, of, { idea: "total-force", level: 1, mistake: "mass-is-weight", name: "Took", habit: "names" });
    expect(m.slips[0]).toMatchObject({ given: 39.2, habit: "names" });
    expect(confirmSlip(m, of, "yes").slips[0]).toMatchObject({ said: "yes", mistake: "mass-is-weight" });
    const other = confirmSlip(m, of, "yes", { mistake: "upside-down", name: "Up", habit: "sums" });
    expect(other.slips[0]).toMatchObject({ mistake: "upside-down", habit: "sums", idea: "total-force" });
    // What is said about a second answer leaves a first one alone that is explained already.
    expect(confirmSlip(m, { ...of, given: 7 }, "yes", { mistake: "upside-down", name: "Up", habit: "sums" })).toBe(m);
    expect(confirmSlip(noteSlip(EMPTY, of, NOW), { ...of, given: 7 }, "yes", { habit: "sums" }).slips[0]).toMatchObject({ given: of.given, habit: "sums", said: "yes" });
    expect(confirmSlip(m, of, "no", {}).slips[0]).toEqual({ ...of, when: NOW, idea: "total-force", level: 1, said: "no" });
    // What the coach finds later does not write over their own word.
    expect(explainSlip(other, of, { idea: "x" })).toBe(other);
    expect(noteSlip(m, of, NOW + DAY).slips).toHaveLength(2);
  });
  it("never grows without end", () => {
    let m: Memory = EMPTY;
    for (let i = 0; i < 260; i++) m = noteSlip(m, { ...of, id: `k${i}` }, NOW + i);
    expect([m.slips.length, m.slips.at(-1)!.id]).toEqual([MOST.slips, "k259"]);
    for (let i = 0; i < 60; i++) m = saveSaid(saveTalk(m, { ...of, id: `k${i}`, when: NOW, at: "idea", shown: {} }), `a.i${i}`, { text: "x".repeat(5000), ticks: [], stage: 0, when: NOW });
    expect([m.talks.length, m.talks[0].id, Object.keys(m.said).length, m.said["a.i59"].text.length]).toEqual([MOST.talks, "k59", MOST.said, MOST.words]);
    expect(JSON.stringify(m).length).toBeLessThan(120_000);
  });
  it("goes on where a review was left, and begins again after it was finished", () => {
    const talk: Talk = { ...of, when: NOW, at: "way", shown: { way: 2 } }, m = saveTalk(EMPTY, talk);
    expect(talkOf(m, of, NOW + 2 * DAY)).toEqual(talk);
    expect(openTalk(m, NOW + DAY)).toEqual(talk);
    expect(openTalk(m, NOW + 9 * DAY)).toBeUndefined();
    const over = saveTalk(m, { ...talk, at: "next" });
    expect([talkOf(over, of, NOW)?.at, talkOf(over, of, NOW + DAY), openTalk(over, NOW)]).toEqual(["next", undefined, undefined]);
  });
  it("survives damaged and old storage", () => {
    for (const bad of ["", "{broken", "null", "[]", "5", '{"slips":5,"climbs":[],"talks":{},"said":null}', '{"slips":[{"id":"<b>"},null,{"id":"a","lesson":"b","given":"x"}],"climbs":{"a.b":{"goal":9}},"repairs":{"a.b":{"level":7}},"round":{"habit":"part","ids":["x"]}}']) expect(parseMemory(bad, NOW), bad).toEqual(EMPTY);
    const m = begin(noteSlip(saveRepair(EMPTY, "a.b", 1, 3), of, NOW), newton, "newtons-laws.total-force", { goal: 2, knew: true }, TODAY, dice(1));
    const full = saveSaid(answerClimb(m, "newtons-laws.total-force", 4, { ok: false }, TODAY), "a.b", { text: "Because", ticks: [0, 2], stage: 1, when: NOW });
    expect(parseMemory(JSON.stringify(full), NOW)).toEqual(full);
    // A clock that was wrong for a while.
    expect(parseMemory(JSON.stringify({ slips: [{ ...of, when: NOW + 900 * DAY }] }), NOW).slips[0].when).toBe(NOW);
  });
});

describe("the climb back", () => {
  const key = "newtons-laws.total-force", start = (goal: Level, seed = 1) => begin(EMPTY, newton, key, { goal, knew: true, from: "k" }, TODAY, dice(seed));
  const answer = (m: Memory, ok: boolean, seed: number) => {
    const { memory, level } = onward(answerClimb(m, key, ok ? remade(newton, m.climbs[key].now!.id)!.step.answer : -1, { ok }, TODAY), key, TODAY);
    return level ? put(memory, newton, key, level, dice(seed)) : memory;
  };
  it("begins below the miss, climbs to it, and is won after two in a row there", () => {
    let m = start(3);
    expect(wayUp(m.climbs[key])).toEqual({ steps: [2, 3], at: 2, lights: 0 });
    m = answer(m, true, 2);
    expect(wayUp(m.climbs[key])).toEqual({ steps: [2, 3], at: 3, lights: 0 });
    m = answer(m, true, 3);
    expect([m.climbs[key].stage, wayUp(m.climbs[key]).lights]).toEqual(["work", 1]);
    m = answer(m, true, 4);
    expect([m.climbs[key].stage, m.climbs[key].now, wayUp(m.climbs[key]).lights]).toEqual(["won", undefined, 2]);
  });
  it("brings the idea back after two misses in a row, then goes on lower", () => {
    const m = answer(answer(start(3), false, 2), false, 3);
    expect(m.climbs[key].stage).toBe("teach");
    expect(goOn(m, key, "after teaching", TODAY).level).toBe(1);
  });
  it("goes one harder on request, up to the hardest", () => {
    const won = answer(answer(answer(start(2), true, 2), true, 3), true, 4), { memory, level } = goOn(won, key, "harder", TODAY);
    expect([won.climbs[key].stage, level, memory.climbs[key].goal, memory.climbs[key].done]).toEqual(["won", 3, 3, []]);
  });
  it("counts only the first answer, and a hint or a guess as neither", () => {
    const m = answerClimb(start(2), key, -1, { ok: false }, TODAY);
    expect(m.climbs[key].now).toMatchObject({ latest: -1, wrong: -1 });
    expect(answerClimb(m, key, 5, { ok: true }, TODAY)).toBe(m);
    expect(keepAnswer(m, key, 5, -1).climbs[key]).toMatchObject({ now: { latest: 5, wrong: -1 }, done: [{ level: 1, ok: false }] });
    const guess = unsureClimb(answerClimb(start(2), key, 3, { ok: true }, TODAY), key);
    expect(guess.climbs[key].done).toEqual([{ level: 1, ok: false, help: true }]);
    expect(unsureClimb(m, key)).toBe(m);
  });
  it("goes on the same day, and begins anew for another question or on another day", () => {
    const m = answer(start(2), true, 2), again = (from: string | undefined, today: number) => begin(m, newton, key, { goal: 3, knew: true, ...(from && { from }) }, today, dice(5)).climbs[key];
    expect(again("k", TODAY)).toEqual(m.climbs[key]);
    expect(again(undefined, TODAY)).toEqual(m.climbs[key]);
    expect([again("other", TODAY).goal, again("other", TODAY).done]).toEqual([3, []]);
    expect(again("k", TODAY + 1).done).toEqual([]);
    expect(again("k", TODAY + 1).seen.length).toBe(m.climbs[key].seen.length + 1);
  });
  it("remembers the level of an idea that comes back", () => {
    const m = saveRepair(EMPTY, key, 1, 3);
    expect([moveRepair(m, key, true, "a").repairs[key], moveRepair(m, key, false, "b").repairs[key], saveRepair(m, key, 1, 2).repairs[key].goal]).toEqual([{ level: 2, goal: 3, last: "a" }, { level: 1, goal: 3, last: "b" }, 3]);
  });
});

describe("a repaired idea in the review", () => {
  const name = ideaCard("newtons-laws", "total-force");
  it("has a card of its own, which old and new pages can read", () => {
    expect([readIdeaCard(name), readIdeaCard("newtons-laws"), readIdeaCard("new:x")]).toEqual([{ lesson: "newtons-laws", idea: "total-force" }, null, null]);
    expect(parseCards(JSON.stringify(repaired({}, name, 100)))).toEqual({ [name]: { level: 0, due: 101, missed: [] } });
  });
  it("comes back after a day, three days, a week and three weeks, and then it is done", () => {
    let cards: Cards = repaired({}, name, 100), day = 100;
    for (const gap of GAPS) {
      day += gap;
      expect([dueLessons(cards, day - 1), dueLessons(cards, day)]).toEqual([[], [name]]);
      cards = remembered(cards, name, "any", day);
    }
    expect(nextDue(cards)).toBeNull();
  });
  it("brings one problem each, at most three at once, and leaves room for the lessons", () => {
    const ideas = ["a", "b", "c", "d"].map((idea) => ideaCard("l", idea));
    expect(share([ideas[0]])).toEqual([[ideas[0], 1]]);
    const shared = share([...ideas, "x", "y"]);
    expect(shared.filter(([n]) => readIdeaCard(n)).map(([, n]) => n)).toEqual([1, 1, 1]);
    expect(shared.reduce((sum, [, n]) => sum + n, 0)).toBe(REVIEW_SIZE);
    expect(share(["x", ideas[0]])).toEqual([["x", 3], [ideas[0], 1]]);
  });
  it("stays out of the warm-up before a lesson", () => {
    const cards = { ...repaired({}, name, 90), ...finished({}, "vectors", 90) };
    expect(warmUp([], cards, 100)).toEqual(["vectors"]);
  });
});

describe("new problems", () => {
  it("never come twice in a row, also when an idea has only a few situations", () => {
    for (const i of newton.ideas) for (const level of [1, 2, 3] as Level[]) {
      const texts: string[] = [], seen: number[] = [], last: string[] = [], roll = dice(level * 7);
      for (let n = 0; n < 12; n++) {
        const q = fresh(newton, { idea: i.id, level, seen, last: last.slice(-MOST.last) }, roll)!;
        texts.push(q.step.question);
        seen.push(markOf(q.step));
        last.push(q.id);
      }
      expect(texts.some((t, n) => n > 0 && t === texts[n - 1]), `${i.id} ${level}`).toBe(false);
      if (!i.concept) expect(new Set(texts).size, `${i.id} ${level}`).toBe(12);
    }
  });
  it("differ as much as they can from the one before", () => {
    const goesOn = (n: number, last: string[]) => fresh(newton, { idea: "motion-goes-on", level: 1, seen: [], last }, dice(n))!;
    let near = 0;
    for (let n = 0; n < 20; n++) {
      const first = goesOn(n, []), second = goesOn(n + 100, [first.id]);
      near += alike(first.step, second.step) > 0.7 ? 1 : 0;
    }
    expect(near).toBe(0);
  });
  it("stay the same all day when an idea comes back, and change the next day", () => {
    const back = (today: number, more = {}) => returning(newton, { idea: "total-force", level: 2, ...more }, today)!;
    const [a, b, c] = [back(TODAY), back(TODAY), back(TODAY + 1)];
    expect([a.id, a.step.question]).toEqual([b.id, b.step.question]);
    expect(a.step.question).not.toBe(c.step.question);
    expect(back(TODAY, { seen: [markOf(a.step)] }).id).not.toBe(a.id);
    expect(returning(newton, { idea: "gone", level: 2 }, TODAY)).toBeNull();
  });
  it("do not tell the same story each time an idea comes back", () => {
    let last: string[] = [], same = 0;
    const levels = new Set<Level>();
    for (const day of [1, 4, 11, 32]) {
      const q = returning(newton, { idea: "total-force", level: 2, last }, TODAY + day)!;
      const old = last.length ? remade(newton, last.at(-1))! : undefined;
      if (old && alike(q.step, old.step) > 0.75) same++;
      levels.add(q.about.level);
      last = [...last, q.id];
    }
    expect(same).toBe(0);
    // Its own level comes back as well, and not only the one below.
    expect([...levels].toSorted()).toEqual([1, 2]);
  });
  it("against a habit all have a trap for it, when there are enough", () => {
    const where = [{ coach: newton, idea: "total-force", level: 2 as Level }, { coach: vectors, idea: vectors.ideas[0].id, level: 2 as Level }];
    const set = habitSet(where, "part", dice(3));
    expect(set).toHaveLength(SET);
    expect(new Set(set.map((q) => q.step.question)).size).toBe(SET);
    expect(set.filter((q) => q.id.includes("newtons-laws")).every((q) => tempts(newton, q, "part"))).toBe(true);
    expect(set.map((q) => q.about.level)).toEqual(set.map((q) => q.about.level).toSorted());
    expect(habitSet([], "part")).toEqual([]);
  });
});

describe("what misses have in common", () => {
  const slip = (n: number, habit: Habit | undefined, more: Partial<Slip> = {}): Slip => ({ id: `k${n}`, lesson: "newtons-laws", given: 1, when: NOW - n * 1000, idea: "total-force", level: 2, ...(habit && { habit }), ...more });
  const say = (slips: Slip[]) => inCommon(slips, TODAY).verdict;
  it("says nothing from a few, and only maybe from a few more", () => {
    expect(say([1, 2, 3].map((n) => slip(n, "part")))).toBe("few");
    expect(say([1, 2, 3].map((n) => slip(n, "part")).concat(slip(4, "sums")))).toBe("hint");
    expect(say([1, 2, 3, 4, 5].map((n) => slip(n, "part")).concat(slip(6, "sums")))).toBe("clear");
    expect(say((["part", "sums", "units", "names", "part"] as Habit[]).map((h, n) => slip(n, h)))).toBe("mixed");
  });
  it("leaves out what is old, what they said no to, and the same question twice", () => {
    const found = inCommon([slip(1, "part"), slip(1, "part", { when: NOW - 5 }), slip(2, "part", { said: "no" }), slip(3, "part", { when: NOW - 90 * DAY }), slip(4, undefined)], TODAY);
    expect([found.misses, found.known, found.habits[0].count]).toEqual([3, 1, 1]);
  });
  it("finds the ideas where a habit bit, the most often first", () => {
    const slips = [slip(1, "part", { idea: "a" }), slip(2, "part", { idea: "b", level: 3 }), slip(3, "part", { idea: "b" }), slip(4, "sums", { idea: "c" }), slip(5, "part", { lesson: "none" })];
    expect(whereItBit(slips, "part", (l) => l !== "none").map(({ idea: i }) => i)).toEqual(["b", "a"]);
  });
  it("notices when the same thing went wrong twice in a row", () => {
    const m = (a: string, b: string): Memory => ({ ...EMPTY, slips: [slip(2, "names", { mistake: a }), slip(1, "names", { mistake: b })] });
    expect(sameTwice(m("mass-is-weight", "mass-is-weight"), newton, "newtons-laws.total-force")?.id).toBe("mass-is-weight");
    expect(sameTwice(m("mass-is-weight", "upside-down"), newton, "newtons-laws.total-force")).toBeUndefined();
  });
});

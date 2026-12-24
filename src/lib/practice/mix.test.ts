import { describe, expect, it } from "vitest";
import { readMade } from "@/lib/coach/id";
import { coach as newton } from "@/lib/coach/lessons/newtons-laws";
import { coach as vectors } from "@/lib/coach/lessons/vectors";
import { random } from "@/lib/coach/random";
import type { Run, Turn } from "./log";
import { HANDFUL, handful, isUnderWay, lessonsOf, levelAfter, markOf, newSeed, nextProblem, readWant, remake, ROUND, wantQuery } from "./mix";

const parts = [["atoms", "vectors", "newtons-laws"], ["fields"], ["maser"]];
const ready = (slug: string) => slug !== "atoms";

describe("what to practice", () => {
  it("is read from the address and written back", () => {
    for (const text of ["from=part-2", "from=newtons-laws&idea=total-force&level=3", "from=vectors,newtons-laws&level=1", "from=done"]) expect(wantQuery(readWant(new URLSearchParams(text)))).toBe(text);
  });
  it("leaves out what makes no sense", () => expect(readWant(new URLSearchParams("from=<b>&idea=A B&level=9"))).toEqual({ from: "", idea: "", level: null }));
  it("finds the lessons that are meant and can make problems", () => {
    expect(lessonsOf("part-1", parts, [], ready)).toEqual(["vectors", "newtons-laws"]);
    expect(lessonsOf("done", parts, ["maser", "atoms", "vectors"], ready)).toEqual(["vectors", "maser"]);
    expect(lessonsOf("newtons-laws,nonsense", parts, [], ready)).toEqual(["newtons-laws"]);
    for (const from of ["", "part-9", "nonsense"]) expect(lessonsOf(from, parts, [], ready)).toEqual([]);
  });
  it("takes other lessons for the next round", () => {
    const all = Array.from({ length: 9 }, (_, i) => `l${i}`), first = handful(all, [], random(1)), second = handful(all, first, random(2));
    expect(first).toHaveLength(HANDFUL);
    expect(second.filter((slug) => first.includes(slug))).toEqual([]);
    expect(handful(["a", "b"], ["a", "b"], random(3)).toSorted()).toEqual(["a", "b"]);
  });
});

it("knows a round that waits to be finished", () => {
  const run: Run = { want: "from=done", lessons: ["vectors"], id: "new:vectors.a:1:5", level: 1, done: [] }, turn: Turn = { id: run.id, ok: true };
  expect(isUnderWay(undefined)).toBe(false);
  // Someone only looked at the first problem.
  expect(isUnderWay(run)).toBe(false);
  expect(isUnderWay({ ...run, now: { ...turn, given: 1 } })).toBe(true);
  expect(isUnderWay({ ...run, done: [turn] })).toBe(true);
  expect(isUnderWay({ ...run, done: Array<Turn>(ROUND).fill(turn) })).toBe(false);
});

describe("the level that fits", () => {
  const turn = (level: number, ok: boolean, help?: true): Turn => ({ id: `new:l.i:${level}:1`, ok, ...(help && { help }) });
  it("goes up after two right in a row and down after a miss", () => {
    expect(levelAfter(2, [])).toBe(2);
    expect(levelAfter(2, [turn(2, true)])).toBe(2);
    expect(levelAfter(2, [turn(2, true), turn(2, true)])).toBe(3);
    expect(levelAfter(3, [turn(3, true), turn(3, true)])).toBe(3);
    expect(levelAfter(2, [turn(2, true), turn(2, false)])).toBe(1);
    expect(levelAfter(1, [turn(1, false)])).toBe(1);
    // One right on the way up is not two at this level.
    expect(levelAfter(3, [turn(2, true), turn(3, true)])).toBe(3);
  });
  it("stays after a hint", () => expect(levelAfter(2, [turn(2, true), turn(2, false, true)])).toBe(2));
});

describe("the next problem", () => {
  const coaches = [newton, vectors];
  function round(idea: string, count: number, from = 7) {
    const done: Turn[] = [], asked: string[] = [], questions: string[] = [];
    for (let i = 0; i < count; i++) {
      const made = nextProblem(coaches, { idea }, 2, done, asked, from + i)!;
      done.push({ id: made.id, ok: true });
      asked.push(markOf(made.step.question));
      questions.push(made.step.question);
    }
    return { done: done.map(({ id }) => readMade(id)!), questions };
  }
  it("changes the lesson and the idea every time", () => {
    const { done } = round("", 12);
    for (let i = 1; i < done.length; i++) expect(done[i].lesson).not.toBe(done[i - 1].lesson);
    // Every idea has had a turn before one comes back.
    const own = done.filter(({ lesson }) => lesson === "newtons-laws").map(({ idea }) => idea), turns = Math.min(own.length, newton.ideas.length);
    expect(new Set(own.slice(0, turns)).size).toBe(turns);
  });
  it("never asks the same question twice in a row of thirty", () => {
    const { questions } = round("", 30);
    expect(new Set(questions).size).toBe(30);
  });
  it("keeps to one idea when that is wanted", () => {
    const { id } = newton.ideas[0], { done, questions } = round(id, 12);
    expect(new Set(done.map(({ idea }) => idea))).toEqual(new Set([id]));
    expect(new Set(questions).size).toBeGreaterThan(8);
  });
  it("gives an old question when all were asked, and nothing for an idea that is not there", () => {
    const id = [newton, vectors].flatMap((c) => c.ideas).find((i) => i.concept)?.id;
    if (id) expect(round(id, 60).questions).toHaveLength(60);
    expect(nextProblem(coaches, { idea: "no-such-idea" }, 2, [], [], 1)).toBeNull();
  });
  it("can be made again from its id", () => {
    const made = nextProblem(coaches, { idea: "" }, 3, [], [], 5)!;
    expect(remake(coaches, made.id)).toEqual(made);
    expect(remake([], made.id)).toBeNull();
    expect(remake(coaches, "new:newtons-laws.gone:2:5")).toBeNull();
  });
  it("draws seeds that an id can hold", () => {
    for (const luck of [0, 0.5, 0.999999999999]) expect(readMade(`new:a.b:1:${newSeed(() => luck)}`)).not.toBeNull();
  });
});

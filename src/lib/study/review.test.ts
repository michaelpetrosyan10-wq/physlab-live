import { expect, it } from "vitest";
import {
  choose, dayInWords, dayOf, dueLessons, finished, GAPS, isDue, missed, mix, nextDue, parseCards, practiced, remembered, REVIEW_SIZE, share, warmUp, withFinished, type Cards,
} from "./review";

const card = (level: number, due: number | null, wrong: string[] = []) => ({ level, due, missed: wrong });

it("counts days by the learner's own midnight", () => {
  const late = new Date(2026, 11, 24, 23, 59), early = new Date(2026, 11, 25, 0, 1);
  expect(dayOf(early) - dayOf(late)).toBe(1);
  expect(dayOf(new Date(2026, 11, 24, 0, 1))).toBe(dayOf(late));
});

it("brings a lesson back after a day, three days, a week and three weeks", () => {
  let cards: Cards = finished({}, "a", 100), day = 100;
  for (const gap of GAPS) {
    expect(isDue(cards.a, day + gap - 1)).toBe(false);
    day += gap;
    expect(isDue(cards.a, day)).toBe(true);
    cards = remembered(cards, "a", "q", day);
  }
  expect(cards.a).toEqual(card(4, null));
  expect(nextDue(cards)).toBeNull();
});

it("comes sooner after a wrong answer, with that question", () => {
  const cards = missed({ a: card(3, 100) }, "a", "q", 100);
  expect(cards.a).toEqual(card(1, 101, ["q"]));
  expect(choose(["x", "q", "y", "z"], cards.a, 2)[0]).toBe("q");
  // Three weeks were too long, so now it is a week.
  expect(remembered(cards, "a", "q", 101).a).toEqual(card(2, 108));
  expect(missed(cards, "a", "r", 100).a).toEqual(card(1, 101, ["q", "r"]));
});

it("does not move on when the review is early or not complete", () => {
  expect(remembered({ a: card(1, 105, ["q"]) }, "a", "q", 100).a).toEqual(card(1, 105));
  expect(remembered({ a: card(1, 100) }, "a", "q", 100, false).a).toEqual(card(1, 100));
});

it("learns from practice only about lessons that have a card", () => {
  expect(practiced({}, "a", "q", false, 100)).toEqual({});
  expect(practiced({ a: card(2, 90, ["q"]) }, "a", "q", true, 100).a).toEqual(card(2, 90));
  expect(practiced({ a: card(2, 110) }, "a", "q", false, 100).a).toEqual(card(0, 101, ["q"]));
});

it("names days to come", () => expect([99, 100, 101, 107].map((day) => dayInWords(day, 100))).toEqual(["today", "today", "tomorrow", "in 7 days"]));

it("keeps a wrong answer of an open lesson until it is finished", () => {
  const open = missed({}, "a", "q", 100);
  expect(open.a).toEqual(card(0, null, ["q"]));
  expect(dueLessons(open, 500)).toEqual([]);
  expect(finished(open, "a", 102).a).toEqual(card(0, 103, ["q"]));
});

it("does not start over when a lesson is read again", () => {
  expect(finished({ a: card(2, 100) }, "a", 120).a).toEqual(card(2, 121));
  expect(finished({ a: card(2, 140) }, "a", 120).a).toEqual(card(2, 140));
  expect(finished({ a: card(4, null) }, "a", 120).a).toEqual(card(4, null));
});

it("takes in lessons finished before there were reviews", () => {
  const cards = withFinished({ b: card(2, 122), c: card(0, null, ["q"]), d: card(4, null) }, ["a", "b", "c", "d"], 100);
  expect(cards).toEqual({ a: card(0, 100), b: card(2, 122), c: card(0, 100, ["q"]), d: card(4, null) });
  expect(withFinished(cards, ["a"], 100)).toBe(cards);
});

it("does not wait for years when the clock was wrong for a while", () => {
  expect(withFinished({ a: card(1, 9000, ["q"]), b: card(1, 9000) }, ["a"], 100)).toEqual({ a: card(1, 100, ["q"]), b: card(1, 9000) });
});

it("asks about eight questions, mixed over the lessons", () => {
  expect(share(["a"])).toEqual([["a", 3]]);
  expect(share(["a", "b", "c"])).toEqual([["a", 3], ["b", 3], ["c", 2]]);
  const many = share(Array.from({ length: 40 }, (_, i) => String(i)));
  expect(many).toHaveLength(REVIEW_SIZE);
  expect(many.every(([, count]) => count === 1)).toBe(true);
  expect(mix([["a1", "a2", "a3"], ["b1"], ["c1", "c2"]])).toEqual(["a1", "b1", "c1", "a2", "c2", "a3"]);
  expect(share([])).toEqual([]);
  expect(mix([])).toEqual([]);
});

it("begins with what went wrong, then with what is newest in memory", () => {
  const cards = { a: card(2, 90), b: card(0, 100), c: card(1, 99, ["q"]), d: card(0, 95), e: card(0, 101) };
  expect(dueLessons(cards, 100)).toEqual(["c", "d", "b", "a"]);
  expect(nextDue(cards)).toBe(90);
});

it("brings other questions each time", () => {
  const keys = ["1", "2", "3", "4", "5", "6", "7"];
  const all = [0, 1, 2].flatMap((level) => choose(keys, card(level, 0), 2));
  expect(new Set(all).size).toBe(6);
  expect(choose([], undefined, 2)).toEqual([]);
  expect(choose(["1"], card(3, 0, ["gone"]), 3)).toEqual(["1"]);
});

it("warms up with lessons that the new one builds on, never with today's", () => {
  const cards = { a: card(0, 101), b: card(1, 100), c: card(1, 130), d: card(0, 90), e: card(0, null, ["q"]) };
  expect(warmUp(["a", "c", "b", "e", "z"], cards, 100)).toEqual(["b", "c", "d"]);
  expect(warmUp(["a"], { a: card(0, 101) }, 100)).toEqual([]);
});

it("survives damaged storage", () => {
  for (const bad of ["", "{broken", "null", "[]", '{"a":5}', '{"a":{"level":9,"due":1,"missed":[]}}', '{"a":{"level":1,"due":"x","missed":[]}}']) expect(parseCards(bad)).toEqual({});
  expect(parseCards('{"a":{"level":1,"due":5,"missed":["q"]},"b":0}')).toEqual({ a: card(1, 5, ["q"]) });
});

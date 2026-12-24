import { beforeEach, expect, it, vi } from "vitest";
import { finished } from "@/lib/study/review";
import {
  cardsNow, changeCards, goOn, goOnAlong, markDeeper, markDone, nextUp, parseDeeper, parseDone, parseFresh, parseStarted, readDeeper, readDone, readPlace, readRoad, readStarted, readToday,
  savePlace, saveRoad, waitScript,
} from "./progress";

const slugs = ["a", "b", "c", "d"];
const KEY = "physlab:lesson-steps";
let stored: Map<string, string>;

beforeEach(() => {
  stored = new Map();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => stored.get(key) ?? null,
    setItem: (key: string, value: string) => void stored.set(key, value),
  });
  vi.stubGlobal("dispatchEvent", () => true);
});

it("starts at the beginning and goes on after the latest lesson", () => {
  expect(nextUp(slugs, [])).toBe(0);
  expect(nextUp(slugs, ["a"])).toBe(1);
  expect(nextUp(slugs, ["c"])).toBe(3);
  expect(nextUp(slugs, ["c", "a", "b"])).toBe(3);
  expect(nextUp(slugs, ["a", "d"])).toBe(1);
  expect(nextUp(slugs, ["a", "b", "c", "d"])).toBe(-1);
});

it("survives damaged storage", () => {
  expect(parseDone("")).toEqual([]);
  expect(parseDone("{broken")).toEqual([]);
  expect(parseDone('["a",3]')).toEqual(["a"]);
});

it("goes on with a lesson that was begun, the latest first", () => {
  expect(goOn(slugs, ["a"], ["d", "b"])).toBe(3);
  expect(goOn(slugs, ["a", "d"], ["d", "b"])).toBe(1);
  expect(goOn(slugs, ["a"], ["gone"])).toBe(1);
  expect(goOn(slugs, slugs, ["a"])).toBe(-1);
});

it("does not send a beginner to a later lesson that was only peeked at", () => {
  savePlace("d", 2, KEYS);
  const known = () => [parseDone(readDone()), parseStarted(readStarted()), parseFresh(readStarted())] as const;
  expect(goOn(slugs, ...known())).toBe(3);
  markDone("a");
  expect(readPlace("d")?.[0]).toBe(2);
  expect(goOn(slugs, ...known())).toBe(1);
  // One that was left behind is still taken up again.
  savePlace("b", 2, KEYS);
  markDone("c");
  expect(goOn(slugs, ...known())).toBe(1);
  savePlace("d", 3, KEYS);
  expect(goOn(slugs, ...known())).toBe(3);
});

it("goes on beside the main road once all of it is done", () => {
  expect(goOnAlong(["b", "d"], slugs, ["b"], [])).toBe("d");
  expect(goOnAlong(["b", "d"], slugs, ["b", "d"], [])).toBe("a");
  expect(goOnAlong(["b", "d"], slugs, ["b", "d"], ["c"])).toBe("c");
  expect(goOnAlong(["b", "d"], slugs, slugs, [])).toBeUndefined();
});

const KEYS = Array.from({ length: 14 }, (_, i) => `k${i}`);

it("remembers the step of each unfinished lesson by its words", () => {
  expect(readPlace("a")).toBeNull();
  savePlace("a", 5, KEYS);
  savePlace("b", 2, KEYS.slice(0, 9));
  expect(readPlace("a")).toEqual([5, 14, "k5", "k4"]);
  expect(readPlace("b")).toEqual([2, 9, "k2", "k1"]);
  expect(parseStarted(readStarted())).toEqual(["b", "a"]);
  savePlace("a", 6, KEYS);
  expect(parseStarted(readStarted())).toEqual(["a", "b"]);
  savePlace("a", 14, KEYS);
  expect(readPlace("a")).toBeNull();
  expect(readPlace("b")).toEqual([2, 9, "k2", "k1"]);
});

it("reads places saved before there were keys, and survives damaged ones", () => {
  stored.set(KEY, '{"a":[5,14]}');
  expect(readPlace("a")).toEqual([5, 14]);
  for (const bad of ["{broken", "null", "[]", '{"a":5}', '{"a":["5",14]}', '{"a":[14,14]}', '{"a":[-1,14]}', '{"a":[1.5,14]}']) {
    stored.set(KEY, bad);
    expect(readPlace("a")).toBeNull();
    expect(parseStarted(bad)).toEqual([]);
  }
  savePlace("a", 3, KEYS);
  expect(readPlace("a")?.[0]).toBe(3);
});

it("remembers the deeper parts that were opened", () => {
  markDeeper("a", "x");
  markDeeper("a", "y");
  markDeeper("a", "x");
  markDeeper("b", "z");
  expect(parseDeeper(readDeeper())).toEqual({ a: ["x", "y"], b: ["z"] });
  expect(parseDeeper('{"a":5}')).toEqual({});
  expect(parseDeeper("[")).toEqual({});
});

it("has a review card for every finished lesson, also for those of long ago", () => {
  markDone("a");
  expect(cardsNow(100)).toEqual({ a: { level: 0, due: 100, missed: [] } });
  changeCards((cards, today) => finished(cards, "a", today));
  expect(cardsNow().a.due).toBe(readToday() + 1);
});

it("keeps to the chosen road", () => {
  expect(readRoad()).toBe("all");
  saveRoad("main");
  expect(readRoad()).toBe("main");
});

it("holds the text back only for someone who was here before", () => {
  const waits = (hash = "", slug: string | undefined = "a") => {
    const documentElement = { dataset: {} as Record<string, string> };
    new Function("document", "location", "setTimeout", waitScript(slug || undefined))({ documentElement }, { hash }, () => 0);
    return "waits" in documentElement.dataset;
  };
  expect(waits()).toBe(false);
  expect(waits("#at-1x2y")).toBe(true);
  savePlace("b", 3, KEYS);
  expect(waits()).toBe(false);
  expect(waits("", "")).toBe(true);
  savePlace("a", 3, KEYS);
  expect(waits()).toBe(true);
  savePlace("a", 0, KEYS);
  markDone("b");
  expect(waits()).toBe(true);
  stored.set("physlab:lessons-done", "[]");
  stored.set(KEY, "{broken");
  expect(waits()).toBe(false);
});

it("works without storage", () => {
  vi.stubGlobal("localStorage", undefined);
  expect(() => savePlace("a", 3, KEYS)).not.toThrow();
  expect(readPlace("a")).toBeNull();
  expect(cardsNow(1)).toEqual({});
});

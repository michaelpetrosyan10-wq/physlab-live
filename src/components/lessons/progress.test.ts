import { beforeEach, expect, it, vi } from "vitest";
import { nextUp, parseDone, readStep, saveStep } from "./progress";

const slugs = ["a", "b", "c", "d"];
const KEY = "physlab:lesson-steps";
let stored: Map<string, string>;

beforeEach(() => {
  stored = new Map();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => stored.get(key) ?? null,
    setItem: (key: string, value: string) => void stored.set(key, value),
  });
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

it("remembers the step of each unfinished lesson", () => {
  expect(readStep("a", 14)).toBe(0);
  saveStep("a", 5, 14);
  saveStep("b", 2, 9);
  expect(readStep("a", 14)).toBe(5);
  expect(readStep("b", 9)).toBe(2);
  saveStep("a", 14, 14);
  expect(readStep("a", 14)).toBe(0);
  expect(readStep("b", 9)).toBe(2);
});

it("begins again when the lesson has changed or the storage is damaged", () => {
  saveStep("a", 5, 14);
  expect(readStep("a", 20)).toBe(0);
  for (const bad of ["{broken", "null", "[]", '{"a":5}', '{"a":["5",14]}', '{"a":[14,14]}', '{"a":[-1,14]}', '{"a":[1.5,14]}']) {
    stored.set(KEY, bad);
    expect(readStep("a", 14)).toBe(0);
  }
  saveStep("a", 3, 14);
  expect(readStep("a", 14)).toBe(3);
});

it("works without storage", () => {
  vi.stubGlobal("localStorage", undefined);
  expect(() => saveStep("a", 3, 14)).not.toThrow();
  expect(readStep("a", 14)).toBe(0);
});

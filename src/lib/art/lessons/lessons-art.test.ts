import { describe, expect, it } from "vitest";
import { CHAPTERS } from "@/components/lessons/chapters";
import { COURSE_PARTS, LESSONS } from "@/lib/lessons";
import { LESSON_ART } from "./art";
import { LESSON_TOPIC, topicOf } from "./map";
import { TOPICS, type Topic } from "./topics";

/** Contrast ratio of two #rrggbb colors, as WCAG defines it. */
function contrast(a: string, b: string): number {
  const light = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [low, high] = [light(a), light(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

it("gives every lesson a picture, and names no lesson that does not exist", () => {
  expect(Object.keys(LESSON_TOPIC).sort()).toEqual(LESSONS.map(({ slug }) => slug).sort());
  for (const { slug } of LESSONS) expect(LESSON_ART[topicOf(slug)]).toBeDefined();
  expect(() => topicOf("no-such-lesson")).toThrow(/No picture/);
});

it("uses every picture", () => {
  expect(new Set(Object.values(LESSON_TOPIC)).size).toBe(Object.keys(LESSON_ART).length);
});

it("splits every part into chapters that cover all its lessons", () => {
  expect(CHAPTERS.map((part) => part.reduce((sum, { lessons }) => sum + lessons, 0))).toEqual(COURSE_PARTS.map(({ lessons }) => lessons.length));
});

describe.each(Object.keys(LESSON_ART) as Topic[])("%s picture", (topic) => {
  it("draws the same clean picture every time", () => {
    const drawn = LESSON_ART[topic]();
    expect(drawn).toMatch(/^<svg [^]*<\/svg>$/);
    expect(drawn).not.toMatch(/NaN|undefined|Infinity/);
    expect(LESSON_ART[topic]()).toBe(drawn);
    expect(drawn.length).toBeLessThan(40_000);
  });
  it("keeps text readable", () => {
    const { sky, ground, title } = TOPICS[topic];
    expect(contrast(title, sky)).toBeGreaterThan(4.5);
    expect(contrast("#FFFFFF", ground)).toBeGreaterThan(7);
  });
});

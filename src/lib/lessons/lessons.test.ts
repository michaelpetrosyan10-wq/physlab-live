import { describe, expect, it } from "vitest";
import { cleanParams, defaultParams, MODULES } from "@/lib/lab/modules";
import {
  circularSpeed, collisionTime, escapeSpeed, exactPendulumPeriod, lorentzFactor,
  ROLLERS, rollingAcceleration, skaterTurnsPerSecond,
} from "@/lib/physics";
import { COURSE_PARTS, isClose, LESSONS } from ".";
import { EXPECTED } from "./answers";
import { PLOTS, type PlotSpec } from "./plots";

describe.each(LESSONS)("$slug", (lesson) => {
  it("teaches, lets students try, and explains every answer", () => {
    expect(lesson.steps[0].kind).toBe("read");
    expect(lesson.steps.filter((s) => s.kind === "ask" || s.kind === "number").length).toBeGreaterThanOrEqual(3);
    expect(lesson.recap.length).toBeGreaterThanOrEqual(3);
    for (const step of lesson.steps) {
      if (step.kind === "ask") {
        expect(step.options[step.answer].why).toMatch(/^Right\./);
        expect(step.options.filter((o) => o.why.startsWith("Right."))).toHaveLength(1);
      }
      if (step.kind === "try" && "module" in step.demo) {
        const { module, params, sliders } = step.demo;
        const full = { ...defaultParams(module), ...params };
        expect(cleanParams(module, full)).toEqual(full);
        const keys = MODULES[module].params.map((p) => p.key);
        for (const key of [...sliders, ...Object.keys(params)]) expect(keys).toContain(key);
      }
    }
  });
});

it("covers all 115 topics", () => expect(COURSE_PARTS.map((part) => part.lessons.length)).toEqual([52, 42, 21]));

it("has unique addresses", () => expect(new Set(LESSONS.map((l) => l.slug)).size).toBe(LESSONS.length));

describe("numbers in the lessons agree with the physics", () => {
  it.each(LESSONS)("$slug answers", ({ slug, steps }) => {
    const answers = steps.flatMap((s) => (s.kind === "number" ? [s.answer] : []));
    const expected = EXPECTED[slug] ?? [];
    expect(answers).toHaveLength(expected.length);
    answers.forEach((answer, i) => expect(Math.abs(answer - expected[i])).toBeLessThanOrEqual(Math.abs(expected[i]) * 0.005 + 1e-9));
  });
  it("claims about rotation and relativity", () => {
    expect(lorentzFactor(0.95)).toBeGreaterThan(3);
    expect(skaterTurnsPerSecond(0.8)).toBeCloseTo(0.5, 10);
    expect(skaterTurnsPerSecond(0.2)).toBeGreaterThan(1.3);
    const [ball, disc, ring] = ROLLERS.map((r) => rollingAcceleration(r.share, 0.2));
    expect(ball).toBeGreaterThan(disc);
    expect(disc).toBeGreaterThan(ring);
    // A ring halves the sliding acceleration: half its energy goes into turning.
    expect(ring).toBeCloseTo((9.81 * Math.sin(0.2)) / 2, 10);
    // The block on the ramp in "kinds of force" slips at about 27 degrees.
    expect((Math.atan(0.5) * 180) / Math.PI).toBeCloseTo(26.6, 1);
  });
  it("claims about the simulations", () => {
    const earth = { starMass: 1, distance: 1, speed: 24 };
    expect(circularSpeed(earth)).toBeCloseTo(30, 0);
    expect(escapeSpeed(earth)).toBeCloseTo(42, 0);
    expect(exactPendulumPeriod({ length: 1, mass: 1, angle: 10, gravity: 9.81 })).toBeCloseTo(2, 1);
    expect(collisionTime({ mass1: 3, mass2: 1, bounciness: 1, velocity1: 2, velocity2: 0 })).toBe(1.5);
  });
});

it("accepts rounded answers but not wrong ones", () => {
  expect(isClose(58, 58.8)).toBe(true);
  expect(isClose(50, 58.8)).toBe(false);
});

describe.each(Object.entries(PLOTS) as [string, PlotSpec][])("graph %s", (_id, plot) => {
  it("draws something visible at every slider extreme", () => {
    for (let mask = 0; mask < 2 ** plot.sliders.length; mask++) {
      const p = Object.fromEntries(plot.sliders.map(([key, , min, max], i) => [key, (mask >> i) & 1 ? max : min]));
      const [, x0, x1] = plot.x;
      const values = plot.curves.flatMap(([, , f]) => Array.from({ length: 41 }, (_, i) => f(x0 + ((x1 - x0) * i) / 40, p)));
      expect(values.every((v) => !Number.isNaN(v))).toBe(true);
      expect(values.some((v) => v >= plot.y[1] && v <= plot.y[2])).toBe(true);
      for (const [, value] of plot.readout?.(p) ?? []) expect(value).not.toMatch(/NaN|Infinity/);
    }
  });
});

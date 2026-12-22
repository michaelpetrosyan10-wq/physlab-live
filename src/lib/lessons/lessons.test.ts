import { describe, expect, it } from "vitest";
import { cleanParams, defaultParams, MODULES } from "@/lib/lab/modules";
import {
  circularSpeed, collisionTime, escapeSpeed, exactPendulumPeriod, keplerPeriod, simulateMotion, velocitiesAfter, KMS_PER_AU_MONTH,
} from "@/lib/physics";
import { isClose, LESSONS } from ".";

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

it("has unique addresses", () => expect(new Set(LESSONS.map((l) => l.slug)).size).toBe(LESSONS.length));

describe("numbers in the lessons agree with the physics engine", () => {
  const answers = LESSONS.flatMap((l) => l.steps.flatMap((s) => (s.kind === "number" ? [s.answer] : [])));
  it("answers", () => {
    const planet = { starMass: 1, distance: 4, speed: (Math.sqrt((4 * Math.PI ** 2) / 144 / 4)) * KMS_PER_AU_MONTH };
    const fall = simulateMotion({ velocity: 0, acceleration: 9.8, time: 2 }).frames.at(-1)!;
    const stuck = velocitiesAfter({ mass1: 2, mass2: 1, velocity1: 3, velocity2: 0, bounciness: 0 })[0];
    const expected = [3 * 9.8 * 2, Math.sqrt(2 * 10 * 5), 5700 * Math.log2(4), 0.5 * Math.sqrt(400), keplerPeriod(planet)! / 12, (8 - 2) / 3, fall.x, 4 * 3, stuck, (3 * 10) / 60];
    expect(answers).toHaveLength(expected.length);
    expected.forEach((value, i) => expect(answers[i]).toBeCloseTo(value, 6));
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

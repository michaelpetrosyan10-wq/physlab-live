import { describe, expect, it } from "vitest";
import { cleanParams, defaultParams, MODULES } from "@/lib/lab/modules";
import {
  circularSpeed, collisionTime, escapeSpeed, exactPendulumPeriod, keplerPeriod, KMS_PER_AU_MONTH, lorentzFactor,
  ROLLERS, rollingAcceleration, simulateMotion, skaterTurnsPerSecond, velocitiesAfter,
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

/** Every numeric answer, worked out separately from the lesson text. */
const EXPECTED: Record<string, number[]> = {
  "conservation-of-energy": [3 * 9.8 * 2, Math.sqrt(2 * 10 * 5)],
  "time-and-distance": [5700 * Math.log2(4)],
  probability: [0.5 * Math.sqrt(400)],
  gravity: [keplerPeriod({ starMass: 1, distance: 4, speed: Math.sqrt(Math.PI ** 2 / 144) * KMS_PER_AU_MONTH })! / 12],
  "describing-motion": [(8 - 2) / 3, simulateMotion({ velocity: 0, acceleration: 9.8, time: 2 }).frames.at(-1)!.x],
  "newtons-laws": [4 * 3],
  momentum: [velocitiesAfter({ mass1: 2, mass2: 1, velocity1: 3, velocity2: 0, bounciness: 0 })[0], (3 * 10) / 60],
  vectors: [Math.hypot(6, 8)],
  "kinds-of-force": [0.4 * 50],
  work: [50 * 4, 0.5 * 200 * 0.1 ** 2],
  "conservative-forces": [Math.sqrt(2 * 10 * 20)],
  "special-relativity": [4 * lorentzFactor(0.6)],
  "relativistic-energy": [3e8 ** 2 / 1e16, 10 / lorentzFactor(0.8)],
  "space-time": [5 / lorentzFactor(3 / 5)],
  rotation: [20 * 0.3, 1 / (1 / 3)],
  "center-of-mass": [(30 * 2) / 40],
  gyroscopes: [26000 / 360],
};

describe("numbers in the lessons agree with the physics", () => {
  it.each(LESSONS)("$slug answers", ({ slug, steps }) => {
    const answers = steps.flatMap((s) => (s.kind === "number" ? [s.answer] : []));
    const expected = EXPECTED[slug] ?? [];
    expect(answers).toHaveLength(expected.length);
    answers.forEach((answer, i) => expect(Math.abs(answer / expected[i] - 1)).toBeLessThan(0.001));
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

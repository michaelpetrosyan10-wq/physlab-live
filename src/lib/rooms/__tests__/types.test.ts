import { describe, expect, it } from "vitest";
import { cleanConfig, defaultConfig, studentError, summarize, type Student } from "../types";

const student = (extra: Partial<Student>): Student => ({
  id: "a", nickname: "Ada", round: 2, status: "done", module: "projectile",
  prediction: 110, hypothesis: "", actual: 100, lastSeen: 0, ...extra,
});

describe("cleanConfig", () => {
  it("falls back safely on junk and keeps valid settings", () => {
    expect(cleanConfig("nope")).toMatchObject({ module: "projectile", locked: false, predictMode: false });
    expect(cleanConfig({ module: "nope" }).module).toBe("projectile");
    expect(cleanConfig(defaultConfig())).toEqual(defaultConfig());
  });
});

describe("summarize", () => {
  it("averages finished students from the current round only", () => {
    const summary = summarize(
      [
        student({}),
        student({ prediction: 70 }),
        student({ prediction: 5000, round: 1 }),
        student({ status: "predicted", actual: null }),
        student({ status: "ready", prediction: null, actual: null }),
      ],
      2,
    );
    expect(summary).toMatchObject({ joined: 5, predicted: 3, finished: 2 });
    expect(summary.averageError).toBeCloseTo(20, 10);
    expect(summary.medianError).toBeCloseTo(20, 10);
  });

  it("leaves undefined errors out rather than counting them as zero", () => {
    expect(studentError(student({ prediction: 2, actual: 0 }))).toBeNull();
    expect(summarize([student({ actual: null })], 2).averageError).toBeNull();
  });
});

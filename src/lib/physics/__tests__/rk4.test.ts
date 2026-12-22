import { describe, expect, it } from "vitest";
import { chooseStepsPerSample, integrate, rk4Step, type Derivative } from "../rk4";

/** y' = -y, whose exact solution is e^-t. */
const decay: Derivative = (_t, [y]) => [-y];

function solve(f: Derivative, y0: number[], tEnd: number, steps: number): number[] {
  const h = tEnd / steps;
  let y = y0;
  for (let i = 0; i < steps; i++) y = rk4Step(f, i * h, y, h);
  return y;
}

describe("rk4Step", () => {
  it("is exact for cubic polynomials in t", () => {
    // y' = 4t³ - 3t² + 2 has the quartic solution t⁴ - t³ + 2t.
    const [y] = rk4Step((t) => [4 * t ** 3 - 3 * t ** 2 + 2], 0, [0], 2);
    expect(y).toBeCloseTo(16 - 8 + 4, 12);
  });

  it("matches the Taylor series of e^-h through h⁴", () => {
    const h = 0.1;
    const [y] = rk4Step(decay, 0, [1], h);
    expect(y).toBeCloseTo(1 - h + h ** 2 / 2 - h ** 3 / 6 + h ** 4 / 24, 15);
  });

  it("is 4th-order: halving the step cuts the error about 16 times", () => {
    const error = (steps: number) => Math.abs(solve(decay, [1], 2, steps)[0] - Math.exp(-2));
    for (const steps of [10, 20, 40]) {
      const order = Math.log2(error(steps) / error(2 * steps));
      expect(order).toBeGreaterThan(3.85);
      expect(order).toBeLessThan(4.15);
    }
  });

  it("does not modify its input", () => {
    const y = Object.freeze([1, 2]);
    expect(() => rk4Step((_t, [a, b]) => [b, -a], 0, y, 0.1)).not.toThrow();
  });
});

describe("integrate", () => {
  it("records evenly spaced samples and ends exactly at tMax", () => {
    const samples = integrate({ f: decay, y0: [1], sampleInterval: 0.1, stepsPerSample: 4, tMax: 1.05 });
    expect(samples).toHaveLength(12);
    expect(samples[10].t).toBeCloseTo(1, 12);
    expect(samples[11].t).toBe(1.05);
    expect(samples[11].y[0]).toBeCloseTo(Math.exp(-1.05), 7);
  });

  it("does not duplicate the final sample when tMax is a whole number of samples", () => {
    const samples = integrate({ f: decay, y0: [1], sampleInterval: 1 / 60, stepsPerSample: 4, tMax: 6 });
    expect(samples).toHaveLength(361);
    expect(samples[360].t).toBeCloseTo(6, 12);
  });

  it("keeps tMax when it falls between two samples on a step boundary", () => {
    const samples = integrate({ f: decay, y0: [1], sampleInterval: 1, stepsPerSample: 4, tMax: 1.5 });
    expect(samples.map((s) => s.t)).toEqual([0, 1, 1.5]);
  });

  it("stops at the instant an event occurs, not at the next step", () => {
    // Free fall from 20 m with g = 10 lands at exactly t = 2, v = -20.
    const samples = integrate({
      f: (_t, [, v]) => [v, -10],
      y0: [20, 0],
      sampleInterval: 0.3,
      stepsPerSample: 1,
      tMax: 10,
      stopWhen: (_t, y) => y[0],
    });
    const last = samples[samples.length - 1];
    expect(last.t).toBeCloseTo(2, 12);
    expect(last.y[0]).toBeCloseTo(0, 11);
    expect(last.y[1]).toBeCloseTo(-20, 11);
  });
});

describe("chooseStepsPerSample", () => {
  it("adds steps for fast systems and never drops below the minimum", () => {
    expect(chooseStepsPerSample(0, 1 / 60)).toBe(4);
    expect(chooseStepsPerSample(600, 1 / 60)).toBe(100);
    expect(chooseStepsPerSample(1e9, 1 / 60)).toBe(500);
  });
});

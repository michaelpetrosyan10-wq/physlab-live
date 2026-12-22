import { describe, expect, it } from "vitest";
import {
  dampingRatio, dampingRegime, measurePeriod, naturalFrequency, simulateOscillator,
  theoreticalPeriod, totalEnergy, type OscillatorParams,
} from "..";

const base: OscillatorParams = { springConstant: 20, mass: 1, damping: 0.5, displacement: 0.5 };

/** Exact x(t) for a mass released from rest, in all three damping regimes. */
function exact(p: OscillatorParams, t: number): number {
  const gamma = p.damping / (2 * p.mass);
  const w0 = naturalFrequency(p);
  const decay = p.displacement * Math.exp(-gamma * t);
  if (gamma < w0) {
    const wd = Math.sqrt(w0 ** 2 - gamma ** 2);
    return decay * (Math.cos(wd * t) + (gamma / wd) * Math.sin(wd * t));
  }
  if (gamma === w0) return decay * (1 + gamma * t);
  const q = Math.sqrt(gamma ** 2 - w0 ** 2);
  return decay * (Math.cosh(q * t) + (gamma / q) * Math.sinh(q * t));
}

describe("simulateOscillator", () => {
  it.each([
    ["undamped", 0],
    ["underdamped", 0.5],
    ["critical", 2 * Math.sqrt(20)],
    ["overdamped", 20],
  ] as const)("matches the exact solution when %s", (regime, damping) => {
    const p = { ...base, damping };
    expect(dampingRegime(p)).toBe(regime);
    for (const f of simulateOscillator(p).frames) expect(f.x).toBeCloseTo(exact(p, f.t), 7);
  });

  it("conserves energy once damping heat is counted", () => {
    const { frames } = simulateOscillator(base);
    const start = 0.5 * 20 * 0.5 ** 2;
    for (const f of frames) expect(totalEnergy(f)).toBeCloseTo(start, 7);
  });

  it("does not drift over a long undamped run", () => {
    const { frames } = simulateOscillator({ ...base, springConstant: 2, mass: 5, damping: 0 });
    expect(totalEnergy(frames[frames.length - 1])).toBeCloseTo(0.25, 8);
  });
});

describe("measurePeriod", () => {
  it.each([0, 0.5, 4, 8])("agrees with 2π/ω_d at b = %d", (damping) => {
    const p = { ...base, damping };
    expect(measurePeriod(simulateOscillator(p), p)).toBeCloseTo(theoreticalPeriod(p)!, 6);
  });

  it("does not depend on the amplitude or the side of release", () => {
    const period = (displacement: number) => {
      const p = { ...base, displacement };
      return measurePeriod(simulateOscillator(p), p)!;
    };
    expect(period(1)).toBeCloseTo(period(0.1), 8);
    expect(period(-0.5)).toBeCloseTo(period(0.5), 8);
  });

  it("is null when the mass never completes a cycle", () => {
    const still = { ...base, displacement: 0 };
    const over = { ...base, damping: 20 };
    expect(dampingRatio(over)).toBeGreaterThan(1);
    expect(measurePeriod(simulateOscillator(still), still)).toBeNull();
    expect(measurePeriod(simulateOscillator(over), over)).toBeNull();
    expect(theoreticalPeriod(over)).toBeNull();
  });
});

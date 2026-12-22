import { describe, expect, it } from "vitest";
import {
  inclineForces, measureAcceleration, RAMP_LENGTH, simulateIncline, START_POSITION,
  STATIC_DURATION, totalEnergy, type InclineParams,
} from "..";

const base: InclineParams = {
  angle: 30, mass: 5, staticFriction: 0.4, kineticFriction: 0.3, appliedForce: 0, gravity: 9.8,
};
const rad = (deg: number) => (deg * Math.PI) / 180;

describe("inclineForces", () => {
  it("splits the weight into components", () => {
    const f = inclineForces(base);
    expect(f.weight).toBeCloseTo(49, 10);
    expect(f.weightParallel).toBeCloseTo(24.5, 10);
    expect(f.normal).toBeCloseTo(49 * Math.cos(rad(30)), 10);
  });

  it("holds the block with exactly the static friction needed", () => {
    const f = inclineForces({ ...base, angle: 15 });
    expect(f.regime).toBe("static");
    expect(f.friction).toBeCloseTo(49 * Math.sin(rad(15)), 10);
    expect(f.net).toBe(0);
  });

  it("starts to slip once tanθ passes μ_s", () => {
    const critical = (Math.atan(0.4) * 180) / Math.PI;
    expect(inclineForces({ ...base, angle: critical - 0.01 }).regime).toBe("static");
    expect(inclineForces({ ...base, angle: critical + 0.01 }).regime).toBe("kinetic");
  });

  it("turns friction down the slope when the push would move the block up", () => {
    const f = inclineForces({ ...base, appliedForce: 60 });
    expect(f.friction).toBeLessThan(0);
    expect(f.acceleration).toBeCloseTo((60 - 24.5 - 0.3 * f.normal) / 5, 10);
  });

  it("caps μ_k at μ_s so friction never drives the block backwards", () => {
    const f = inclineForces({ ...base, staticFriction: 0.1, kineticFriction: 0.9 });
    expect(f.net).toBeLessThan(0);
    expect(f.friction).toBeCloseTo(0.1 * f.normal, 10);
  });
});

describe("simulateIncline", () => {
  it("matches s = ½at² and stops at the foot of the ramp", () => {
    const run = simulateIncline(base);
    const a = 9.8 * (Math.sin(rad(30)) - 0.3 * Math.cos(rad(30)));
    expect(run.duration).toBeCloseTo(Math.sqrt((2 * START_POSITION) / a), 8);
    expect(run.frames[run.frames.length - 1].state[0]).toBeCloseTo(0, 8);
    expect(measureAcceleration(run)).toBeCloseTo(a, 8);
  });

  it("stops at the top when pushed up", () => {
    const { frames } = simulateIncline({ ...base, appliedForce: 80 });
    expect(frames[frames.length - 1].state[0]).toBeCloseTo(RAMP_LENGTH, 8);
  });

  it("leaves a stuck block exactly where it was", () => {
    const run = simulateIncline({ ...base, angle: 10 });
    expect(run.duration).toBe(STATIC_DURATION);
    expect(measureAcceleration(run)).toBe(0);
    for (const f of run.frames) expect(f.state[0]).toBe(START_POSITION);
  });

  it.each([0, 80, -40])("balances energy with an applied force of %i N", (appliedForce) => {
    const { frames } = simulateIncline({ ...base, appliedForce });
    const start = totalEnergy(frames[0]);
    for (const f of frames) expect(totalEnergy(f)).toBeCloseTo(start, 7);
  });
});

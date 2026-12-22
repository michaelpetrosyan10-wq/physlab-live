import { describe, expect, it } from "vitest";
import {
  dragForce, idealPosition, idealProjectile, measureMaxHeight, measureRange,
  simulateProjectile, terminalVelocity, totalEnergy, type ProjectileParams,
} from "..";

const baseball: ProjectileParams = {
  angle: 45, speed: 40, mass: 0.145, diameter: 0.074,
  airDensity: 1.225, dragCoefficient: 0.35, gravity: 9.81,
};
const vacuum: ProjectileParams = { ...baseball, airDensity: 0 };

describe("projectile in a vacuum", () => {
  it.each([5, 30, 45, 60, 85])("matches the closed-form solution at %i°", (angle) => {
    const p = { ...vacuum, angle };
    const run = simulateProjectile(p);
    const ideal = idealProjectile(p);
    expect(measureRange(run)).toBeCloseTo(ideal.range, 8);
    expect(run.duration).toBeCloseTo(ideal.flightTime, 8);
    expect(measureMaxHeight(run)).toBeCloseTo(ideal.maxHeight, 6);
    for (const f of run.frames) {
      const exact = idealPosition(p, f.t);
      expect(f.x).toBeCloseTo(exact.x, 8);
      expect(f.y).toBeCloseTo(exact.y, 8);
    }
  });

  it("gives equal ranges for complementary angles", () => {
    const range = (angle: number) => measureRange(simulateProjectile({ ...vacuum, angle }));
    expect(range(30)).toBeCloseTo(range(60), 8);
  });

  it("does not depend on mass", () => {
    const range = (mass: number) => measureRange(simulateProjectile({ ...vacuum, mass }));
    expect(range(0.1)).toBeCloseTo(range(10), 10);
  });
});

describe("projectile with drag", () => {
  it("points drag against the velocity with size ½ρC_dAv²", () => {
    const f = dragForce(baseball, 30, 40);
    const area = Math.PI * 0.037 ** 2;
    expect(Math.hypot(f.x, f.y)).toBeCloseTo(0.5 * 1.225 * 0.35 * area * 2500, 10);
    expect(f.x / f.y).toBeCloseTo(30 / 40, 10);
    expect(f.x).toBeLessThan(0);
  });

  it("lands shorter, lower and sooner than in a vacuum", () => {
    const run = simulateProjectile(baseball);
    const ideal = idealProjectile(baseball);
    expect(measureRange(run)).toBeLessThan(ideal.range);
    expect(measureMaxHeight(run)).toBeLessThan(ideal.maxHeight);
    expect(run.duration).toBeLessThan(ideal.flightTime);
  });

  it("matches the exact peak height for a near-vertical shot", () => {
    // Straight up with quadratic drag: h = (v_t² / 2g) ln(1 + v₀²/v_t²).
    const p = { ...baseball, angle: 90 };
    const vt = terminalVelocity(p);
    const exact = (vt ** 2 / (2 * p.gravity)) * Math.log(1 + (p.speed / vt) ** 2);
    expect(measureMaxHeight(simulateProjectile(p))).toBeCloseTo(exact, 3);
  });

  it("settles at terminal velocity after a long fall", () => {
    const p = { ...baseball, angle: 85, speed: 60, mass: 0.05, diameter: 0.3 };
    const { frames } = simulateProjectile(p);
    expect(-frames[frames.length - 1].vy / terminalVelocity(p)).toBeCloseTo(1, 2);
  });

  it("conserves energy once drag heating is counted", () => {
    const { frames } = simulateProjectile(baseball);
    const start = totalEnergy(frames[0]);
    for (const f of frames) expect(Math.abs(totalEnergy(f) / start - 1)).toBeLessThan(1e-8);
    expect(frames[frames.length - 1].thermal).toBeGreaterThan(0);
  });

  it("stays stable and conserves energy at the harshest slider settings", () => {
    const { frames } = simulateProjectile({
      angle: 45, speed: 50, mass: 0.05, diameter: 0.3,
      airDensity: 5, dragCoefficient: 1.5, gravity: 25,
    });
    const start = totalEnergy(frames[0]);
    for (const f of frames) {
      expect(Number.isFinite(f.x + f.y + f.vx + f.vy)).toBe(true);
      expect(Math.abs(totalEnergy(f) / start - 1)).toBeLessThan(1e-4);
    }
  });
});

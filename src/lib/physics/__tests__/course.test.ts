import { describe, expect, it } from "vitest";
import {
  centripetalForce, circularPeriod, circularSpeed, criticalAngle, escapeSpeed, exactPendulumPeriod,
  keplerPeriod, lensImage, measureOrbitPeriod, measurePendulumPeriod, measureSecondCart, refractedAngle,
  simulateCircular, simulateCollision, simulateMotion, simulateOrbit, simulatePendulum, smallAnglePeriod,
  solveCircuit, STAR_RADIUS, stringFrequency, velocitiesAfter, waveSpeed,
} from "..";

const end = <T,>(items: T[]) => items[items.length - 1];

describe("motion in a line", () => {
  it.each([[5, 2, 4], [10, -3, 6], [-4, 0, 3]])("matches x = vt + ½at² for v=%d a=%d t=%d", (velocity, acceleration, time) => {
    const last = end(simulateMotion({ velocity, acceleration, time }).frames);
    expect(last.t).toBe(time);
    expect(last.x).toBeCloseTo(velocity * time + 0.5 * acceleration * time ** 2, 9);
    expect(last.vx).toBeCloseTo(velocity + acceleration * time, 9);
  });
});

describe("circular motion", () => {
  const p = { mass: 0.5, speed: 4, radius: 2 };
  it("needs F = mv²/r", () => expect(centripetalForce(p)).toBe(4));
  it("stays on the circle at constant speed and returns after one period", () => {
    const run = simulateCircular(p);
    for (const f of run.frames) {
      expect(Math.hypot(f.x, f.y)).toBeCloseTo(2, 6);
      expect(Math.hypot(f.vx, f.vy)).toBeCloseTo(4, 6);
      expect(f.x).toBeCloseTo(2 * Math.cos((2 * Math.PI * f.t) / circularPeriod(p)), 5);
    }
  });
});

describe("pendulum", () => {
  const p = { length: 1, mass: 2, angle: 60, gravity: 9.81 };
  it.each([5, 30, 60, 85])("has the exact period from %d°", (angle) => {
    const q = { ...p, angle };
    expect(measurePendulumPeriod(simulatePendulum(q), q)).toBeCloseTo(exactPendulumPeriod(q), 6);
  });
  it("matches published values: 0.05% longer at 5°, 7.3% at 60°", () => {
    expect(exactPendulumPeriod({ ...p, angle: 5 }) / smallAnglePeriod(p)).toBeCloseTo(1.0005, 4);
    expect(exactPendulumPeriod(p) / smallAnglePeriod(p)).toBeCloseTo(1.0732, 4);
  });
  it("conserves energy", () => {
    const { frames } = simulatePendulum(p);
    for (const f of frames) expect(f.ke + f.pe).toBeCloseTo(2 * 9.81 * 0.5, 7);
  });
});

describe("collisions", () => {
  const p = { mass1: 2, mass2: 1, velocity1: 3, velocity2: -1, bounciness: 1 };
  it.each([0, 0.4, 1])("conserves momentum with bounciness %d", (bounciness) => {
    const [v1, v2] = velocitiesAfter({ ...p, bounciness });
    expect(2 * v1 + v2).toBeCloseTo(5, 10);
    expect(v2 - v1).toBeCloseTo(bounciness * 4, 10);
  });
  it("swaps the speeds of equal carts and sticks at zero bounciness", () => {
    expect(velocitiesAfter({ ...p, mass1: 1, velocity2: 0 })).toEqual([0, 3]);
    const [v1, v2] = velocitiesAfter({ ...p, bounciness: 0 });
    expect(v1).toBeCloseTo(v2, 12);
  });
  it("loses no kinetic energy when elastic, and never lets the carts overlap", () => {
    const run = simulateCollision(p);
    expect(end(run.frames).thermal).toBeCloseTo(0, 10);
    for (const f of run.frames) expect(f.state[1] - f.state[0]).toBeGreaterThan(-1e-9);
    expect(measureSecondCart(run, p)).toBeCloseTo(velocitiesAfter(p)[1], 12);
  });
  it("reports nothing when the carts never meet", () => {
    const q = { ...p, velocity1: 1, velocity2: 2 };
    expect(measureSecondCart(simulateCollision(q), q)).toBeNull();
  });
});

describe("orbits", () => {
  const earth = { starMass: 1, distance: 1, speed: 29.785 };
  it("gives Earth its real speed and a 12 month year", () => {
    expect(circularSpeed(earth)).toBeCloseTo(29.785, 2);
    expect(escapeSpeed(earth)).toBeCloseTo(42.12, 1);
    expect(measureOrbitPeriod(simulateOrbit(earth))).toBeCloseTo(12, 2);
  });
  it.each([[1, 1, 20], [1, 0.72, 35], [2, 1.5, 38], [1, 1, 35]])("obeys Kepler's third law: M=%d r=%d v=%d", (starMass, distance, speed) => {
    const p = { starMass, distance, speed };
    expect(measureOrbitPeriod(simulateOrbit(p))! / keplerPeriod(p)!).toBeCloseTo(1, 3);
  });
  it("lets fast planets escape and slow ones crash", () => {
    expect(keplerPeriod({ ...earth, speed: 43 })).toBeNull();
    expect(measureOrbitPeriod(simulateOrbit({ ...earth, speed: 43 }))).toBeNull();
    const crash = end(simulateOrbit({ ...earth, speed: 2 }).frames);
    expect(Math.hypot(crash.x, crash.y)).toBeCloseTo(STAR_RADIUS, 6);
  });
});

describe("waves, circuits and light", () => {
  it("tunes a string: 100 N, 10 g/m, 0.5 m rings at 100 Hz", () => {
    const p = { tension: 100, density: 10, length: 0.5, harmonic: 1 };
    expect(waveSpeed(p)).toBeCloseTo(100, 10);
    expect(stringFrequency(p)).toBeCloseTo(100, 10);
    expect(stringFrequency({ ...p, harmonic: 3 })).toBeCloseTo(300, 10);
  });
  it("solves series and parallel circuits", () => {
    const p = { voltage: 12, resistance1: 4, resistance2: 12, parallel: 0 };
    expect(solveCircuit(p)).toMatchObject({ resistance: 16, current: 0.75, voltage1: 3, voltage2: 9, power: 9 });
    expect(solveCircuit({ ...p, parallel: 1 })).toMatchObject({ resistance: 3, current: 4, current1: 3, current2: 1 });
  });
  it("bends light by Snell's law and reflects it all past the critical angle", () => {
    expect(refractedAngle({ angle: 30, index1: 1, index2: 1.5 })).toBeCloseTo(19.471, 3);
    expect(criticalAngle({ angle: 0, index1: 1.33, index2: 1 })).toBeCloseTo(48.75, 1);
    expect(refractedAngle({ angle: 50, index1: 1.33, index2: 1 })).toBeNull();
  });
  it("places lens images", () => {
    const p = { focalLength: 10, objectDistance: 30, objectHeight: 4, diverging: 0 };
    expect(lensImage(p)!.distance).toBeCloseTo(15, 10);
    expect(lensImage(p)!.magnification).toBeCloseTo(-0.5, 10);
    expect(lensImage({ ...p, objectDistance: 5 })!.distance).toBeCloseTo(-10, 10);
    expect(lensImage({ ...p, diverging: 1 })!.distance).toBeCloseTo(-7.5, 10);
    expect(lensImage({ ...p, objectDistance: 10 })).toBeNull();
  });
});

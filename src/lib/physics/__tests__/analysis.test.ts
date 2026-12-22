import { describe, expect, it } from "vitest";
import { frameAt, frameIndexAt, percentError, simulateOscillator } from "..";

describe("percentError", () => {
  it("is relative to the actual value and never negative", () => {
    expect(percentError(110, 100)).toBeCloseTo(10, 12);
    expect(percentError(90, 100)).toBeCloseTo(10, 12);
    expect(percentError(-90, -100)).toBeCloseTo(10, 12);
  });

  it("is undefined when the actual value is zero, unless the guess was zero too", () => {
    expect(percentError(2, 0)).toBeNull();
    expect(percentError(0, 0)).toBe(0);
  });
});

describe("frame lookup", () => {
  const run = simulateOscillator({ springConstant: 20, mass: 1, damping: 0, displacement: 1 });

  it("finds the frame at or before a time and clamps at both ends", () => {
    expect(frameIndexAt(run.frames, -1)).toBe(0);
    expect(frameIndexAt(run.frames, 1.001)).toBe(60);
    expect(frameIndexAt(run.frames, 1e6)).toBe(run.frames.length - 1);
  });

  it("blends between frames", () => {
    const { frames } = run;
    const middle = frameAt(run, (frames[10].t + frames[11].t) / 2);
    expect(middle.x).toBeCloseTo((frames[10].x + frames[11].x) / 2, 12);
    expect(frameAt(run, 1e6)).toBe(frames[frames.length - 1]);
  });
});

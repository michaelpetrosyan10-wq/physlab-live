import { beforeEach, describe, expect, it, vi } from "vitest";
import { Playback } from "../playback";

let now = 0;
let pending: ((t: number) => void) | null = null;

/** Runs the display clock forward by some milliseconds at 60 Hz. */
function run(ms: number) {
  for (const end = now + ms; now < end && pending; ) {
    now += 1000 / 60;
    const callback = pending;
    pending = null;
    callback(now);
  }
}

beforeEach(() => {
  now = 1000;
  pending = null;
  vi.stubGlobal("requestAnimationFrame", (cb: (t: number) => void) => ((pending = cb), 1));
  vi.stubGlobal("cancelAnimationFrame", () => (pending = null));
});

function loaded(duration: number) {
  const playback = new Playback();
  playback.load(duration);
  return playback;
}

describe("Playback", () => {
  it("plays in real time and ends exactly once, on the last frame", () => {
    const playback = loaded(2);
    const ended = vi.fn();
    playback.onEnd(ended);
    playback.play();
    run(1000);
    expect(playback.time).toBeCloseTo(1, 1);
    run(5000);
    expect(playback.time).toBe(2);
    expect(playback.getSnapshot().status).toBe("done");
    expect(ended).toHaveBeenCalledTimes(1);
  });

  it("runs at a quarter speed in slow motion", () => {
    const playback = loaded(10);
    playback.setRate(0.25);
    playback.play();
    run(2000);
    expect(playback.time).toBeCloseTo(0.5, 1);
  });

  it("steps by exactly one 60 Hz frame and can finish by stepping", () => {
    const playback = loaded(2.5 / 60);
    playback.step();
    expect(playback.time).toBeCloseTo(1 / 60, 12);
    playback.step();
    playback.step();
    expect(playback.time).toBe(2.5 / 60);
    expect(playback.getSnapshot().status).toBe("done");
  });

  it("restarts from zero when played after finishing", () => {
    const playback = loaded(1);
    playback.seek(5);
    expect(playback.getSnapshot().status).toBe("done");
    playback.play();
    expect(playback.time).toBe(0);
  });

  it("finishes from the far end of a slider, which rounds its value", () => {
    const playback = loaded(1.1923456789012345);
    playback.seek(1.19234567890123);
    expect(playback.time).toBe(1.1923456789012345);
    expect(playback.getSnapshot().status).toBe("done");
  });

  it("does not jump ahead after the tab was hidden", () => {
    const playback = loaded(60);
    playback.play();
    run(100);
    const before = playback.time;
    now += 30_000;
    run(16); // exactly one frame
    expect(playback.time - before).toBeLessThanOrEqual(0.1 + 1e-9);
  });

  it("reports at most about ten updates a second to React", () => {
    const playback = loaded(60);
    const update = vi.fn();
    playback.play();
    playback.subscribe(update);
    run(2000);
    expect(update.mock.calls.length).toBeLessThanOrEqual(21);
  });
});

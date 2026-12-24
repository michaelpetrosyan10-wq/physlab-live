import { describe, expect, it } from "vitest";
import { CLASSROOM_ART } from "./pictures";

describe.each(Object.entries(CLASSROOM_ART))("%s picture", (_name, draw) => {
  it("draws the same clean picture every time", () => {
    const drawn = draw();
    expect(drawn).toMatch(/^<svg [^]*<\/svg>$/);
    expect(drawn).not.toMatch(/NaN|undefined|Infinity/);
    expect(draw()).toBe(drawn);
    expect(drawn.length).toBeLessThan(40_000);
  });
});

import { describe, expect, it } from "vitest";
import { toCsv } from "../csv";
import { compact, fixed, percent } from "../format";
import { changeParam, cleanParams, defaultParams, MODULE_IDS, MODULES } from "../modules";

describe.each(MODULE_IDS)("%s module", (id) => {
  const def = MODULES[id];

  it("simulates and measures an answer with its default settings", () => {
    const params = defaultParams(id);
    const answer = def.prediction.measure(def.simulate(params), params);
    expect(answer).toBeGreaterThan(0);
  });

  it("stays finite at every combination of slider extremes", () => {
    for (let mask = 0; mask < 2 ** def.params.length; mask++) {
      const params = Object.fromEntries(
        def.params.map((s, i) => [s.key, (mask >> i) & 1 ? s.max : s.min]),
      );
      const { frames } = def.simulate(params);
      const last = frames[frames.length - 1];
      expect(Number.isFinite(last.x + last.vx + last.ke + last.pe + last.thermal)).toBe(true);
      expect(frames.length).toBeGreaterThan(1);
    }
  });

  it("explains itself without breaking at any preset or moment", () => {
    for (const preset of [{ params: {} }, ...def.presets]) {
      const params = { ...defaultParams(id), ...preset.params };
      const { frames } = def.simulate(params);
      for (const frame of [frames[0], frames[frames.length >> 1], frames[frames.length - 1]]) {
        const text = [
          ...def.readings(params, frame).map((r) => r.value),
          ...(def.formulas?.(params, frame) ?? []).map((f) => f.worked),
        ].join(" ");
        expect(text).not.toMatch(/NaN|Infinity|undefined/);
      }
    }
    const main = def.params.filter((p) => p.main).length;
    expect(main).toBeGreaterThanOrEqual(2);
    expect(main).toBeLessThanOrEqual(3);
  });

  it("only has presets that use real, in-range parameters", () => {
    for (const preset of def.presets) {
      const params = { ...defaultParams(id), ...preset.params };
      expect(cleanParams(id, params)).toEqual(params);
    }
  });
});

describe("cleanParams", () => {
  it("clamps, fills gaps and drops unknown or non-numeric values", () => {
    const params = cleanParams("projectile", { angle: 900, speed: "fast", mass: NaN, evil: 1 });
    expect(params).toEqual({ ...defaultParams("projectile"), angle: 85 });
    expect(cleanParams("oscillator", null)).toEqual(defaultParams("oscillator"));
  });
});

describe("changeParam", () => {
  it("keeps kinetic friction at or below static friction from either slider", () => {
    const start = defaultParams("incline");
    expect(changeParam("incline", start, "kineticFriction", 0.9).staticFriction).toBe(0.9);
    expect(changeParam("incline", start, "staticFriction", 0.1).kineticFriction).toBe(0.1);
  });
});

describe("toCsv", () => {
  it("writes one numeric row per frame", () => {
    const { frames } = MODULES.projectile.simulate(defaultParams("projectile"));
    const [header, ...rows] = toCsv(frames).trim().split("\r\n");
    expect(header.split(",").slice(0, 7)).toEqual([
      "t (s)", "x (m)", "y (m)", "vx (m/s)", "vy (m/s)", "KE (J)", "PE (J)",
    ]);
    expect(rows).toHaveLength(frames.length);
    for (const row of rows) for (const c of row.split(",")) expect(c).toMatch(/^-?\d+(\.\d+)?$/);
  });
});

describe("number formatting", () => {
  it("uses a real minus sign and never shows negative zero", () => {
    expect(fixed(-1.5)).toBe("\u22121.50");
    expect(fixed(-0.001)).toBe("0.00");
    expect(compact(123.4)).toBe("123");
    expect(percent(4.27)).toBe("4.3%");
    expect(percent(5e6)).toBe(">999%");
  });
});

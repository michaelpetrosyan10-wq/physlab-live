import { describe, expect, it } from "vitest";
import { cleanParams, MODULE_IDS, MODULES } from "@/lib/lab/modules";
import { makeStage, onScenery } from "@/lib/render/stage";
import { WORLD_ART } from "./art";
import { LOOKS, sceneFor } from "./looks";
import { SCENERY } from "./types";

/** Contrast ratio of two #rrggbb colors, as WCAG defines it. */
function contrast(a: string, b: string): number {
  const light = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [low, high] = [light(a), light(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

describe.each(MODULE_IDS)("%s world", (id) => {
  const { scenes, thumbs = {} } = LOOKS[id];
  const { tile, scenery } = WORLD_ART[id];

  it("draws a tile and one scenery for every palette, with no broken numbers", () => {
    expect(Object.keys(scenery)).toEqual(Object.keys(scenes));
    for (const draw of [tile, ...Object.values(scenery)]) {
      expect(draw()).toMatch(/^<svg [^]*<\/svg>$/);
      expect(draw()).not.toMatch(/NaN|undefined|Infinity/);
      expect(draw()).toBe(draw());
    }
  });

  it("has a scene for every preset", () => {
    for (const preset of MODULES[id].presets) expect(sceneFor(id, cleanParams(id, preset.params)).palette).toBeDefined();
    const labels = MODULES[id].presets.map(({ label }) => label);
    for (const label of Object.keys(thumbs)) expect(labels).toContain(label);
  });

  it("keeps text readable", () => {
    for (const p of Object.values(scenes)) {
      expect(contrast("#FFFFFF", p.ground)).toBeGreaterThan(7);
      expect(contrast(p.title, p.sky)).toBeGreaterThan(4.5);
      for (const color of [p.label, p.motion, p.stored, p.heat]) expect(contrast(color, p.panel)).toBeGreaterThan(4.5);
    }
  });
});

it("changes place with the projectile's settings", () => {
  const place = (params: object) => sceneFor("projectile", cleanParams("projectile", params)).variant;
  expect(MODULES.projectile.presets.map(({ params }) => place(params))).toEqual(["earth", "mars", "moon", "beach"]);
});

it.each([[390, 368], [768, 700], [1366, 518], [1920, 720]])("lines the scenery up with the ground at %i by %i", (width, height) => {
  const stage = makeStage({ width, height }, LOOKS.projectile, 100);
  const { point } = onScenery(stage);
  expect(point(SCENERY.w / 2, SCENERY.h)).toEqual({ x: width / 2, y: stage.ground });
  expect(point(0, 0).x).toBeLessThanOrEqual(1e-9);
  expect(point(0, 0).y).toBeLessThanOrEqual(1e-9);
});

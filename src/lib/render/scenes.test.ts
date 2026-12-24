import { beforeAll, describe, expect, it, vi } from "vitest";
import { cleanParams, defaultParams, MODULE_IDS, MODULES, type ModuleId, type Params } from "@/lib/lab/modules";
import { frameAt, type Frame, type SimulationRun } from "@/lib/physics";
import { LOOKS, sceneFor } from "@/lib/worlds/looks";
import { makeStage, SCENES, sceneTheme, type SceneInput, type Theme } from ".";

/** While `on`, every result that a student could be asked to predict comes out wrong. */
const wrong = vi.hoisted(() => ({ on: false }));

vi.mock("@/lib/physics", async (load) => {
  const real = await load<typeof import("@/lib/physics")>();
  /** Bends all the numbers in a result, or only the named ones. */
  const bend = (value: unknown, only?: string[], key = ""): unknown => {
    if (typeof value === "number") return only && !only.includes(key) ? value : value * 1.7 + 0.3;
    if (Array.isArray(value)) return value.map((v) => bend(v));
    if (typeof value !== "object" || value === null) return value;
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, bend(v, only, k)]));
  };
  const answers: Partial<Record<keyof typeof real, string[] | undefined>> = {
    centripetalForce: undefined, circularPeriod: undefined, collisionTime: undefined, idealProjectile: undefined,
    inclineForces: ["friction", "acceleration"], keplerPeriod: undefined, lensImage: undefined, measureMaxHeight: undefined,
    measureOrbitPeriod: undefined, measurePendulumPeriod: undefined, measurePeriod: undefined, measureRange: undefined,
    refractedAngle: undefined, semiMajorAxis: undefined, solveCircuit: undefined, stringFrequency: undefined, velocitiesAfter: undefined,
  };
  const bent = Object.entries(answers).map(([name, only]) => {
    const answer = real[name as keyof typeof real] as (...args: unknown[]) => unknown;
    return [name, (...args: unknown[]) => (wrong.on ? bend(answer(...args), only) : answer(...args))];
  });
  return { ...real, ...Object.fromEntries(bent) };
});

const THEME: Theme = {
  paper: "#fff", label: "#000", gridStrong: "#ccc", ink: "#000", muted: "#555", motion: "#111", stored: "#222", heat: "#333", sans: "sans", math: "serif",
};
/** A Chromebook, a Chromebook in Predict mode, a phone and the box in a lesson. */
const STAGES = [[1366, 536, 150], [1366, 368, 150], [390, 368, 110], [640, 320, 18]] as const;

/** A canvas that writes down what it is told to do. */
function recorder() {
  const log: unknown[][] = [];
  const settings: Record<string | symbol, unknown> = {
    measureText: (text: string) => ({ width: text.length * 8 }),
    getTransform: () => ({ a: 1, b: 0 }),
  };
  const ctx = new Proxy(settings, {
    get: (_, key) => settings[key] ?? ((...args: unknown[]) => void log.push([key, ...args])),
    set: (_, key, value) => {
      settings[key] = value;
      log.push([key, value]);
      return true;
    },
  });
  return { ctx: ctx as unknown as CanvasRenderingContext2D, log };
}

/** Everything a scene draws, and where its handle is. */
function picture(id: ModuleId, params: Params, run: SimulationRun, [width, height, top]: (typeof STAGES)[number], view: Partial<SceneInput>) {
  const { variant, palette } = sceneFor(id, params);
  const stage = makeStage({ width, height }, LOOKS[id], top);
  const input: SceneInput = {
    variant, params, run, frame: run.frames[0], idle: true, showNumbers: true, prediction: null, showVectors: true, showIdeal: true,
    editable: true, dragging: false, ...view,
  };
  const { ctx, log } = recorder();
  SCENES[id].draw(ctx, stage, sceneTheme(THEME, palette), input);
  const handle = SCENES[id].handle(stage, input);
  return handle ? [...log, ["handle", handle.x, handle.y, handle.radius]] : log;
}

/** The usual settings, every preset, and each main setting at both of its ends. */
function setups(id: ModuleId): Params[] {
  const { params, presets } = MODULES[id];
  const usual = defaultParams(id);
  return [
    usual,
    ...presets.map((preset) => cleanParams(id, { ...usual, ...preset.params })),
    ...params.flatMap(({ key, min, max }) => [min, max].map((value) => cleanParams(id, { ...usual, [key]: value }))),
  ];
}

beforeAll(() => {
  vi.stubGlobal("Image", class { complete = true; naturalWidth = 1; });
  const getContext = () => null;
  vi.stubGlobal("document", { createElement: () => ({ getContext }) });
});

describe.each(MODULE_IDS)("%s scene", (id) => {
  const { simulate } = MODULES[id];

  it("does not depend on the answer while a prediction is open", () => {
    const later = (f: Frame): Frame => ({ ...f, x: f.x * 2 + 1, y: f.y * 2, vx: -f.vx, vy: f.vy * 3, thermal: 9, state: f.state.map((v) => v * 2 + 1) });
    for (const params of setups(id)) {
      const run = simulate(params);
      const other = { duration: run.duration * 1.5, frames: run.frames.map((f, i) => (i ? later(f) : f)) };
      for (const stage of STAGES) {
        const before = picture(id, params, run, stage, { showNumbers: false });
        wrong.on = true;
        const bent = picture(id, params, other, stage, { showNumbers: false });
        wrong.on = false;
        expect(bent).toEqual(before);
      }
    }
  });

  it("draws no broken numbers from the first moment to the last", () => {
    for (const params of setups(id)) {
      const run = simulate(params);
      for (const stage of STAGES) {
        for (const share of [0, 0.37, 1]) {
          const log = picture(id, params, run, stage, { idle: share === 0, frame: frameAt(run, run.duration * share), prediction: id === "projectile" ? 40 : null });
          const broken = log.filter((call) => call.some((part) => (typeof part === "number" ? !Number.isFinite(part) : /NaN|Infinity|undefined/.test(String(part)))));
          expect(broken, JSON.stringify(params)).toEqual([]);
        }
      }
    }
  });
});

it("does not show the final velocity of the car before a prediction", () => {
  const draw = (time: number) => {
    const params = cleanParams("motion", { velocity: 4, acceleration: 3, time });
    return picture("motion", params, MODULES.motion.simulate(params), STAGES[1], { showNumbers: false });
  };
  expect(draw(10)).toEqual(draw(1));
});

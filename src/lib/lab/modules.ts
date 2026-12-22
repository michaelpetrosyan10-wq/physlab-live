/**
 * Describes each curriculum module to the interface: its sliders, presets, what
 * students predict and what gets graphed. The physics itself is in lib/physics.
 */
import {
  measureAcceleration, measurePeriod, measureRange, simulateIncline, simulateOscillator,
  simulateProjectile, type Frame, type InclineParams, type OscillatorParams,
  type ProjectileParams, type SimulationRun,
} from "@/lib/physics";

export const MODULE_IDS = ["projectile", "incline", "oscillator"] as const;
export type ModuleId = (typeof MODULE_IDS)[number];
export type Params = Record<string, number>;

export const isModuleId = (value: unknown): value is ModuleId =>
  MODULE_IDS.includes(value as ModuleId);

export interface ParamSpec {
  key: string;
  label: string;
  /** Math symbol; an underscore starts a subscript, e.g. "v_0". */
  symbol: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  initial: number;
}

export interface Preset {
  label: string;
  params: Params;
}

/**
 * Color roles keep one meaning everywhere: "motion" for horizontal motion,
 * kinetic energy and pushes; "stored" for height, gravity, springs and
 * potential energy; "heat" for drag, friction, damping and thermal energy.
 */
export type ColorRole = "motion" | "stored" | "heat";

export interface Series {
  label: string;
  symbol: string;
  color: ColorRole;
  value: (frame: Frame) => number;
}

export interface ChartSpec {
  id: "position" | "velocity" | "energy";
  title: string;
  unit: string;
  series: Series[];
}

export interface ModuleDef {
  id: ModuleId;
  title: string;
  shortTitle: string;
  summary: string;
  params: ParamSpec[];
  presets: Preset[];
  simulate: (params: Params) => SimulationRun;
  prediction: {
    label: string;
    unit: string;
    question: string;
    /** The simulated answer, or null when the quantity does not exist. */
    measure: (run: SimulationRun, params: Params) => number | null;
    /** Shown when `measure` returns null. */
    undefinedReason: string;
  };
  charts: ChartSpec[];
}

const GRAVITY: ParamSpec = {
  key: "gravity", label: "Gravity", symbol: "g", unit: "m/s²", min: 1, max: 25, step: 0.01, initial: 9.81,
};

const energyChart = (potential: string): ChartSpec => ({
  id: "energy",
  title: "Energy",
  unit: "J",
  series: [
    { label: "Kinetic", symbol: "KE", color: "motion", value: (f) => f.ke },
    { label: potential, symbol: "PE", color: "stored", value: (f) => f.pe },
    { label: "Thermal", symbol: "Q", color: "heat", value: (f) => f.thermal },
  ],
});

const projectile: ModuleDef = {
  id: "projectile",
  title: "Projectile motion and air drag",
  shortTitle: "Projectile",
  summary: "Launch a ball through air and compare it with the same shot in a vacuum.",
  params: [
    { key: "angle", label: "Launch angle", symbol: "θ", unit: "°", min: 5, max: 85, step: 1, initial: 45 },
    { key: "speed", label: "Launch speed", symbol: "v_0", unit: "m/s", min: 1, max: 50, step: 0.5, initial: 30 },
    { key: "mass", label: "Mass", symbol: "m", unit: "kg", min: 0.05, max: 10, step: 0.05, initial: 0.15 },
    { key: "diameter", label: "Ball diameter", symbol: "d", unit: "m", min: 0.02, max: 0.3, step: 0.005, initial: 0.075 },
    { key: "airDensity", label: "Air density", symbol: "ρ", unit: "kg/m³", min: 0, max: 5, step: 0.005, initial: 1.225 },
    { key: "dragCoefficient", label: "Drag coefficient", symbol: "C_d", unit: "", min: 0, max: 1.5, step: 0.01, initial: 0.47 },
    GRAVITY,
  ],
  presets: [
    { label: "Earth", params: { gravity: 9.81, airDensity: 1.225 } },
    { label: "Mars", params: { gravity: 3.72, airDensity: 0.02 } },
    { label: "Moon", params: { gravity: 1.62, airDensity: 0 } },
    { label: "Beach ball", params: { mass: 0.1, diameter: 0.3, speed: 15 } },
  ],
  simulate: (p) => simulateProjectile(p as ProjectileParams),
  prediction: {
    label: "Range",
    unit: "m",
    question: "How far from the launcher will the ball land?",
    measure: (run) => measureRange(run),
    undefinedReason: "",
  },
  charts: [
    {
      id: "position", title: "Position", unit: "m",
      series: [
        { label: "Horizontal", symbol: "x", color: "motion", value: (f) => f.x },
        { label: "Height", symbol: "y", color: "stored", value: (f) => f.y },
      ],
    },
    {
      id: "velocity", title: "Velocity", unit: "m/s",
      series: [
        { label: "Horizontal", symbol: "v_x", color: "motion", value: (f) => f.vx },
        { label: "Vertical", symbol: "v_y", color: "stored", value: (f) => f.vy },
      ],
    },
    energyChart("Gravitational"),
  ],
};

const incline: ModuleDef = {
  id: "incline",
  title: "Incline plane and friction",
  shortTitle: "Incline",
  summary: "Tilt a ramp, push a block and see every force on it in newtons.",
  params: [
    { key: "angle", label: "Ramp angle", symbol: "θ", unit: "°", min: 0, max: 60, step: 1, initial: 30 },
    { key: "mass", label: "Mass", symbol: "m", unit: "kg", min: 0.5, max: 20, step: 0.5, initial: 5 },
    { key: "staticFriction", label: "Static friction", symbol: "μ_s", unit: "", min: 0, max: 1.2, step: 0.01, initial: 0.4 },
    { key: "kineticFriction", label: "Kinetic friction", symbol: "μ_k", unit: "", min: 0, max: 1.2, step: 0.01, initial: 0.3 },
    { key: "appliedForce", label: "Push up the ramp", symbol: "F_app", unit: "N", min: -100, max: 200, step: 1, initial: 0 },
    GRAVITY,
  ],
  presets: [
    { label: "Slides down", params: { angle: 30, mass: 5, staticFriction: 0.4, kineticFriction: 0.3, appliedForce: 0 } },
    { label: "Held by friction", params: { angle: 20, mass: 5, staticFriction: 0.6, kineticFriction: 0.4, appliedForce: 0 } },
    { label: "Pushed up", params: { angle: 25, mass: 5, staticFriction: 0.3, kineticFriction: 0.2, appliedForce: 45 } },
    { label: "Mars", params: { gravity: 3.72 } },
  ],
  simulate: (p) => simulateIncline(p as InclineParams),
  prediction: {
    label: "Acceleration",
    unit: "m/s²",
    question: "How large will the block's acceleration be? Enter 0 if it will not move.",
    measure: (run) => measureAcceleration(run),
    undefinedReason: "",
  },
  charts: [
    {
      id: "position", title: "Position", unit: "m",
      series: [{ label: "Distance up ramp", symbol: "x", color: "motion", value: (f) => f.state[0] }],
    },
    {
      id: "velocity", title: "Velocity", unit: "m/s",
      series: [{ label: "Along ramp", symbol: "v", color: "motion", value: (f) => f.state[1] }],
    },
    energyChart("Gravitational"),
  ],
};

const oscillator: ModuleDef = {
  id: "oscillator",
  title: "Damped harmonic oscillator",
  shortTitle: "Spring-mass",
  summary: "Pull a mass on a spring, let go and watch damping drain its energy.",
  params: [
    { key: "springConstant", label: "Spring constant", symbol: "k", unit: "N/m", min: 2, max: 100, step: 1, initial: 20 },
    { key: "mass", label: "Mass", symbol: "m", unit: "kg", min: 0.25, max: 5, step: 0.05, initial: 1 },
    { key: "damping", label: "Damping", symbol: "b", unit: "N·s/m", min: 0, max: 20, step: 0.1, initial: 0.5 },
    { key: "displacement", label: "Release point", symbol: "x_0", unit: "m", min: -1, max: 1, step: 0.05, initial: 0.5 },
  ],
  presets: [
    { label: "No damping", params: { damping: 0 } },
    { label: "Light damping", params: { springConstant: 20, mass: 1, damping: 0.5 } },
    { label: "Near critical", params: { springConstant: 25, mass: 1, damping: 10 } },
    { label: "Overdamped", params: { springConstant: 10, mass: 1, damping: 15 } },
  ],
  simulate: (p) => simulateOscillator(p as OscillatorParams),
  prediction: {
    label: "Period",
    unit: "s",
    question: "How long will one full back-and-forth cycle take?",
    measure: (run, p) => measurePeriod(run, p as OscillatorParams),
    undefinedReason: "The mass never completed a full cycle, so it has no period.",
  },
  charts: [
    {
      id: "position", title: "Position", unit: "m",
      series: [{ label: "Displacement", symbol: "x", color: "motion", value: (f) => f.x }],
    },
    {
      id: "velocity", title: "Velocity", unit: "m/s",
      series: [{ label: "Velocity", symbol: "v", color: "motion", value: (f) => f.vx }],
    },
    energyChart("Elastic"),
  ],
};

export const MODULES: Record<ModuleId, ModuleDef> = { projectile, incline, oscillator };

export const defaultParams = (id: ModuleId): Params =>
  Object.fromEntries(MODULES[id].params.map((spec) => [spec.key, spec.initial]));

/**
 * Turns anything into a complete, in-range set of parameters. Settings arrive
 * from the network and from browser storage, so nothing is assumed about them.
 */
export function cleanParams(id: ModuleId, raw: unknown): Params {
  const source = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
  const params: Params = {};
  for (const spec of MODULES[id].params) {
    const value = source[spec.key];
    params[spec.key] =
      typeof value === "number" && Number.isFinite(value)
        ? Math.min(spec.max, Math.max(spec.min, value))
        : spec.initial;
  }
  return params;
}

/** Applies one slider change. Kinetic friction can never exceed static friction. */
export function changeParam(id: ModuleId, params: Params, key: string, value: number): Params {
  const next = cleanParams(id, { ...params, [key]: value });
  if (id === "incline" && next.kineticFriction > next.staticFriction) {
    if (key === "staticFriction") next.kineticFriction = next.staticFriction;
    else next.staticFriction = next.kineticFriction;
  }
  return next;
}

/**
 * Describes each curriculum module to the interface: its sliders, presets, what
 * students predict and what gets graphed. The physics itself is in lib/physics.
 */
import {
  dragForce, inclineForces, measureAcceleration, measurePeriod, measureRange, oscillatorForces, simulateIncline,
  simulateOscillator, simulateProjectile, type InclineParams, type OscillatorParams, type ProjectileParams,
} from "@/lib/physics";
import { COURSE } from "./course";
import { fixed } from "./format";
import { MODULE_IDS, type ChartSpec, type ModuleDef, type ModuleId, type Params, type ParamSpec } from "./types";

export * from "./types";

export const isModuleId = (value: unknown): value is ModuleId =>
  MODULE_IDS.includes(value as ModuleId);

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
  title: "Projectile motion",
  topic: "Motion", timeUnit: "s",
  question: "How far will the ball fly?",
  explain: [
    "A thrown ball does two things at once: it keeps moving forward while gravity pulls it down. Together they make a curve.",
    "Air pushes back against it, so a real ball lands shorter than one in empty space. The dotted line shows the path without air.",
  ],
  readings: (p, f) => {
    const drag = dragForce(p as ProjectileParams, f.vx, f.vy);
    return [
      { label: "Distance", value: `${fixed(f.x, 1)} m` },
      { label: "Height", value: `${fixed(f.y, 1)} m` },
      { label: "Speed", value: `${fixed(Math.hypot(f.vx, f.vy), 1)} m/s` },
      { label: "Air drag", value: `${fixed(Math.hypot(drag.x, drag.y))} N` },
    ];
  },
  outcome: (run) => `It landed ${fixed(measureRange(run), 1)} m away.`,
  shortTitle: "Throwing a ball",
  summary: "Launch a ball through air and compare it with the same shot in a vacuum.",
  params: [
    { main: true, key: "angle", label: "Launch angle", symbol: "θ", unit: "°", min: 5, max: 85, step: 1, initial: 45 },
    { main: true, key: "speed", label: "Launch speed", symbol: "v_0", unit: "m/s", min: 1, max: 50, step: 0.5, initial: 30 },
    { main: true, key: "mass", label: "Mass", symbol: "m", unit: "kg", min: 0.05, max: 10, step: 0.05, initial: 0.15 },
    { key: "diameter", label: "Ball diameter", symbol: "d", unit: "m", min: 0.02, max: 0.3, step: 0.005, initial: 0.075 },
    { key: "airDensity", label: "Air density", symbol: "ρ", unit: "kg/m³", min: 0, max: 5, step: 0.005, initial: 1.225 },
    { key: "dragCoefficient", label: "Drag coefficient", symbol: "C_d", unit: "", min: 0, max: 1.5, step: 0.01, initial: 0.47 },
    GRAVITY,
  ],
  presets: [
    { label: "Earth", params: { gravity: 9.81, airDensity: 1.225 }, notice: "Normal gravity and normal air. Notice the gap to the dotted line." },
    { label: "Mars", params: { gravity: 3.72, airDensity: 0.02 }, notice: "Weak gravity and almost no air: the ball flies about four times as far." },
    { label: "Moon", params: { gravity: 1.62, airDensity: 0 }, notice: "No air at all, so the ball follows the dotted line exactly." },
    { label: "Beach ball", params: { mass: 0.1, diameter: 0.3, speed: 15 }, notice: "Big and light, so the air stops it quickly and it drops almost straight down." },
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
  title: "Friction on a ramp",
  topic: "Forces", timeUnit: "s",
  question: "When does a block start to slide?",
  explain: [
    "Gravity tries to pull the block down the ramp while friction holds it back. Tilt the ramp far enough and gravity wins.",
    "Friction is stronger while the block is still than once it slides. That is why a stuck box is hard to start and easier to keep moving.",
  ],
  readings: (p, f) => {
    const forces = inclineForces(p as InclineParams, f.state[1]);
    return [
      { label: "Block", value: forces.regime === "static" ? "Held by friction" : "Sliding" },
      { label: "Speed", value: `${fixed(Math.abs(f.state[1]))} m/s` },
      { label: "Friction", value: `${fixed(Math.abs(forces.friction), 1)} N` },
      { label: "Acceleration", value: `${fixed(Math.abs(forces.acceleration))} m/s²` },
    ];
  },
  shortTitle: "Friction",
  summary: "Tilt a ramp, push a block and see every force on it in newtons.",
  params: [
    { main: true, key: "angle", label: "Ramp angle", symbol: "θ", unit: "°", min: 0, max: 60, step: 1, initial: 30 },
    { key: "mass", label: "Mass", symbol: "m", unit: "kg", min: 0.5, max: 20, step: 0.5, initial: 5 },
    { main: true, key: "staticFriction", label: "Static friction", symbol: "μ_s", unit: "", min: 0, max: 1.2, step: 0.01, initial: 0.4 },
    { key: "kineticFriction", label: "Kinetic friction", symbol: "μ_k", unit: "", min: 0, max: 1.2, step: 0.01, initial: 0.3 },
    { main: true, key: "appliedForce", label: "Push", symbol: "F_app", unit: "N", min: -100, max: 200, step: 1, initial: 0 },
    GRAVITY,
  ],
  presets: [
    { label: "Slides down", params: { angle: 30, mass: 5, staticFriction: 0.4, kineticFriction: 0.3, appliedForce: 0 }, notice: "The ramp is steep enough for gravity to beat friction." },
    { label: "Held by friction", params: { angle: 20, mass: 5, staticFriction: 0.6, kineticFriction: 0.4, appliedForce: 0 }, notice: "Friction pushes back exactly as hard as gravity pulls, so nothing moves." },
    { label: "Pushed up", params: { angle: 25, mass: 5, staticFriction: 0.3, kineticFriction: 0.2, appliedForce: 45 }, notice: "Friction now points down the ramp. It always acts against the motion." },
    { label: "Mars", params: { gravity: 3.72 }, notice: "Everything weighs less, but the block still slides at the same angle." },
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
  title: "Springs and damping",
  topic: "Energy", timeUnit: "s",
  question: "What makes a spring bounce fast or slow?",
  explain: [
    "Pull the block and the spring pulls back. It overshoots, gets pulled the other way, and keeps swinging.",
    "A stiffer spring swings faster and a heavier block swings slower. Damping, like the shock absorbers in a car, drains the energy until it stops.",
  ],
  readings: (p, f) => [
    { label: "Position", value: `${fixed(f.x)} m` },
    { label: "Speed", value: `${fixed(Math.abs(f.vx))} m/s` },
    { label: "Spring force", value: `${fixed(Math.abs(oscillatorForces(p as OscillatorParams, f.x, f.vx).spring), 1)} N` },
  ],
  shortTitle: "Springs",
  summary: "Pull a mass on a spring, let go and watch damping drain its energy.",
  params: [
    { main: true, key: "springConstant", label: "Spring constant", symbol: "k", unit: "N/m", min: 2, max: 100, step: 1, initial: 20 },
    { main: true, key: "mass", label: "Mass", symbol: "m", unit: "kg", min: 0.25, max: 5, step: 0.05, initial: 1 },
    { main: true, key: "damping", label: "Damping", symbol: "b", unit: "N·s/m", min: 0, max: 20, step: 0.1, initial: 0.5 },
    { key: "displacement", label: "Release point", symbol: "x_0", unit: "m", min: -1, max: 1, step: 0.05, initial: 0.5 },
  ],
  presets: [
    { label: "No damping", params: { damping: 0 }, notice: "Nothing drains the energy, so it would swing forever." },
    { label: "Light damping", params: { springConstant: 20, mass: 1, damping: 0.5 }, notice: "Each swing is a little smaller, but takes the same time." },
    { label: "Near critical", params: { springConstant: 25, mass: 1, damping: 10 }, notice: "The quickest stop with no bounce. A good door closer is set close to this." },
    { label: "Overdamped", params: { springConstant: 10, mass: 1, damping: 15 }, notice: "So much damping that it creeps back, like a slow-closing door." },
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

export const MODULES: Record<ModuleId, ModuleDef> = { ...COURSE, projectile, incline, oscillator };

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

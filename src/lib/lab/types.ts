import type { Frame, SimulationRun } from "@/lib/physics";

export const MODULE_IDS = [
  "motion", "projectile", "incline", "circular", "pendulum", "oscillator",
  "collision", "orbit", "waves", "circuit", "refraction", "lens",
] as const;
export type ModuleId = (typeof MODULE_IDS)[number];
export type Params = Record<string, number>;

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
  /** One of the few settings always on screen. The rest sit under More. */
  main?: boolean;
  /** Named options for a setting that is a choice, valued 0, 1, 2... */
  choices?: string[];
}

/** A one-click setup, with what to look for in plain words. */
export interface Preset {
  label: string;
  params: Params;
  notice: string;
}

/**
 * Color roles keep one meaning everywhere: "motion" for movement, kinetic
 * energy and pushes; "stored" for height, gravity and stored energy; "heat" for
 * drag, friction and thermal energy.
 */
export type ColorRole = "motion" | "stored" | "heat";

export interface Series {
  label: string;
  symbol: string;
  color: ColorRole;
  value: (frame: Frame) => number;
}

export interface ChartSpec {
  id: string;
  title: string;
  unit: string;
  series: Series[];
}

export interface Reading {
  label: string;
  value: string;
}

export interface Formula {
  name: string;
  /** The rule in symbols. */
  rule: string;
  /** The same rule with the current numbers. */
  worked: string;
}

export interface ModuleDef {
  id: ModuleId;
  topic: string;
  title: string;
  shortTitle: string;
  /** A question anyone can understand, answered by playing. */
  question: string;
  summary: string;
  /** What is going on, for a reader who has not studied physics. */
  explain: string[];
  params: ParamSpec[];
  presets: Preset[];
  /** Unit of the time axis. Orbits run in months. */
  timeUnit: string;
  simulate: (params: Params) => SimulationRun;
  /** The few numbers worth showing under the picture. */
  readings: (params: Params, frame: Frame) => Reading[];
  /** What happened, in one sentence, once the run is over. */
  outcome?: (run: SimulationRun, params: Params) => string;
  /** Left out for the experiments that have their own equation panel. */
  formulas?: (params: Params, frame: Frame) => Formula[];
  prediction: {
    label: string;
    unit: string;
    question: string;
    /** The simulated answer, or null when the quantity does not exist. */
    measure: (run: SimulationRun, params: Params) => number | null;
    /** Shown when `measure` returns null. */
    undefinedReason: string;
  };
  /** Empty when nothing changes with time. */
  charts: ChartSpec[];
  /** CSV columns that replace the standard ones. */
  columns?: [header: string, value: (frame: Frame) => number][];
}

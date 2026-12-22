/**
 * A battery and two resistors, in series or in parallel.
 *
 *     Ohm's law V = I R      Series R = R₁ + R₂      Parallel 1/R = 1/R₁ + 1/R₂
 *
 * State: [time], used only to move the charges along the wires.
 */
import { emptyFrame, steadyRun, type SimulationRun } from "./types";

export type CircuitParams = {
  voltage: number;
  resistance1: number;
  resistance2: number;
  /** 0 is series, 1 is parallel. */
  parallel: number;
};

export interface CircuitState {
  resistance: number;
  current: number;
  power: number;
  current1: number;
  current2: number;
  voltage1: number;
  voltage2: number;
}

export function solveCircuit(p: CircuitParams): CircuitState {
  const { voltage: v, resistance1: r1, resistance2: r2 } = p;
  const resistance = p.parallel ? (r1 * r2) / (r1 + r2) : r1 + r2;
  const current = v / resistance;
  const branches = p.parallel
    ? { current1: v / r1, current2: v / r2, voltage1: v, voltage2: v }
    : { current1: current, current2: current, voltage1: current * r1, voltage2: current * r2 };
  return { resistance, current, power: v * current, ...branches };
}

export const simulateCircuit = (): SimulationRun => steadyRun(6, (t) => emptyFrame(t, [t]));

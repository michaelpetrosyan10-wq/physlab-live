/**
 * Pretend students for demo mode, so a teacher can see a full board before class.
 * They answer each round with a guess scattered around the real simulated answer.
 */
import { MODULES } from "@/lib/lab/modules";
import type { RoomService, RoomState, StudentReport } from "./types";

const NAMES = ["Sample Ada", "Sample Ben", "Sample Chloe", "Sample Dev", "Sample Eli", "Sample Fatima"];
const HYPOTHESES = [
  "I used the formula from class and guessed a bit lower.",
  "More mass should make it harder to slow down.",
  "I think friction or drag matters less than people expect.",
  "It looked similar to the last example we did.",
];

const pick = <T,>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)];

export function runSampleStudents(service: RoomService, code: string, state: RoomState): () => void {
  const { config, round } = state;
  const def = MODULES[config.module];
  const actual = def.prediction.measure(def.simulate(config.params), config.params);
  const timers: ReturnType<typeof setTimeout>[] = [];

  NAMES.forEach((nickname, i) => {
    const guess = Number(((actual ?? 1) * (1 + (Math.random() - 0.4) * 0.7)).toFixed(2));
    const ready: StudentReport = {
      id: `sample-${i}`, nickname, round, module: config.module,
      status: "ready", prediction: null, hypothesis: "", actual: null,
    };
    const predicted: StudentReport = config.predictMode
      ? { ...ready, status: "predicted", prediction: guess, hypothesis: pick(HYPOTHESES) }
      : ready;
    const steps: StudentReport[] = [
      ready,
      predicted,
      { ...predicted, status: "running" },
      { ...predicted, status: "done", actual },
    ];
    const start = 200 + i * 300;
    steps.forEach((report, n) => {
      timers.push(setTimeout(() => void service.saveStudent(code, report), start + n * (900 + Math.random() * 1200)));
    });
  });

  return () => timers.forEach(clearTimeout);
}

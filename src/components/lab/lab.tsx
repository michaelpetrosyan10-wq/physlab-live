"use client";

import { Download, Sigma } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Button, Switch } from "@/components/ui/controls";
import { downloadCsv, toCsv } from "@/lib/lab/csv";
import { changeParam, cleanParams, defaultParams, MODULES, type ModuleId, type Params } from "@/lib/lab/modules";
import { Playback } from "@/lib/lab/playback";
import { frameAt } from "@/lib/physics";
import type { RoomConfig, StudentReport } from "@/lib/rooms";
import { LiveChart } from "./live-chart";
import { MathPanel } from "./math-panel";
import { ModuleTabs } from "./module-tabs";
import { ParamControls } from "./param-controls";
import { PlaybackBar } from "./playback-bar";
import { PredictPanel, type Prediction } from "./predict-panel";
import { SimCanvas } from "./sim-canvas";

export type LabProgress = Pick<StudentReport, "status" | "module" | "prediction" | "hypothesis" | "actual">;

interface Props {
  /** Starting setup. To apply a new one, remount with a different key. */
  initial: RoomConfig;
  /** Progress from before a page refresh. */
  resume?: LabProgress;
  /** Solo users choose predict mode themselves; in a room the teacher does. */
  solo?: boolean;
  onProgress?: (progress: LabProgress) => void;
  /** Shown above the experiment, for example room details. */
  header: (tabs: ReactNode) => ReactNode;
}

export function Lab({ initial, resume, solo = false, onProgress, header }: Props) {
  const [moduleId, setModuleId] = useState<ModuleId>(initial.module);
  const [params, setParams] = useState<Params>(() => cleanParams(initial.module, initial.params));
  const [predictMode, setPredictMode] = useState(initial.predictMode);
  const [prediction, setPrediction] = useState<Prediction | null>(() =>
    resume && resume.prediction !== null ? { value: resume.prediction, hypothesis: resume.hypothesis } : null,
  );
  /** Stays true after replays and resets, until the setup changes. */
  const [finished, setFinished] = useState(resume?.status === "done");
  const [attempt, setAttempt] = useState(0);
  const [showVectors, setShowVectors] = useState(true);
  const [showIdeal, setShowIdeal] = useState(true);
  const [mathOpen, setMathOpen] = useState(false);

  const def = MODULES[moduleId];
  const run = useMemo(() => def.simulate(params), [def, params]);
  const actual = useMemo(() => def.prediction.measure(run, params), [def, run, params]);

  const [playback] = useState(() => new Playback());
  const snapshot = useSyncExternalStore(playback.subscribe, playback.getSnapshot, playback.getSnapshot);
  const idle = snapshot.status === "idle";

  useEffect(() => {
    playback.load(run.duration);
    return () => playback.reset();
  }, [playback, run]);
  useEffect(() => playback.onEnd(() => setFinished(true)), [playback]);

  /** Numbers stay hidden until the student has committed to a prediction. */
  const secret = predictMode && prediction === null;
  /** A locked-in prediction only makes sense for the settings it was made with. */
  const held = predictMode && prediction !== null;
  const locked = initial.locked && !solo;

  const status: LabProgress["status"] = finished ? "done" : !idle ? "running" : prediction ? "predicted" : "ready";
  const report = useRef(onProgress);
  useEffect(() => {
    report.current = onProgress;
  });
  useEffect(() => {
    report.current?.({
      status,
      module: moduleId,
      prediction: prediction?.value ?? null,
      hypothesis: prediction?.hypothesis ?? "",
      actual: status === "done" ? actual : null,
    });
  }, [status, moduleId, prediction, actual]);

  const changeSetup = useCallback((next: Params) => {
    setParams(next);
    setPrediction(null);
    setFinished(false);
  }, []);

  const onParam = useCallback(
    (key: string, value: number) => {
      const next = changeParam(moduleId, params, key, value);
      if (next[key] !== params[key]) changeSetup(next);
    },
    [moduleId, params, changeSetup],
  );

  const changeModule = (id: ModuleId) => {
    setModuleId(id);
    changeSetup(defaultParams(id));
  };

  const again = () => {
    playback.reset();
    setPrediction(null);
    setFinished(false);
    setAttempt((n) => n + 1);
  };

  const closeMath = useCallback(() => setMathOpen(false), []);
  const frame = frameAt(run, snapshot.time);

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh">
      {header(<ModuleTabs value={moduleId} onChange={changeModule} disabled={locked || held} />)}
      <main className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <div className="flex min-w-0 flex-1 flex-col lg:overflow-y-auto">
          <h1 className="sr-only">{def.title}</h1>
          <div className="relative h-[46dvh] min-h-72 shrink-0 border-b border-line lg:h-auto lg:min-h-80 lg:flex-1 lg:shrink">
            <SimCanvas
              module={moduleId}
              params={params}
              run={run}
              playback={playback}
              idle={idle}
              editable={!locked && !held}
              showNumbers={!secret}
              prediction={moduleId === "projectile" ? (prediction?.value ?? null) : null}
              showVectors={showVectors}
              showIdeal={showIdeal}
              onParam={onParam}
            />
          </div>
          <PlaybackBar
            playback={playback}
            snapshot={snapshot}
            blocked={secret ? "Lock in your prediction to run." : null}
          />
          <div className="grid shrink-0 gap-3 border-t border-line p-3 md:grid-cols-3">
            {def.charts.map((spec) => (
              <LiveChart
                key={`${moduleId}-${spec.id}`}
                spec={spec}
                run={run}
                playback={playback}
                time={snapshot.time}
                idle={idle}
              />
            ))}
          </div>
        </div>

        <div className="shrink-0 border-t border-line bg-surface lg:w-80 lg:overflow-y-auto lg:border-l lg:border-t-0">
          {predictMode && (
            <section className="border-b border-line p-4" aria-label="Prediction">
              <PredictPanel
                key={`${moduleId}-${attempt}`}
                module={moduleId}
                prediction={prediction}
                finished={finished}
                actual={actual}
                onLock={setPrediction}
                // With locked settings the answer is now known, so no second try.
                onAgain={locked ? undefined : again}
              />
            </section>
          )}
          <section className="p-4" aria-label="Settings">
            <ParamControls
              module={moduleId}
              params={params}
              locked={locked}
              held={held}
              onParam={onParam}
              onPreset={(preset) => changeSetup(cleanParams(moduleId, { ...params, ...preset }))}
            />
          </section>
          <section className="space-y-1 border-t border-line p-4" aria-label="View">
            {solo && (
              <Switch
                label="Predict first"
                hint="Guess the result before each run"
                checked={predictMode}
                onChange={(on) => {
                  setPredictMode(on);
                  again();
                }}
              />
            )}
            <Switch
              label={moduleId === "projectile" ? "Velocity and drag arrows" : "Force arrows"}
              checked={showVectors}
              onChange={setShowVectors}
            />
            {moduleId === "projectile" && (
              <Switch label="Path without air" checked={showIdeal} onChange={setShowIdeal} />
            )}
          </section>
          <section className="grid gap-2 border-t border-line p-4" aria-label="Tools">
            <Button onClick={() => setMathOpen(true)}>
              <Sigma className="size-4" aria-hidden /> Math and equations
            </Button>
            <Button
              disabled={predictMode ? !finished : idle}
              title={predictMode && !finished ? "Finish a run first" : undefined}
              onClick={() => downloadCsv(`physlab-${moduleId}.csv`, toCsv(run.frames))}
            >
              <Download className="size-4" aria-hidden /> Export lab data (.csv)
            </Button>
          </section>
        </div>
      </main>
      {mathOpen && (
        <MathPanel module={moduleId} params={params} frame={frame} hidden={secret} onClose={closeMath} />
      )}
    </div>
  );
}

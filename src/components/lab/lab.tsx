"use client";

import { Download, Lock, Pause, Play, RotateCcw, StepForward } from "lucide-react";
import {
  useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode,
} from "react";
import { Button, IconButton, Switch } from "@/components/ui/controls";
import { downloadCsv, toCsv } from "@/lib/lab/csv";
import { fixed } from "@/lib/lab/format";
import { changeParam, cleanParams, defaultParams, MODULES, type Params, type Preset } from "@/lib/lab/modules";
import { Playback } from "@/lib/lab/playback";
import type { LabProgress } from "@/lib/lab/progress";
import { frameAt } from "@/lib/physics";
import type { RoomConfig } from "@/lib/rooms";
import { LiveChart } from "./live-chart";
import { Equations } from "./math-panel";
import { ParamFields } from "./param-controls";
import { PredictPanel, type Prediction } from "./predict-panel";
import { SimCanvas } from "./sim-canvas";

interface Props {
  /** Starting setup. To apply a new one, remount with a different key. */
  initial: RoomConfig;
  /** Progress from before a page refresh. */
  resume?: LabProgress;
  /** Solo users choose predict mode themselves; in a room the teacher does. */
  solo?: boolean;
  onProgress?: (progress: LabProgress) => void;
  header: ReactNode;
  /** Shown under the experiment, such as an explanation. */
  children?: ReactNode;
}

type Tab = "graphs" | "equations" | "settings";

/**
 * One experiment: a question, a picture, a few sliders and a Run button.
 * Everything else waits in tabs underneath, for those who want it.
 */
export function Lab({ initial, resume, solo = false, onProgress, header, children }: Props) {
  const moduleId = initial.module;
  const def = MODULES[moduleId];
  const [params, setParams] = useState<Params>(() => cleanParams(moduleId, initial.params));
  const [predictMode, setPredictMode] = useState(initial.predictMode);
  const [prediction, setPrediction] = useState<Prediction | null>(() =>
    resume && resume.prediction !== null ? { value: resume.prediction, hypothesis: resume.hypothesis } : null,
  );
  /** Stays true after replays and resets, until the setup changes. */
  const [finished, setFinished] = useState(resume?.status === "done");
  const [attempt, setAttempt] = useState(0);
  const [preset, setPreset] = useState<Preset | null>(null);
  const [showVectors, setShowVectors] = useState(true);
  const [showIdeal, setShowIdeal] = useState(true);
  const [tab, setTab] = useState<Tab | null>(null);
  const tabsId = useId();

  /** Nothing develops over time, so sliders can move without restarting. */
  const steady = def.charts.length === 0;
  const runParams = steady ? null : params;
  const run = useMemo(() => def.simulate(runParams ?? {}), [def, runParams]);
  const actual = useMemo(() => def.prediction.measure(run, params), [def, run, params]);

  const [playback] = useState(() => new Playback());
  const snapshot = useSyncExternalStore(playback.subscribe, playback.getSnapshot, playback.getSnapshot);
  const idle = snapshot.status === "idle";
  const playing = snapshot.status === "playing";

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
  const frozen = locked || held;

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

  const changeSetup = useCallback((next: Params, from: Preset | null) => {
    setParams(next);
    setPreset(from);
    setPrediction(null);
    setFinished(false);
  }, []);

  const onParam = useCallback(
    (key: string, value: number) => {
      const next = changeParam(moduleId, params, key, value);
      if (next[key] !== params[key]) changeSetup(next, null);
    },
    [moduleId, params, changeSetup],
  );

  const again = () => {
    playback.reset();
    setPrediction(null);
    setFinished(false);
    setAttempt((n) => n + 1);
  };

  const frame = frameAt(run, snapshot.time);
  const tabs: [Tab, string][] = [
    ...(steady ? [] : [["graphs", "Graphs and data"] as [Tab, string]]),
    ["equations", "Equations"],
    ["settings", "More settings"],
  ];
  const { time, duration } = snapshot;

  return (
    <div className="flex min-h-dvh flex-col">
      {header}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
        <p className="text-sm text-muted">{def.title}</p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{def.question}</h1>

        <div className={`mt-5 grid items-start gap-5 ${predictMode ? "lg:grid-cols-[19rem_minmax(0,1fr)]" : ""}`}>
          {predictMode && (
            <section className="rounded-xl border border-line bg-surface p-4" aria-label="Prediction">
              <PredictPanel
                key={attempt}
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

          <section className="min-w-0 overflow-hidden rounded-xl border border-line bg-surface" aria-label="Experiment">
            <div className="relative h-[42dvh] max-h-[28rem] min-h-72">
              <SimCanvas
                module={moduleId}
                params={params}
                run={run}
                playback={playback}
                idle={idle}
                editable={!frozen}
                showNumbers={!secret}
                prediction={moduleId === "projectile" ? (prediction?.value ?? null) : null}
                showVectors={showVectors}
                showIdeal={showIdeal}
                onParam={onParam}
              />
            </div>

            {/* Fixed height, so the controls never jump while numbers change. */}
            <dl className="flex min-h-[4.25rem] flex-wrap items-center gap-x-10 gap-y-1 border-t border-line px-5 py-2.5">
              {secret ? (
                <div className="text-muted">Results appear after you lock in a prediction.</div>
              ) : (
                def.readings(params, frame).map(({ label, value }) => (
                  <div key={label} className="min-w-20">
                    <dt className="text-[13px] text-muted">{label}</dt>
                    <dd className="text-lg font-semibold tabular-nums leading-snug">{value}</dd>
                  </div>
                ))
              )}
            </dl>

            <div className="border-t border-line p-5">
              {locked && (
                <p className="mb-3 flex items-center gap-2 text-sm text-muted">
                  <Lock className="size-4 shrink-0" aria-hidden /> Your teacher set these values.
                </p>
              )}
              <ParamFields
                module={moduleId}
                params={params}
                disabled={frozen}
                // A fair prediction needs every value, not only the main ones.
                show={predictMode ? "all" : "main"}
                className={`grid gap-x-8 gap-y-4 sm:grid-cols-2 ${predictMode ? "" : "lg:grid-cols-3"}`}
                onParam={onParam}
              />
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <Button
                  variant="primary"
                  className="min-h-12 min-w-36 text-base"
                  disabled={secret}
                  onClick={playing ? playback.pause : playback.play}
                >
                  {playing ? <Pause className="size-5" aria-hidden /> : <Play className="size-5" aria-hidden />}
                  {playing ? "Pause" : snapshot.status === "paused" ? "Resume" : snapshot.status === "done" ? "Run again" : "Run"}
                </Button>
                <Button className="min-h-12" disabled={idle} onClick={playback.reset}>
                  <RotateCcw className="size-4" aria-hidden /> Reset
                </Button>
                <Button
                  className="min-h-12"
                  aria-pressed={snapshot.rate < 1}
                  onClick={() => playback.setRate(snapshot.rate < 1 ? 1 : 0.25)}
                >
                  Slow motion: {snapshot.rate < 1 ? "on" : "off"}
                </Button>
                {secret && <p className="text-sm text-muted">Lock in your prediction to run.</p>}
              </div>
            </div>
          </section>
        </div>

        {!frozen && !secret && (
          <section className="mt-6" aria-labelledby={`${tabsId}-try`}>
            <h2 id={`${tabsId}-try`} className="font-semibold">Try this</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {def.presets.map((option) => (
                <Button
                  key={option.label}
                  aria-pressed={preset === option}
                  className={preset === option ? "!border-accent !bg-accent-soft" : ""}
                  onClick={() => changeSetup(cleanParams(moduleId, { ...defaultParams(moduleId), ...option.params }), option)}
                >
                  {option.label}
                </Button>
              ))}
            </div>
            <p className="mt-3 min-h-12 max-w-2xl" aria-live="polite">
              {preset ? preset.notice : <span className="text-muted">Pick one, press Run, and we will tell you what to look for.</span>}
            </p>
          </section>
        )}

        <section className="mt-6 rounded-xl border border-line bg-surface" aria-label="More detail">
          <div role="tablist" className="flex overflow-x-auto px-2">
            {tabs.map(([id, name]) => (
              <button
                key={id}
                type="button"
                role="tab"
                id={`${tabsId}-${id}`}
                aria-selected={tab === id}
                aria-controls={`${tabsId}-panel`}
                onClick={() => setTab(tab === id ? null : id)}
                className={`min-h-12 whitespace-nowrap border-b-2 px-4 text-sm font-medium ${
                  tab === id ? "border-accent" : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
          {tab && (
            <div role="tabpanel" id={`${tabsId}-panel`} aria-labelledby={`${tabsId}-${tab}`} className="border-t border-line p-4 sm:p-5">
              {tab !== "settings" && secret && (
                <p className="text-muted">This would give the answer away, so it opens once you lock in a prediction.</p>
              )}
              {tab === "graphs" && !secret && (
                <>
                  <div className={`grid gap-3 ${def.charts.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
                    {def.charts.map((spec) => (
                      <LiveChart
                        key={spec.id}
                        spec={spec}
                        run={run}
                        playback={playback}
                        time={time}
                        idle={idle}
                        timeUnit={def.timeUnit}
                      />
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <IconButton label="Step forward one frame" disabled={snapshot.status === "done"} onClick={playback.step}>
                      <StepForward className="size-[18px]" aria-hidden />
                    </IconButton>
                    <input
                      type="range"
                      aria-label="Time"
                      aria-valuetext={`${fixed(time)} ${def.timeUnit}`}
                      className="slider min-w-40 flex-1"
                      style={{ "--filled": `${duration ? (time / duration) * 100 : 0}%` } as CSSProperties}
                      min={0}
                      max={duration}
                      step="any"
                      value={time}
                      disabled={idle}
                      onChange={(e) => playback.seek(Number(e.target.value))}
                    />
                    <span className="min-w-20 text-right text-sm tabular-nums text-muted">{fixed(time)} {def.timeUnit}</span>
                    <Button
                      disabled={predictMode ? !finished : idle}
                      onClick={() => downloadCsv(`physlab-${moduleId}.csv`, toCsv(run.frames, def.columns))}
                    >
                      <Download className="size-4" aria-hidden /> Export lab data (.csv)
                    </Button>
                  </div>
                </>
              )}
              {tab === "equations" && !secret && <Equations module={moduleId} params={params} frame={frame} />}
              {tab === "settings" && (
                <div className="grid gap-x-10 gap-y-5 md:grid-cols-2">
                  {!predictMode && (
                    <ParamFields
                      module={moduleId} params={params} disabled={frozen} show="rest" className="space-y-3 empty:hidden" onParam={onParam}
                    />
                  )}
                  <div className="space-y-1">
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
                    {!steady && <Switch label="Show arrows" checked={showVectors} onChange={setShowVectors} />}
                    {moduleId === "projectile" && (
                      <Switch label="Show the path without air" checked={showIdeal} onChange={setShowIdeal} />
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
        {children}
      </main>
    </div>
  );
}

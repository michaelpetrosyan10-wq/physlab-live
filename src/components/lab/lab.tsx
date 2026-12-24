"use client";

import { Download, Lock, Pause, Play, RotateCcw, StepForward } from "lucide-react";
import {
  useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode,
} from "react";
import { Button, IconButton, Switch } from "@/components/ui/controls";
import { downloadCsv, toCsv } from "@/lib/lab/csv";
import { fixed } from "@/lib/lab/format";
import { changeParam, cleanParams, defaultParams, MODULES, type ModuleDef, type Params, type Preset } from "@/lib/lab/modules";
import { Playback } from "@/lib/lab/playback";
import type { LabProgress } from "@/lib/lab/progress";
import { frameAt, type SimulationRun } from "@/lib/physics";
import type { RoomConfig } from "@/lib/rooms";
import { sceneFor } from "@/lib/worlds/looks";
import { LiveChart } from "./live-chart";
import { Equations } from "./math-panel";
import { ParamFields } from "./param-controls";
import { PredictPanel, type Prediction } from "./predict-panel";
import { PresetRow } from "./preset-row";
import { SimCanvas } from "./sim-canvas";

interface Props {
  /** Starting setup. To apply a new one, remount with a different key. */
  initial: RoomConfig;
  /** Progress from before a page refresh. */
  resume?: LabProgress;
  /** Solo users choose predict mode themselves; in a room the teacher does. */
  solo?: boolean;
  onProgress?: (progress: LabProgress) => void;
  /** Lies over the scenery: pass `<Header art>`. */
  header: ReactNode;
  /** Shown under the experiment, such as an explanation. */
  children?: ReactNode;
}

type Tab = "graphs" | "equations" | "settings";

/**
 * One experiment: a question over a living picture, whose ground runs down into
 * a Run button and a few sliders. Everything else waits behind the links at the
 * end of that ground, for those who want it.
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
  const detailId = useId();
  const detail = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);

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
  const { palette } = sceneFor(moduleId, params);

  const toggleTab = (id: Tab) => {
    const next = tab === id ? null : id;
    setTab(next);
    if (next) requestAnimationFrame(() => detail.current?.scrollIntoView({ block: "nearest" }));
  };

  /** On phones the controls are longer than the screen: come back up, so a run is never missed. */
  const showStage = () => {
    const box = stage.current?.getBoundingClientRect();
    if (!box || box.bottom > PHONE_STAGE || !matchMedia(PHONE).matches) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollBy({ top: box.top, behavior: still ? "auto" : "smooth" });
  };
  const start = () => {
    playback.play();
    showStage();
  };

  return (
    <div className="relative" style={{ "--art-ink": palette.title } as CSSProperties}>
      {header}
      <main>
        <section
          ref={stage}
          aria-label="Experiment"
          className={`relative grid ${predictMode ? "h-[430px] md:h-[clamp(360px,calc(100svh-400px),640px)]" : "h-[430px] md:h-[clamp(440px,calc(100svh-232px),720px)]"}`}
        >
          <div className="relative col-start-1 row-start-1 max-md:mb-[62px]">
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
              under={title}
              onParam={onParam}
            />
          </div>

          <div
            ref={title}
            className="on-art pointer-events-none z-10 col-start-1 row-start-1 flex flex-wrap items-start justify-between gap-x-8 gap-y-3 self-start px-4 pt-[58px] md:px-7 md:pt-[76px]"
          >
            <div className="min-w-0">
              <p className="font-semibold max-md:sr-only">{def.title}</p>
              {/* Long questions are set a little smaller, to leave room for the board beside them. */}
              <h1 className={`text-[27px] font-extrabold tracking-[-0.01em] md:mt-0.5 md:text-4xl ${def.question.length > 32 ? "xl:text-[40px]" : "xl:text-[44px]"}`}>
                {def.question}
              </h1>
            </div>
            {/* On phones the board leaves this row and closes the scene instead. */}
            <dl style={{ background: palette.panel }} className="flex items-center rounded-[14px] px-1.5 py-2.5 text-white max-md:absolute max-md:inset-x-0 max-md:bottom-0 max-md:h-[62px] max-md:justify-between max-md:rounded-none max-md:py-1">
              {secret ? (
                <div className="px-3 text-base">Results appear after you lock in a prediction.</div>
              ) : (
                def.readings(params, frame).map(({ label, value }) => (
                  <div key={label} className="px-1.5 md:min-w-[90px] md:px-3.5">
                    <dt className="text-[13px] leading-[1.3] text-[#c6dad8] md:text-sm">{label}</dt>
                    <dd className="whitespace-nowrap font-display text-base font-bold leading-tight tabular-nums md:text-[21px]">{value}</dd>
                  </div>
                ))
              )}
            </dl>
          </div>
        </section>

        <section aria-label="Controls" className="on-scene" style={{ background: palette.ground }}>
          {/* On phones the line about what happens moves up under the Run button, next to the scene it is about. */}
          <div className="wrap max-md:flex max-md:flex-col">
            {predictMode && (
              <div className="border-b border-line pb-4 pt-2">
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
              </div>
            )}
            <div className="items-start gap-x-9 gap-y-3 pb-3 max-md:contents md:grid md:pt-4 min-[1180px]:grid-cols-[auto_minmax(0,1fr)]">
              <div className="flex gap-2.5 max-md:pb-3 max-md:pt-3.5 min-[1180px]:pt-2.5">
                <Button
                  variant="primary"
                  className="min-h-14 rounded-2xl text-[23px] max-md:flex-1 md:min-h-16 md:min-w-[200px]"
                  disabled={secret}
                  onClick={playing ? playback.pause : start}
                >
                  {playing ? <Pause className="size-6 fill-current" aria-hidden /> : <Play className="size-6 fill-current" aria-hidden />}
                  {playing ? "Pause" : snapshot.status === "paused" ? "Resume" : snapshot.status === "done" ? "Run again" : "Run"}
                </Button>
                <Button className={SQUARE} aria-label="Reset" title="Reset" disabled={idle} onClick={playback.reset}>
                  <RotateCcw className="size-6" strokeWidth={2.4} aria-hidden />
                </Button>
                <Button
                  className={SQUARE}
                  aria-label="Slow motion"
                  title="Slow motion"
                  aria-pressed={snapshot.rate < 1}
                  onClick={() => playback.setRate(snapshot.rate < 1 ? 1 : 0.25)}
                >
                  Slow
                </Button>
              </div>
              <div className="max-md:order-2 max-md:pb-3">
                {locked && (
                  <p className="mb-1 flex items-center gap-2 text-base">
                    <Lock className="size-4 shrink-0" aria-hidden /> Your teacher set these values.
                  </p>
                )}
                <ParamFields
                  module={moduleId}
                  params={params}
                  disabled={frozen}
                  // A fair prediction needs every value, not only the main ones.
                  show={predictMode ? "all" : "main"}
                  // Four sliders stand two by two, so none is left alone on a row.
                  className={`grid gap-x-8 gap-y-1 ${predictMode && def.params.length === 4 ? "md:grid-cols-2" : "md:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]"}`}
                  onParam={onParam}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-line pb-2.5 pt-2 max-md:order-2 max-md:pb-5 md:gap-2.5 md:pt-3">
              {!frozen && !secret && (
                <PresetRow
                  module={moduleId}
                  presets={def.presets}
                  current={preset}
                  onPick={(option) => {
                    changeSetup(cleanParams(moduleId, { ...defaultParams(moduleId), ...option.params }), option);
                    showStage();
                  }}
                />
              )}
              <div className="flex max-md:w-full max-md:justify-between md:ml-auto md:gap-0.5">
                {tabs.map(([id, name]) => (
                  <button
                    key={id}
                    type="button"
                    aria-expanded={tab === id}
                    aria-controls={detailId}
                    onClick={() => toggleTab(id)}
                    className={`min-h-12 whitespace-nowrap rounded-[10px] px-2 text-base font-bold md:px-3 ${
                      tab === id ? "bg-ink text-inverse" : "underline decoration-line-strong decoration-[1.5px] underline-offset-[5px] hover:bg-white/15"
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
            {/* Tall enough for any note, so the page below stays put. */}
            <p className={`max-md:order-1 max-md:pb-2.5 max-md:empty:hidden md:pb-5 md:text-lg md:leading-normal ${frozen || secret ? "" : "md:min-h-12"}`} aria-live="polite">
              {!secret && <Note def={def} run={run} params={params} preset={preset} done={snapshot.status === "done"} free={!frozen} />}
            </p>
          </div>
        </section>

        <div id={detailId} ref={detail} hidden={!tab} className="bg-raised">
          <div className="wrap py-7">
            {tab !== "settings" && secret && (
              <p>This would give the answer away, so it opens once you lock in a prediction.</p>
            )}
            {tab === "graphs" && !secret && (
              <>
                <div className={`grid gap-5 ${def.charts.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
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
                    <StepForward className="size-5" aria-hidden />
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
                  <span className="min-w-20 text-right text-base tabular-nums text-muted">{fixed(time)} {def.timeUnit}</span>
                  <Button
                    disabled={predictMode ? !finished : idle}
                    onClick={() => downloadCsv(`physlab-${moduleId}.csv`, toCsv(run.frames, def.columns))}
                  >
                    <Download className="size-5" aria-hidden /> Export lab data (.csv)
                  </Button>
                </div>
              </>
            )}
            {tab === "equations" && !secret && <Equations module={moduleId} params={params} frame={frame} />}
            {tab === "settings" && (
              <div className="grid gap-x-12 gap-y-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
                {!predictMode && (
                  <ParamFields
                    module={moduleId} params={params} disabled={frozen} show="rest"
                    className="grid gap-x-8 gap-y-2 empty:hidden sm:grid-cols-2" onParam={onParam}
                  />
                )}
                <div className="space-y-1.5">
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
        </div>
        {children}
      </main>
    </div>
  );
}

const PHONE = "(max-width: 767px)";
/** The scene counts as out of sight when less than this much of it is left on a phone, in px. */
const PHONE_STAGE = 300;
const SQUARE = "min-h-14 w-14 shrink-0 rounded-2xl !px-0 text-[17px] md:min-h-16 md:w-16";

interface NoteProps {
  def: ModuleDef;
  run: SimulationRun;
  params: Params;
  preset: Preset | null;
  done: boolean;
  /** The student may change the setup. */
  free: boolean;
}

/** One line under the controls: what to look for, and then what happened. */
function Note({ def, run, params, preset, done, free }: NoteProps) {
  const outcome = done && def.outcome?.(run, params);
  if (!outcome && !preset && !free) return null;
  return (
    <>
      {outcome && <strong className="font-bold">{outcome} </strong>}
      {preset ? preset.notice : !outcome && <span className="max-md:hidden">Pick one, press Run, and we will tell you what to look for.</span>}
    </>
  );
}

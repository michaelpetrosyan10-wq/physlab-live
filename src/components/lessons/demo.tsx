"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { use, useCallback, useEffect, useMemo, useState, useSyncExternalStore, type CSSProperties, type RefObject } from "react";
import { ParamFields } from "@/components/lab/param-controls";
import { SimCanvas } from "@/components/lab/sim-canvas";
import { Button } from "@/components/ui/controls";
import { TOPICS, type Topic } from "@/lib/art/lessons/topics";
import { changeParam, defaultParams, MODULES } from "@/lib/lab/modules";
import { Playback } from "@/lib/lab/playback";
import type { Demo } from "@/lib/lessons/types";
import { frameAt } from "@/lib/physics";
import { sceneFor } from "@/lib/worlds/looks";
import { LessonArt } from "./lesson-art";
import { Numbers, OnStage } from "./parts";
import { Plot } from "./plot";
import { ArrowRow, ArrowSpiral } from "./widgets-arrows";
import { Atoms, Coins, Mixer, Slits, Walk } from "./widgets-chance";
import { FastCharge } from "./widgets-fast-charge";
import { ChargeMap, DipoleMap, FlowMap, TrapMap, WhirlMap, WireMap } from "./widgets-fields";
import { LightClock, RollingRace, Skater, Vectors } from "./widgets-motion";
import { Ratchet } from "./widgets-ratchet";

type ModuleDemo = Extract<Demo, { module: unknown }>;

/** One of the site's experiments in its own world, with only the sliders this lesson needs. */
function Experiment({ demo: { module, params: start, sliders }, title }: { demo: ModuleDemo; title: RefObject<HTMLElement | null> }) {
  const stage = use(OnStage);
  const def = MODULES[module];
  const [params, setParams] = useState(() => ({ ...defaultParams(module), ...start }));
  const run = useMemo(() => def.simulate(params), [def, params]);
  const [playback] = useState(() => new Playback());
  const { status, time } = useSyncExternalStore(playback.subscribe, playback.getSnapshot, playback.getSnapshot);
  useEffect(() => {
    playback.load(run.duration);
    return () => playback.reset();
  }, [playback, run]);
  const onParam = useCallback((key: string, value: number) => setParams((p) => changeParam(module, p, key, value)), [module]);
  const period = module === "pendulum" ? def.prediction.measure(run, params) : null;
  const readings: [string, string][] = [
    ...def.readings(params, frameAt(run, time)).map(({ label, value }): [string, string] => [label, value]),
    ...(period === null ? [] : [["Period, there and back", `${period.toFixed(2)} s`] as [string, string]]),
  ];
  const playing = status === "playing";

  return (
    <>
      <div className={stage ? "lesson-scene relative col-start-1 row-start-1 row-end-3" : "relative h-[320px]"}>
        <SimCanvas
          module={module} params={params} run={run} playback={playback} idle={status === "idle"} editable={false}
          showNumbers prediction={null} showVectors showIdeal under={stage ? title : undefined} onParam={onParam}
        />
      </div>
      <div className={`on-scene px-4 pb-4 pt-1 min-[900px]:px-7 min-[740px]:pb-5 ${stage ? "row-start-3" : ""}`} style={{ background: sceneFor(module, params).palette.ground }}>
        <Numbers items={readings} />
        <ParamFields module={module} params={params} disabled={false} only={sliders} show="all" className="grid gap-x-8 gap-y-2 pt-1 [grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))]" onParam={onParam} />
        <div className="flex gap-2.5 pt-3">
          <Button variant="primary" className="min-h-14 min-w-36 rounded-2xl text-xl max-[739px]:flex-1" onClick={playing ? playback.pause : playback.play}>
            {playing ? <Pause className="size-5 fill-current" aria-hidden /> : <Play className="size-5 fill-current" aria-hidden />}
            {playing ? "Pause" : status === "paused" ? "Resume" : status === "done" ? "Run again" : "Run"}
          </Button>
          <Button className="min-h-14 min-w-14 rounded-2xl !px-0" aria-label="Reset" title="Reset" disabled={status === "idle"} onClick={playback.reset}>
            <RotateCcw className="size-6" strokeWidth={2.4} aria-hidden />
          </Button>
        </div>
      </div>
    </>
  );
}

const WIDGETS = {
  atoms: Atoms, coins: Coins, vectors: Vectors, lightclock: LightClock, skater: Skater, race: RollingRace, mixer: Mixer, slits: Slits, walk: Walk,
  arrowrow: ArrowRow, arrowspiral: ArrowSpiral, flowmap: FlowMap, whirlmap: WhirlMap, chargemap: ChargeMap, trapmap: TrapMap, wiremap: WireMap, dipolemap: DipoleMap,
  fastcharge: FastCharge, ratchet: Ratchet,
};

interface Props {
  demo: Demo;
  topic: Topic;
  /** The lesson's title, which lies over the scene on the stage. */
  title: RefObject<HTMLElement | null>;
}

/**
 * Something to try. On the stage it takes the place of the lesson's picture:
 * experiments bring their own world, while graphs and widgets rise out of the
 * ground and leave a band of the picture above them. Otherwise it is one block.
 */
export function LessonDemo({ demo, topic, title }: Props) {
  const stage = use(OnStage);
  if ("module" in demo) return <Experiment demo={demo} title={title} />;
  const Widget = "widget" in demo ? WIDGETS[demo.widget] : null;
  const { sky, ground, edge } = TOPICS[topic];
  return (
    <>
      {stage && (
        <div className="relative col-start-1 row-start-1 overflow-hidden" style={{ background: sky }}>
          {/* Never small, so what shows behind the title is sky. */}
          <LessonArt topic={topic} first className="absolute -right-10 top-0 aspect-[900/1160] w-[max(100%+40px,760px)] -translate-y-[20%]" />
        </div>
      )}
      <div
        className={`on-scene flex flex-col ${stage ? "row-start-2 row-end-4 min-h-0" : ""}`}
        style={{ background: ground, borderTop: `6px solid ${edge}`, "--paper": ground } as CSSProperties}
      >
        {Widget ? <Widget /> : "plot" in demo && <Plot id={demo.plot} />}
      </div>
    </>
  );
}

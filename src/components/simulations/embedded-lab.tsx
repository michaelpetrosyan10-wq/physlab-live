"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { ParamControls } from "@/components/lab/param-controls";
import { PlaybackBar } from "@/components/lab/playback-bar";
import { SimCanvas } from "@/components/lab/sim-canvas";
import { changeParam, cleanParams, defaultParams, MODULES, type ModuleId } from "@/lib/lab/modules";
import { Playback } from "@/lib/lab/playback";

/** One experiment with its controls, small enough to sit inside an article. */
export function EmbeddedLab({ module }: { module: ModuleId }) {
  const [params, setParams] = useState(() => defaultParams(module));
  const [playback] = useState(() => new Playback());
  const snapshot = useSyncExternalStore(playback.subscribe, playback.getSnapshot, playback.getSnapshot);
  const run = useMemo(() => MODULES[module].simulate(params), [module, params]);

  useEffect(() => {
    playback.load(run.duration);
    return () => playback.reset();
  }, [playback, run]);

  const onParam = useCallback(
    (key: string, value: number) => setParams((p) => changeParam(module, p, key, value)),
    [module],
  );

  return (
    <div className="grid overflow-hidden rounded-xl border border-line bg-surface lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="flex min-w-0 flex-col">
        <div className="relative h-80 lg:h-auto lg:min-h-96 lg:flex-1">
          <SimCanvas
            module={module}
            params={params}
            run={run}
            playback={playback}
            idle={snapshot.status === "idle"}
            editable
            showNumbers
            prediction={null}
            showVectors
            showIdeal
            onParam={onParam}
          />
        </div>
        <PlaybackBar playback={playback} snapshot={snapshot} blocked={null} />
      </div>
      <section aria-label="Settings" className="border-t border-line p-4 lg:border-l lg:border-t-0">
        <ParamControls
          module={module}
          params={params}
          locked={false}
          onParam={onParam}
          onPreset={(preset) => setParams((p) => cleanParams(module, { ...p, ...preset }))}
        />
      </section>
    </div>
  );
}

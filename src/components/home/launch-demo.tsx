"use client";

import { Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { SimCanvas } from "@/components/lab/sim-canvas";
import { Button } from "@/components/ui/controls";
import { fixed } from "@/lib/lab/format";
import { changeParam, defaultParams, MODULES, type Params } from "@/lib/lab/modules";
import { Playback } from "@/lib/lab/playback";
import { idealProjectile, measureRange, type ProjectileParams } from "@/lib/physics";

/** A working piece of the projectile lab for the home page. */
export function LaunchDemo() {
  const [params, setParams] = useState<Params>(() => ({ ...defaultParams("projectile"), angle: 50 }));
  const [playback] = useState(() => new Playback());
  const { status } = useSyncExternalStore(playback.subscribe, playback.getSnapshot, playback.getSnapshot);
  const run = useMemo(() => MODULES.projectile.simulate(params), [params]);

  useEffect(() => {
    playback.load(run.duration);
    return () => playback.reset();
  }, [playback, run]);

  const onParam = useCallback(
    (key: string, value: number) => setParams((p) => changeParam("projectile", p, key, value)),
    [],
  );
  const idle = status === "idle";
  const lost = idealProjectile(params as ProjectileParams).range - measureRange(run);

  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="relative h-72 sm:h-96">
        <SimCanvas
          module="projectile"
          params={params}
          run={run}
          playback={playback}
          idle={idle}
          editable
          showNumbers
          prediction={null}
          showVectors
          showIdeal
          onParam={onParam}
        />
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
        <p className="text-sm text-muted" aria-live="polite">
          {status === "done"
            ? `Air drag cost this ball ${fixed(lost, 1)} m of range.`
            : `Ball launched at ${params.angle}° and ${params.speed} m/s.`}
        </p>
        <Button onClick={idle ? playback.play : playback.reset}>
          {idle ? <Play className="size-4" aria-hidden /> : <RotateCcw className="size-4" aria-hidden />}
          {idle ? "Launch" : "Reset"}
        </Button>
      </figcaption>
    </figure>
  );
}

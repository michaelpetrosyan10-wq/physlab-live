"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { ParamFields } from "@/components/lab/param-controls";
import { SimCanvas } from "@/components/lab/sim-canvas";
import { Button } from "@/components/ui/controls";
import { useCanvas, type Paint } from "@/lib/hooks/use-canvas";
import { changeParam, defaultParams, MODULES } from "@/lib/lab/modules";
import { Playback } from "@/lib/lab/playback";
import type { Demo } from "@/lib/lessons/types";
import { frameAt } from "@/lib/physics";
import { Plot } from "./plot";
import { LightClock, Mixer, RollingRace, Skater, Slits, Vectors, Walk } from "./widgets";

type ModuleDemo = Extract<Demo, { module: unknown }>;

function Experiment({ module, params: start, sliders }: ModuleDemo) {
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
  const readings = [
    ...def.readings(params, frameAt(run, time)),
    ...(period === null ? [] : [{ label: "Period, there and back", value: `${period.toFixed(2)} s` }]),
  ];

  return (
    <>
      <div className="relative h-72 sm:h-80">
        <SimCanvas
          module={module} params={params} run={run} playback={playback} idle={status === "idle"} editable={false}
          showNumbers prediction={null} showVectors showIdeal onParam={onParam}
        />
      </div>
      <dl className="flex min-h-16 flex-wrap items-center gap-x-8 gap-y-1 border-t border-line px-4 py-2">
        {readings.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-[13px] text-muted">{label}</dt>
            <dd className="font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="border-t border-line p-4">
        <ParamFields module={module} params={params} disabled={false} only={sliders} show="all" className="grid gap-x-8 gap-y-3 sm:grid-cols-2" onParam={onParam} />
        <div className="mt-4 flex gap-2">
          <Button variant="primary" className="min-w-28" onClick={status === "playing" ? playback.pause : playback.play}>
            {status === "playing" ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
            {status === "playing" ? "Pause" : status === "paused" ? "Resume" : "Run"}
          </Button>
          <Button disabled={status === "idle"} onClick={playback.reset}><RotateCcw className="size-4" aria-hidden /> Reset</Button>
        </div>
      </div>
    </>
  );
}

const ATOMS = 46;

/** Gas atoms in a box. Collisions with the walls are counted to show pressure. */
function Atoms() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [temperature, setTemperature] = useState(300);
  const [hits, setHits] = useState(0);
  // Positions are fractions of the box; each atom keeps its own share of the speed.
  const [atoms] = useState(() =>
    Array.from({ length: ATOMS }, (_, i) => {
      const angle = i * 2.399963; // spreads directions evenly without randomness
      const share = 0.5 + ((i * 7) % 10) / 10;
      return { x: ((i * 0.618034) % 1) * 0.94 + 0.03, y: ((i + 0.5) / ATOMS) * 0.9 + 0.05, vx: Math.cos(angle) * share, vy: Math.sin(angle) * share };
    }),
  );
  const paint = useCallback<Paint>((ctx, size, theme) => {
    ctx.fillStyle = theme.paper;
    ctx.fillRect(0, 0, size.width, size.height);
    ctx.fillStyle = theme.motion;
    for (const atom of atoms) {
      ctx.beginPath();
      ctx.arc(atom.x * size.width, atom.y * size.height, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [atoms]);
  const repaint = useCanvas(ref, paint);

  useEffect(() => {
    let request = 0;
    let last = 0;
    let count = 0;
    let since = 0;
    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 50) / 1000 : 0;
      last = now;
      // Average speed grows with the square root of absolute temperature.
      const speed = 0.35 * Math.sqrt(temperature / 300);
      const wide = (ref.current?.clientHeight ?? 1) / (ref.current?.clientWidth || 1);
      for (const atom of atoms) {
        atom.x += atom.vx * speed * dt * wide;
        atom.y += atom.vy * speed * dt;
        for (const [p, v] of [["x", "vx"], ["y", "vy"]] as const) {
          if ((atom[p] < 0.01 && atom[v] < 0) || (atom[p] > 0.99 && atom[v] > 0)) {
            atom[v] = -atom[v];
            count++;
          }
        }
      }
      since += dt;
      if (since >= 2) {
        setHits(Math.round(count / since));
        count = since = 0;
      }
      repaint.current();
      request = requestAnimationFrame(tick);
    };
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
  }, [atoms, temperature, repaint]);

  return (
    <>
      <canvas ref={ref} role="img" aria-label="Atoms moving in a box" className="block h-64 w-full" />
      <div className="border-t border-line p-4">
        <label htmlFor="temperature" className="flex justify-between text-sm">
          <span>Temperature</span><span className="font-semibold tabular-nums">{temperature - 273} °C</span>
        </label>
        <input
          id="temperature" type="range" className="slider" min={73} max={1273} step={10} value={temperature}
          style={{ "--filled": `${((temperature - 73) / 1200) * 100}%` } as CSSProperties}
          onChange={(e) => setTemperature(Number(e.target.value))}
        />
        <p className="mt-2 text-sm text-muted">
          Hits on the walls: <span className="font-semibold tabular-nums text-ink">{hits || "counting"}</span>{hits ? " per second" : ""}.
          Atoms are drawn far larger and slower than life, and only bounce off the walls.
        </p>
      </div>
    </>
  );
}

function Coins() {
  const [results, setResults] = useState<number[]>([]);
  const flip = (times: number) =>
    setResults((old) => [
      ...old,
      ...Array.from({ length: times }, () => {
        let heads = 0;
        for (let i = 0; i < 100; i++) if (Math.random() < 0.5) heads++;
        return heads;
      }),
    ]);
  const bins = Array.from({ length: 41 }, (_, i) => results.filter((r) => r === i + 30).length);
  const top = Math.max(8, ...bins);
  const near = results.filter((r) => r >= 45 && r <= 55).length;
  return (
    <>
      <div className="px-4 pt-4" role="img" aria-label={`${results.length} results, ${near} of them between 45 and 55 heads`}>
        <div className="flex h-52 items-end gap-px border-b border-ink">
          {bins.map((n, i) => (
            <div key={i} className={`flex-1 rounded-t-sm ${i >= 15 && i <= 25 ? "bg-motion" : "bg-line-strong"}`} style={{ height: `${(n / top) * 100}%` }} />
          ))}
        </div>
        <div className="flex justify-between py-1 text-[13px] tabular-nums text-muted"><span>30</span><span>40</span><span>50 heads</span><span>60</span><span>70</span></div>
      </div>
      <div className="border-t border-line p-4">
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" onClick={() => flip(1)}>Flip 100 coins</Button>
          <Button onClick={() => flip(100)}>Do it 100 times</Button>
          <Button disabled={!results.length} onClick={() => setResults([])}>Clear</Button>
        </div>
        <p className="mt-3 min-h-6 text-sm" aria-live="polite">
          {results.length > 0 && `Last result: ${results[results.length - 1]} heads. ${Math.round((near / results.length) * 100)}% of ${results.length} results were between 45 and 55.`}
        </p>
      </div>
    </>
  );
}

const WIDGETS = { atoms: Atoms, coins: Coins, vectors: Vectors, lightclock: LightClock, skater: Skater, race: RollingRace, mixer: Mixer, slits: Slits, walk: Walk };

export function LessonDemo({ demo }: { demo: Demo }) {
  const Widget = "widget" in demo ? WIDGETS[demo.widget] : null;
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      {"module" in demo ? <Experiment {...demo} /> : "plot" in demo ? <Plot id={demo.plot} /> : Widget && <Widget />}
    </div>
  );
}

"use client";

import { useCallback, useRef, useState } from "react";
import { FLARE } from "@/lib/art/kit";
import { useCanvas, type Paint } from "@/lib/hooks/use-canvas";
import { fixed } from "@/lib/lab/format";
import { plate, stroke, type Point } from "@/lib/render";
import { paintBall, paintGlow } from "@/lib/render/shapes";
import { Board, Slider, Sliders, usePlaying, useTicks } from "./parts";
import { Choice, CYAN, headAt, Task, WHITE } from "./picture-parts";
import { fastField, offShell, squeezed } from "./pictures";

const VIEWS = ["At rest", "Moving fast", "Sudden stop"] as const;
/** Light speed in meters per nanosecond. */
const C = 0.29979;
/** The part of the space that is always in view, from the middle, in meters. */
const HALF = { w: 2.1, h: 1.5 };
const LINES = 16;
const [EARLY, LATE] = [-6, 9];
/** Nanoseconds shown in one second. */
const PACE = 2.2;

/** How far the news of the stop has spread, in meters. */
const newsAt = (ns: number) => (ns > 0 ? C * ns : 0);

/** The field lines of a charge at rest, moving steadily, and just after it was stopped. */
export function FastCharge() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [view, setView] = useState<(typeof VIEWS)[number]>("At rest");
  const [percent, setPercent] = useState(90);
  /** Nanoseconds since the charge passed, or hit, the middle. The picture follows `time`, the numbers its tenths. */
  const time = useRef(0);
  const [ns, setNs] = useState(0);
  const [playing, playButton] = usePlaying();
  const v = view === "At rest" ? 0 : percent / 100;
  const stops = view === "Sudden stop";
  const news = stops ? newsAt(ns) : 0;

  const paint = useCallback<Paint>((ctx, box, theme) => {
    ctx.clearRect(0, 0, box.width, box.height);
    const s = Math.min(box.width / (2 * HALF.w), box.height / (2 * HALF.h));
    const middle = { x: box.width / 2, y: box.height / 2 };
    const at = (p: Point): Point => ({ x: middle.x + p.x * s, y: middle.y - p.y * s });
    const far = (box.width + box.height) / s;
    // A steady charge comes in on one side and leaves on the other, again and again.
    const lane = box.width / s + 0.6;
    const news = stops ? newsAt(time.current) : 0;
    const flown = v * C * time.current;
    const now = stops ? Math.min(0, flown) : ((((flown + lane / 2) % lane) + lane) % lane) - lane / 2;

    if (stops) {
      ctx.fillStyle = "rgb(255 255 255 / 0.2)";
      ctx.fillRect(middle.x + 12, 0, 16, box.height);
    }
    if (news > 0) {
      // The shell of news: outside it nobody has heard of the stop.
      const c = at({ x: 0, y: 0 });
      ctx.beginPath();
      ctx.arc(c.x, c.y, news * s, 0, 2 * Math.PI);
      ctx.fillStyle = "rgb(143 232 240 / 0.12)";
      ctx.fill();
      ctx.lineWidth = 9;
      ctx.strokeStyle = "rgb(143 232 240 / 0.45)";
      ctx.stroke();
    }
    for (let i = 0; i < LINES; i++) {
      const angle = (2 * Math.PI * (i + 0.5)) / LINES;
      const outer = squeezed(angle, v);
      const away = (from: Point, a: number, d: number): Point => ({ x: from.x + d * Math.cos(a), y: from.y + d * Math.sin(a) });
      let line: Point[];
      if (news > 0) {
        const joint = offShell(news, v, outer);
        const [a, b] = [Math.atan2(Math.sin(angle), Math.cos(angle)), Math.atan2(joint.y, joint.x)];
        const shell = Array.from({ length: 25 }, (_, k) => away({ x: 0, y: 0 }, a + ((b - a) * k) / 24, news));
        line = [{ x: 0, y: 0 }, ...shell, away(joint, outer, far)];
        const p = away({ x: 0, y: 0 }, angle, news * 0.6);
        if (news * s > 60) headAt(ctx, at({ x: 0, y: 0 }), at(p), WHITE, 6);
      } else {
        line = [{ x: now, y: 0 }, away({ x: now, y: 0 }, outer, far)];
        headAt(ctx, at(line[0]), at(away(line[0], outer, 0.75)), WHITE, 6);
      }
      stroke(ctx, line.map(at), "rgb(255 255 255 / 0.85)", 2.6);
    }
    if (news > 0) {
      const ghost = at({ x: flown, y: 0 });
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 3;
      ctx.strokeStyle = FLARE;
      ctx.beginPath();
      ctx.arc(ghost.x, ghost.y, 12, 0, 2 * Math.PI);
      ctx.stroke();
      ctx.setLineDash([]);
      if (flown * s > 46) plate(ctx, theme, "Without the wall", ghost.x, ghost.y + 38, { size: 14, within: box.width });
      if (news * s > 50 && news * s < box.height / 2 - 30) plate(ctx, theme, "The news", middle.x, middle.y - news * s - 12, { size: 14, color: CYAN, within: box.width });
    }
    const ball = at({ x: now, y: 0 });
    paintGlow(ctx, ball, 12, FLARE);
    paintBall(ctx, ball, 12);
  }, [v, stops]);
  const repaint = useCanvas(ref, paint);
  const setTime = (next: number) => {
    time.current = next;
    setNs(Math.round(next * 10) / 10);
    repaint.current();
  };
  useTicks((dt) => {
    const next = time.current + dt * PACE;
    setTime(next > LATE ? EARLY : next);
  }, playing && view !== "At rest");

  const [ahead, side] = [fastField(v, 0), fastField(v, Math.PI / 2)];
  const label = {
    "At rest": "Field lines of a charge at rest. They go out evenly on all sides, like the spines of a hedgehog.",
    "Moving fast": `Field lines of a charge that flies at ${percent} percent of light speed. They are straight, start at the charge itself, and crowd together at its sides.`,
    "Sudden stop": news > 0
      ? `The charge has hit a wall. Inside a ball of radius ${fixed(news, 1)} meters the lines go out evenly from it. Outside they still point away from where it would be without the wall. A thin shell joins the two.`
      : `A charge at ${percent} percent of light speed on its way to a wall. Its lines crowd together at its sides.`,
  }[view];

  return (
    <Board
      canvas={ref} label={label}
      top={<Task>Speed the charge up. Then let it hit the wall.</Task>}
      numbers={stops
        ? [["Since the stop", ns > 0 ? `${fixed(ns, 1)} ns` : "not yet"], ["The news has gone", `${fixed(news, 1)} m`]]
        : [["Field ahead and behind, at rest = 1", fixed(ahead, 2)], ["Field at the sides, at rest = 1", fixed(side, 2)]]}
    >
      {/* When it moves, the learner sees the charge fly in first. When it stands still, the pattern after the stop is there at once. */}
      <Choice label="What the charge does" options={VIEWS} value={view} onChange={(next) => { setView(next); setTime(next === "Sudden stop" ? (playing ? -4 : 4) : 0); }}>
        {view !== "At rest" && playButton}
      </Choice>
      <div className="h-1.5" />
      <Sliders>
        <Slider
          label="Speed" value={Math.round(100 * v)} min={0} max={95} step={5} show={`${Math.round(100 * v)}% of light speed`}
          onChange={(next) => {
            setPercent(next);
            if (view === "At rest") setView("Moving fast");
          }}
        />
        {stops && <Slider label="Time since the stop" value={ns} min={EARLY} max={LATE} step={0.1} show={`${fixed(ns, 1)} ns`} onChange={setTime} />}
      </Sliders>
    </Board>
  );
}

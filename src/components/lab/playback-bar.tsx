"use client";

import { Pause, Play, RotateCcw, StepForward } from "lucide-react";
import { Button, IconButton } from "@/components/ui/controls";
import { fixed } from "@/lib/lab/format";
import type { Playback, PlaybackSnapshot } from "@/lib/lab/playback";

const RATES = [1, 0.25];

interface Props {
  playback: Playback;
  snapshot: PlaybackSnapshot;
  /** Why Run is unavailable, or null when it is ready. */
  blocked: string | null;
}

export function PlaybackBar({ playback, snapshot, blocked }: Props) {
  const { status, time, rate, duration } = snapshot;
  const playing = status === "playing";
  const idle = status === "idle";
  const label = playing ? "Pause" : status === "paused" ? "Resume" : status === "done" ? "Replay" : "Run";

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-2 border-t border-line bg-surface px-3 py-2">
      <Button
        variant="primary"
        className="min-w-28"
        disabled={blocked !== null}
        title={blocked ?? undefined}
        onClick={playing ? playback.pause : playback.play}
      >
        {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
        {label}
      </Button>
      <IconButton
        label="Step forward one frame"
        disabled={blocked !== null || status === "done"}
        onClick={playback.step}
      >
        <StepForward className="size-[18px]" aria-hidden />
      </IconButton>
      <IconButton label="Reset" disabled={idle} onClick={playback.reset}>
        <RotateCcw className="size-[18px]" aria-hidden />
      </IconButton>
      <div role="group" aria-label="Playback speed" className="flex rounded-md bg-raised p-0.5">
        {RATES.map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={rate === r}
            onClick={() => playback.setRate(r)}
            className={`min-h-9 rounded px-2.5 text-[13px] font-medium tabular-nums ${rate === r ? "bg-surface shadow-sm" : "text-muted hover:text-ink"}`}
          >
            {r}×
          </button>
        ))}
      </div>
      {blocked ? (
        <p className="text-sm text-muted">{blocked}</p>
      ) : (
        <>
          <input
            type="range"
            aria-label="Time"
            aria-valuetext={`${fixed(time)} seconds`}
            className="slider min-w-24 flex-1"
            style={{ "--filled": `${duration ? (time / duration) * 100 : 0}%` } as React.CSSProperties}
            min={0}
            max={duration}
            step="any"
            value={time}
            // Scrubbing a run that has not started would skip the prediction.
            disabled={idle}
            onChange={(e) => playback.seek(Number(e.target.value))}
          />
          <span className="w-16 text-right text-sm tabular-nums text-muted">{fixed(time)} s</span>
        </>
      )}
    </div>
  );
}

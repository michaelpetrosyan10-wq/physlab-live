import { FRAME_INTERVAL } from "@/lib/physics";

export type PlaybackStatus = "idle" | "playing" | "paused" | "done";

export interface PlaybackSnapshot {
  status: PlaybackStatus;
  /** Updated about ten times a second while playing. */
  time: number;
  rate: number;
  duration: number;
}

const UI_INTERVAL_MS = 100;

/**
 * The clock that moves through a finished RK4 run.
 *
 * It lives outside React. Canvases redraw through `onFrame` on every display
 * frame, while React components read a snapshot that changes about ten times a
 * second, which keeps slow Chromebooks smooth.
 */
export class Playback {
  time = 0;
  private status: PlaybackStatus = "idle";
  private rate = 1;
  private duration = 0;
  private snapshot: PlaybackSnapshot = { status: "idle", time: 0, rate: 1, duration: 0 };
  private frameListeners = new Set<() => void>();
  private uiListeners = new Set<() => void>();
  private endListeners = new Set<() => void>();
  private request = 0;
  private lastTick = 0;
  private lastPublish = 0;

  /** Points the clock at a new run and rewinds. */
  load(duration: number) {
    this.duration = duration;
    this.reset();
  }

  play = () => {
    if (this.status === "playing" || this.duration === 0) return;
    if (this.status === "done") this.time = 0;
    this.status = "playing";
    this.lastTick = 0;
    cancelAnimationFrame(this.request);
    this.request = requestAnimationFrame(this.tick);
    this.publish();
  };

  pause = () => {
    if (this.status !== "playing") return;
    cancelAnimationFrame(this.request);
    this.status = "paused";
    this.publish();
  };

  /** Advances one recorded frame (1/60 s of simulated time). */
  step = () => {
    if (this.status === "done") return;
    cancelAnimationFrame(this.request);
    this.status = "paused";
    this.moveTo((Math.floor(this.time / FRAME_INTERVAL + 1e-6) + 1) * FRAME_INTERVAL);
    this.publish();
  };

  seek = (time: number) => {
    cancelAnimationFrame(this.request);
    this.status = "paused";
    this.moveTo(time);
    this.publish();
  };

  reset = () => {
    cancelAnimationFrame(this.request);
    this.status = "idle";
    this.time = 0;
    this.publish();
  };

  setRate = (rate: number) => {
    this.rate = rate;
    this.publish();
  };

  onFrame(listener: () => void): () => void {
    this.frameListeners.add(listener);
    return () => this.frameListeners.delete(listener);
  }

  /** Called each time a run reaches its end. */
  onEnd(listener: () => void): () => void {
    this.endListeners.add(listener);
    return () => this.endListeners.delete(listener);
  }

  subscribe = (listener: () => void): (() => void) => {
    this.uiListeners.add(listener);
    return () => this.uiListeners.delete(listener);
  };

  getSnapshot = (): PlaybackSnapshot => this.snapshot;

  private tick = (now: number) => {
    // A long gap means the tab was hidden. Carry on from where it stopped.
    const elapsed = this.lastTick === 0 ? 0 : Math.min(now - this.lastTick, 100);
    this.lastTick = now;
    this.moveTo(this.time + (elapsed / 1000) * this.rate);
    if (this.status === "playing") {
      this.request = requestAnimationFrame(this.tick);
      if (now - this.lastPublish >= UI_INTERVAL_MS) {
        this.lastPublish = now;
        this.publish();
      } else {
        this.frameListeners.forEach((listener) => listener());
      }
    } else {
      this.publish();
    }
  };

  private moveTo(time: number) {
    this.time = Math.max(0, time);
    // A range input rounds its value, so its far end can land a hair short of the end of the run.
    if (this.time >= this.duration - 1e-9) {
      this.time = this.duration;
      this.status = "done";
    }
  }

  private publish() {
    const ended = this.status === "done" && this.snapshot.status !== "done";
    this.snapshot = { status: this.status, time: this.time, rate: this.rate, duration: this.duration };
    this.frameListeners.forEach((listener) => listener());
    this.uiListeners.forEach((listener) => listener());
    if (ended) this.endListeners.forEach((listener) => listener());
  }
}

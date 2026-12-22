import { percentError } from "@/lib/physics";
import { cleanParams, defaultParams, isModuleId, type ModuleId, type Params } from "@/lib/lab/modules";

/** What the teacher sends to every screen in the room. */
export interface RoomConfig {
  module: ModuleId;
  params: Params;
  /** Students cannot move sliders or switch experiments. */
  locked: boolean;
  /** Students must lock in a prediction before they can run. */
  predictMode: boolean;
}

export interface RoomState {
  config: RoomConfig;
  /** Goes up by one each time the teacher sends a setup. */
  round: number;
}

export type StudentStatus = "ready" | "predicted" | "running" | "done";

export interface StudentReport {
  id: string;
  nickname: string;
  round: number;
  status: StudentStatus;
  module: ModuleId;
  prediction: number | null;
  hypothesis: string;
  /** The simulated answer. Null until finished, or if it does not exist. */
  actual: number | null;
}

export interface Student extends StudentReport {
  /** Local clock time of the last sign of life, ms. */
  lastSeen: number;
}

export type SaveResult = "ok" | "removed" | "closed" | "full";
export type LinkStatus = "connecting" | "live" | "polling" | "offline";

export interface RoomService {
  // For teachers. Only the browser that created a room can use these on it.

  /** Opens a room and returns its code. */
  createRoom(config: RoomConfig): Promise<string>;
  /** Code of the room this browser already has open, if any. */
  myRoom(): Promise<string | null>;
  /** Null when the room has ended. */
  sendConfig(code: string, config: RoomConfig): Promise<RoomState | null>;
  removeStudent(code: string, studentId: string): Promise<void>;
  closeRoom(code: string): Promise<void>;
  watchStudents(code: string, onStudents: (students: Student[]) => void, onLink: (link: LinkStatus) => void): () => void;

  // For students.

  /** Null when the room does not exist or has ended. */
  getRoom(code: string): Promise<RoomState | null>;
  saveStudent(code: string, report: StudentReport): Promise<SaveResult>;
  watchRoom(code: string, onState: (state: RoomState | null) => void, onLink: (link: LinkStatus) => void): () => void;
}

export const NICKNAME_MAX = 24;
export const HYPOTHESIS_MAX = 280;
export const HEARTBEAT_MS = 25_000;
/** Browsers slow timers in hidden tabs to once a minute, so allow for that. */
export const AWAY_AFTER_MS = 90_000;

export const isRoomCode = (value: string): boolean => /^\d{6}$/.test(value);

export const defaultConfig = (): RoomConfig => ({
  module: "projectile",
  params: defaultParams("projectile"),
  locked: true,
  predictMode: true,
});

/** Makes a config safe to use whatever was stored or received. */
export function cleanConfig(raw: unknown): RoomConfig {
  const source = (typeof raw === "object" && raw !== null ? raw : {}) as Partial<RoomConfig>;
  const id = isModuleId(source.module) ? source.module : "projectile";
  return {
    module: id,
    params: cleanParams(id, source.params),
    locked: source.locked === true,
    predictMode: source.predictMode === true,
  };
}

/** A student's percent error, or null if there is nothing to compare. */
export const studentError = (s: StudentReport): number | null =>
  s.status === "done" && s.prediction !== null && s.actual !== null
    ? percentError(s.prediction, s.actual)
    : null;

export interface ClassSummary {
  joined: number;
  predicted: number;
  finished: number;
  averageError: number | null;
  /** Less swayed than the average by one wild guess. */
  medianError: number | null;
}

/** Class totals for the current round. Reports from earlier rounds only count as joined. */
export function summarize(students: readonly Student[], round: number): ClassSummary {
  const current = students.filter((s) => s.round === round);
  const errors = current
    .map(studentError)
    .filter((e): e is number => e !== null)
    .sort((a, b) => a - b);
  const middle = errors.length >> 1;
  return {
    joined: students.length,
    predicted: current.filter((s) => s.prediction !== null).length,
    finished: current.filter((s) => s.status === "done").length,
    averageError: errors.length ? errors.reduce((a, b) => a + b, 0) / errors.length : null,
    medianError: !errors.length
      ? null
      : errors.length % 2 ? errors[middle] : (errors[middle - 1] + errors[middle]) / 2,
  };
}

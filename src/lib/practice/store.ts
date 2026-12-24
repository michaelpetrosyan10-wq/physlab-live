"use client";
/** Keeps what the practice room remembers on this device. When storage is blocked it lasts until the page closes. */
import { useSyncExternalStore } from "react";
import { EMPTY, readLog, type Log } from "./log";

export const PRACTICE_KEY = "physlab:practice";
let now: Log | null = null;
let blocked = false;
let watching = false;
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((listener) => listener());

/** Another tab has saved something newer, a file was loaded, or this page slept through it. */
export function forgetLog(key: string | null = null) {
  if (blocked || (key !== null && key !== PRACTICE_KEY)) return;
  now = null;
  tell();
}
/** From the first look on, also while nothing on the page shows the log. Otherwise one tab would write over what was done in another. */
function watch() {
  if (watching) return;
  watching = true;
  addEventListener("storage", (e) => forgetLog(e.key));
  addEventListener("pageshow", (e) => { if (e.persisted) forgetLog(); });
}

export function readNow(): Log {
  watch();
  if (now) return now;
  try { now = readLog(JSON.parse(localStorage.getItem(PRACTICE_KEY) ?? "null")); } catch { now = EMPTY; }
  return now;
}
export function updateLog(change: (log: Log) => Log) {
  const next = change(readNow());
  if (next === now) return;
  now = next;
  try { localStorage.setItem(PRACTICE_KEY, JSON.stringify(next)); } catch { blocked = true; }
  tell();
}
function subscribe(listener: () => void) {
  watch();
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

/** Empty on the server and until the page works. */
export const useLog = (): Log => useSyncExternalStore(subscribe, readNow, () => EMPTY);
const never = () => () => {};
/** False on the server and in the first picture of the page, when nothing is known yet about its reader. */
export const useLoaded = (): boolean => useSyncExternalStore(never, () => true, () => false);

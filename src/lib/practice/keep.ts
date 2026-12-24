"use client";
/** Takes everything out of this browser's store, and puts it back in. */
import { memoryNow } from "@/components/coach/store";
import { EMPTY as NO_MEMORY } from "@/lib/study/coach-memory";
import { EMPTY } from "./log";
import { join, fileName, fromStore, KEYS, NOTHING, toFile, toStore, type Work } from "./safe";
import { forgetLog, readNow, updateLog } from "./store";

const stored = (key: string): string => { try { return localStorage.getItem(key) ?? ""; } catch { return ""; } };
/** Where the browser keeps nothing, the coach and the practice room still know what was done since the page was opened. That has to get into the file too. */
function read(key: string): string {
  const text = stored(key);
  if (text) return text;
  if (key === KEYS.practice) return readNow() === EMPTY ? "" : JSON.stringify(readNow());
  if (key === KEYS.coach) return memoryNow() === NO_MEMORY ? "" : JSON.stringify(memoryNow());
  return "";
}
/** Everything on this device. `course` are the addresses of all lessons. */
export const workNow = (course: readonly string[]): Work => fromStore(read, course, Date.now());

/** Puts this work in the place of what is here. False when the browser keeps nothing. */
export function putWork(work: Work): boolean {
  try {
    for (const [key, text] of toStore(work)) if (text) localStorage.setItem(key, text); else localStorage.removeItem(key);
  } catch {
    return false;
  }
  // Whatever this page shows reads the store again, as if another tab had changed it.
  forgetLog();
  dispatchEvent(new StorageEvent("storage", { key: null }));
  return true;
}
/** Joins work from a file with what is here. */
export const addWork = (more: Work, course: readonly string[]): boolean => putWork(join(workNow(course), more));
export const eraseAll = (): boolean => putWork(NOTHING);

/** Puts everything into one file among the downloads of this device. */
export function download(course: readonly string[]) {
  const now = Date.now();
  const url = URL.createObjectURL(new Blob([toFile(workNow(course), now)], { type: "application/json" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName(now);
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  updateLog((log) => ({ ...log, saved: now, reminded: now }));
}
/** Whether this browser keeps anything at all after the page is closed. */
export function keepsNothing(): boolean {
  try {
    localStorage.setItem("physlab:try", "1");
    localStorage.removeItem("physlab:try");
    return false;
  } catch {
    return true;
  }
}

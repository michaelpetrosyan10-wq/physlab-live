"use client";

import { useSyncExternalStore } from "react";
import { onProgress, readToday } from "@/components/lessons/progress";
import { EMPTY, parseMemory, type Memory } from "@/lib/study/coach-memory";

/** What the coach remembers. There are no accounts, so it is only kept on this device. */
const KEY = "physlab:coach";
/** Used when storage is blocked: then it lasts until the page is closed. */
let blocked: string | null = null;
const listeners = new Set<() => void>();

function readText(): string {
  if (blocked !== null) return blocked;
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

/** Read from the store each time, so that two open tabs never write over each other's work. */
let last: { text: string; memory: Memory } = { text: "", memory: EMPTY };
export function memoryNow(): Memory {
  const text = readText();
  if (text !== last.text) last = { text, memory: parseMemory(text, Date.now()) };
  return last.memory;
}

export function changeMemory(change: (memory: Memory) => Memory) {
  const before = memoryNow(), memory = change(before);
  if (memory === before) return;
  const text = JSON.stringify(memory);
  try {
    localStorage.setItem(KEY, text);
  } catch {
    blocked = text;
  }
  last = { text, memory };
  listeners.forEach((changed) => changed());
}

function subscribe(changed: () => void) {
  listeners.add(changed);
  addEventListener("storage", changed);
  return () => {
    listeners.delete(changed);
    removeEventListener("storage", changed);
  };
}

/** Empty on the server and until the page works. */
export const useMemory = (): Memory => useSyncExternalStore(subscribe, memoryNow, () => EMPTY);
export const useToday = (): number => useSyncExternalStore(onProgress, readToday, () => 0);
const never = () => () => {};
/** False on the server and in the first picture of the page, when nothing is known yet about its reader. */
export const useLoaded = (): boolean => useSyncExternalStore(never, () => true, () => false);

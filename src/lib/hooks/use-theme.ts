"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY } from "@/lib/theme-key";

export type ColorTheme = "light" | "dark";

const listeners = new Set<() => void>();
const current = (): ColorTheme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const useTheme = (): ColorTheme => useSyncExternalStore(subscribe, current, () => "light");

export function toggleTheme() {
  const next = current() === "dark" ? "light" : "dark";
  document.documentElement.classList.toggle("dark", next === "dark");
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Storage can be blocked by school policy. The choice then lasts one visit.
  }
  listeners.forEach((listener) => listener());
}

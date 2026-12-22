/** What a student's browser tab remembers about its place in a room. */
import type { StudentReport } from "./types";

export interface StudentSession {
  id: string;
  nickname: string;
  /** Restored after a refresh, so reloading is not a way to change a prediction. */
  last?: StudentReport;
}

// Students are kept per tab, so several can share one computer in demo mode.
const studentKey = (code: string) => `physlab:student:${code}`;


export function loadStudent(code: string): StudentSession | null {
  try {
    const text = sessionStorage.getItem(studentKey(code));
    return text === null ? null : (JSON.parse(text) as StudentSession);
  } catch {
    return null;
  }
}

export function storeStudent(code: string, session: StudentSession): void {
  try {
    sessionStorage.setItem(studentKey(code), JSON.stringify(session));
  } catch {
    // Storage may be blocked. The room still works until the page is reloaded.
  }
}

/** A random UUID. crypto.randomUUID is missing on plain-http school servers. */
export function newId(): string {
  if (crypto.randomUUID) return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

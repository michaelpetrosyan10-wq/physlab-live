/**
 * The key that proves this browser created a room. It is saved so the teacher
 * can refresh the page, and is never shown on screen or sent to students.
 */
interface Hosting {
  code: string;
  hostKey: string;
}

const STORAGE_KEY = "physlab:host";

// Kept in memory too, for browsers where school policy blocks storage.
let hosting: Hosting | null = null;

export function loadHosting(): Hosting | null {
  if (hosting) return hosting;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as Partial<Hosting> | null;
    if (typeof saved?.code === "string" && typeof saved.hostKey === "string") {
      hosting = { code: saved.code, hostKey: saved.hostKey };
    }
  } catch {
    // Blocked or damaged storage: treat it as no room.
  }
  return hosting;
}

export function saveHosting(next: Hosting | null): void {
  hosting = next;
  try {
    if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // The room still works until this page is closed.
  }
}

/** Key for a room this browser hosts, or an empty string that opens nothing. */
export const hostKeyFor = (code: string): string => {
  const current = loadHosting();
  return current?.code === code ? current.hostKey : "";
};

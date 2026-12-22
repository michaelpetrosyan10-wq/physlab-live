/**
 * Rooms without a server. Everything lives in localStorage, so a teacher tab and
 * student tabs in the same browser stay in sync, which is enough to try the app
 * or rehearse a lesson. It cannot reach other computers.
 *
 * Each student has their own key, so tabs never overwrite each other's reports.
 */
import {
  cleanConfig, type RoomService, type RoomState, type Student,
} from "./types";

const PREFIX = "physlab:demo:";
const ROOM_LIFETIME_MS = 12 * 60 * 60 * 1000;
/** Code of the room this browser is hosting. */
const HOSTING = "physlab:demo-host";
const roomKey = (code: string) => `${PREFIX}${code}`;
const studentPrefix = (code: string) => `${PREFIX}${code}:`;

interface StoredRoom {
  config: unknown;
  round: number;
  createdAt: number;
}

type StoredStudent = Student & { removed?: boolean };

// "storage" events only reach other tabs, so this tab is told separately.
const sameTab = new EventTarget();
const CHANGE = "change";

function read<T>(key: string): T | null {
  try {
    const text = localStorage.getItem(key);
    return text === null ? null : (JSON.parse(text) as T);
  } catch {
    return null;
  }
}

function write(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value));
  sameTab.dispatchEvent(new CustomEvent(CHANGE, { detail: key }));
}

function remove(key: string): void {
  localStorage.removeItem(key);
  sameTab.dispatchEvent(new CustomEvent(CHANGE, { detail: key }));
}

function keysStartingWith(prefix: string): string[] {
  const keys: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(prefix)) keys.push(key);
  }
  return keys;
}

function watchKeys(matches: (key: string) => boolean, onChange: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || matches(e.key)) onChange();
  };
  const onSameTab = (e: Event) => {
    if (matches((e as CustomEvent<string>).detail)) onChange();
  };
  window.addEventListener("storage", onStorage);
  sameTab.addEventListener(CHANGE, onSameTab);
  return () => {
    window.removeEventListener("storage", onStorage);
    sameTab.removeEventListener(CHANGE, onSameTab);
  };
}

function loadRoom(code: string): StoredRoom | null {
  const room = read<StoredRoom>(roomKey(code));
  return room && Date.now() - room.createdAt < ROOM_LIFETIME_MS ? room : null;
}

const toState = (room: StoredRoom): RoomState => ({ config: cleanConfig(room.config), round: room.round });

function deleteRoom(code: string): void {
  remove(roomKey(code));
  keysStartingWith(studentPrefix(code)).forEach(remove);
}

function listStudents(code: string): Student[] {
  return keysStartingWith(studentPrefix(code))
    .map((key) => read<StoredStudent>(key))
    .filter((s): s is StoredStudent => s !== null && !s.removed);
}

export const demoRooms: RoomService = {
  async createRoom(config) {
    // Clear out rooms left over from earlier days.
    for (const key of keysStartingWith(PREFIX)) {
      const code = key.slice(PREFIX.length);
      if (!code.includes(":") && !loadRoom(code)) deleteRoom(code);
    }
    let code: string;
    do code = String(Math.floor(100_000 + Math.random() * 900_000));
    while (loadRoom(code));
    write(roomKey(code), { config, round: 1, createdAt: Date.now() } satisfies StoredRoom);
    write(HOSTING, code);
    return code;
  },

  async myRoom() {
    const code = read<string>(HOSTING);
    return code && loadRoom(code) ? code : null;
  },

  async getRoom(code) {
    const room = loadRoom(code);
    return room && toState(room);
  },

  async sendConfig(code, config) {
    const room = loadRoom(code);
    if (!room) return null;
    const next = { ...room, config, round: room.round + 1 };
    write(roomKey(code), next);
    return toState(next);
  },

  async saveStudent(code, report) {
    if (!loadRoom(code)) return "closed";
    const key = studentPrefix(code) + report.id;
    if (read<StoredStudent>(key)?.removed) return "removed";
    write(key, { ...report, lastSeen: Date.now() } satisfies StoredStudent);
    return "ok";
  },

  async removeStudent(code, studentId) {
    const key = studentPrefix(code) + studentId;
    const student = read<StoredStudent>(key);
    if (student) write(key, { ...student, removed: true });
  },

  async closeRoom(code) {
    deleteRoom(code);
  },

  watchRoom(code, onState, onLink) {
    const send = () => {
      const room = loadRoom(code);
      onState(room && toState(room));
    };
    onLink("live");
    send();
    return watchKeys((key) => key === roomKey(code), send);
  },

  watchStudents(code, onStudents, onLink) {
    const send = () => onStudents(listStudents(code));
    onLink("live");
    send();
    return watchKeys((key) => key.startsWith(studentPrefix(code)), send);
  },
};

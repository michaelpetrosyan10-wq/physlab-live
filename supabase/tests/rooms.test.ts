/**
 * One set of expectations, run against both room backends. The Supabase adapter
 * talks to a real Postgres here, so this also checks that its function names and
 * arguments match the SQL.
 */
import type { PGlite } from "@electric-sql/pglite";
import type { SupabaseClient } from "@supabase/supabase-js";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { demoRooms } from "@/lib/rooms/demo";
import { createSupabaseRooms } from "@/lib/rooms/supabase";
import { defaultConfig, type RoomService, type RoomState, type Student, type StudentReport } from "@/lib/rooms/types";
import { rpc, startPostgres } from "./postgres";

let db: PGlite;

/** Stands in for supabase-js, running its calls against the real SQL. */
function fakeClient(): SupabaseClient {
  // The live channel never connects, so this exercises the polling fallback.
  const channel = { on: () => channel, subscribe: () => channel };
  return {
    rpc: (name: string, args: Record<string, unknown>) => rpc(db, name, args),
    channel: () => channel,
    removeChannel: async () => "ok",
  } as unknown as SupabaseClient;
}

function stubBrowserStorage() {
  const items = new Map<string, string>();
  vi.stubGlobal("window", new EventTarget());
  vi.stubGlobal("localStorage", {
    get length() { return items.size; },
    key: (i: number) => [...items.keys()][i] ?? null,
    getItem: (k: string) => items.get(k) ?? null,
    setItem: (k: string, v: string) => void items.set(k, v),
    removeItem: (k: string) => void items.delete(k),
  });
}

const report = (n: number, extra: Partial<StudentReport> = {}): StudentReport => ({
  id: `00000000-0000-4000-8000-00000000000${n}`, nickname: `Student ${n}`, round: 1,
  status: "ready", module: "projectile", prediction: null, hypothesis: "", actual: null, ...extra,
});

beforeAll(async () => {
  // PGlite must load first: it looks for `window` to decide if it is in a browser.
  db = await startPostgres();
  stubBrowserStorage();
}, 30_000);

describe.each<[string, () => RoomService]>([
  ["demo", () => demoRooms],
  ["supabase", () => createSupabaseRooms(fakeClient())],
])("%s rooms", (_name, create) => {
  const service = create();
  const config = defaultConfig();

  it("creates a room with a 6-digit code that students can look up", async () => {
    const code = await service.createRoom(config);
    expect(code).toMatch(/^\d{6}$/);
    expect(await service.getRoom(code)).toEqual({ config, round: 1 });
    expect(await service.getRoom("000000")).toBeNull();
    expect(await service.myRoom()).toBe(code);
  });

  it("starts a new round when the teacher sends a setup", async () => {
    const code = await service.createRoom(config);
    const mars = { ...config, params: { ...config.params, gravity: 3.72 } };
    expect(await service.sendConfig(code, mars)).toEqual({ config: mars, round: 2 });
    expect(await service.getRoom(code)).toEqual({ config: mars, round: 2 });
  });

  it("delivers setups to students and reports to the teacher", async () => {
    const code = await service.createRoom(config);
    const states: (RoomState | null)[] = [];
    let students: Student[] = [];
    const stops = [
      service.watchRoom(code, (s) => states.push(s), () => {}),
      service.watchStudents(code, (s) => (students = s), () => {}),
    ];
    try {
      await vi.waitFor(() => expect(states.at(-1)?.round).toBe(1));
      await service.saveStudent(code, report(1, { status: "done", prediction: 40, hypothesis: "Drag", actual: 50 }));
      await service.sendConfig(code, config);
      await vi.waitFor(() => {
        expect(states.at(-1)?.round).toBe(2);
        expect(students).toHaveLength(1);
      }, { timeout: 9_000, interval: 50 });
      const { lastSeen, ...rest } = students[0];
      expect(rest).toEqual(report(1, { status: "done", prediction: 40, hypothesis: "Drag", actual: 50 }));
      expect(Math.abs(Date.now() - lastSeen)).toBeLessThan(10_000);
    } finally {
      stops.forEach((stop) => stop());
    }
  }, 12_000);

  it("removes a student for good", async () => {
    const code = await service.createRoom(config);
    await service.saveStudent(code, report(1));
    await service.removeStudent(code, report(1).id);
    expect(await service.saveStudent(code, report(1))).toBe("removed");
    expect(await service.saveStudent(code, report(2))).toBe("ok");
  });

  it("tells students when the room has closed", async () => {
    const code = await service.createRoom(config);
    await service.closeRoom(code);
    expect(await service.getRoom(code)).toBeNull();
    expect(await service.myRoom()).toBeNull();
    expect(await service.saveStudent(code, report(1))).toBe("closed");
    expect(await service.sendConfig(code, config)).toBeNull();
  });
});

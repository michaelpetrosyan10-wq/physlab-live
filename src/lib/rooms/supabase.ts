/**
 * Rooms backed by Supabase. See supabase/migrations for the matching SQL.
 *
 * - The browser never touches tables. It calls database functions, and those
 *   check the room code, the teacher's host key and every field.
 * - Realtime messages carry no data. They only say "something changed", and the
 *   client then re-reads through a function. A forged message can therefore do
 *   nothing worse than trigger a re-read.
 * - Many school networks block WebSockets. If the live channel is down, clients
 *   poll every few seconds instead.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { isModuleId } from "@/lib/lab/modules";
import { hostKeyFor, loadHosting, saveHosting } from "./host-key";
import {
  cleanConfig, type LinkStatus, type RoomService, type RoomState, type SaveResult,
  type Student, type StudentStatus,
} from "./types";

const POLL_WHEN_LIVE_MS = 20_000;
const POLL_WHEN_DOWN_MS = 4_000;
/** Joins bursts of changes (30 students locking in at once) into one read. */
const DEBOUNCE_MS = 250;

interface StudentRow {
  id: string;
  nickname: string;
  round: number;
  status: StudentStatus;
  module: string;
  prediction: number | null;
  hypothesis: string;
  actual: number | null;
  idle_ms: number;
}

const toState = (row: { config: unknown; round: number }): RoomState => ({
  config: cleanConfig(row.config),
  round: row.round,
});

const toStudent = ({ idle_ms, module, ...row }: StudentRow): Student => ({
  ...row,
  module: isModuleId(module) ? module : "projectile",
  // An age, not a timestamp, so a wrong clock on either machine does not matter.
  lastSeen: Date.now() - idle_ms,
});

export function createSupabaseRooms(client: SupabaseClient): RoomService {
  async function call<T>(name: string, args: Record<string, unknown>): Promise<T> {
    const { data, error } = await client.rpc(name, args);
    if (error) throw new Error(error.message);
    return data as T;
  }

  /** Keeps `load` up to date using a live channel, with polling as the backup. */
  function watch(topic: string, load: () => Promise<void>, onLink: (link: LinkStatus) => void) {
    let stopped = false;
    let live = false;
    let loading = false;
    let again = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const schedule = (ms: number) => {
      clearTimeout(timer);
      if (!stopped) timer = setTimeout(refresh, ms);
    };

    async function refresh() {
      if (stopped) return;
      if (loading) {
        again = true;
        return;
      }
      loading = true;
      try {
        await load();
        if (!stopped) onLink(live ? "live" : "polling");
      } catch {
        if (!stopped) onLink("offline");
      }
      loading = false;
      const rush = again;
      again = false;
      schedule(rush ? DEBOUNCE_MS : live ? POLL_WHEN_LIVE_MS : POLL_WHEN_DOWN_MS);
    }

    const channel = client
      .channel(topic, { config: { private: true } })
      .on("broadcast", { event: "changed" }, () => schedule(DEBOUNCE_MS))
      .subscribe((status) => {
        live = status === "SUBSCRIBED";
        // Catch up on anything missed while connecting or reconnecting.
        schedule(live ? 0 : POLL_WHEN_DOWN_MS);
      });

    onLink("connecting");
    void refresh();
    return () => {
      stopped = true;
      clearTimeout(timer);
      void client.removeChannel(channel);
    };
  }

  const getRoom = async (code: string): Promise<RoomState | null> => {
    const row = await call<{ config: unknown; round: number } | null>("get_room", { p_code: code });
    return row && toState(row);
  };

  return {
    getRoom,

    async createRoom(config) {
      const row = await call<{ code: string; host_key: string }>("create_room", { p_config: config });
      saveHosting({ code: row.code, hostKey: row.host_key });
      return row.code;
    },

    async myRoom() {
      const hosting = loadHosting();
      if (!hosting) return null;
      try {
        if (await getRoom(hosting.code)) return hosting.code;
      } catch {
        // Offline is not the same as ended. Keep the key and let the dashboard
        // reconnect, or the teacher would lose a running room.
        return hosting.code;
      }
      saveHosting(null);
      return null;
    },

    async sendConfig(code, config) {
      const row = await call<{ config: unknown; round: number } | null>("send_config", {
        p_code: code, p_host_key: hostKeyFor(code), p_config: config,
      });
      return row && toState(row);
    },

    saveStudent: (code, r) =>
      call<SaveResult>("save_student", {
        p_code: code, p_id: r.id, p_nickname: r.nickname, p_round: r.round, p_status: r.status,
        p_module: r.module, p_prediction: r.prediction, p_hypothesis: r.hypothesis, p_actual: r.actual,
      }),

    async removeStudent(code, studentId) {
      await call("remove_student", { p_code: code, p_host_key: hostKeyFor(code), p_id: studentId });
    },

    async closeRoom(code) {
      await call("close_room", { p_code: code, p_host_key: hostKeyFor(code) });
      saveHosting(null);
    },

    watchRoom: (code, onState, onLink) =>
      watch(`physlab-room:${code}`, async () => onState(await getRoom(code)), onLink),

    watchStudents: (code, onStudents, onLink) =>
      watch(
        `physlab-host:${code}`,
        async () => {
          const rows = await call<StudentRow[]>("list_students", {
            p_code: code, p_host_key: hostKeyFor(code),
          });
          onStudents(rows.map(toStudent));
        },
        onLink,
      ),
  };
}

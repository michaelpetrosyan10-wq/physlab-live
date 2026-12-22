import type { RoomService } from "./types";

export * from "./types";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** True until Supabase keys are added. Rooms then only work inside one browser. */
export const isDemoMode = !url || !key;

let service: Promise<RoomService> | null = null;

/** Loads whichever backend is configured. Supabase is only downloaded if used. */
export function getRoomService(): Promise<RoomService> {
  service ??=
    url && key
      ? Promise.all([import("./supabase"), import("@supabase/supabase-js")]).then(([rooms, { createClient }]) =>
          // Nobody signs in, so there is no session to keep.
          rooms.createSupabaseRooms(
            createClient(url, key, {
              auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
            }),
          ),
        )
      : import("./demo").then((m) => m.demoRooms);
  // A failed download must not stick, or "try again" could never work.
  service.catch(() => (service = null));
  return service;
}

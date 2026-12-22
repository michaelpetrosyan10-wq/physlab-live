import type { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";
import { rpc, startPostgres } from "./postgres";

const ID = "00000000-0000-4000-8000-000000000001";
let db: PGlite;
let code: string;
let hostKey: string;

const save = (args: Record<string, unknown> = {}) =>
  rpc(db, "save_student", {
    p_code: code, p_id: ID, p_nickname: "Ada", p_round: 1, p_status: "ready", p_module: "projectile",
    p_prediction: null, p_hypothesis: "", p_actual: null, ...args,
  });

async function createRoom() {
  const { data } = await rpc(db, "create_room", { p_config: { module: "projectile" } });
  const { code, host_key } = data as { code: string; host_key: string };
  return { code, hostKey: host_key };
}

/** Runs a query as the table owner, then goes back to being a visitor. */
async function asOwner<T>(sql: string): Promise<T[]> {
  await db.exec("reset role");
  try {
    return (await db.query<T>(sql)).rows;
  } finally {
    await db.exec("set role anon");
  }
}

beforeAll(async () => {
  db = await startPostgres();
  ({ code, hostKey } = await createRoom());
}, 30_000);

describe("what a visitor cannot do", () => {
  it.each(["rooms", "room_students"])("read or change the %s table", async (table) => {
    await expect(db.query(`select * from public.${table}`)).rejects.toThrow(/permission denied/);
    await expect(db.query(`delete from public.${table}`)).rejects.toThrow(/permission denied/);
  });

  it("call the internal host check", async () => {
    const { error } = await rpc(db, "is_room_host", { p_code: code, p_host_key: hostKey });
    expect(error?.message).toMatch(/permission denied/);
  });

  it("send realtime messages, or listen outside PhysLab topics", async () => {
    await save({ p_status: "predicted" });
    await expect(
      db.query("insert into realtime.messages (topic, extension) values ('physlab-room:1', 'broadcast')"),
    ).rejects.toThrow(/row-level security/);
    await db.exec("set realtime.topic = 'someone-elses-topic'");
    expect((await db.query("select * from realtime.messages")).rows).toHaveLength(0);
    await db.exec(`set realtime.topic = 'physlab-host:${code}'`);
    expect((await db.query("select * from realtime.messages")).rows.length).toBeGreaterThan(0);
  });
});

describe("someone who knows the code but not the host key", () => {
  it.each([
    ["a guess", async () => "guess"],
    ["no key", async () => ""],
    ["a null key", async () => null],
    ["the key to a different room", async () => (await createRoom()).hostKey],
  ])("cannot read, change or end the room with %s", async (_name, getKey) => {
    await save();
    const wrong = { p_code: code, p_host_key: await getKey() };
    expect((await rpc(db, "list_students", wrong)).error?.message).toMatch(/Not the host/);
    expect((await rpc(db, "send_config", { ...wrong, p_config: {} })).data).toBeNull();
    await rpc(db, "remove_student", { ...wrong, p_id: ID });
    await rpc(db, "close_room", wrong);
    expect((await rpc(db, "get_room", { p_code: code })).data).toEqual({
      config: { module: "projectile" }, round: 1,
    });
    expect((await save()).data).toBe("ok");
  });
});

describe("stored data", () => {
  it("keeps only a hash of the host key", async () => {
    const [row] = await asOwner<{ text: string }>("select string_agg(rooms::text, ' ') as text from public.rooms");
    expect(row.text).toContain(code);
    expect(row.text).not.toContain(hostKey.slice(0, 36));
  });

  it("never puts student data in realtime messages", async () => {
    await save({ p_status: "predicted", p_hypothesis: "secret" });
    const rows = await asOwner<{ payload: unknown }>("select payload from realtime.messages");
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows) expect(row.payload).toEqual({});
  });

  it("sends nothing for a heartbeat that changes nothing", async () => {
    const count = async () =>
      (await asOwner<{ n: number }>("select count(*)::int as n from realtime.messages"))[0].n;
    await save({ p_status: "running" });
    const before = await count();
    await save({ p_status: "running" });
    expect(await count()).toBe(before);
    await save({ p_status: "done", p_actual: 12.5 });
    expect(await count()).toBe(before + 1);
  });

  it("rejects malformed reports", async () => {
    expect((await save({ p_nickname: "   " })).error).not.toBeNull();
    expect((await save({ p_nickname: "x".repeat(25) })).error).not.toBeNull();
    expect((await save({ p_status: "hacked" })).error).not.toBeNull();
    expect((await save({ p_hypothesis: "x".repeat(281) })).error).not.toBeNull();
    const junk = { junk: "x".repeat(300_000) };
    expect((await rpc(db, "create_room", { p_config: junk })).error).not.toBeNull();
    expect((await rpc(db, "send_config", { p_code: code, p_host_key: hostKey, p_config: junk })).error).not.toBeNull();
  });

  it("stops at 60 students but still lets existing ones update", async () => {
    for (let i = 2; i <= 60; i++) {
      const id = `00000000-0000-4000-8000-${String(i).padStart(12, "0")}`;
      expect((await save({ p_id: id })).data).toBe("ok");
    }
    expect((await save({ p_id: "00000000-0000-4000-8000-000000009999" })).data).toBe("full");
    expect((await save()).data).toBe("ok");
  });

  it("expires rooms after 12 hours and then deletes them with their students", async () => {
    await asOwner("update public.rooms set created_at = now() - interval '13 hours'");
    expect((await rpc(db, "get_room", { p_code: code })).data).toBeNull();
    expect((await save()).data).toBe("closed");
    expect((await rpc(db, "list_students", { p_code: code, p_host_key: hostKey })).error).not.toBeNull();
    await createRoom();
    expect(await asOwner("select 1 from public.room_students")).toHaveLength(0);
  });

  it("refuses new rooms once 10,000 are open", async () => {
    await asOwner(`insert into public.rooms (code, host_key_hash, config)
      select lpad(n::text, 6, '0'), '\\x00', '{}' from generate_series(0, 9999) n on conflict do nothing`);
    expect((await rpc(db, "create_room", { p_config: {} })).error?.message).toMatch(/Too many rooms/);
  });
});

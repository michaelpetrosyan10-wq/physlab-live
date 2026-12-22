/**
 * Runs the real migrations in an in-process Postgres (PGlite), with small
 * stand-ins for the parts of Supabase it relies on: the anon and authenticated
 * roles, auth.users with auth.uid(), and the realtime schema.
 */
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { PGlite } from "@electric-sql/pglite";

const MIGRATIONS = fileURLToPath(new URL("../migrations/", import.meta.url));

export async function startPostgres(): Promise<PGlite> {
  const db = await PGlite.create();
  await db.exec(`
    create role anon nologin;
    create role authenticated nologin;
    create schema auth;
    grant usage on schema auth to anon, authenticated;
    create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable
      as $$ select null::uuid $$;
    create schema realtime;
    create table realtime.messages (topic text, extension text, event text, payload jsonb, private boolean);
    alter table realtime.messages enable row level security;
    grant usage on schema realtime to anon, authenticated;
    grant select, insert on realtime.messages to anon, authenticated;
    create function realtime.topic() returns text language sql stable
      as $$ select current_setting('realtime.topic', true) $$;
    create function realtime.send(payload jsonb, event text, topic text, private boolean default true)
      returns void language sql
      as $$ insert into realtime.messages values (topic, 'broadcast', event, payload, private) $$;
    -- Supabase grants new tables to these roles by default. The migrations must undo that.
    alter default privileges in schema public grant all on tables to anon, authenticated;
  `);
  for (const file of readdirSync(MIGRATIONS).sort()) {
    await db.exec(readFileSync(MIGRATIONS + file, "utf8"));
  }
  await db.exec("set role anon");
  return db;
}

/** Calls a function the way supabase-js does: by name, with named arguments. */
export async function rpc(db: PGlite, name: string, args: Record<string, unknown>) {
  const keys = Object.keys(args);
  const list = keys.map((key, i) => `${key} => $${i + 1}`).join(", ");
  try {
    const { rows } = await db.query<{ data: unknown }>(
      `select public.${name}(${list}) as data`,
      keys.map((key) => args[key]),
    );
    return { data: rows[0].data === "" ? null : rows[0].data, error: null };
  } catch (error) {
    return { data: null, error: error as Error };
  }
}

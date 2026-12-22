-- PhysLab Live: classroom rooms.
--
--   * Teachers sign in with Supabase Auth. Only the teacher who owns a room can
--     change its setup or read what students wrote.
--   * Students never sign in. The 6-digit code lets them read the setup and
--     report their own progress, nothing else.
--
-- Clients have no table access at all. Everything goes through the functions
-- below, which run as the table owner and check their inputs.

create table public.rooms (
  code          text primary key check (code ~ '^[0-9]{6}$'),
  -- One open room per teacher, so any device they sign in on finds the same one.
  owner         uuid not null unique references auth.users (id) on delete cascade,
  config        jsonb not null check (jsonb_typeof(config) = 'object' and pg_column_size(config) < 4096),
  round         integer not null default 1,
  created_at    timestamptz not null default now()
);

create table public.room_students (
  room_code  text not null references public.rooms (code) on delete cascade,
  id         uuid not null,
  nickname   text not null check (char_length(nickname) between 1 and 24),
  round      integer not null,
  status     text not null check (status in ('ready', 'predicted', 'running', 'done')),
  module     text not null check (module in ('projectile', 'incline', 'oscillator')),
  prediction double precision,
  hypothesis text not null default '' check (char_length(hypothesis) <= 280),
  actual     double precision,
  removed    boolean not null default false,
  joined_at  timestamptz not null default now(),
  last_seen  timestamptz not null default now(),
  primary key (room_code, id)
);

create index rooms_created_at_idx on public.rooms (created_at);

alter table public.rooms enable row level security;
alter table public.room_students enable row level security;
revoke all on public.rooms, public.room_students from public, anon, authenticated;

-- Is the signed-in user the teacher of this open room?
create function public.owns_room(p_code text)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.rooms
    where code = p_code
      and owner = auth.uid()
      and created_at > now() - interval '12 hours'
  );
$$;

-- Opens a room and returns its code. Replaces the teacher's previous room.
create function public.create_room(p_config jsonb)
returns text
language plpgsql volatile security definer set search_path = ''
as $$
declare
  v_code text;
begin
  if auth.uid() is null then
    raise exception 'Sign in to create a room' using errcode = '42501';
  end if;

  -- Rooms, and the nicknames in them, are gone after 12 hours.
  delete from public.rooms
  where owner = auth.uid() or created_at < now() - interval '12 hours';

  loop
    v_code := lpad(floor(random() * 1000000)::integer::text, 6, '0');
    insert into public.rooms (code, owner, config)
    values (v_code, auth.uid(), p_config)
    on conflict (code) do nothing;
    exit when found;
  end loop;

  return v_code;
end;
$$;

-- The signed-in teacher's open room, or null.
create function public.my_room()
returns text
language sql stable security definer set search_path = ''
as $$
  select code from public.rooms
  where owner = auth.uid() and created_at > now() - interval '12 hours';
$$;

create function public.get_room(p_code text)
returns jsonb
language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object('config', config, 'round', round)
  from public.rooms
  where code = p_code and created_at > now() - interval '12 hours';
$$;

create function public.send_config(p_code text, p_config jsonb)
returns jsonb
language plpgsql volatile security definer set search_path = ''
as $$
declare
  v_round integer;
begin
  if not public.owns_room(p_code) then
    return null;
  end if;
  update public.rooms set config = p_config, round = round + 1
  where code = p_code
  returning round into v_round;

  perform realtime.send('{}'::jsonb, 'changed', 'physlab-room:' || p_code, true);
  return jsonb_build_object('config', p_config, 'round', v_round);
end;
$$;

-- Creates or updates one student's report. Also serves as their heartbeat.
create function public.save_student(
  p_code text, p_id uuid, p_nickname text, p_round integer, p_status text,
  p_module text, p_prediction double precision, p_hypothesis text, p_actual double precision
)
returns text
language plpgsql volatile security definer set search_path = ''
as $$
declare
  v_old public.room_students;
  v_new public.room_students;
begin
  -- Locking the room row makes the class size limit safe when many join at once.
  perform 1 from public.rooms
  where code = p_code and created_at > now() - interval '12 hours'
  for update;
  if not found then
    return 'closed';
  end if;

  select * into v_old from public.room_students where room_code = p_code and id = p_id;
  if v_old.removed then
    return 'removed';
  end if;
  if v_old.id is null
     and (select count(*) from public.room_students where room_code = p_code) >= 60 then
    return 'full';
  end if;

  insert into public.room_students as s
    (room_code, id, nickname, round, status, module, prediction, hypothesis, actual)
  values
    (p_code, p_id, btrim(p_nickname), p_round, p_status, p_module, p_prediction, coalesce(p_hypothesis, ''), p_actual)
  on conflict (room_code, id) do update set
    nickname = excluded.nickname, round = excluded.round, status = excluded.status,
    module = excluded.module, prediction = excluded.prediction,
    hypothesis = excluded.hypothesis, actual = excluded.actual, last_seen = now()
  returning s.* into v_new;

  -- Plain heartbeats stay quiet, so an idle class creates no realtime traffic.
  v_new.last_seen := v_old.last_seen;
  if v_new is distinct from v_old then
    perform realtime.send('{}'::jsonb, 'changed', 'physlab-host:' || p_code, true);
  end if;
  return 'ok';
end;
$$;

create function public.list_students(p_code text)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not public.owns_room(p_code) then
    raise exception 'Not the host of this room' using errcode = '42501';
  end if;
  return (
    select coalesce(jsonb_agg(jsonb_build_object(
      'id', id, 'nickname', nickname, 'round', round, 'status', status, 'module', module,
      'prediction', prediction, 'hypothesis', hypothesis, 'actual', actual,
      'idle_ms', floor(extract(epoch from now() - last_seen) * 1000)
    ) order by joined_at), '[]'::jsonb)
    from public.room_students
    where room_code = p_code and not removed
  );
end;
$$;

create function public.remove_student(p_code text, p_id uuid)
returns void
language plpgsql volatile security definer set search_path = ''
as $$
begin
  if public.owns_room(p_code) then
    -- Keep the row, so the same browser tab cannot simply rejoin.
    update public.room_students set removed = true where room_code = p_code and id = p_id;
    perform realtime.send('{}'::jsonb, 'changed', 'physlab-host:' || p_code, true);
  end if;
end;
$$;

create function public.close_room(p_code text)
returns void
language plpgsql volatile security definer set search_path = ''
as $$
begin
  if public.owns_room(p_code) then
    delete from public.rooms where code = p_code;
    perform realtime.send('{}'::jsonb, 'changed', 'physlab-room:' || p_code, true);
  end if;
end;
$$;

-- New functions are open to everyone by default, so close them all first.
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function
  public.get_room(text),
  public.save_student(text, uuid, text, integer, text, text, double precision, text, double precision)
to anon, authenticated;
grant execute on function
  public.create_room(jsonb),
  public.my_room(),
  public.send_config(text, jsonb),
  public.list_students(text),
  public.remove_student(text, uuid),
  public.close_room(text)
to authenticated;

-- Browsers may listen for "changed" messages but not send any. The messages are
-- empty, so listening to a room reveals nothing except that it is active.
create policy "PhysLab clients can listen for changes"
on realtime.messages for select to anon, authenticated
using (
  extension = 'broadcast'
  and ((select realtime.topic()) like 'physlab-room:%' or (select realtime.topic()) like 'physlab-host:%')
);

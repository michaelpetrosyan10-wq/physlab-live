-- Nobody signs in, teachers included.
--
-- Creating a room returns a random host key that only the teacher's browser
-- keeps. Every teacher function asks for it, so knowing the 6-digit code is not
-- enough to change a room or read what students wrote. Only a hash is stored.

drop function public.create_room(jsonb);
drop function public.my_room();
drop function public.send_config(text, jsonb);
drop function public.list_students(text);
drop function public.remove_student(text, uuid);
drop function public.close_room(text);
drop function public.owns_room(text);

-- Open rooms belong to accounts and have no key, so they cannot carry over.
delete from public.rooms;
alter table public.rooms drop column owner;
alter table public.rooms add column host_key_hash bytea not null;

-- Does this key open this room?
create function public.is_room_host(p_code text, p_host_key text)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.rooms
    where code = p_code
      and host_key_hash = sha256(convert_to(p_host_key, 'UTF8'))
      and created_at > now() - interval '12 hours'
  );
$$;

create function public.create_room(p_config jsonb)
returns jsonb
language plpgsql volatile security definer set search_path = ''
as $$
declare
  v_code text;
  -- Two random UUIDs: about 244 bits, far beyond guessing.
  v_key  text := gen_random_uuid()::text || gen_random_uuid()::text;
begin
  -- Rooms, and the nicknames in them, are gone after 12 hours.
  delete from public.rooms where created_at < now() - interval '12 hours';

  -- Anyone can create rooms, so stop a script from filling the database.
  if (select count(*) from public.rooms) >= 10000 then
    raise exception 'Too many rooms are open' using errcode = '53400';
  end if;

  loop
    v_code := lpad(floor(random() * 1000000)::integer::text, 6, '0');
    insert into public.rooms (code, host_key_hash, config)
    values (v_code, sha256(convert_to(v_key, 'UTF8')), p_config)
    on conflict (code) do nothing;
    exit when found;
  end loop;

  return jsonb_build_object('code', v_code, 'host_key', v_key);
end;
$$;

create function public.send_config(p_code text, p_host_key text, p_config jsonb)
returns jsonb
language plpgsql volatile security definer set search_path = ''
as $$
declare
  v_round integer;
begin
  if not public.is_room_host(p_code, p_host_key) then
    return null;
  end if;
  update public.rooms set config = p_config, round = round + 1
  where code = p_code
  returning round into v_round;

  perform realtime.send('{}'::jsonb, 'changed', 'physlab-room:' || p_code, true);
  return jsonb_build_object('config', p_config, 'round', v_round);
end;
$$;

create function public.list_students(p_code text, p_host_key text)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not public.is_room_host(p_code, p_host_key) then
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

create function public.remove_student(p_code text, p_host_key text, p_id uuid)
returns void
language plpgsql volatile security definer set search_path = ''
as $$
begin
  if public.is_room_host(p_code, p_host_key) then
    -- Keep the row, so the same browser tab cannot simply rejoin.
    update public.room_students set removed = true where room_code = p_code and id = p_id;
    perform realtime.send('{}'::jsonb, 'changed', 'physlab-host:' || p_code, true);
  end if;
end;
$$;

create function public.close_room(p_code text, p_host_key text)
returns void
language plpgsql volatile security definer set search_path = ''
as $$
begin
  if public.is_room_host(p_code, p_host_key) then
    delete from public.rooms where code = p_code;
    perform realtime.send('{}'::jsonb, 'changed', 'physlab-room:' || p_code, true);
  end if;
end;
$$;

revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function
  public.get_room(text),
  public.save_student(text, uuid, text, integer, text, text, double precision, text, double precision),
  public.create_room(jsonb),
  public.send_config(text, text, jsonb),
  public.list_students(text, text),
  public.remove_student(text, text, uuid),
  public.close_room(text, text)
to anon, authenticated;

-- Statistik Traktir per tool: 'traktir' = jendela Traktir dibuka, 'traktir_qr' = gambar QR disimpan.
-- Dihitung per browser unik (anonim). Pembayaran sendiri tetap dicek di aplikasi GoPay Merchant / GoBiz.
-- Aman dijalankan ulang.
begin;

alter table public.bgy_events drop constraint if exists bgy_events_event_check;
alter table public.bgy_events add constraint bgy_events_event_check
  check (event in ('open', 'hasil', 'pro', 'install', 'share', 'traktir', 'traktir_qr'));

create or replace function public.bgy_track(p_tool text, p_event text, p_vid uuid)
returns void
language plpgsql security definer set search_path = pg_catalog, public
as $$
declare
  v_tool text := lower(trim(coalesce(p_tool, '')));
  v_day date := (now() at time zone 'Asia/Jakarta')::date;
begin
  if v_tool !~ '^[a-z0-9-]{1,40}$' or p_event not in ('open', 'hasil', 'pro', 'install', 'share', 'traktir', 'traktir_qr') or p_vid is null then
    return;
  end if;
  if (select count(*) from public.bgy_events where vid = p_vid and day = v_day) >= 300 then
    return;
  end if;
  insert into public.bgy_events (day, tool, event, vid) values (v_day, v_tool, p_event, p_vid);
end;
$$;
revoke all on function public.bgy_track(text, text, uuid) from public;
grant execute on function public.bgy_track(text, text, uuid) to anon, authenticated;

create or replace function public.bgy_usage_stats(p_days int default 30)
returns jsonb
language plpgsql stable security definer set search_path = pg_catalog, public
as $$
declare
  v_days int := greatest(1, least(coalesce(p_days, 30), 365));
  v_today date := (now() at time zone 'Asia/Jakarta')::date;
  v_from date := v_today - (v_days - 1);
begin
  if not public.bgy_is_admin() then
    raise exception 'not admin';
  end if;
  return jsonb_build_object(
    'today', (select count(distinct vid) from public.bgy_events where day = v_today),
    'last7', (select count(distinct vid) from public.bgy_events where day > v_today - 7),
    'last30', (select count(distinct vid) from public.bgy_events where day > v_today - 30),
    'period', (select count(distinct vid) from public.bgy_events where day >= v_from),
    'daily', coalesce((
      select jsonb_agg(jsonb_build_object('day', d::date, 'guru', coalesce(x.guru, 0), 'hasil', coalesce(x.hasil, 0)) order by d)
      from generate_series(v_from, v_today, interval '1 day') d
      left join (
        select day, count(distinct vid) as guru, count(*) filter (where event = 'hasil') as hasil
        from public.bgy_events where day >= v_from group by day
      ) x on x.day = d::date
    ), '[]'::jsonb),
    'tools', coalesce((
      select jsonb_agg(t order by t.guru desc)
      from (
        select tool,
          count(distinct vid) as guru,
          count(*) filter (where event = 'open') as buka,
          count(*) filter (where event = 'hasil') as hasil,
          count(*) filter (where event = 'pro') as pro,
          count(*) filter (where event = 'install') as install,
          count(*) filter (where event = 'share') as share,
          count(distinct vid) filter (where event = 'traktir') as traktir,
          count(distinct vid) filter (where event = 'traktir_qr') as traktir_qr
        from public.bgy_events where day >= v_from group by tool
      ) t
    ), '[]'::jsonb)
  );
end;
$$;
revoke all on function public.bgy_usage_stats(int) from public;
grant execute on function public.bgy_usage_stats(int) to authenticated;

commit;

-- ═══ Rollback (manual) ═══
-- delete from public.bgy_events where event in ('traktir', 'traktir_qr');
-- alter table public.bgy_events drop constraint if exists bgy_events_event_check;
-- alter table public.bgy_events add constraint bgy_events_event_check check (event in ('open', 'hasil', 'pro', 'install', 'share'));
-- jalankan ulang bgy_track dan bgy_usage_stats dari 20260929_usage_tracker.sql.

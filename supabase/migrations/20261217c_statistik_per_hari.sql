-- Statistik per tool untuk satu hari (dipakai saat batang grafik admin diklik).
create or replace function public.bgy_usage_day(p_day date)
returns jsonb language plpgsql stable security definer set search_path to 'pg_catalog','public' as $$
begin
  if not public.bgy_is_admin() then raise exception 'not admin'; end if;
  return jsonb_build_object(
    'day', p_day,
    'guru', (select count(distinct vid) from public.bgy_events where day = p_day),
    'tools', coalesce((select jsonb_agg(t order by t.guru desc) from (
      select tool, count(distinct vid) as guru,
        count(*) filter (where event='open') as buka, count(*) filter (where event='hasil') as hasil,
        count(*) filter (where event='pro') as pro, count(*) filter (where event='install') as install,
        count(*) filter (where event='share') as share,
        count(distinct vid) filter (where event='traktir') as traktir,
        count(distinct vid) filter (where event='traktir_qr') as traktir_qr
      from public.bgy_events where day = p_day group by tool) t), '[]'::jsonb));
end; $$;
revoke all on function public.bgy_usage_day(date) from public;
grant execute on function public.bgy_usage_day(date) to authenticated;
-- ROLLBACK:
-- drop function if exists public.bgy_usage_day(date);

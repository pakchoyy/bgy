-- Hitungan klik link bio per hari (WIB). Total di bgy_bio_links.clicks tetap jalan.
create table if not exists public.bgy_bio_klik_harian (
  link_id bigint not null references public.bgy_bio_links(id) on delete cascade,
  day date not null,
  n integer not null default 0,
  primary key (link_id, day)
);
alter table public.bgy_bio_klik_harian enable row level security;
revoke all on public.bgy_bio_klik_harian from anon, authenticated;
grant select on public.bgy_bio_klik_harian to authenticated;
drop policy if exists bio_klik_admin_read on public.bgy_bio_klik_harian;
create policy bio_klik_admin_read on public.bgy_bio_klik_harian for select to authenticated using (public.bgy_is_admin());

create or replace function public.bgy_bio_click(p_id bigint)
returns void language sql security definer set search_path to 'pg_catalog', 'public' as $$
  with u as (
    update public.bgy_bio_links set clicks = clicks + 1 where id = p_id and active returning id
  )
  insert into public.bgy_bio_klik_harian (link_id, day, n)
  select id, (now() at time zone 'Asia/Jakarta')::date, 1 from u
  on conflict (link_id, day) do update set n = bgy_bio_klik_harian.n + 1;
$$;
-- ROLLBACK:
-- create or replace function public.bgy_bio_click(p_id bigint) returns void language sql security definer
--   set search_path to 'pg_catalog','public' as $$ update public.bgy_bio_links set clicks = clicks + 1 where id = p_id and active; $$;
-- drop table if exists public.bgy_bio_klik_harian;

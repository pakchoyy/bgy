-- Pro manual dari /admin: cari email, beri/perpanjang/cabut Pro, catat transaksi manual.
-- Semua fungsi hanya untuk admin (bgy_is_admin()).

create table if not exists public.bgy_manual_tx (
  id bigserial primary key,
  email text not null,
  access text not null,
  aksi text not null,              -- beri | cabut
  paket text,                      -- plus | pro | annual | lifetime
  bulan int,
  nominal int,
  metode text,
  catatan text,
  active_until timestamptz,
  admin_email text,
  created_at timestamptz not null default now()
);
alter table public.bgy_manual_tx enable row level security;
revoke all on public.bgy_manual_tx from anon, authenticated;

-- Cari pelanggan (semua tool) berdasarkan potongan email.
create or replace function public.bgy_admin_find_user(p_q text)
returns table(email text, access text, is_pro boolean, plan_type text, tier text,
              active_until timestamptz, purchased_at timestamptz, code text, status text)
language plpgsql stable security definer set search_path = pg_catalog, public as $$
declare v_q text := lower(trim(coalesce(p_q, '')));
begin
  if not public.bgy_is_admin() then raise exception 'not admin'; end if;
  if length(v_q) < 3 then return; end if;
  return query
  select u.email, u.access, u.is_pro, u.plan_type, u.tier, u.active_until, u.purchased_at, u.code,
    case when not u.is_pro then 'gratis'
         when u.active_until is not null and u.active_until < now() then 'kedaluwarsa'
         else 'aktif' end
  from public.users u
  where lower(u.email) like '%' || replace(replace(v_q, '%', ''), '_', '\_') || '%'
  order by lower(u.email), u.access
  limit 50;
end $$;

-- Beri atau perpanjang Pro. p_paket: plus | pro (soal, modul_ajar) | annual | lifetime. p_bulan diabaikan untuk lifetime.
create or replace function public.bgy_admin_grant_pro(p_email text, p_access text, p_paket text, p_bulan int,
  p_nominal int default null, p_metode text default null, p_catatan text default null)
returns table(code text, active_until timestamptz)
language plpgsql security definer set search_path = pg_catalog, public as $$
declare
  v_email text := lower(trim(coalesce(p_email, '')));
  v_access text := lower(trim(coalesce(p_access, '')));
  v_paket text := lower(trim(coalesce(p_paket, '')));
  v_bulan int := least(greatest(coalesce(p_bulan, 12), 1), 60);
  v_plan text; v_tier text; v_until timestamptz; v_code text; v_row record;
begin
  if not public.bgy_is_admin() then raise exception 'not admin'; end if;
  if v_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then raise exception 'email tidak valid'; end if;
  if v_access not in ('soal', 'modul_ajar', 'kokurikuler', 'lkpd') then raise exception 'tool tidak dikenal'; end if;
  if v_paket in ('plus', 'pro') then
    if v_access not in ('soal', 'modul_ajar') then raise exception 'paket plus/pro hanya untuk soal dan modul ajar'; end if;
    v_plan := 'paket'; v_tier := v_paket;
  elsif v_paket = 'annual' then v_plan := 'annual'; v_tier := null;
  elsif v_paket = 'lifetime' then v_plan := 'lifetime'; v_tier := null;
  else raise exception 'paket tidak dikenal'; end if;

  select u.code, u.active_until, u.is_pro into v_row from public.users u
  where lower(u.email) = v_email and u.access = v_access limit 1 for update;

  v_code := coalesce(case when found then v_row.code end, 'BGY-' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 5)));
  v_until := case when v_plan = 'lifetime' then null
                  else greatest(coalesce(case when found and v_row.is_pro then v_row.active_until end, now()), now()) + make_interval(months => v_bulan) end;

  if found then
    update public.users u set is_pro = true, plan_type = v_plan, tier = v_tier, active_until = v_until,
      purchased_at = now(), code = v_code, paket_calls = case when v_plan = 'paket' then 0 else u.paket_calls end
    where lower(u.email) = v_email and u.access = v_access;
  else
    insert into public.users (email, code, access, is_pro, plan_type, tier, active_until, purchased_at)
    values (v_email, v_code, v_access, true, v_plan, v_tier, v_until, now());
  end if;

  insert into public.bgy_manual_tx (email, access, aksi, paket, bulan, nominal, metode, catatan, active_until, admin_email)
  values (v_email, v_access, 'beri', v_paket, case when v_plan = 'lifetime' then null else v_bulan end,
          p_nominal, left(p_metode, 40), left(p_catatan, 300), v_until, auth.jwt() ->> 'email');

  return query select v_code, v_until;
end $$;

-- Cabut Pro (mis. salah input / refund).
create or replace function public.bgy_admin_revoke_pro(p_email text, p_access text, p_catatan text default null)
returns boolean
language plpgsql security definer set search_path = pg_catalog, public as $$
declare v_email text := lower(trim(coalesce(p_email, ''))); v_access text := lower(trim(coalesce(p_access, '')));
begin
  if not public.bgy_is_admin() then raise exception 'not admin'; end if;
  update public.users u set is_pro = false where lower(u.email) = v_email and u.access = v_access;
  if not found then return false; end if;
  insert into public.bgy_manual_tx (email, access, aksi, catatan, admin_email)
  values (v_email, v_access, 'cabut', left(p_catatan, 300), auth.jwt() ->> 'email');
  return true;
end $$;

-- Riwayat transaksi manual.
create or replace function public.bgy_admin_manual_tx(p_limit int default 100)
returns setof public.bgy_manual_tx
language plpgsql stable security definer set search_path = pg_catalog, public as $$
begin
  if not public.bgy_is_admin() then raise exception 'not admin'; end if;
  return query select * from public.bgy_manual_tx order by created_at desc limit least(greatest(coalesce(p_limit, 100), 1), 500);
end $$;

revoke all on function public.bgy_admin_find_user(text) from public;
revoke all on function public.bgy_admin_grant_pro(text, text, text, int, int, text, text) from public;
revoke all on function public.bgy_admin_revoke_pro(text, text, text) from public;
revoke all on function public.bgy_admin_manual_tx(int) from public;
grant execute on function public.bgy_admin_find_user(text) to authenticated;
grant execute on function public.bgy_admin_grant_pro(text, text, text, int, int, text, text) to authenticated;
grant execute on function public.bgy_admin_revoke_pro(text, text, text) to authenticated;
grant execute on function public.bgy_admin_manual_tx(int) to authenticated;

-- ROLLBACK
-- drop function if exists public.bgy_admin_manual_tx(int);
-- drop function if exists public.bgy_admin_revoke_pro(text, text, text);
-- drop function if exists public.bgy_admin_grant_pro(text, text, text, int, int, text, text);
-- drop function if exists public.bgy_admin_find_user(text);
-- drop table if exists public.bgy_manual_tx;

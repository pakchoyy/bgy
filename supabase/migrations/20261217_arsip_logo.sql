-- Arsip logo admin: bucket publik 'logo' khusus gambar, hanya admin yang boleh unggah/ubah/hapus.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('logo', 'logo', true, 5242880, array['image/png','image/jpeg','image/webp','image/svg+xml'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create policy logo_admin_insert on storage.objects for insert to authenticated with check (bucket_id = 'logo' and bgy_is_admin());
create policy logo_admin_update on storage.objects for update to authenticated using (bucket_id = 'logo' and bgy_is_admin()) with check (bucket_id = 'logo' and bgy_is_admin());
create policy logo_admin_delete on storage.objects for delete to authenticated using (bucket_id = 'logo' and bgy_is_admin());

-- ROLLBACK (jalankan bila perlu membatalkan; hapus isi bucket dulu lewat dashboard):
-- drop policy if exists logo_admin_insert on storage.objects;
-- drop policy if exists logo_admin_update on storage.objects;
-- drop policy if exists logo_admin_delete on storage.objects;
-- delete from storage.buckets where id = 'logo';

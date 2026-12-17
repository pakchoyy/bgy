-- Galeri prompt: bucket publik 'prompt' untuk contoh gambar, hanya admin yang boleh unggah/ubah/hapus.
-- Data prompt disimpan di bgy_settings key 'prompt_galeri' (sudah bisa dibaca publik, ditulis admin).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('prompt', 'prompt', true, 5242880, array['image/png','image/jpeg','image/webp'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
create policy prompt_admin_insert on storage.objects for insert to authenticated with check (bucket_id = 'prompt' and bgy_is_admin());
create policy prompt_admin_update on storage.objects for update to authenticated using (bucket_id = 'prompt' and bgy_is_admin()) with check (bucket_id = 'prompt' and bgy_is_admin());
create policy prompt_admin_delete on storage.objects for delete to authenticated using (bucket_id = 'prompt' and bgy_is_admin());
-- ROLLBACK:
-- drop policy if exists prompt_admin_insert on storage.objects;
-- drop policy if exists prompt_admin_update on storage.objects;
-- drop policy if exists prompt_admin_delete on storage.objects;
-- delete from storage.buckets where id = 'prompt';

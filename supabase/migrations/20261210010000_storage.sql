-- 20261210010000_storage.sql
-- Bucket público de imágenes. La escritura queda reservada a admins.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'barberia-images',
  'barberia-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "barberia_images_public_read" on storage.objects;
create policy "barberia_images_public_read"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'barberia-images');

drop policy if exists "barberia_images_admin_insert" on storage.objects;
create policy "barberia_images_admin_insert"
on storage.objects for insert
to authenticated
with check (bucket_id = 'barberia-images' and public.is_admin());

drop policy if exists "barberia_images_admin_update" on storage.objects;
create policy "barberia_images_admin_update"
on storage.objects for update
to authenticated
using (bucket_id = 'barberia-images' and public.is_admin())
with check (bucket_id = 'barberia-images' and public.is_admin());

drop policy if exists "barberia_images_admin_delete" on storage.objects;
create policy "barberia_images_admin_delete"
on storage.objects for delete
to authenticated
using (bucket_id = 'barberia-images' and public.is_admin());

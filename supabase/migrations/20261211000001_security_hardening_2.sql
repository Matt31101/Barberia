-- Segunda pasada de endurecimiento (linter de Supabase, 2026-12-11).

-- EXECUTE viene concedido a PUBLIC por defecto: hay que revocarlo ahí.
revoke execute on function public.handle_new_user() from public;

-- Consolidar las policies de profiles en una sola de lectura y tres de
-- escritura admin: mismo comportamiento, una sola policy por SELECT.
drop policy if exists "profiles_read_own" on public.profiles;
drop policy if exists "profiles_admin_all" on public.profiles;
create policy "profiles_read"
on public.profiles for select
to authenticated
using (id = (select auth.uid()) or public.is_admin());
create policy "profiles_admin_insert"
on public.profiles for insert
to authenticated
with check (public.is_admin());
create policy "profiles_admin_update"
on public.profiles for update
to authenticated
using (public.is_admin())
with check (public.is_admin());
create policy "profiles_admin_delete"
on public.profiles for delete
to authenticated
using (public.is_admin());

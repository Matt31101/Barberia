-- Endurecimiento final del esquema (linter de Supabase, 2026-12-11).

-- 1. El trigger handle_new_user corre con SECURITY DEFINER para crear el
--    profile, pero nadie debe poder llamarlo por RPC.
revoke execute on function public.handle_new_user() from anon, authenticated;

-- 2. Índices para las FK de bookings (aviso de rendimiento del linter).
create index if not exists bookings_service_id_idx on public.bookings (service_id);
create index if not exists bookings_barber_id_idx on public.bookings (barber_id);

-- 3. La lectura pública del catálogo es solo para anon; authenticated la lee
--    por la policy de admin (is_admin). Evita evaluar dos policies por SELECT.
drop policy if exists "services_public_read" on public.services;
create policy "services_public_read"
on public.services for select
to anon
using (active = true);

drop policy if exists "barbers_public_read" on public.barbers;
create policy "barbers_public_read"
on public.barbers for select
to anon
using (active = true);

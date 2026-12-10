-- 20261210000000_initial_schema.sql
-- Esquema base de MANCEBO Barbería. Ver docs/SUPABASE.md.
-- Idempotente en lo posible: se puede volver a ejecutar sin duplicar objetos.

create extension if not exists "pgcrypto";

-- Rol admin a partir del JWT (app_metadata no es editable por el usuario).
create or replace function public.is_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  role text not null default 'staff' check (role in ('admin', 'staff')),
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 80),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  description text not null default '' check (char_length(description) <= 500),
  duration_min integer not null check (duration_min between 15 and 240),
  price_uyu integer not null check (price_uyu between 0 and 100000),
  category text not null check (category in ('corte', 'barba', 'combo', 'nino')),
  active boolean not null default true,
  featured boolean not null default false,
  image_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.barbers (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 80),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  bio text not null default '' check (char_length(bio) <= 600),
  specialty text not null default '' check (char_length(specialty) <= 120),
  photo_url text,
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  service_id uuid references public.services (id) on delete set null,
  barber_id uuid references public.barbers (id) on delete set null,
  customer_name text not null check (char_length(btrim(customer_name)) between 2 and 120),
  phone text not null check (
    char_length(phone) between 6 and 25
    and phone ~ '^[+0-9 ()-]+$'
  ),
  email text check (
    email is null
    or (char_length(email) between 5 and 160 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')
  ),
  preferred_at timestamptz not null,
  message text check (message is null or char_length(message) <= 600),
  status text not null default 'nueva' check (status in ('nueva', 'contactada', 'cerrada')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(btrim(customer_name)) between 2 and 120),
  phone text not null check (
    char_length(phone) between 6 and 25
    and phone ~ '^[+0-9 ()-]+$'
  ),
  email text check (
    email is null
    or (char_length(email) between 5 and 160 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')
  ),
  message text not null check (char_length(btrim(message)) between 5 and 1000),
  status text not null default 'nueva' check (status in ('nueva', 'contactada', 'cerrada')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists services_active_idx on public.services (active, sort_order);
create index if not exists barbers_active_idx on public.barbers (active, sort_order);
create index if not exists bookings_created_idx on public.bookings (created_at desc);
create index if not exists bookings_status_idx on public.bookings (status, created_at desc);
create index if not exists inquiries_status_idx on public.inquiries (status, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists services_set_updated_at on public.services;
create trigger services_set_updated_at
before update on public.services
for each row execute function public.set_updated_at();

drop trigger if exists barbers_set_updated_at on public.barbers;
create trigger barbers_set_updated_at
before update on public.barbers
for each row execute function public.set_updated_at();

drop trigger if exists bookings_set_updated_at on public.bookings;
create trigger bookings_set_updated_at
before update on public.bookings
for each row execute function public.set_updated_at();

drop trigger if exists inquiries_set_updated_at on public.inquiries;
create trigger inquiries_set_updated_at
before update on public.inquiries
for each row execute function public.set_updated_at();

-- Perfil espejo al crear un usuario.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    case when new.raw_app_meta_data ->> 'role' = 'admin' then 'admin' else 'staff' end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- RLS
alter table public.profiles enable row level security;
alter table public.services enable row level security;
alter table public.barbers enable row level security;
alter table public.bookings enable row level security;
alter table public.inquiries enable row level security;

-- Grants mínimos
revoke all on public.profiles from anon, authenticated;
revoke all on public.services from anon, authenticated;
revoke all on public.barbers from anon, authenticated;
revoke all on public.bookings from anon, authenticated;
revoke all on public.inquiries from anon, authenticated;

grant select on public.services to anon, authenticated;
grant select on public.barbers to anon, authenticated;
grant insert on public.bookings to anon, authenticated;
grant insert on public.inquiries to anon, authenticated;
grant select, insert, update, delete on public.services to authenticated;
grant select, insert, update, delete on public.barbers to authenticated;
grant select, update, delete on public.bookings to authenticated;
grant select, update, delete on public.inquiries to authenticated;
grant select on public.profiles to authenticated;

-- Catálogo: lectura pública solo de activos; admin todo.
drop policy if exists "services_public_read" on public.services;
create policy "services_public_read"
on public.services for select
to anon, authenticated
using (active = true);

drop policy if exists "services_admin_all" on public.services;
create policy "services_admin_all"
on public.services for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "barbers_public_read" on public.barbers;
create policy "barbers_public_read"
on public.barbers for select
to anon, authenticated
using (active = true);

drop policy if exists "barbers_admin_all" on public.barbers;
create policy "barbers_admin_all"
on public.barbers for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Reservas: inserción pública validada, lectura solo admin.
drop policy if exists "bookings_public_insert" on public.bookings;
create policy "bookings_public_insert"
on public.bookings for insert
to anon, authenticated
with check (
  status = 'nueva'
  and char_length(btrim(customer_name)) between 2 and 120
  and char_length(phone) between 6 and 25
  and phone ~ '^[+0-9 ()-]+$'
  and (message is null or char_length(message) <= 600)
  and preferred_at > now()
  and preferred_at < now() + interval '120 days'
);

drop policy if exists "bookings_admin_select" on public.bookings;
create policy "bookings_admin_select"
on public.bookings for select
to authenticated
using (public.is_admin());

drop policy if exists "bookings_admin_update" on public.bookings;
create policy "bookings_admin_update"
on public.bookings for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "bookings_admin_delete" on public.bookings;
create policy "bookings_admin_delete"
on public.bookings for delete
to authenticated
using (public.is_admin());

-- Consultas: misma lógica que reservas.
drop policy if exists "inquiries_public_insert" on public.inquiries;
create policy "inquiries_public_insert"
on public.inquiries for insert
to anon, authenticated
with check (
  status = 'nueva'
  and char_length(btrim(customer_name)) between 2 and 120
  and char_length(phone) between 6 and 25
  and phone ~ '^[+0-9 ()-]+$'
  and char_length(btrim(message)) between 5 and 1000
);

drop policy if exists "inquiries_admin_select" on public.inquiries;
create policy "inquiries_admin_select"
on public.inquiries for select
to authenticated
using (public.is_admin());

drop policy if exists "inquiries_admin_update" on public.inquiries;
create policy "inquiries_admin_update"
on public.inquiries for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "inquiries_admin_delete" on public.inquiries;
create policy "inquiries_admin_delete"
on public.inquiries for delete
to authenticated
using (public.is_admin());

-- Perfiles: cada usuario ve el suyo; admin ve todos.
drop policy if exists "profiles_read_own" on public.profiles;
create policy "profiles_read_own"
on public.profiles for select
to authenticated
using (id = (select auth.uid()) or public.is_admin());

drop policy if exists "profiles_admin_all" on public.profiles;
create policy "profiles_admin_all"
on public.profiles for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

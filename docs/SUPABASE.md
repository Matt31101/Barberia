# Supabase: setup, esquema, RLS y storage

Guía operativa del backend. Los archivos de `supabase/migrations/` son la fuente de verdad; este documento explica el porqué y cómo verificar.

## 0. Proyecto actual

| Dato | Valor |
| --- | --- |
| Nombre | `mancebo-barberia` |
| Ref | `cyyogzoioghhqpgsbywd` |
| Región | `sa-east-1` (São Paulo) |
| URL | `https://cyyogzoioghhqpgsbywd.supabase.co` |

Migraciones aplicadas: `initial_schema` y `storage_bucket`, más el seed del catálogo. Las credenciales viven en `.env.local` (ignorado por Git). El proyecto inmobiliario anterior no se tocó (D-16).

## 1. Crear el proyecto

1. Crear un proyecto nuevo en <https://supabase.com/dashboard> (región `sa-east-1` para Uruguay).
2. Copiar de **Project Settings → API**:
   - `Project URL` → `VITE_SUPABASE_URL`
   - `anon public key` → `VITE_SUPABASE_ANON_KEY`
3. Crear `.env.local` a partir de `.env.example`. Nunca commitear ese archivo.
4. Ejecutar las migraciones, en orden, con el SQL Editor del dashboard o con la CLI:

```bash
supabase link --project-ref <ref>
supabase db push
```

También se pueden pegar los archivos completos en el SQL Editor:

1. `supabase/migrations/20261210000000_initial_schema.sql`
2. `supabase/migrations/20261210010000_storage.sql`
3. `supabase/migrations/20261211000000_security_hardening.sql` (revoca el RPC del trigger, índices de FK en `bookings`, lectura del catálogo solo para `anon`)
4. `supabase/migrations/20261211000001_security_hardening_2.sql` (revoca `EXECUTE` a `PUBLIC` en `handle_new_user`, consolidación de policies de `profiles`)
5. `supabase/seed.sql` (catálogo inicial, idempotente)

> La `service_role` no se usa en el frontend ni en scripts del repo. Solo existe en el dashboard.

### Endurecimiento y linter (2026-12-11)

Después de las migraciones iniciales, el linter de Supabase marcó tres avisos y se corrigieron en `security_hardening` y `security_hardening_2`:

- `handle_new_user()` (trigger de `on_auth_user_created`) necesita `SECURITY DEFINER` para crear el perfil, pero no debía poder llamarse por RPC: se revocó `EXECUTE` a `anon`, `authenticated` **y `public`** (Postgres lo concede a `PUBLIC` por defecto).
- Índices para las FK `bookings.service_id` y `bookings.barber_id`.
- Lectura pública de `services` y `barbers` solo para `anon` (los autenticados la leen por la policy de admin); policies de `profiles` consolidadas en una de lectura y tres de escritura admin.

Estado del linter tras el endurecimiento: el único aviso de seguridad restante es **Leaked Password Protection** (desactivada). Se activa en *Authentication → Settings → Leaked password protection* desde el dashboard; no se puede cambiar por SQL. Los avisos de índices "sin uso" son normales con las tablas de solicitudes vacías.

## 2. Esquema inicial

```sql
-- 20261210000000_initial_schema.sql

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
```

## 3. Storage

```sql
-- 20261210010000_storage.sql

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
```

Rutas usadas por la app: `services/<uuid>-<slug>.<ext>` y `barbers/<uuid>-<slug>.<ext>`.

## 4. Seed

`supabase/seed.sql` inserta 6 servicios y 3 barberos con `on conflict (slug) do update`, por lo que se puede correr más de una vez. Los precios están en UYU y coinciden con `src/data/fallbackContent.js`.

## 5. Crear el usuario admin

1. **Authentication → Users → Add user**: email y contraseña, "Auto Confirm User" activado.
2. Ejecutar en el SQL Editor (reemplazar el email):

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'admin@mancebo.com';

insert into public.profiles (id, full_name, role)
select id, 'Admin Mancebo', 'admin' from auth.users where email = 'admin@mancebo.com'
on conflict (id) do update set role = 'admin';
```

3. Cerrar sesión y volver a entrar en `/admin/login`: el JWT nuevo incluye `app_metadata.role = "admin"`.
4. Verificar:

```sql
select id, email from auth.users where email = 'admin@mancebo.com';
select raw_app_meta_data from auth.users where email = 'admin@mancebo.com';
select * from public.profiles;
```

> Cambiar el rol exige volver a iniciar sesión para refrescar el JWT.

## 6. Verificación

### SQL

```sql
-- RLS activa en todas las tablas
select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
order by tablename;

-- Políticas esperadas por tabla
select tablename, policyname, cmd, roles
from pg_policies
where schemaname = 'public'
order by tablename, policyname;

-- Bucket
select id, public, file_size_limit, allowed_mime_types
from storage.buckets
where id = 'barberia-images';
```

### REST con anon key

```bash
URL="https://<ref>.supabase.co"
ANON="<anon-key>"

# Debe devolver 200 con los servicios activos
curl -s -o /dev/null -w "%{http_code}\n" \
  "$URL/rest/v1/services?select=id,name&limit=1" \
  -H "apikey: $ANON"

# Debe devolver 401/403: anon no puede leer reservas
curl -s -o /dev/null -w "%{http_code}\n" \
  "$URL/rest/v1/bookings?select=id&limit=1" \
  -H "apikey: $ANON"

# Debe devolver 401/403: anon no puede escribir catálogo
curl -s -o /dev/null -w "%{http_code}\n" -X POST \
  "$URL/rest/v1/services" \
  -H "apikey: $ANON" -H "Content-Type: application/json" \
  -d '{"name":"Hack","slug":"hack","duration_min":30,"price_uyu":1,"category":"corte"}'

# Debe devolver 201 y no devolver representación (sin SELECT)
curl -s -o /dev/null -w "%{http_code}\n" -X POST \
  "$URL/rest/v1/bookings" \
  -H "apikey: $ANON" -H "Content-Type: application/json" \
  -H "Prefer: return=minimal" \
  -d '{"service_id":null,"customer_name":"Prueba RLS","phone":"099 123 456","preferred_at":"2030-01-02T14:00:00Z","status":"nueva"}'
```

Los scripts del repo automatizan esto:

```bash
npm run check:supabase   # conectividad + lectura pública
npm run check:database   # columnas y catálogo
npm run check:security   # RLS: anon no lee reservas, no escribe catálogo e inserta una reserva
```

Sin `.env.local`, los scripts informan `SKIP` y salen con código 0. Con entorno configurado, cualquier fallo sale con código 1.

`check:security` prueba además el insert público de una reserva y la borra al terminar. Para eso necesita un admin y lee `SUPABASE_ADMIN_EMAIL` y `SUPABASE_ADMIN_PASSWORD` de `.env.local` (nunca del código). Sin esas dos variables, ese caso se informa como `SKIP` y la reserva no se inserta, así que no quedan filas de prueba.

> El ejemplo `curl` de arriba sí inserta una fila real. Borrala desde el panel o con SQL si lo usás para probar.

## 7. Problemas frecuentes

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| Admin entra pero no ve datos | JWT sin `app_metadata.role` | Actualizar el rol y volver a iniciar sesión |
| `permission denied for table bookings` al leer | RLS y grants funcionando | Es lo esperado para anon; revisar sesión admin |
| `new row violates row-level security policy` al reservar | Fecha pasada, estado distinto de `nueva` o teléfono inválido | Revisar payload y reloj del cliente |
| Imagen no sube | MIME o tamaño fuera de límite | Usar JPEG/PNG/WebP/AVIF ≤ 5 MB |
| `relation "public.services" does not exist` | Migración no ejecutada | Correr `20261210000000_initial_schema.sql` |

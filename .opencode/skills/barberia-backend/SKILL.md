---
name: barberia-backend
description: Modelo de datos, RLS, storage y auth de Supabase en MANCEBO Barbería; usar al crear tablas, políticas, migraciones o consultas.
---

# Backend — Supabase

## Esquema

Fuente de verdad: `supabase/migrations/20261210000000_initial_schema.sql` y `20261210010000_storage.sql`. Resumen:

- `services`: `name`, `slug` unique, `description`, `duration_min` (15–240), `price_uyu` (0–100000), `category` (`corte|barba|combo|nino`), `active`, `featured`, `image_url`, `sort_order`, timestamps.
- `barbers`: `name`, `slug` unique, `bio`, `specialty`, `photo_url`, `active`, `sort_order`, timestamps.
- `bookings`: `service_id` y `barber_id` con `on delete set null`, `customer_name`, `phone`, `email` opcional, `preferred_at timestamptz`, `message`, `status` (`nueva|contactada|cerrada`), timestamps.
- `inquiries`: `customer_name`, `phone`, `email` opcional, `message`, `status`, timestamps.
- `profiles`: `id` = `auth.users.id`, `full_name`, `role` (`admin|staff`, informativo), `created_at`.

`booking_date`/`booking_time` no existen: la preferencia es un único `preferred_at`. No hay agenda ni unicidad de horario (D-02).

## is_admin

```sql
create or replace function public.is_admin()
returns boolean language sql stable security invoker
set search_path = '' as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;
```

El rol vive en `app_metadata`, que el usuario no puede editar. `profiles.role` no participa de RLS. Cambiar el rol exige volver a iniciar sesión para refrescar el JWT.

## Grants y RLS

RLS activa en las cinco tablas, con grants explícitos: `revoke all` a `anon` y `authenticated`, luego `select` de catálogo e `insert` de solicitudes para anon.

| Tabla | anon / authenticated | admin |
|---|---|---|
| services | `select` solo `active = true` | todo |
| barbers | `select` solo `active = true` | todo |
| bookings | `insert` únicamente | `select`, `update`, `delete` |
| inquiries | `insert` únicamente | `select`, `update`, `delete` |
| profiles | `select` propio (`id = auth.uid()`) | todo |

```sql
create policy "bookings_public_insert"
on public.bookings for insert to anon, authenticated
with check (
  status = 'nueva'
  and preferred_at > now()
  and preferred_at < now() + interval '120 days'
  and phone ~ '^[+0-9 ()-]+$'
);
```

- El insert público fuerza `status = 'nueva'` y una fecha futura dentro de 120 días.
- anon nunca lee `bookings` ni `inquiries`: expondría teléfonos de clientes.
- Las policies de escritura del catálogo usan `public.is_admin()` en `using` y `with check`.
- Toda tabla o policy nueva se refleja en `docs/SUPABASE.md` y en `scripts/check-security.mjs`.

## Storage

Bucket `barberia-images`, público para lectura, 5 MB, MIME `image/jpeg|png|webp|avif`.

- `select` para anon y authenticated; `insert/update/delete` solo con `public.is_admin()`.
- Rutas `services/<uuid>-<slug>.<ext>` y `barbers/<uuid>-<slug>.<ext>`; en la tabla se guarda la URL pública (`image_url`, `photo_url`).
- Reemplazar una foto es subir un archivo nuevo y actualizar la URL; no reescribir el mismo path.

## Auth admin

- Login con `supabase.auth.signInWithPassword` en `/admin/login`.
- `AuthProvider` escucha `onAuthStateChange` y expone `session`, `user`, `isAdmin`, `loading`.
- `isAdmin` = `user.app_metadata.role === 'admin'`; es UX, la frontera real es RLS.
- Logout con `signOut` y redirección a `/admin/login`. Sin registro público: los admins se crean desde el Dashboard.

## Consultas desde el cliente

- Solo `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`; el JWT de sesión lo maneja el SDK.
- Columnas explícitas, filtros y orden en la base (`.eq`, `.order`, `.limit`), no en JavaScript.
- `src/lib/*Api.js` devuelve `{ data, error }`; la página decide el mensaje, nunca muestra el error crudo.
- Para conteos: `{ count: "exact", head: true }`.

## Migraciones y seed

- Archivos `YYYYMMDDHHMMSS_descripcion.sql` en `supabase/migrations/`; una migración por cambio lógico.
- Nunca editar una migración aplicada: crear la siguiente.
- `supabase/seed.sql` es idempotente (`on conflict (slug) do update`) y deja 6 servicios y 3 barberos.
- Verificar con `npm run check:supabase`, `check:database` y `check:security`; sin `.env.local` informan `SKIP`.

## Qué nunca hacer

- Poner `service_role` en el cliente, scripts, tests o documentación con valor real.
- Desactivar RLS o usar `using (true)` en escrituras.
- Aceptar `status`, `price_uyu`, `created_at` o `role` enviados por el cliente.
- Leer `profiles`, `bookings` o `inquiries` desde el cliente público, o usar `select *` con datos personales.

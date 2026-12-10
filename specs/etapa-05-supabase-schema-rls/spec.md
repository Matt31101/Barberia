# Spec: Etapa 05 — Supabase: esquema, RLS y storage

## Objetivo

Versionar el esquema completo, las políticas RLS, el bucket de imágenes y el seed, con scripts que verifiquen el proyecto real.

## Usuarios

- **Equipo técnico:** puede levantar el backend desde cero siguiendo el repo.
- **Admin:** opera con permisos suficientes y sin exponer datos.
- **Visitante anónimo:** solo puede leer catálogo activo e insertar solicitudes.

## Requisitos

### REQ-01 — Migraciones

`supabase/migrations/20261210000000_initial_schema.sql` crea `services`, `barbers`, `bookings`, `inquiries`, `profiles`, función `is_admin()`, triggers e índices.

**Hecho cuando:** el SQL corre completo en un proyecto vacío sin errores y se puede volver a ejecutar sin romper (idempotente en lo posible).

### REQ-02 — RLS

RLS activa en las cinco tablas. `anon` lee solo servicios/barberos activos e inserta reservas/consultas con `status = 'nueva'`. No puede leer reservas ni escribir catálogo.

**Hecho cuando:** `npm run check:security` pasa los cuatro casos contra el proyecto configurado.

### REQ-03 — Admin

`public.is_admin()` lee `auth.jwt() → app_metadata → role`. Las policies de escritura y de lectura de reservas usan esa función.

**Hecho cuando:** un usuario sin rol admin recibe error al actualizar un servicio; con rol admin puede.

### REQ-04 — Storage

Bucket `barberia-images` público para lectura, escritura solo admin, 5 MB, MIME de imagen.

**Hecho cuando:** subir una imagen sin sesión falla y con sesión admin funciona.

### REQ-05 — Seed

Seed idempotente con 6 servicios y 3 barberos, precios UYU y slugs estables.

**Hecho cuando:** correr `seed.sql` dos veces deja exactamente 6 y 3 filas.

### REQ-06 — Scripts de verificación

`check-supabase.mjs` (conectividad y lectura), `check-database.mjs` (columnas y catálogo), `check-security.mjs` (anon no lee reservas ni escribe catálogo). Sin entorno: `SKIP`.

**Hecho cuando:** con `.env.local` válido los tres salen 0; con un permiso roto, `check:security` sale 1.

## Diseño

Ver `docs/SUPABASE.md` para el SQL completo, creación de admin y verificación REST. Grants explícitos, sin `using (true)` en escrituras.

## Casos límite

- Proyecto existente con tablas homónimas: las migraciones usan `if not exists`; revisar antes de aplicar.
- Usuario admin recién creado: debe volver a loguearse para refrescar el JWT.
- Borrar servicio con reservas: `on delete set null` y la UI muestra "Servicio no disponible".
- Imagen > 5 MB: rechazada por bucket y validada en cliente.

## Fuera de alcance

Backups automáticos, réplicas, funciones edge, emails, cron.

## Dudas abiertas

Nombre del proyecto Supabase definitivo (se usa uno nuevo; no se aplicó sobre el proyecto inmobiliario existente, D-14).

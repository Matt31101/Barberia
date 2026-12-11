# Tareas: Etapa 05 — Supabase schema y RLS

- [x] **T-01 — Tablas y constraints**
  - Hecho cuando: el SQL crea services, barbers, bookings, inquiries y profiles con checks.
- [x] **T-02 — is_admin + triggers**
  - Hecho cuando: `is_admin()` devuelve false sin JWT admin y true con app_metadata correcta.
- [x] **T-03 — Grants**
  - Hecho cuando: anon solo tiene select de catálogo e insert de solicitudes.
- [x] **T-04 — Policies**
  - Hecho cuando: cada tabla tiene policies explícitas por operación y rol.
- [x] **T-05 — Storage**
  - Hecho cuando: bucket y cuatro policies (select/insert/update/delete) existen.
- [x] **T-06 — Seed**
  - Hecho cuando: correrlo dos veces mantiene 6 servicios y 3 barberos.
- [x] **T-07 — check-supabase**
  - Hecho cuando: valida URL, key, lectura de services y barbers.
- [x] **T-08 — check-database**
  - Hecho cuando: valida columnas requeridas y cantidades del catálogo.
- [x] **T-09 — check-security**
  - Hecho cuando: falla si anon lee bookings o escribe services.
- [x] **T-10 — Documentación**
  - Hecho cuando: docs/SUPABASE.md permite recrear todo sin leer el código.

## Cierre

- [x] Checks ejecutados (o SKIP documentado si no hay proyecto)
- [x] Commit `etapa-5: esquema Supabase, RLS, storage y verificación`

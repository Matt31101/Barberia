# Tareas: Etapa 05 — Supabase schema y RLS

- [ ] **T-01 — Tablas y constraints**
  - Hecho cuando: el SQL crea services, barbers, bookings, inquiries y profiles con checks.
- [ ] **T-02 — is_admin + triggers**
  - Hecho cuando: `is_admin()` devuelve false sin JWT admin y true con app_metadata correcta.
- [ ] **T-03 — Grants**
  - Hecho cuando: anon solo tiene select de catálogo e insert de solicitudes.
- [ ] **T-04 — Policies**
  - Hecho cuando: cada tabla tiene policies explícitas por operación y rol.
- [ ] **T-05 — Storage**
  - Hecho cuando: bucket y cuatro policies (select/insert/update/delete) existen.
- [ ] **T-06 — Seed**
  - Hecho cuando: correrlo dos veces mantiene 6 servicios y 3 barberos.
- [ ] **T-07 — check-supabase**
  - Hecho cuando: valida URL, key, lectura de services y barbers.
- [ ] **T-08 — check-database**
  - Hecho cuando: valida columnas requeridas y cantidades del catálogo.
- [ ] **T-09 — check-security**
  - Hecho cuando: falla si anon lee bookings o escribe services.
- [ ] **T-10 — Documentación**
  - Hecho cuando: docs/SUPABASE.md permite recrear todo sin leer el código.

## Cierre

- [ ] Checks ejecutados (o SKIP documentado si no hay proyecto)
- [ ] Commit `etapa-5: esquema Supabase, RLS, storage y verificación`

# Tareas: Etapa 05 â€” Supabase schema y RLS

- [x] **T-01 â€” Tablas y constraints**
  - Hecho cuando: el SQL crea services, barbers, bookings, inquiries y profiles con checks.
- [x] **T-02 â€” is_admin + triggers**
  - Hecho cuando: `is_admin()` devuelve false sin JWT admin y true con app_metadata correcta.
- [x] **T-03 â€” Grants**
  - Hecho cuando: anon solo tiene select de catÃ¡logo e insert de solicitudes.
- [x] **T-04 â€” Policies**
  - Hecho cuando: cada tabla tiene policies explÃ­citas por operaciÃ³n y rol.
- [x] **T-05 â€” Storage**
  - Hecho cuando: bucket y cuatro policies (select/insert/update/delete) existen.
- [x] **T-06 â€” Seed**
  - Hecho cuando: correrlo dos veces mantiene 6 servicios y 3 barberos.
- [x] **T-07 â€” check-supabase**
  - Hecho cuando: valida URL, key, lectura de services y barbers.
- [x] **T-08 â€” check-database**
  - Hecho cuando: valida columnas requeridas y cantidades del catÃ¡logo.
- [x] **T-09 â€” check-security**
  - Hecho cuando: falla si anon lee bookings o escribe services.
- [x] **T-10 â€” DocumentaciÃ³n**
  - Hecho cuando: docs/SUPABASE.md permite recrear todo sin leer el cÃ³digo.

## Cierre

- [x] Checks ejecutados (o SKIP documentado si no hay proyecto)
- [x] Commit `etapa-5: esquema Supabase, RLS, storage y verificaciÃ³n`

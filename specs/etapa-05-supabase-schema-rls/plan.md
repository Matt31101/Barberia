# Plan: Etapa 05 — Supabase schema y RLS

## Archivos afectados

- `supabase/migrations/20261210000000_initial_schema.sql`.
- `supabase/migrations/20261210010000_storage.sql`.
- `supabase/seed.sql`.
- `scripts/check-supabase.mjs`, `check-database.mjs`, `check-security.mjs`.
- `docs/SUPABASE.md`, `.env.example`.

## Arquitectura

- El rol admin se resuelve con una función SQL `stable` que lee el JWT; no hay tabla de permisos consultada en cada policy (evita recursión y costo).
- Los grants se revocan y se otorgan explícitamente: aunque una policy permita, sin grant la operación falla.
- `bookings` e `inquiries` no tienen policy de `select` para `anon`.
- La inserción pública exige `status = 'nueva'` en el `with check`, además de longitudes y fecha futura.
- Storage usa policies sobre `storage.objects` con `bucket_id`.

## Decisiones

- D-03 rol en app_metadata, D-04 RLS y grants, D-05 storage, D-14 no aplicar sobre el proyecto inmobiliario.
- La validación se duplica a propósito: cliente para UX, base para seguridad.

## Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| Policy demasiado amplia (`using true`) | Fuga de datos | Revisión + check:security |
| `service_role` filtrada | Acceso total | Solo anon key en cliente; grep en CI manual |
| Fecha/hora del cliente | Reserva vencida | `preferred_at > now()` en policy |
| Migración parcial | Esquema inconsistente | SQL transaccional (`begin`/`commit`) y orden documentado |

## Verificación

```bash
npm run check:supabase
npm run check:database
npm run check:security
```

Además, pruebas manuales en el SQL Editor (`pg_policies`, `rowsecurity`) y con `curl` (ver docs/SUPABASE.md).

## Orden

1. Esquema y función admin.
2. Policies y grants.
3. Storage.
4. Seed.
5. Scripts de verificación.
6. Documentación.

# MEMORY.md

Memoria de trabajo del proyecto. Se actualiza al cerrar cada etapa. No reemplaza a `docs/DECISIONES.md`.

## Estado actual

- **Etapa:** 8 de 8 completada (MVP).
- **Build:** `npm run build` OK.
- **Tests:** `npm test` OK.
- **Lint:** `npm run lint` OK.
- **Supabase remoto:** no configurado en este repo. El SQL está en `supabase/migrations` y no se aplicó al proyecto inmobiliario existente (D-14).
- **Deploy:** configuración de Netlify lista; sin deploy real por falta de credenciales y dominio.

## Hechos estables

- Marca placeholder: MANCEBO Barbería, Pocitos, Montevideo, desde 2014.
- 6 servicios, 3 barberos, 4 categorías (`corte`, `barba`, `combo`, `nino`).
- Reservas y consultas son solicitudes con estados `nueva`, `contactada`, `cerrada`.
- RLS + grants mínimos; admin por `app_metadata.role = 'admin'`.
- Imágenes locales de Pexels en `public/images`; fuente Archivo en `public/fonts`.
- Rutas públicas: `/`, `/servicios`, `/reservar`, `/galeria`, `/equipo`, `/contacto`.
- Admin: `/admin/login`, `/admin/reservas`, `/admin/servicios`, `/admin/barberos`.

## Pendientes de negocio

1. Reemplazar nombre, dirección, teléfono, email, Instagram y dominio (D-10).
2. Reemplazar fotos de Pexels por fotos reales del local y del equipo (D-09).
3. Confirmar precios y duraciones reales; ajustar seed y fallback.
4. Crear proyecto Supabase y correr migraciones + seed (D-14).
5. Crear usuario admin y cargar `app_metadata.role` (docs/SUPABASE.md).
6. Configurar Netlify, variables de entorno y dominio.

## Trampas conocidas

- Insertar sin `.select()` desde `anon`: pedir representación falla porque no hay grant de SELECT.
- El cambio de rol admin exige volver a iniciar sesión para refrescar el JWT.
- `Intl.NumberFormat("es-UY", { currency: "UYU" })` puede devolver espacio duro; los tests normalizan.
- El formulario de reserva usa `datetime-local` y convierte a ISO; no comparar strings de fecha local.
- `public/sitemap.xml` y `public/robots.txt` tienen el dominio placeholder hardcodeado a propósito.
- Las rutas con lazy loading requieren el redirect SPA de Netlify para recargas directas.
- `npm run check:*` sin `.env.local` es SKIP, no PASS: no confundir.

## Próximo paso sugerido

Provisionar Supabase nuevo, ejecutar migraciones y seed, correr `check:security` con la anon key y reemplazar placeholders de marca antes de publicar.

# MEMORY.md

Memoria de trabajo del proyecto. Se actualiza al cerrar cada etapa. No reemplaza a `docs/DECISIONES.md`.

## Estado actual

- **Etapa:** 6 de 8 completada (panel admin operativo). Faltan SEO/seguridad/pruebas (07) y deploy/pulido (08).
- **Build:** `npm run build` OK.
- **Tests:** `npm test` OK (18 pruebas).
- **Lint:** `npm run lint` OK.
- **Supabase remoto:** proyecto `mancebo-barberia` (`cyyogzoioghhqpgsbywd`, `sa-east-1`). Migraciones y seed aplicados; `check:supabase`, `check:database` y `check:security` pasan.
- **Panel admin:** login con `admin@mancebo.com`, CRUD de servicios y barberos, subida de imágenes y gestión de reservas/consultas verificados contra la base real.
- **Deploy:** configuración de Netlify lista; sin deploy real por falta de credenciales y dominio.

## Hechos estables

- Marca placeholder: MANCEBO Barbería, Pocitos, Montevideo, desde 2014.
- 6 servicios, 3 barberos, 4 categorías (`corte`, `barba`, `combo`, `nino`).
- Reservas y consultas son solicitudes con estados `nueva`, `contactada`, `cerrada`.
- RLS + grants mínimos; admin por `app_metadata.role = 'admin'`, validado en el cliente con `AdminGate`.
- Imágenes locales de Pexels en `public/images`; fuente Archivo en `public/fonts`.
- Rutas públicas: `/`, `/servicios`, `/reservar`, `/galeria`, `/equipo`, `/contacto`.
- Admin: `/admin/login`, `/admin/reservas`, `/admin/consultas`, `/admin/servicios`, `/admin/barberos`.
- Las tablas del panel pasan a tarjetas por debajo de 900 px.

## Pendientes de negocio

1. Cambiar la contraseña inicial del usuario admin (no está en el repositorio) y guardarla en el gestor de claves del local.
2. Reemplazar nombre, dirección, teléfono, email, Instagram y dominio (D-10).
3. Reemplazar fotos de Pexels por fotos reales del local y del equipo (D-09).
4. Confirmar precios y duraciones reales; ajustar seed y fallback.
5. Configurar Netlify, variables de entorno y dominio.

## Trampas conocidas

- Insertar sin `.select()` desde `anon`: pedir representación falla porque no hay grant de SELECT.
- El cambio de rol admin exige volver a iniciar sesión para refrescar el JWT.
- `Intl.NumberFormat("es-UY", { currency: "UYU" })` puede devolver espacio duro; los tests normalizan.
- El formulario de reserva usa `datetime-local` y convierte a ISO; no comparar strings de fecha local.
- `public/sitemap.xml` y `public/robots.txt` tienen el dominio placeholder hardcodeado a propósito.
- Las rutas con lazy loading requieren el redirect SPA de Netlify para recargas directas.
- `npm run check:*` sin `.env.local` es SKIP, no PASS: no confundir.
- Los archivos de texto deben guardarse en UTF-8 sin BOM; PowerShell 5 agrega BOM con `Set-Content -Encoding utf8`.

## Próximo paso sugerido

Cerrar la etapa 07 (SEO, seguridad y pruebas) y luego la 08 (Netlify, README y QA final), cambiando la contraseña del admin antes de publicar.

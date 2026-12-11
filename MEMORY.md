# MEMORY.md

Memoria de trabajo del proyecto. Se actualiza al cerrar cada etapa. No reemplaza a `docs/DECISIONES.md`.

## Estado actual

- **Etapa:** 8 de 8 cerrada (deploy en GitHub Pages activo, QA final y tema oscuro aplicado). El cambio de contraseña del admin y los placeholders quedan a cargo del cliente.
- **Build:** `npm run build` OK.
- **Tests:** `npm test` OK (26 pruebas: formato, validación y catálogo).
- **Lint:** `npm run lint` OK.
- **SEO:** metadata por ruta, JSON-LD `HairSalon`, `robots.txt`, `sitemap.xml` y `netlify.toml` con CSP y headers. Lighthouse: accesibilidad 100 y SEO 100 en las seis páginas públicas.
- **Supabase remoto:** proyecto `mancebo-barberia` (`cyyogzoioghhqpgsbywd`, `sa-east-1`). Migraciones (incluido `security_hardening` 1 y 2), seed y linter limpio; `check:supabase`, `check:database` y `check:security` pasan. Único aviso restante: Leaked Password Protection (dashboard).
- **Panel admin:** login con `admin@mancebo.com`, CRUD de servicios y barberos, subida de imágenes y gestión de reservas/consultas verificados contra la base real.
- **Deploy:** GitHub Pages en <https://matt31101.github.io/Barberia/> desde la rama `gh-pages` con `npm run deploy:pages`, base `/Barberia/` y `404.html` para rutas profundas. `netlify.toml` queda como alternativa para dominio propio, CSP y headers.
- **Tema:** paleta oscura con acento latón, display en mayúsculas y botones pill (D-20), inspirada en barberiamontevideo.uy y calefonesyhornos.vercel.app.
- **React Bits:** `ShinyText`, `GradientText`, `SpotlightCard` y `DotGrid` en `src/components/reactbits/`, sin dependencias nuevas (D-21).

## Hechos estables

- Marca placeholder: MANCEBO Barbería, Pocitos, Montevideo, desde 2014.
- 6 servicios, 3 barberos, 4 categorías (`corte`, `barba`, `combo`, `nino`).
- Reservas y consultas son solicitudes con estados `nueva`, `contactada`, `cerrada`.
- RLS + grants mínimos; admin por `app_metadata.role = 'admin'`, validado en el cliente con `AdminGate`.
- Imágenes locales de Pexels en `public/images`; fuente Archivo en `public/fonts`.
- **Referencias de diseño:** `docs/REFERENCIAS.md` y skill `barberia-referencias`; repasar siempre primero en tareas visuales. Modelos: barberiamontevideo.uy, Proyecto Inmobiliaria (propio) y Calefones & Hornos, más el catálogo reactbits.dev.
- Rutas públicas: `/`, `/servicios`, `/reservar`, `/galeria`, `/equipo`, `/contacto`.
- En GitHub Pages el sitio vive bajo `/Barberia/`; `VITE_BASE_PATH` maneja assets y `basename` las rutas. En Netlify o dominio propio va vacío.
- Admin: `/admin/login`, `/admin/reservas`, `/admin/consultas`, `/admin/servicios`, `/admin/barberos`.
- Las tablas del panel pasan a tarjetas por debajo de 900 px.

## Pendientes de negocio

1. Reemplazar nombre, dirección, teléfono, email, Instagram y dominio (D-10).
2. Reemplazar el resto de fotos de Pexels por fotos reales del local y del equipo (D-09); los tres trabajos de "Trabajos recientes" ya son fotos del cliente.
3. Confirmar precios y duraciones reales; ajustar seed y fallback.
4. Configurar Netlify, variables de entorno y dominio.
5. Guardar la contraseña del admin en el gestor de claves del local (la inicial fue reemplazada por el cliente el 2026-12-11; nunca se commitea).

## Trampas conocidas

- Insertar sin `.select()` desde `anon`: pedir representación falla porque no hay grant de SELECT.
- El cambio de rol admin exige volver a iniciar sesión para refrescar el JWT.
- `Intl.NumberFormat("es-UY", { currency: "UYU" })` puede devolver espacio duro; los tests normalizan.
- El formulario de reserva usa `datetime-local` y convierte a ISO; no comparar strings de fecha local.
- El dominio vive en `VITE_SITE_URL`: Vite genera `robots.txt` y `sitemap.xml` y reemplaza `__SITE_URL__` en `index.html`. No editar archivos de `dist/`.
- Las rutas con lazy loading requieren el redirect SPA de Netlify para recargas directas.
- `npm run check:*` sin `.env.local` es SKIP, no PASS: no confundir.
- Los archivos de texto deben guardarse en UTF-8 sin BOM; PowerShell 5 agrega BOM con `Set-Content -Encoding utf8`.
- Push de archivos `.github/workflows/*` exige el scope `workflow`; el token OAuth de Git Credential Manager no lo tiene, por eso el deploy es por rama y no por Actions.

## Próximo paso sugerido

El sitio ya está publicado en GitHub Pages. Para producción con dominio propio, conectar Netlify (o mover Pages al dominio), vaciar `VITE_BASE_PATH`, cargar `VITE_SITE_URL` definitivo y desplegar. Antes de publicar con datos reales, cambiar la contraseña del admin y reemplazar los placeholders de marca y fotos.

# Tareas: Etapa 08 — Deploy y pulido

- [x] **T-01 — netlify.toml**
  - Hecho cuando: build, publish, redirect SPA, Node 22 y headers están definidos.
- [x] **T-02 — robots y sitemap**
  - Hecho cuando: dominio placeholder reemplazable en un solo lugar documentado.
- [x] **T-03 — README**
  - Hecho cuando: incluye setup, Supabase, admin, scripts, deploy y placeholders.
- [x] **T-04 — Licencias**
  - Hecho cuando: LICENSE y LICENCIA existen y cubren código y contenido.
- [x] **T-05 — QA 360/768/1280**
  - Hecho cuando: navegación, formularios y admin funcionan sin overflow ni errores de consola.
- [x] **T-06 — Accesibilidad final**
  - Hecho cuando: tabulación, foco, labels y reduced motion verificados.
- [x] **T-07 — Build de producción y preview**
  - Hecho cuando: `npm run build && npm run preview` sirve todas las rutas.
- [x] **T-08 — Repo limpio**
  - Hecho cuando: no hay secretos ni artefactos versionados.
- [ ] **T-09 — Deploy de prueba**
  - Pendiente: el repositorio no tiene credenciales de Netlify. El equivalente local (`npm run preview`) está verificado; falta conectar el sitio y repetir la prueba de recargas profundas en la URL pública.

## Cierre

- [x] lint, test, build
- [x] Commit `etapa-8: deploy, README y pulido final`

## Verificación registrada

- **Netlify:** `netlify.toml` con `npm run build`, `publish = "dist"`, Node 22, redirect `/* → /index.html 200`, CSP y headers. La CSP se probó sirviendo `dist/` con los mismos headers: home renderizada, fuente cargada y cero errores de consola.
- **Dominio:** `VITE_SITE_URL` es la única fuente. Vite genera `robots.txt` y `sitemap.xml` y reemplaza `__SITE_URL__` en canonical, Open Graph y JSON-LD. Verificado en `dist/` y en `npm run dev`: sin token residual, 6 URLs en el sitemap.
- **Preview:** `npm run preview -- --port 4178` responde 200 en `/`, `/servicios`, `/reservar`, `/galeria`, `/equipo`, `/contacto`, `/no-existe` y `/admin/login`; `robots.txt` y `sitemap.xml` salen del build.
- **QA 360/768/1280:** 24 combinaciones de ruta pública y ancho (incluidos 404 y login) sin desborde horizontal y sin errores de consola. Panel admin en 360/768/1280: Reservas, Consultas (vacías con su estado), Servicios (6) y Barberos (3), sin desborde ni errores.
- **Formularios:** `/reservar` (7 campos) y `/contacto` (4 campos) sin inputs sin label. Enviar vacío deja 3 errores visibles y enfoca `customer_name`; no se dispara ninguna escritura a Supabase.
- **Accesibilidad:** orden de tabulación skip link → WhatsApp → marca → navegación → CTA, con foco visible de 2 px en todos. Imágenes sin `alt` faltante. `prefers-reduced-motion` reduce transiciones y animaciones a 0.001 ms. Lighthouse 100 en accesibilidad y SEO en las seis páginas públicas y en `/admin/login`.
- **Repo:** `.env.local`, `dist/` y `node_modules/` ignorados; solo se versiona `.env.example` con placeholders. `grep service_role` no encuentra claves reales.
- **Pendiente del cliente:** conectar Netlify y cargar las variables, cambiar la contraseña inicial de `admin@mancebo.com` y reemplazar placeholders de marca, fotos y precios.

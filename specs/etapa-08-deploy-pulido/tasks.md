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
- [x] **T-09 — Deploy de prueba**
  - Hecho con GitHub Pages: <https://matt31101.github.io/Barberia/>. Netlify queda como alternativa para dominio propio y headers; su login no se completó en esta máquina.

## Cierre

- [x] lint, test, build
- [x] Commit `etapa-8: deploy, README y pulido final`

## Verificación registrada

- **Deploy:** GitHub Pages con script a la rama `gh-pages` (`npm run deploy:pages`), base `/Barberia/`, `basename` en React Router y `404.html` generado desde `index.html`. Pages configurado con origen `gh-pages`. El workflow `static.yml` creado desde la web quedó deshabilitado por API (subía el repo sin compilar).
- **Netlify:** `netlify.toml` con `npm run build`, `publish = "dist"`, Node 22, redirect `/* → /index.html 200`, CSP y headers. La CSP se probó sirviendo `dist/` con los mismos headers: home renderizada, fuente cargada y cero errores de consola. Queda como alternativa para producción.
- **Dominio:** `VITE_SITE_URL` define la URL y `VITE_BASE_PATH` el subdirectorio. Vite genera `robots.txt` y `sitemap.xml` y reemplaza `__SITE_URL__` en canonical, Open Graph y JSON-LD. Verificado con base `/Barberia/`: assets, imágenes, canonical y sitemap apuntan al subdirectorio.
- **Preview:** `npm run preview -- --port 4179` con `VITE_BASE_PATH=/Barberia/` sirve `/Barberia/`, `/Barberia/servicios`, `/Barberia/galeria`, `/Barberia/reservar`, `/Barberia/equipo`, `/Barberia/contacto` y `/Barberia/admin/login` sin errores de consola ni imágenes rotas.
- **Sitio en vivo:** <https://matt31101.github.io/Barberia/> responde 200 en `/`, `robots.txt` y `sitemap.xml`. Las rutas profundas devuelven el `404.html` con estado 404 y el título del sitio, y React Router renderiza la página correcta (h1, canonical e imágenes verificados en el navegador). El único error de consola es el estado 404 del documento inicial, esperado en Pages.
- **Tema oscuro (D-20):** reemplazo de tokens en 28 CSS, pill en la navegación, h1/h2 en mayúsculas con palabra clave en latón, badges de estado con `--error`/`--success`. Lighthouse de accesibilidad 100 en 8 rutas (incluida `/admin/reservas` con sesión); QA 360/768/1280 sin desborde ni errores de consola; capturas en escritorio y 390 px del sitio y del panel.
- **React Bits (D-21):** `ShinyText`, `GradientText`, `SpotlightCard` y `DotGrid` copiados del registry oficial a `src/components/reactbits/`, sin dependencias nuevas. Lighthouse sigue en 100 en las seis rutas públicas; el canvas del hero no genera desborde en 360/768.
- **QA 360/768/1280:** 24 combinaciones de ruta pública y ancho (incluidos 404 y login) sin desborde horizontal y sin errores de consola. Panel admin en 360/768/1280: Reservas, Consultas (vacías con su estado), Servicios (6) y Barberos (3), sin desborde ni errores.
- **Formularios:** `/reservar` (7 campos) y `/contacto` (4 campos) sin inputs sin label. Enviar vacío deja 3 errores visibles y enfoca `customer_name`; no se dispara ninguna escritura a Supabase.
- **Accesibilidad:** orden de tabulación skip link → WhatsApp → marca → navegación → CTA, con foco visible de 2 px en todos. Imágenes sin `alt` faltante. `prefers-reduced-motion` reduce transiciones y animaciones a 0.001 ms. Lighthouse 100 en accesibilidad y SEO en las seis páginas públicas y en `/admin/login`.
- **Repo:** `.env.local`, `dist/` y `node_modules/` ignorados; solo se versiona `.env.example` con placeholders. `grep service_role` no encuentra claves reales.
- **Pendiente del cliente:** cambiar la contraseña inicial de `admin@mancebo.com` y reemplazar placeholders de marca, fotos y precios. Para dominio propio, conectar Netlify o mover Pages al dominio y vaciar `VITE_BASE_PATH`.

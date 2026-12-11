# Tareas: Etapa 07 — SEO, seguridad y pruebas

- [x] **T-01 — Hook de metadata**
  - Hecho cuando: title, description, canonical, robots y OG se actualizan por ruta.
- [x] **T-02 — Metadata de páginas**
  - Hecho cuando: las 7 rutas públicas tienen texto propio y admin tiene noindex.
- [x] **T-03 — JSON-LD**
  - Hecho cuando: `HairSalon` incluye dirección, teléfono y horarios.
- [x] **T-04 — robots.txt y sitemap**
  - Hecho cuando: admin bloqueado y rutas públicas listadas.
- [x] **T-05 — Headers**
  - Hecho cuando: netlify.toml define los cinco headers y la CSP.
- [x] **T-06 — Tests de formato**
  - Hecho cuando: precio UYU, duración y fecha tienen casos.
- [x] **T-07 — Tests de validación**
  - Hecho cuando: campos obligatorios, email, fecha y longitudes cubiertos.
- [x] **T-08 — Tests de catálogo**
  - Hecho cuando: slugs únicos, precios positivos e imágenes existentes.
- [x] **T-09 — Lint**
  - Hecho cuando: `npm run lint` sale 0.
- [x] **T-10 — check:security**
  - Hecho cuando: los cuatro casos de RLS se informan.
- [x] **T-11 — Accesibilidad**
  - Hecho cuando: checklist manual completo sin hallazgos críticos.

## Cierre

- [x] lint, test, build
- [x] Commit `etapa-7: SEO, headers, pruebas y verificación de RLS`

## Verificación registrada

- Metadata: `/`, `/servicios`, `/reservar`, `/galeria`, `/equipo` y `/contacto` tienen title, description, canonical y `og:url` propios; 404 y `/admin/*` responden `noindex, nofollow`.
- JSON-LD `HairSalon` en `index.html` con dirección, teléfono, rango de precios y horarios; Lighthouse SEO 100 en las seis páginas públicas.
- `robots.txt` bloquea `/admin` y declara el sitemap; `sitemap.xml` lista solo rutas públicas.
- `netlify.toml`: build, redirect SPA, CSP y los headers de seguridad. La CSP se probó sirviendo `dist/` con los mismos headers: la home renderiza, carga la fuente y no registra errores de consola.
- Tests: 26 pasan (formato, validación, catálogo), incluidos precio UYU, duración, fechas en hora de Montevideo y `datetime-local`.
- `check:security`: 9 OK, incluido el insert público real de una reserva, el estado `nueva` y su borrado.
- Accesibilidad: Lighthouse 100 en las seis páginas públicas y en `/admin/login`. Se corrigieron contraste de CTA, horario del topline, kicker sobre fondo claro/oscuro, pie de la cita y nombre accesible de la marca y de las fotos del equipo. Foco visible, skip link y `prefers-reduced-motion` verificados.

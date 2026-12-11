# Plan: Etapa 08 — Deploy y pulido

## Archivos afectados

- `netlify.toml`, `.nvmrc` (si hace falta), `README.md`, `LICENSE`, `LICENCIA`.
- `vite.config.js` (generación de `robots.txt` y `sitemap.xml`), `index.html`.
- `.github/workflows/deploy.yml` (GitHub Pages), `scripts/deploy-pages.mjs`.
- Ajustes menores en CSS y páginas.

## Arquitectura

Build estático. Redirect SPA para que React Router resuelva las rutas. Headers declarativos. Variables de entorno en el panel del hosting, nunca en el repo. Deploy final en GitHub Pages (D-19) con `VITE_BASE_PATH` y `404.html`; Netlify queda configurado como alternativa.

## Decisiones

- D-10 placeholders documentados, D-12 SEO sin prerender, D-14 backend no aplicado.
- Node 22 en Netlify por compatibilidad LTS; Vite 6 requiere Node 18+.

## Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| Recarga en ruta interna da 404 | Navegación rota | Redirect 200 en netlify.toml |
| Placeholders en producción | Datos falsos publicados | Checklist previo al deploy en README |
| Variables mal cargadas | Sin datos/admin | Página de error clara + check:supabase local |
| Build con Node viejo | Falla | `NODE_VERSION = "22"` |

## Verificación

```bash
npm ci
npm run lint
npm test
npm run build
npm run preview
```

Navegación completa en preview y en deploy; recarga directa de `/reservar` y `/admin/login`.

## Orden

1. netlify.toml.
2. README y licencias.
3. QA final y correcciones.
4. Deploy de prueba.
5. Commit de cierre.

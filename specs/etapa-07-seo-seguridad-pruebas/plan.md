# Plan: Etapa 07 — SEO, seguridad y pruebas

## Archivos afectados

- `src/lib/useDocumentTitle.js` — title, description, canonical, robots, OG.
- `src/pages/*.jsx` — llamada al hook con datos por ruta.
- `index.html` — JSON-LD, OG base, theme-color.
- `vite.config.js` (plugin SEO que genera `robots.txt` y `sitemap.xml`), `index.html`.
- `netlify.toml` — redirects y headers.
- `tests/format.test.js`, `validation.test.js`, `catalog.test.js`.
- `.oxlintrc.json`, `package.json` — scripts.
- `scripts/check-security.mjs`.

## Arquitectura

`useDocumentTitle` es un hook sin dependencias que actualiza el DOM y restaura valores base al desmontar. Evita duplicar meta tags: crea el tag si no existe y lo actualiza si existe.

La CSP se define en Netlify, no en `<meta>`, para no repetir y poder ajustarla por entorno. `frame-ancestors 'none'` + `X-Frame-Options: DENY` refuerzan el bloqueo de embebido.

Los tests importan solo módulos puros (sin JSX ni `import.meta.env`), por lo que corren con Node sin transformación.

## Decisiones

- D-07 tests con node:test, D-08 oxlint, D-12 SEO sin prerender.
- El canonical se calcula con `VITE_SITE_URL`; si falta, se usa `window.location.origin`.

## Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| CSP bloquea Supabase | Formularios caídos | `connect-src` explícito y prueba real |
| Meta duplicada | SEO inconsistente | Hook que actualiza, no agrega |
| Tests acoplados a UI | Frágiles | Tests de módulos puros |
| Falso PASS de seguridad | Falsa confianza | Scripts exigen entorno real y validan status HTTP |

## Verificación

```bash
npm run lint
npm test
npm run build
npm run check:security
```

Además: abrir cada ruta y revisar `<title>`, canonical y robots; validar JSON-LD.

## Orden

1. Hook y metadata por ruta.
2. JSON-LD, robots, sitemap.
3. Headers.
4. Tests.
5. Lint y correcciones.
6. Checklist de accesibilidad.

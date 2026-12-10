# Plan: Etapa 01 — Base

## Archivos afectados

- `package.json`, `vite.config.js`, `.oxlintrc.json`, `.env.example`, `.gitignore` — proyecto y tooling.
- `index.html` — documento base, fuente y JSON-LD.
- `src/main.jsx`, `src/App.jsx` — arranque y rutas.
- `src/styles/global.css` — tokens y primitivas.
- `src/lib/siteConfig.js`, `format.js`, `text.js`, `slug.js`, `useDocumentTitle.js` — utilidades base.
- `src/components/Layout.jsx`, `Header.jsx`, `Footer.jsx`, `PagePlaceholder.jsx`, `DataError.jsx`, `Reveal.jsx`, `WhatsAppButton.jsx`, `SectionHeading.jsx` — cáscara.
- `src/pages/*Page.jsx` con contenido provisional.

## Arquitectura

`App` define `<Routes>` con un `Layout` que renderiza `Header`, `Outlet`, `Footer` y `WhatsAppButton`. Las páginas son componentes de ruta; no acceden a Supabase. Las utilidades puras viven en `lib/` para poder testearlas con Node.

Las rutas internas y el admin se cargan con `React.lazy` (D-15); la home queda en el bundle principal.

## Decisiones

- D-01 stack, D-11 tipografía local, D-15 lazy loading.
- `siteConfig` como única fuente de contacto y textos institucionales (D-10).

## Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| JSX sin plugin de React | Pantalla en blanco | `@vitejs/plugin-react` en `vite.config.js`, verificado con build |
| Fuente incorrecta | FOUC / layout roto | `font-display: swap`, preload y fallback de sistema |
| Rutas sin redirect en deploy | 404 en links directos | Se resuelve en `netlify.toml` (etapa 08) |

## Verificación

- `npm run build`.
- Navegación por las 7 rutas en navegador.
- Tab desde el inicio: skip link, header, menú móvil.
- Viewports 360 / 768 / 1280.

## Orden

1. Scaffold y dependencias.
2. Tokens y layout.
3. Rutas y páginas provisionales.
4. Utilidades y config.
5. Build y QA inicial.

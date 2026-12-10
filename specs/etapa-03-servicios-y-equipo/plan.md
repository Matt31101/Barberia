# Plan: Etapa 03 — Servicios y equipo

## Archivos afectados

- `src/pages/ServicesPage.jsx` / `.css`, `TeamPage.jsx` / `.css`, `GalleryPage.jsx` / `.css`.
- `src/components/ServiceCard.jsx`, `BarberCard.jsx`, `GalleryGrid.jsx`, `SectionHeading.jsx`, `DataError.jsx`, `PagePlaceholder.jsx`.
- `src/lib/servicesApi.js`, `barbersApi.js`, `format.js`.
- `src/data/fallbackContent.js`.

## Arquitectura

Las páginas usan un hook local `useCatalog(apiFn)` (definido en la página o extraído a `lib` si se repite) con `{ data, status, error, reload }`. La fuente se indica con un badge discreto "Contenido de demostración" solo si `source === "fallback"`.

El filtro es estado de UI puro (`useState`), derivado con `useMemo`; no consulta la base por categoría para evitar viajes innecesarios.

La galería reutiliza `GalleryGrid` con un `<dialog>` nativo controlado por estado. Al cerrar, se devuelve el foco al botón que abrió.

## Decisiones

- D-06 fallback, D-09 assets locales.
- Categorías fijas (`corte`, `barba`, `combo`, `nino`): están en el check de la base y en la UI. Agregar una exige migración y actualización de labels.

## Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| Filtro vacío confunde | Sensación de error | Estado vacío con CTA a WhatsApp |
| Lightbox rompe teclado | Accesibilidad | `<dialog>` + Escape + retorno de foco |
| Datos con slugs repetidos | Rutas ambiguas | Seed idempotente y unique en base; test de slugs únicos |

## Verificación

- Filtrar cada categoría y comprobar cantidad.
- Abrir/cerrar lightbox con teclado.
- Desconectar Supabase (borrar env) y verificar fallback.
- 360 / 768 / 1280.

## Orden

1. APIs y estados.
2. Página de servicios y filtros.
3. Página de equipo.
4. Galería y lightbox.
5. QA y tests de catálogo.

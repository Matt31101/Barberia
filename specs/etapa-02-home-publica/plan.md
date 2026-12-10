# Plan: Etapa 02 — Home pública

## Archivos afectados

- `src/pages/HomePage.jsx` / `.css` — composición de secciones.
- `src/components/ServiceCard.jsx` / `.css`, `BarberCard.jsx` / `.css`, `GalleryGrid.jsx` / `.css`, `SectionHeading.jsx` / `.css`, `Reveal.jsx`.
- `src/data/fallbackContent.js` — servicios, barberos, galería y testimonios.
- `src/lib/servicesApi.js`, `barbersApi.js` — lectura con fallback.
- `public/images/*` — assets definitivos.

## Arquitectura

`HomePage` consulta `servicesApi.listServices()` y `barbersApi.listBarbers()` en un `useEffect` con estados `loading | ready | error`. Mientras carga, muestra el contenido fallback (sin spinner de pantalla completa). Si Supabase devuelve error, conserva el fallback y muestra `DataError` discreto.

Los componentes de tarjeta son presentacionales: reciben un objeto y un callback/enlace. No formatean precios por su cuenta: usan `format.js`.

## Decisiones

- D-06 fallback local, D-09 imágenes locales, D-15 home en bundle principal.
- El aviso de modo demo es texto, no banner rojo: no debe parecer un error para el visitante.

## Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| Fotos pesadas | LCP alto | width/height, `loading="lazy"` salvo hero, tamaños ≤ 320 KB |
| Textos largos del seed | Rompen la grilla | clamp de líneas en tarjetas y `min-width: 0` en grid |
| Animaciones molestas | Accesibilidad | respetar reduced motion y no animar contenido crítico |

## Verificación

- Home a 360 / 768 / 1280.
- Lighthouse local: sin errores de contraste ni de imágenes sin dimensiones.
- Tab por todos los CTA.
- `npm run build`.

## Orden

1. Fallback + APIs de lectura.
2. Hero y estilos base.
3. Servicios, local, equipo, galería.
4. Testimonios y CTA.
5. Responsive y QA.

---
name: barberia-seo
description: Títulos, metadatos, datos estructurados y rastreo de la web de MANCEBO Barbería; usar al crear páginas públicas o publicar contenido.
---

# SEO — MANCEBO Barbería

## Títulos y descripciones por ruta

Un título único por ruta, patrón `{Tema} | MANCEBO Barbería`, entre 50 y 60 caracteres. Descripción de 140–160, con barrio y propuesta.

| Ruta | Título | Descripción |
|---|---|---|
| `/` | MANCEBO Barbería — Cortes y barba en Pocitos | Barbería premium en Pocitos, Montevideo. Cortes, barba y afeitado clásico desde 2014. Pedí tu turno online. |
| `/servicios` | Servicios y precios | MANCEBO Barbería | Corte, barba, afeitado y combos con precios en pesos y duración estimada. |
| `/reservar` | Reservar turno | MANCEBO Barbería | Elegí servicio, barbero y horario. Te confirmamos por WhatsApp el mismo día. |
| `/galeria` | Galería | MANCEBO Barbería | Cortes y trabajos reales del local en Pocitos, Montevideo. |
| `/equipo` | Equipo | MANCEBO Barbería | Conocé a los barberos de MANCEBO y elegí con quién cortarte. |
| `/contacto` | Contacto y ubicación | MANCEBO Barbería | Encontranos en Pocitos. Dirección, horarios y WhatsApp para consultas. |

- Aplicar con `useDocumentTitle(title, description)` en cada página; no dejar el título del `index.html` en rutas internas.
- Admin: `Admin — MANCEBO` con `noindex, nofollow`.

## Canonical y URLs

- `VITE_SITE_URL` define el origen canónico (`https://mancebo.uy` en producción). No hardcodear el dominio.
- Canonical absoluto en cada página pública: `${import.meta.env.VITE_SITE_URL}${pathname}`, sin query ni hash; URLs en minúsculas, sin acentos ni fechas.

## Open Graph y Twitter

En `index.html` como base y actualizado por página cuando cambie el contenido:

```html
<meta property="og:type" content="website" /><meta property="og:site_name" content="MANCEBO Barbería" />
<meta property="og:title" content="..." /><meta property="og:description" content="..." />
<meta property="og:image" content="https://mancebo.uy/images/hero.jpg" /><meta property="og:url" content="https://mancebo.uy/" />
<meta name="twitter:card" content="summary_large_image" />
```

- Imagen OG de 1200x630 con foto real y marca legible; `og:locale` = `es_UY`.

## Indexación

`robots.txt` y `sitemap.xml` se generan en build con el plugin `mancebo-seo-files` de `vite.config.js`, a partir de `VITE_SITE_URL`; no viven en `public/`.

```
User-agent: *
Allow: /
Disallow: /admin
Disallow: /admin/
Sitemap: https://mancebo.uy/sitemap.xml
```

- El sitemap sale de `PUBLIC_PATHS` en `vite.config.js` con las seis rutas públicas y sin `/admin`. Al agregar una ruta, actualizar esa lista, la tabla de títulos y `useDocumentTitle`.
- Admin con meta `noindex, nofollow` además del `Disallow`; no alcanza con una sola capa.
- 404 real para rutas inexistentes, sin redirección silenciosa a la home.

## Datos estructurados

`HairSalon` (subtipo de LocalBusiness) en `index.html`:

```json
{
  "@context": "https://schema.org",
  "@type": "HairSalon",
  "name": "MANCEBO Barbería",
  "url": "https://mancebo.uy",
  "image": "https://mancebo.uy/images/local.jpg",
  "telephone": "+59899123456",
  "priceRange": "$$",
  "address": {"@type": "PostalAddress", "addressLocality": "Montevideo", "addressRegion": "Montevideo", "addressCountry": "UY"}, "areaServed": "Pocitos",
  "foundingDate": "2014",
  "openingHoursSpecification": [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], "opens": "10:00", "closes": "20:00"}]
}
```

- Solo datos reales. La dirección exacta y los horarios definitivos se cargan cuando el cliente los confirme; mientras tanto, no inventar calle ni número.
- No marcar `Service` ni `Offer` con precios que no estén en la base.

## Imágenes y contenido

- Nombres descriptivos en kebab-case: `corte-clasico-pocitos.jpg`, no `IMG_2043.jpg`.
- `alt` describe la escena en una frase, sin repetir keywords. Decorativas: `alt=""`.
- `width`/`height` o `aspect-ratio` para evitar CLS. Hero con `fetchpriority="high"`, resto lazy.
- Texto principal renderizado, no dentro de imágenes; un `h1` por página con la intención real. Enlazar home, servicios, equipo y reservar con anchors descriptivos.

## Verificación

- [ ] Título y descripción únicos en las seis rutas.
- [ ] Canonical absoluto con `VITE_SITE_URL`.
- [ ] `robots.txt` y `sitemap.xml` publicados y accesibles.
- [ ] Admin con `noindex`.
- [ ] JSON-LD válido y sin datos inventados.
- [ ] Imágenes con alt, dimensiones y peso razonable.
- [ ] `npm run build` sin advertencias de rutas ni imports.

# Spec: Etapa 07 — SEO, seguridad y pruebas

## Objetivo

Cerrar la calidad técnica: metadata por ruta, noindex del admin, headers de seguridad, tests automatizados y verificaciones de RLS.

## Usuarios

- **Visitante que busca en Google:** encuentra la barbería con título y descripción correctos.
- **Equipo técnico:** tiene una red de seguridad reproducible.

## Requisitos

### REQ-01 — Metadata por ruta

Cada página define title, description, canonical y Open Graph. El admin define `robots: noindex, nofollow`.

**Hecho cuando:** inspeccionar el `<head>` en cada ruta muestra valores distintos y correctos; `/admin/*` queda fuera de índices.

### REQ-02 — Datos estructurados

JSON-LD `HairSalon` en `index.html` con nombre, dirección, teléfono, horarios y rango de precios, coherente con `siteConfig`.

**Hecho cuando:** el validador de Rich Results no reporta errores (o solo advertencias de campos opcionales).

### REQ-03 — robots.txt y sitemap.xml

`robots.txt` permite el sitio, bloquea `/admin` y declara el sitemap. `sitemap.xml` lista las rutas públicas con el dominio configurado.

**Hecho cuando:** ambas URLs responden 200 en deploy y el sitemap no incluye admin.

### REQ-04 — Headers

`netlify.toml` define `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` y una CSP compatible con Supabase, imágenes locales y el propio bundle.

**Hecho cuando:** la home carga sin errores de consola por CSP y los headers aparecen en la respuesta.

### REQ-05 — Tests

`npm test` corre `node --test` y cubre formato es-UY, validación y catálogo (slugs únicos, precios, duraciones, imágenes existentes).

**Hecho cuando:** los tres archivos de test pasan en CI local.

### REQ-06 — Lint

`npm run lint` corre oxlint sobre `src` y `tests` sin errores.

**Hecho cuando:** el comando sale 0.

### REQ-07 — Chequeos de seguridad

`check:security` verifica que anon no lee reservas, no lee consultas, no escribe catálogo y sí puede insertar una solicitud válida.

**Hecho cuando:** los cuatro casos se informan con PASS/FAIL y el script sale 1 si alguno falla.

### REQ-08 — Revisión de accesibilidad

Checklist manual: contraste, foco, labels, orden de tabulación, textos alternativos y reduced motion.

**Hecho cuando:** el checklist está completo y los hallazgos corregidos o documentados.

## Diseño

Sin cambios visuales grandes. Se ajustan títulos, descripciones y estados de foco.

## Casos límite

- Sin `VITE_SITE_URL`: canonical cae al origen actual y se advierte en README.
- Dominio con barra final: se normaliza.
- CSP y Supabase: `connect-src` incluye `https://*.supabase.co` y `wss://*.supabase.co` (realtime no usado, pero evita ruido si se agrega).

## Fuera de alcance

Prerender, SSR, analytics, cookies, i18n.

## Dudas abiertas

Dominio definitivo (placeholder `https://mancebo.uy`).

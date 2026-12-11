# Spec: Etapa 08 — Deploy y pulido

## Objetivo

Dejar el proyecto listo para publicar en Netlify con documentación completa, licencias claras y una última pasada de QA.

## Usuarios

- **Equipo técnico:** puede desplegar sin conocimiento previo del proyecto.
- **Dueño del local:** puede reemplazar placeholders y operar el panel siguiendo el README.

## Requisitos

### REQ-01 — Netlify

`netlify.toml` con `npm run build`, publish `dist`, redirect SPA `/* → /index.html 200`, Node 22 y headers de seguridad.

**Hecho cuando:** `netlify deploy --prod` (o deploy por Git) sirve `/servicios` al recargar sin 404.

### REQ-02 — Variables

Documentar en README y `.env.example` las tres variables. En Netlify se cargan en Site settings → Environment variables. Sin `service_role`.

**Hecho cuando:** el build de Netlify no incluye `.env.local` y la app toma las variables del entorno.

### REQ-03 — README

Incluye: qué es, stack, estructura, cómo correr, variables, backend Supabase, admin, tests, deploy, reemplazo de placeholders, créditos de imágenes y limitaciones conocidas.

**Hecho cuando:** una persona nueva puede levantar el proyecto siguiendo solo el README.

### REQ-04 — Licencias

`LICENSE` (MIT) para el código y `LICENCIA` para contenido, marca y fotografías (Pexels).

**Hecho cuando:** ambos archivos existen y no se contradicen.

### REQ-05 — QA final

Recorrido completo en 360 / 768 / 1280: navegación, formularios, admin, 404, foco, reduced motion, consola sin errores.

**Hecho cuando:** el checklist de aceptación está completo y cada punto tiene evidencia (comando o captura).

### REQ-06 — Estado del repo

`git status` limpio, commits por etapa, sin `dist`, `node_modules`, `.env.local` ni archivos temporales.

**Hecho cuando:** `git log --oneline` muestra las etapas y el árbol no tiene secretos.

## Diseño

Últimos ajustes de espaciado, imágenes y microcopy. No se agregan secciones nuevas.

## Casos límite

- Deploy sin variables: la web funciona en modo demo; el admin muestra configuración faltante.
- Dominio distinto al placeholder: actualizar `VITE_SITE_URL` y volver a desplegar; canonical, JSON-LD, `robots.txt` y `sitemap.xml` se generan de ahí.
- Netlify Node 22 vs local 24: el build no debe depender de APIs nuevas.

## Fuera de alcance

Dominio, DNS y certificados (los gestiona el cliente), monitoreo, backups.

## Dudas abiertas

Datos reales de marca y contacto (D-10).

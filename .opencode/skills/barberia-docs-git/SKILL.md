---
name: barberia-docs-git
description: Documentación, variables de entorno y control de versiones de MANCEBO Barbería; usar al cerrar una etapa, documentar decisiones o preparar un commit.
---

# Docs y Git — MANCEBO Barbería

## README

Debe permitir levantar el proyecto desde cero sin preguntar nada:

1. Qué es MANCEBO y a quién sirve.
2. Stack y requisitos (Node 20+, npm).
3. Instalación: `npm install`, copiar `.env.example` a `.env.local`, completar valores.
4. Comandos: `dev`, `build`, `lint`, `test`, `check:supabase`, `check:database`, `check:security`.
5. Estructura de carpetas en una tabla breve.
6. Variables de entorno y dónde se obtienen (Supabase Dashboard → Project Settings → API).
7. Cómo crear las tablas: migraciones en `supabase/migrations/` o SQL del dashboard, y seed.
8. Cómo nombrar a un admin (`app_metadata.role = 'admin'`).
9. Deploy en Netlify: build `npm run build`, publish `dist`, variables de entorno.
10. Enlaces a `docs/constitution.md`, `docs/DECISIONES.md` y `docs/SUPABASE.md`.

Sin capturas desactualizadas ni badges decorativos.

## Variables de entorno

`.env.example` versionado, con placeholders y sin valores reales:

```
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key
VITE_SITE_URL=http://localhost:5173
```

- `.env.local` es local y va en `.gitignore`.
- `VITE_SITE_URL` en producción: `https://mancebo.uy`.
- Nunca `SUPABASE_SERVICE_ROLE_KEY` en un archivo `VITE_*` ni en el cliente. Si aparece, es incidente de seguridad.
- Si se agrega una variable, actualizar `.env.example`, README y Netlify en el mismo cambio.

## docs/DECISIONES.md

Registro corto de decisiones, una entrada por decisión, en orden cronológico:

```md
## 2026-03-10 — CSS propio en lugar de Tailwind

Contexto: la dirección de arte es editorial y no encaja con utilidades.
Decisión: CSS por componente y tokens en global.css.
Consecuencia: más disciplina de nombres, sin build extra de estilos.
```

- Registrar solo decisiones que alguien podría cuestionar después: dependencias, modelo de datos, estados de reserva, estrategia de SEO, deploy.
- No duplicar la spec de la etapa; enlazarla.

## docs/SUPABASE.md

- Tablas con columnas, tipos y relaciones; matriz de RLS por tabla y operación.
- Policies con su SQL exacto.
- Bucket `barberia-images`: visibilidad, límites, políticas y convención de rutas.
- Pasos para crear un admin, rotar la anon key y correr migraciones y seed en local y producción.
- Este documento se actualiza en la misma etapa que el cambio de esquema, no después.

## Commits

- Un commit por unidad de trabajo terminada; mensaje `etapa-N: descripción breve` cuando cierra una etapa (`etapa-5: esquema Supabase, RLS, storage y verificación`).
- Para correcciones puntuales: `fix: descripción` o `docs: descripción`. Sin mensajes vacíos ("cambios", "wip", "update").
- Antes de commitear: `git status`, `git diff --stat`, `npm run lint`, `npm test`, `npm run build`.
- Revisar que no se cuelen `dist/`, `node_modules/`, `.env.local`, capturas temporales ni archivos de sistema (`.DS_Store`, `Thumbs.db`).
- No commitear imágenes de más de 2 MB ni originales sin optimizar.
- No reescribir historia ya publicada ni hacer force push a `main`.

## .gitignore mínimo

```
node_modules/
dist/
.env*
!.env.example
.DS_Store
Thumbs.db
*.log
```

## Licencias y assets

- Archivo se usa bajo SIL Open Font License; mantener el aviso de licencia junto al `.woff2` o en `public/fonts/LICENSE`.
- Fotos de `public/images/`: hoy son de Pexels (D-09); al reemplazarlas por las del local, registrar autorización y origen.
- Dependencias nuevas: revisar licencia compatible (MIT, Apache-2.0, ISC) y anotar la razón en `DECISIONES.md`.
- No copiar código, textos ni imágenes de otros sitios sin licencia.

## Cierre de etapa

- [ ] README y `.env.example` actualizados; `DECISIONES.md` y `SUPABASE.md` reflejan el estado real.
- [ ] Spec de la etapa completada, checks en verde con commit `etapa-N: …`, sin secretos ni archivos locales en el índice.

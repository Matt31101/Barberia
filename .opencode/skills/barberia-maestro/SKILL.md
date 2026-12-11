---
name: barberia-maestro
description: Contexto, stack y convenciones de MANCEBO Barbería; usar al iniciar o retomar cualquier tarea del proyecto.
---

# MANCEBO Barbería — contexto maestro

## El negocio

Barbería premium en Pocitos, Montevideo, Uruguay. Fundada en 2014. Marca: MANCEBO Barbería. Idioma: español de Uruguay (es-UY). Moneda: peso uruguayo (UYU). El sitio vende dos cosas: presencia de marca y solicitudes de turno. No es un sistema de agenda en tiempo real.

## Stack

- React 19 + Vite 6, JavaScript puro. **No TypeScript**, no `.ts`/`.tsx`.
- CSS puro por componente. **No Tailwind**, no CSS-in-JS, no librerías de UI.
- React Router DOM para rutas públicas y admin.
- Supabase: Auth, Postgres, Storage y RLS.
- Tests con `node --test` sobre `tests/*.test.js`.
- Lint con oxlint (`npm run lint`).
- Deploy en GitHub Pages (`npm run deploy:pages`); Netlify como alternativa (D-19).
- **Diseño:** referencias fijas en `docs/REFERENCIAS.md` (barberiamontevideo.uy, Calefones & Hornos, reactbits.dev) y componentes de React Bits en `src/components/reactbits/`; leerlas antes de cualquier tarea visual.

## Mapa de carpetas

```
src/components/      Layout, Header, Footer, ProtectedRoute, PagePlaceholder,
                     DataError, Reveal, WhatsAppButton, ServiceCard, BarberCard,
                     BookingForm, GalleryGrid, SectionHeading, admin/
src/pages/           HomePage, ServicesPage, BookingPage, GalleryPage, TeamPage,
                     ContactPage, NotFoundPage, admin/*
src/lib/             supabaseClient, siteConfig, format, text, slug,
                     useDocumentTitle, servicesApi, barbersApi, bookingsApi,
                     inquiriesApi, adminApi, validation
src/context/         auth-context.js, AuthProvider.jsx
src/data/            fallbackContent.js
src/styles/          global.css + un CSS por componente/página
public/              fonts/archivo-latin.woff2, images/*.jpg
supabase/            migrations/, seed
specs/               etapa-01-base ... etapa-08-deploy-pulido, _plantilla
tests/               *.test.js
docs/                constitution.md, producto.md, DECISIONES.md, SUPABASE.md
```

## Convenciones de nombres

- Componentes y páginas: PascalCase, un archivo por componente, `export default function ServiceCard()`. CSS hermano con el mismo nombre: `ServiceCard.css`.
- Módulos de datos: camelCase terminados en `Api` (`servicesApi.js`), exportan funciones nombradas (`listServices`, `createBooking`).
- Hooks: `useDocumentTitle.js` en `src/lib`; contexto en `auth-context.js` con `AuthContext` y `useAuth`.
- Utilidades: `format.js`, `text.js`, `slug.js`, siempre funciones puras y testeables.
- Tablas y columnas en Supabase: snake_case en inglés (`price_uyu`, `is_active`). El copy visible va en español.
- Imágenes en Storage: `services/<slug>.webp`, `barbers/<slug>.webp`, `gallery/<slug>-NN.webp`.

## Reglas de negocio

- Precios en pesos enteros; mostrar con `Intl.NumberFormat("es-UY", { style: "currency", currency: "UYU" })` desde `src/lib/format.js`. Nunca hardcodear `$ 1.200` en JSX.
- Fechas y horas con `Intl` en `es-UY`. Fecha de reserva mínima: hoy; horario del local: lunes a sábado.
- Una reserva es una **solicitud**: estados `nueva`, `contactada`, `cerrada`. No hay disponibilidad por franja ni bloqueo de horarios.
- El flujo es: el cliente elige servicio, barbero (opcional), fecha y hora tentativa, deja nombre y teléfono; el local confirma por WhatsApp.
- Datos de contacto y dominio salen siempre de `src/lib/siteConfig.js` (WhatsApp `+598 99 123 456`, email `hola@mancebo.uy`, `https://mancebo.uy`). No repetir el número en componentes.
- Si Supabase falla, `fallbackContent.js` mantiene la web pública usable, pero el admin nunca simula datos.

## Flujo de trabajo por etapas

El proyecto se construye en ocho etapas documentadas en `specs/`:

1. `etapa-01-base`: scaffold Vite, rutas, layout, estilos base.
2. `etapa-02-home-publica`: home editorial.
3. `etapa-03-servicios-y-equipo`: servicios y equipo.
4. `etapa-04-reservas-contacto`: formulario de reserva y contacto.
5. `etapa-05-supabase-schema-rls`: tablas, policies, storage.
6. `etapa-06-admin-crud`: login y CRUD admin.
7. `etapa-07-seo-seguridad-pruebas`: SEO, hardening, tests.
8. `etapa-08-deploy-pulido`: Netlify, dominio, detalles finales.

Trabajar de a una etapa. Antes de codear, leer `docs/constitution.md`, la spec de la etapa y las skills del dominio. Al cerrar: `npm run lint`, `npm test`, `npm run build` y actualizar la documentación afectada.

## Qué no hacer

- No agregar dependencias sin justificarlo en `docs/DECISIONES.md`.
- No mezclar capas: una página no llama a `supabase` directo, usa `src/lib/*Api.js`.
- No usar `service_role` en el cliente ni en variables `VITE_*`.
- No commitear `.env.local` ni credenciales.
- No inventar contenido de negocio (dirección exacta, horarios, precios) fuera de `siteConfig` o de la base.
- No reescribir archivos completos para un cambio puntual.

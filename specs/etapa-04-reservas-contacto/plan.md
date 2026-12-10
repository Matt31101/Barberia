# Plan: Etapa 04 — Reservas y contacto

## Archivos afectados

- `src/components/BookingForm.jsx` / `.css`.
- `src/pages/BookingPage.jsx` / `.css`, `ContactPage.jsx` / `.css`.
- `src/lib/bookingsApi.js`, `inquiriesApi.js`, `validation.js`, `format.js`, `siteConfig.js`.
- `tests/validation.test.js`.

## Arquitectura

`BookingForm` maneja el estado del formulario y llama a `createBooking` de `bookingsApi`. La página aporta catálogo y lee los query params con `useSearchParams`, pasando `defaultServiceId` y `defaultBarberId`.

`createBooking` normaliza el payload (trim, email vacío → null, teléfono con espacios colapsados) y hace un `insert` **sin** `.select()`: `anon` no tiene permiso de lectura y pedir representación fallaría. Devuelve `{ ok, demo, error }`.

La confirmación usa un código local `MB-XXXX` generado en cliente, solo para referencia visual: no es un identificador de base ni una garantía de reserva.

`ContactPage` reutiliza el patrón con `inquiriesApi.createInquiry`.

## Decisiones

- D-02 reserva como solicitud, D-03/D-04 seguridad, D-06 modo demo.
- Insert sin representación para respetar los grants mínimos.

## Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| Duplicado por doble submit | Dos reservas | `submitting` + botón deshabilitado |
| Zona horaria | Fecha corrida | `datetime-local` + conversión `new Date(value).toISOString()`; validación con margen |
| Choice de barbero inactivo | Reserva inválida | Se filtra por `active` y `on delete set null` |
| Fuga de datos en error | Mala UX / seguridad | Mensajes genéricos; detalle solo en consola de desarrollo |

## Verificación

- Enviar formularios vacíos, con email inválido y con fecha pasada.
- Reserva válida en modo demo y con Supabase.
- Inspeccionar la fila en el dashboard (solo admin).
- `npm test`.

## Orden

1. Validación + tests.
2. APIs de escritura.
3. BookingForm y página.
4. Contacto.
5. Confirmación y WhatsApp.
6. QA de teclado y mobile.

---
name: barberia-testing
description: Pruebas manuales y automáticas de MANCEBO Barbería; usar al verificar un cambio antes de commitear o al reportar un bug.
---

# Testing — MANCEBO Barbería

## Comandos

```bash
npm run dev              # servidor local
npm run build            # build de producción
npm run lint             # oxlint
npm test                 # node --test tests/
npm run check:supabase   # conexión y esquema
npm run check:database   # tablas y datos
npm run check:security   # RLS y policies
```

Los `check:*` requieren `.env.local`; sin él devuelven `SKIP` y salen 0. Un SKIP no cuenta como verificación aprobada.

Regla: un cambio no está terminado hasta que pasan `lint`, `test` y `build`. Reportá el comando exacto y su salida, no "funciona".

## Tests automáticos (node:test)

- Archivos `tests/<modulo>.test.js`, sin dependencias extra salvo `node:assert/strict`.
- Cubrir lógica pura: `format.js` (precios UYU, fechas es-UY), `slug.js` (acentos, espacios, mayúsculas), `validation.js` (teléfono uruguayo, email, fecha pasada, campos vacíos), `text.js`.
- Un caso por regla, más bordes: precio 0, monto con miles, `"Ñandú"`, fecha de ayer, teléfono con `+598` y con `09`.
- No testear detalles de render sin librería de DOM; sí testear funciones que deciden qué renderizar.
- Los tests no tocan Supabase real. Si hace falta simular, extraer la lógica y testearla pura.

```js
import test from "node:test";
import assert from "node:assert/strict";
import { formatPrice } from "../src/lib/format.js";

test("formatea pesos uruguayos", () => {
  assert.match(formatPrice(1200), /1\.200/);
});
```

## Checklist manual por página

**Home**: hero con foto y CTA a `/reservar`; servicios destacados con precio; equipo; prueba social o galería; footer con dirección y horarios. Sin scroll horizontal.

**Servicios**: lista desde Supabase, orden por `sort_order`, precio y duración visibles, inactivos ocultos, CTA por servicio que llega a reservar con el servicio preseleccionado. Estado vacío y de error probados.

**Reservar**: servicio obligatorio, barbero opcional, fecha futura (mínimo 30 minutos, máximo 120 días), teléfono validado, email opcional, envío con botón en estado "Enviando…", comprobante con código y WhatsApp, error de red recuperable. Revisar que no se pueda enviar dos veces.

**Galería**: imágenes con alt, sin deformación, lazy loading, lightbox o apertura accesible si existe.

**Equipo**: barberos activos, foto y bio, CTA a reservar con barbero preseleccionado.

**Contacto**: WhatsApp y email desde `siteConfig`, formulario de consulta con validación y estado de éxito, dirección y horarios.

**404**: ruta inexistente muestra `NotFoundPage` con link a home.

**Admin login**: credenciales inválidas muestran error sin filtrar detalles; sesión persiste al recargar; logout redirige.

**Admin reservas**: listar, filtrar por estado, cambiar `nueva → contactada → cerrada`, ver teléfono, sin editar datos del cliente.

**Admin servicios/barberos**: crear, editar, desactivar, subir imagen a `barberia-images`, ver cambios reflejados en público.

## Viewports

- 360x800 (mobile chico), 768x1024 (tablet), 1280x800 (desktop). Revisar también 320px de ancho si hay tiempo.
- En cada uno: sin scroll horizontal, header usable, menú mobile con teclado, formularios completables, imágenes sin recorte raro, CTA alcanzable.

## Seguridad y RLS

- Probar con la anon key que `bookings` e `inquiries` **no** se pueden leer. Solo insertar.
- Confirmar que un usuario sin `app_metadata.role = 'admin'` no puede escribir en `services`, `barbers` ni en el bucket.
- Verificar que el cliente no puede setear `status` distinto de `nueva` al crear una reserva.
- Buscar `service_role` en el repo y en el bundle: no debe aparecer.
- Revisar que `.env.local` no esté trackeado y que el build no incluya secretos.

## Accesibilidad

- Recorrer cada página solo con Tab: foco visible, orden lógico, sin trampas.
- Formulario de reserva con lector de pantalla: labels, errores y confirmación anunciados.
- Contraste con DevTools o axe; revisar botones brick y texto brass.
- Zoom 200% sin pérdida de contenido.

## Reporte de bug

Incluir: ruta, viewport, pasos, resultado esperado, resultado real, captura o consola, y si es reproducible siempre. Si toca datos, indicar tabla y fila afectada sin pegar datos personales completos.

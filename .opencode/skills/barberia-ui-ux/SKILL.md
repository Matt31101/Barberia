---
name: barberia-ui-ux
description: Jerarquía, formularios, accesibilidad y microcopy de MANCEBO Barbería; usar al definir la interacción de una pantalla o revisar su usabilidad.
---

# UI/UX — MANCEBO Barbería

> **Paso 0:** leer `docs/REFERENCIAS.md` (modelos, paleta oscura y catálogo React Bits) y el skill `barberia-referencias` antes de diseñar o retocar una pantalla.

## Jerarquía

- Cada pantalla responde una pregunta principal y tiene **un** CTA primario. En la home es "Reservar turno"; en servicios, elegir servicio; en contacto, escribir.
- Orden mental del visitante: quiénes somos → qué hacen y cuánto sale → dónde y cuándo → reservar. El contenido apoya ese recorrido, no compite con él.
- CTA primario: fondo brick, texto bone, ancho según contenido, sin iconos decorativos. CTA secundario: borde ink o link con subrayado. Nunca dos botones del mismo peso lado a lado.
- La acción persistente es el botón de WhatsApp (`WhatsAppButton`): visible sin tapar contenido ni el CTA de reserva en mobile.

## Copy de acción

- Verbos en infinitivo o voseo: "Reservar turno", "Elegí un servicio", "Escribinos", "Ver servicios".
- Nada de "Enviar", "Submit", "Click aquí", "Descubrí más". Cada botón dice qué pasa después.
- En confirmación: "Recibimos tu solicitud. Te escribimos por WhatsApp para confirmar el horario." No prometer confirmación automática.

## Formularios

- Label arriba, visible, asociado con `htmlFor`. Placeholder solo como ejemplo, nunca como label.
- Un campo por línea en mobile; dos columnas solo en desktop y en pares lógicos (nombre/teléfono no, fecha/hora sí).
- Orden del formulario de reserva: nombre, teléfono, email (opcional), servicio, barbero (opcional, "Cualquiera"), fecha y hora preferida, mensaje (opcional).
- Fecha y hora: futura, mínimo 30 minutos y máximo 120 días; comparar en UTC. Hora como `select` de franjas, no texto libre.
- Teléfono: `type="tel"`, `inputMode="tel"`, aceptar formato uruguayo (`099 123 456` y `+598 99 123 456`). No bloquear por formato mientras escribe.
- Errores inline junto al campo, con texto concreto ("Ingresá un teléfono de al menos 8 dígitos"), no "Campo inválido".
- Botón deshabilitado solo mientras envía, con texto "Enviando…"; nunca deshabilitado sin explicación.
- Tras éxito: reemplazar el formulario por un comprobante con resumen, código de referencia, botón de WhatsApp con mensaje precargado y opción de enviar otra solicitud. El foco pasa al título de confirmación.

## Accesibilidad

- Contraste mínimo 4.5:1 en texto y 3:1 en bordes de controles. Ink sobre bone cumple; brick sobre bone solo para texto grande o como fondo con texto bone.
- Foco visible propio (`outline: 2px solid var(--brick); outline-offset: 2px`), nunca `outline: none` sin reemplazo.
- Orden de tabulación igual al orden visual; sin `tabindex` positivos.
- Targets táctiles de 44x44px mínimo, con separación de 8px.
- Todo el flujo de reserva se completa con teclado; el menú mobile se abre, recorre y cierra con Escape.
- Mensajes dinámicos en `aria-live="polite"`; el foco pasa al título del paso siguiente en formularios por pasos.
- Respetar zoom hasta 200% sin pérdida de contenido.

## Confianza

- Precio visible desde la lista de servicios, con duración estimada. Si un precio depende del largo, decir "desde $X".
- Dirección, barrio y horarios en el footer y en contacto; mapa o referencia clara a Pocitos.
- Fotos reales del local y de los barberos con nombre. Nada de reseñas inventadas ni sellos de "certificado".
- Mostrar el estado real: si un servicio está inactivo, no aparece; si no hay barberos cargados, no se muestra la sección vacía.
- Explicar que la reserva es una solicitud y que la confirmación llega por WhatsApp. Esa transparencia evita ausencias.

## Microcopy es-UY

- Voseo: "Elegí", "Completá", "Contanos", "Escribinos". Nunca "usted" ni "tú".
- "Turno", no "cita" ni "booking". "Barbero", no "estilista". "Local", no "salón".
- Precios con separador de miles uruguayo: `$ 1.200`. Fechas `sábado 14 de marzo`, horas `14:30`.
- Sin signos de exclamación en cadena ni mayúsculas para gritar. Sin emojis en la interfaz.
- Errores en primera persona del sistema: "No pudimos enviar tu solicitud. Probá de nuevo." No culpar al usuario.
- Textos de botón y de estado coherentes entre sí: si el botón dice "Reservar turno", el éxito dice "solicitud de turno".

## Checklist de pantalla

- [ ] Se entiende qué hacer en menos de 5 segundos.
- [ ] Un CTA primario claro y alcanzable con el pulgar.
- [ ] Formulario completo con teclado y lector de pantalla.
- [ ] Precios, duración, dirección y horarios visibles donde corresponden.
- [ ] Microcopy en es-UY y sin promesas falsas.
- [ ] Estados de error, vacío y éxito escritos.

# Spec: Etapa 04 — Reservas y contacto

## Objetivo

Permitir que un visitante envíe una solicitud de turno o una consulta, con validación clara, persistencia en Supabase y salida directa por WhatsApp.

## Usuarios

- **Visitante:** completa el formulario en el celular en menos de dos minutos.
- **Admin:** recibe solicitudes con datos suficientes para responder.

## Requisitos

### REQ-01 — Formulario de reserva

Campos: nombre, teléfono, email opcional, servicio (obligatorio), barbero opcional, fecha y hora preferida (obligatoria), mensaje opcional.

**Hecho cuando:** enviar con campos incompletos muestra errores junto al campo y lleva el foco al primero.

### REQ-02 — Validación

Nombre 2–120, teléfono 6–25 con caracteres permitidos, email válido si se completa, fecha futura (mínimo 30 minutos) y hasta 120 días, mensaje ≤ 600.

**Hecho cuando:** `tests/validation.test.js` cubre cada regla y el formulario aplica las mismas.

### REQ-03 — Persistencia

El envío inserta en `bookings` con `status: 'nueva'`. Si Supabase no está configurado, se informa que es una demostración y no se simula una reserva real.

**Hecho cuando:** una fila nueva aparece en Supabase y `anon` no puede leerla.

### REQ-04 — Preselección por URL

`?servicio=slug` y `?barbero=slug` preseleccionan el servicio y el barbero si existen y están activos.

**Hecho cuando:** abrir `/reservar?servicio=fade` deja "Fade" elegido; un slug inexistente cae en el primer servicio sin romper.

### REQ-05 — Confirmación

Al enviar, se reemplaza el formulario por un panel de confirmación con resumen, código de referencia, botón de WhatsApp con mensaje precargado y enlace para enviar otra solicitud.

**Hecho cuando:** el foco se mueve al título de confirmación y el mensaje de WhatsApp incluye servicio, fecha y nombre.

### REQ-06 — Formulario de contacto

Campos: nombre, teléfono, email opcional, mensaje obligatorio (5–1000). Inserta en `inquiries` con estado `nueva`.

**Hecho cuando:** la consulta queda guardada y el visitante ve confirmación en pantalla.

### REQ-07 — WhatsApp directo

Header, página de contacto y CTA final abren WhatsApp con mensaje contextual.

**Hecho cuando:** el enlace usa `https://wa.me/<numero>?text=...` con número solo dígitos.

### REQ-08 — Accesibilidad del formulario

Labels asociados, `aria-invalid`, `role="alert"` en errores, estado de envío anunciado, botón deshabilitado mientras envía, y ningún error depende solo del color.

**Hecho cuando:** el formulario se completa solo con teclado y un lector anuncia los errores.

## Diseño

Página de reserva con fondo forest, tarjeta bone de formulario y panel lateral de datos del local. Inputs rectangulares, foco brick. Confirmación tipo comprobante con borde perforado.

## Casos límite

- Doble clic en enviar: el botón se deshabilita y se ignora el segundo envío.
- Fecha pasada por zona horaria: se compara en UTC con margen de 30 minutos.
- Servicio eliminado entre la carga y el envío: la base lo rechaza (`service_id` inválido); se muestra error y se recarga el catálogo.
- Sin red: mensaje de error con opción de WhatsApp.
- Email vacío: se envía `null`, no cadena vacía.

## Fuera de alcance

Agenda con disponibilidad, pago, email automático, captcha.

## Dudas abiertas

Horarios de atención reales (placeholder actual: lun–vie 10–20, sáb 9–17).

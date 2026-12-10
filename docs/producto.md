# Producto

## Resumen

**MANCEBO Barbería** es una barbería de oficio en Pocitos, Montevideo. La web pública comunica el local, los servicios y el equipo, y convierte visitas en solicitudes de turno por formulario o WhatsApp. El panel admin permite mantener el catálogo y responder reservas sin tocar la base a mano.

> Nombre, dirección, teléfono, email, Instagram y dominio son placeholders de negocio. Están centralizados en `src/lib/siteConfig.js` y listados en `docs/DECISIONES.md` (D-10).

## Público objetivo

1. **Vecino de Pocitos / Punta Carretas**, 25–45 años, busca un corte prolijo y un lugar de confianza. Entra desde el celular, decide rápido.
2. **Profesional que trabaja cerca**, necesita precio claro, duración y un horario que pueda coordinar. Valora puntualidad.
3. **Cliente que ya conoce la barbería**, vuelve a reservar y quiere el WhatsApp a mano.

## Propuesta de valor

- Precios y duración visibles antes de reservar, en pesos uruguayos.
- Tres barberos con especialidad declarada, no un equipo anónimo.
- Solicitud de turno simple: sin cuenta, sin seña, con confirmación por WhatsApp.
- Un local real, con fotos, horarios y dirección exacta.

## Mapa de páginas

| Ruta | Página | Objetivo |
| --- | --- | --- |
| `/` | Inicio | Presentar la marca y llevar a reservar |
| `/servicios` | Servicios | Precio, duración y categoría de cada servicio |
| `/reservar` | Reservar | Enviar una solicitud de turno |
| `/galeria` | Galería | Mostrar trabajos y el local |
| `/equipo` | Equipo | Perfiles, especialidad y reserva por barbero |
| `/contacto` | Contacto | Datos, horarios, formulario de consulta |
| `/admin/login` | Login admin | Autenticación con Supabase |
| `/admin/reservas` | Reservas y consultas | Cambiar estado, leer detalle |
| `/admin/servicios` | Servicios | CRUD + publicar/ocultar + imagen |
| `/admin/barberos` | Barberos | CRUD + publicar/ocultar + imagen |
| `*` | 404 | Recuperar la navegación |

## Entidades

### Servicio (`services`)

`id`, `name`, `slug`, `description`, `duration_min`, `price_uyu`, `category` (`corte` | `barba` | `combo` | `nino`), `active`, `featured`, `image_url`, `sort_order`, `created_at`, `updated_at`.

### Barbero (`barbers`)

`id`, `name`, `slug`, `bio`, `specialty`, `photo_url`, `active`, `sort_order`, `created_at`, `updated_at`.

### Reserva (`bookings`)

`id`, `service_id`, `barber_id` (opcional), `customer_name`, `phone`, `email` (opcional), `preferred_at`, `message`, `status`, `created_at`, `updated_at`.

### Consulta (`inquiries`)

`id`, `customer_name`, `phone`, `email` (opcional), `message`, `status`, `created_at`, `updated_at`.

### Perfil (`profiles`)

Espejo de `auth.users` con `id`, `full_name`, `role` (`admin` | `staff`). El rol efectivo para RLS vive en `app_metadata.role`, que el usuario no puede editar.

## Reglas de negocio

1. **La reserva es una solicitud, no un turno confirmado.** El estado inicial siempre es `nueva`; el local confirma por WhatsApp o teléfono.
2. **No hay agenda en tiempo real ni control de solapamientos** en el MVP. La fecha/hora es "preferida".
3. **Estados:** `nueva` → `contactada` → `cerrada`. No se saltean estados hacia atrás sin decisión del local; la UI permite volver a `contactada` si se reabre.
4. **Precios en UYU, impuestos incluidos.** Se muestran con `Intl.NumberFormat("es-UY", { currency: "UYU" })`. No se convierten a otras monedas.
5. **Duración en minutos**, múltiplo de 5, entre 15 y 240.
6. **Un servicio o barbero inactivo no se muestra al público** pero sigue existiendo para las reservas históricas.
7. **Eliminar un servicio o barbero** deja las reservas históricas sin referencia (`on delete set null`); la UI muestra "Servicio no disponible".
8. **Reservas y consultas son privadas:** ningún visitante puede leerlas, solo insertarlas.
9. **El formulario público no permite elegir estado.** La policy fuerza `nueva`.
10. **Fecha preferida** debe ser futura (mínimo 30 minutos desde ahora) y como máximo 120 días hacia adelante.
11. **Teléfono** obligatorio, entre 6 y 25 caracteres, admite `+`, espacios, paréntesis y guiones.
12. **Email** opcional; si se completa, debe tener formato válido.
13. **Mensaje de consulta** obligatorio, 5–1000 caracteres. En reserva es opcional, hasta 600.

## Tono de marca

Editorial, sobrio, directo, con oficio. Español de Uruguay: "turno", "reservá", "pasá", "coordinamos", "sin seña". Sin superlativos vacíos ni "experiencia única". Se habla del trabajo, del local y de la gente.

Ejemplos:

- Bien: "Corte clásico, tijera y máquina. 45 minutos, $ 1.200."
- Mal: "¡Viví una experiencia premium de transformación capilar!"
- Bien: "Si no podés venir, avisanos por WhatsApp."
- Mal: "Su reserva ha sido procesada exitosamente."

## KPIs simples

- Solicitudes de turno por semana (formulario + WhatsApp).
- Porcentaje de reservas que pasan a `contactada` en menos de 24 h.
- Servicios más solicitados (para ajustar catálogo y precios).
- Consultas respondidas / consultas totales.
- Visitas a `/reservar` desde la home (medible con analytics externo, fuera del MVP).

## Fuera de alcance

Pagos online, agenda con disponibilidad real, emails automáticos, chat interno, IA, multi-sucursal, programa de puntos, facturación electrónica, i18n.

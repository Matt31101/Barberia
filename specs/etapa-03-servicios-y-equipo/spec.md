# Spec: Etapa 03 — Servicios y equipo

## Objetivo

Publicar el catálogo completo de servicios con precio y duración, y las páginas de equipo y galería con datos de Supabase o fallback.

## Usuarios

- **Visitante:** compara servicios antes de reservar y elige barbero con información real.
- **Admin:** el catálogo que edita se refleja en estas páginas sin tocar código (cuando Supabase está configurado).

## Requisitos

### REQ-01 — Lista de servicios

Cada servicio muestra nombre, descripción, duración, precio UYU y categoría. Los inactivos no aparecen.

**Hecho cuando:** `/servicios` lista exactamente los servicios activos y el precio se lee con separador de miles uruguayo.

### REQ-02 — Filtro por categoría

Filtros: Todos, Corte, Barba, Combos, Niños. Se implementan con botones `aria-pressed` y sin recargar la página.

**Hecho cuando:** al filtrar, el foco se mantiene en el botón y se anuncia la cantidad de resultados (`aria-live="polite"`).

### REQ-03 — Servicio preseleccionado

Cada servicio tiene un CTA "Reservar" que navega a `/reservar?servicio=<slug>`.

**Hecho cuando:** el formulario de reserva abre con ese servicio seleccionado (se verifica al final de la etapa 04).

### REQ-04 — Página de equipo

Tres perfiles con foto, nombre, especialidad, bio y CTA "Reservar con <nombre>" que lleva a `/reservar?barbero=<slug>`.

**Hecho cuando:** los barberos inactivos no se listan y cada CTA conserva el contexto.

### REQ-05 — Galería

Grilla asimétrica de trabajos y local, con alt descriptivo y lightbox accesible (Escape cierra, foco vuelve al disparador).

**Hecho cuando:** se puede abrir y cerrar una imagen solo con teclado.

### REQ-06 — Estados de datos

Carga: placeholder con la misma altura aproximada. Error: mensaje con reintento. Vacío: texto que invita a WhatsApp.

**Hecho cuando:** los tres estados existen en `/servicios` y `/equipo`, y el reintento vuelve a consultar.

## Diseño

Lista editorial con reglas, no tarjetas flotantes. Precio alineado a la derecha y CTA que aparece en hover/focus sin depender del color. Equipo en 3 columnas con retrato 3/4 y nombre en display.

## Casos límite

- Categoría sin servicios: estado vacío dentro del filtro.
- Barbero sin foto: iniciales en bloque de color.
- Texto de bio largo: se recorta visualmente, no se trunca en datos.
- Supabase caído: fallback y aviso.

## Fuera de alcance

Búsqueda por texto, ordenamiento configurable por el usuario, reseñas.

## Dudas abiertas

Ninguna bloqueante.

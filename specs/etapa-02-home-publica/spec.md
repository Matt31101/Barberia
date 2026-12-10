# Spec: Etapa 02 — Home pública

## Objetivo

Construir una home editorial que explique quién es Mancebo, muestre el local, los servicios destacados, el equipo y los testimonios, y lleve al visitante a reservar.

## Usuarios

- **Visitante nuevo:** entiende en menos de 10 segundos qué es el lugar y cuánto sale.
- **Cliente recurrente:** llega directo al CTA de reserva.

## Requisitos

### REQ-01 — Hero

Titular principal, bajada, dos CTA (reservar y ver servicios), foto del local y datos de apoyo (dirección, horarios, desde 2014). En mobile la foto va después del texto.

**Hecho cuando:** el hero se lee completo a 360 px sin scroll horizontal y el CTA principal navega a `/reservar`.

### REQ-02 — Servicios destacados

Muestra tres servicios `featured` con nombre, descripción, duración y precio UYU. El enlace lleva a `/reservar?servicio=<slug>`.

**Hecho cuando:** los precios se formatean con `Intl.NumberFormat("es-UY")` y el servicio elegido queda preseleccionado en el formulario.

### REQ-03 — Sección del local

Foto y texto sobre el oficio, desde 2014, con datos concretos (sillas, café, barrio). Sin frases vacías.

**Hecho cuando:** hay una imagen con alt descriptivo y el texto no repite el hero.

### REQ-04 — Equipo y galería

Preview de los tres barberos y de tres trabajos, con enlaces a `/equipo` y `/galeria`.

**Hecho cuando:** las tarjetas son enlaces o botones con foco visible.

### REQ-05 — Testimonios y CTA final

Tres testimonios breves con nombre y antigüedad, y una banda final con CTA a reservar y WhatsApp.

**Hecho cuando:** el CTA de WhatsApp abre `wa.me` con mensaje precargado en una pestaña nueva con `rel="noreferrer"`.

### REQ-06 — Responsive y motion

Grid de una columna a 360, dos a 768, tres a 1280. Animación de entrada sobria y desactivada con `prefers-reduced-motion`.

**Hecho cuando:** no hay saltos de layout al cargar imágenes (width/height definidos) y el contenido es visible sin JS de animación.

## Diseño

Bone de base, bloques ink y forest, acentos brick. Título con Archivo expandida, mucho aire, reglas finas. La foto manda: hero 4/5 y galería asimétrica.

## Casos límite

- Sin servicios marcados como featured: se muestran los primeros tres activos.
- Imagen faltante: contenedor con fondo tile y texto alternativo.
- Fallback de datos activo: aviso discreto de modo demo.

## Fuera de alcance

Filtros, buscador, contenido editable desde admin (el catálogo sí, la home no).

## Dudas abiertas

Fotos reales del local: se usan imágenes de Pexels hasta recibirlas (D-09).

---
name: diseno-web
description: Dirección de arte y maquetación de MANCEBO Barbería; usar al diseñar o rediseñar cualquier pantalla pública o admin de la web.
---

# Diseño web — MANCEBO Barbería

## Principio rector

El sitio se lee como una revista de barrio premium, no como una landing de SaaS. La foto manda, el texto acompaña y el espacio en blanco es parte del diseño. Cada pantalla debe poder imprimirse y seguir viéndose bien.

## Paleta y proporción de uso

Variables en `src/styles/global.css`:

```css
:root {
  --bone: #EFEAE0;
  --ink: #131211;
  --brick: #A03A2C;
  --forest: #22352B;
  --brass: #C8A46B;
}
```

Proporción objetivo por pantalla: 70% bone (fondo), 20% ink (texto y bloques), 8% forest (superficies oscuras, footer, secciones de contraste), 2% brick (acción y acento). Brass nunca supera el 1%: hairlines, numeración, iconos finos, subrayados. Reglas duras:

- Brick es el único color de acción: botón primario, link activo, foco. No usar brick como fondo de secciones enteras.
- Brass no se usa como fondo de botón ni como color de texto corrido sobre bone (contraste bajo).
- Nada de blanco puro `#FFF` ni negro puro `#000`: siempre bone e ink.
- Colores nuevos requieren justificación y variable en `:root`; no hex sueltos en componentes.

## Tipografía

Archivo variable, servida local desde `public/fonts/archivo-latin.woff2`:

```css
@font-face {
  font-family: "Archivo";
  src: url("/fonts/archivo-latin.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}
```

- Una sola familia para todo el sitio. Jerarquía por tamaño, peso y espacio, no por familias distintas.
- Escala con `clamp`, máximo tres tamaños visibles por viewport. Referencia: display `clamp(2.75rem, 7vw, 6rem)`, título de sección `clamp(1.75rem, 3.5vw, 2.75rem)`, cuerpo `1rem`/`1.0625rem`, micro `0.8125rem`.
- Display en peso 600–700 con tracking `-0.02em` a `-0.03em`. Cuerpo en 400. Nunca tracking positivo en mayúsculas.
- Interlineado: 0.95–1.05 en display, 1.55–1.65 en cuerpo. Ancho de lectura máximo 65 caracteres.

## Composición editorial

- Grilla de 12 columnas, contenedor máximo 1280px, márgenes `clamp(1.25rem, 5vw, 5rem)`.
- Asimetría deliberada: título a 5 columnas, foto a 7; o foto full-bleed con texto en la columna 2–6.
- Bordes rectos en todo: `border-radius: 0`. Excepción admitida: avatar circular.
- Separación por hairlines de 1px (`rgba(19,18,17,0.18)`) y por aire, no por sombras.
- Bloques full-bleed alternados con bloques de contenido para marcar ritmo de lectura.
- Numeración editorial (`01 / 04`) permitida en listas de servicios y galería.

## Fotografía

- Assets actuales: `hero.jpg`, `local.jpg`, `corte-1.jpg`, `corte-2.jpg`, `barber-1.jpg`, `barber-2.jpg`. Fotos reales del local y del trabajo; nada de stock con sonrisas artificiales.
- `aspect-ratio` fijo por bloque (`16/9`, `4/5`, `1/1`) y `object-fit: cover`; nunca deformar.
- Hero con `loading="eager"` y `fetchpriority="high"`; el resto `loading="lazy"` y `decoding="async"`.
- Overlay sobre foto: `linear-gradient(rgba(19,18,17,.35), rgba(19,18,17,.75))` solo si hay texto encima.
- Sin filtros sepia, sin duotonos, sin bordes redondeados en imágenes.

## Motion

- Transiciones de 200–400ms con `cubic-bezier(0.22, 1, 0.36, 1)`. Nada rebota.
- `Reveal` usa IntersectionObserver: fade + desplazamiento de 16–24px, una sola vez.
- Sin parallax, sin autoplay de video con sonido, sin animaciones que retrasen la lectura.
- Respetar `prefers-reduced-motion: reduce`: desactivar transformaciones y dejar solo opacidad.

## Responsive

- Mobile-first. Breakpoints: 640px, 900px, 1200px.
- En 360px: una columna, títulos a `2.25rem` máximo, sin scroll horizontal, targets táctiles de 44px.
- En 768px: dos columnas para grillas de servicios y equipo.
- En 1280px: composición editorial completa con asimetría; no estirar texto a todo el ancho.

## Anti-patrones visuales

Prohibido: eyebrows en mayúsculas con tracking, gradientes violetas o azulados, tarjetas redondeadas con sombras difusas, glassmorphism, iconos emoji, todo centrado, badges "Nuevo", contadores animados, ilustraciones genéricas de personas, hero con dos botones iguales.

## Checklist antes de dar por cerrada una pantalla

- [ ] Paleta usada en la proporción indicada y sin hex fuera de `:root`.
- [ ] Un solo CTA primario visible por bloque.
- [ ] Fotos con aspect-ratio y sin deformación.
- [ ] Probado en 360, 768 y 1280 sin scroll horizontal.
- [ ] Foco visible y contraste de texto ≥ 4.5:1.
- [ ] Sin animaciones con `prefers-reduced-motion`.
- [ ] La pantalla no se confunde con una plantilla de IA.

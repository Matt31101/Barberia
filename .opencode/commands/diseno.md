---
description: Rediseñar una pantalla respetando el sistema visual y verificando responsive y accesibilidad.
---

# Rediseñar una pantalla

Vas a rediseñar la pantalla indicada en `$ARGUMENTS` (si no se indica, preguntá cuál) sin romper el sistema visual de MANCEBO Barbería.

## 1. Leer el sistema

- Cargá las skills `diseno-web` y `barberia-ui-ux`.
- Revisá `src/styles/global.css` y el CSS actual de la página y sus componentes.
- Listá los tokens existentes (bone, ink, brick, forest, brass) y la escala tipográfica. No inventes colores ni fuentes.

## 2. Inventariar

- Anotá el contenido real de la pantalla: secciones, datos, CTAs y estados (loading, error, vacío).
- Marcá qué funciona y qué no: jerarquía confusa, CTA débil, foto mal recortada, texto largo, contraste bajo.
- Revisá las otras pantallas públicas para que el rediseño se sienta parte del mismo sitio, no una pieza suelta.

## 3. Definir la composición

- Escribí en 5–8 líneas la nueva estructura: qué va arriba, qué manda visualmente y cuál es el único CTA primario.
- Definí la grilla por breakpoint (360, 768, 1280) y qué bloques son full-bleed.
- Elegí las fotos existentes de `public/images/` o las que vengan de Supabase. No agregues imágenes nuevas sin avisar.
- Si el rediseño cambia el copy, escribilo en es-UY y respetá precios y horarios reales.

## 4. Implementar

- Mantené la semántica HTML y los componentes existentes cuando alcancen; creá uno nuevo solo si el diseño lo justifica.
- CSS en el archivo del componente, con clases BEM y tokens. Sin Tailwind y sin estilos inline.
- Bordes rectos, motion sobrio, sin los anti-patrones de `diseno-web`.
- No toques la lógica de datos salvo que el diseño lo requiera; si la tocás, usá `src/lib/*Api.js`.

## 5. Verificar

- Revisá la pantalla en 360, 768 y 1280: sin scroll horizontal, sin texto cortado, CTA alcanzable.
- Navegá con teclado, revisá foco visible, contraste y labels.
- Probá los estados loading, error y vacío, no solo el camino feliz.
- Corré `npm run lint` y `npm run build`.

## 6. Entregar

- Resumí: estructura anterior vs nueva, archivos modificados y decisiones de diseño.
- Adjuntá qué probaste y en qué viewports.
- Si el cambio afecta una decisión de arte, anotalo en `docs/DECISIONES.md`.
- Commit: `diseno: rediseño de <pantalla>`.

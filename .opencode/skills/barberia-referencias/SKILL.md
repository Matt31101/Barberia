---
name: barberia-referencias
description: Referencias de diseño (barberiamontevideo.uy, Calefones & Hornos) y catálogo React Bits de MANCEBO Barbería; usar SIEMPRE antes de diseñar, retocar la estética o elegir componentes animados de cualquier página.
---

# Referencias de diseño — MANCEBO Barbería

**Paso 0 de cualquier tarea visual:** leer [`docs/REFERENCIAS.md`](../../../docs/REFERENCIAS.md) antes de escribir código. No diseñar de memoria.

## Modelos fijos

- [barberiamontevideo.uy](https://barberiamontevideo.uy) — negro total, acento dorado, display en mayúsculas con palabra clave dorada, bandas, tarjetas de reseñas, footer con marca gigante.
- [Proyecto Inmobiliaria](https://matt31101.github.io/Proyecto-Inmboliairia/) — proyecto propio: tarjeta de ítem con SpotlightCard + chip de precio + badges, marquee de categorías, filtros en pills segmentadas, acento salvia como color funcional.
- [Calefones & Hornos](https://calefonesyhornos.vercel.app) — negro cálido, pills en nav y botones, banda de datos, secciones alternadas, footer en columnas.
- [reactbits.dev](https://reactbits.dev) — catálogo de componentes animados; revisarlo antes de construir un efecto a mano.

## React Bits

- Variant del proyecto: **JS + CSS** (`-JS-CSS`).
- Copiar solo desde el registry oficial `https://reactbits.dev/r/<Componente>-JS-CSS` o del tab "Code"; nada inventado.
- Archivos en `src/components/reactbits/`; verificar imports y registrar en `docs/DECISIONES.md` si suma dependencia (`gsap`, `motion`, `three`, `ogl`).
- Retocar colores al tema: dorados `#c9a26a`/`#f6e8c8`, crema `#f2ede2`, fondos `#13100e`/`#1c1815`.
- Un fondo animado por página, `opacity` baja; exigir `prefers-reduced-motion`.

## Instalados hoy (fuente propia, sin dependencias npm)

`ShinyText` (h1 inicio y equipo), `GradientText` (h1 servicios), `SpotlightCard` (tarjetas destacadas del inicio), `DotGrid` (fondo del hero) y `LogoLoop` (marquee bajo el hero). Detalle de uso y paleta en `docs/REFERENCIAS.md`.

## Flujo al diseñar

1. Leer `docs/REFERENCIAS.md`.
2. Mirar los modelos si hay duda de composición.
3. Buscar el efecto en reactbits.dev antes de escribirlo a mano.
4. Aplicar tokens (`--bone`, `--ink`, `--brick`, `--forest`, `--error`, `--success`); nada fuera de paleta.
5. Verificar lint, test, build, Lighthouse de accesibilidad, responsive 360/768/1280 y `prefers-reduced-motion`.
6. Registrar el componente o dependencia nueva en `docs/DECISIONES.md`.
7. Publicar con `npm run deploy:pages`.

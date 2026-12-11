# Referencias de diseño — MANCEBO Barbería

**Leer este archivo primero** en cualquier tarea que toque estética, cree una página o elija componentes. Es la fuente única de modelos, catálogo React Bits y flujo de trabajo visual. Última actualización: 2026-12-11.

## 1. Modelos base (siempre en cuenta)

### [barberiamontevideo.uy](https://barberiamontevideo.uy)

Qué tomar:

- Negro total (`#0a0a0b`) con texto crema (`#f5f4f0`) y **acento dorado** en la palabra clave del titular.
- Titulares display en **mayúsculas**, una idea por línea.
- Bandas de sección en tono levemente más claro (`#111113`) para marcar ritmo.
- Tarjetas de reseñas con borde fino y estrellas doradas; FAQ en acordeón.
- CTA dorado con texto oscuro; footer con marca gigante en contorno.

### [Proyecto Inmobiliaria](https://matt31101.github.io/Proyecto-Inmboliairia/) — proyecto propio del cliente

Qué tomar (es nuestro, así que los patrones ya son "de casa"):

- Verde negro `#0a0c0b` con crema `#f1eee7` y **acento salvia** (`#a9c7b4`) como color funcional (precio, acento de foco); útil si algún día se quiere un segundo acento.
- **Tarjeta de ítem con SpotlightCard**: superficie `#121814`, radio 20px, imagen con **chip de precio** y badges ("Nueva", "+ fotos") — patrón directo para tarjetas de servicio/barbero.
- **Marquee** de categorías bajo el hero (CORTE · BARBA · FADE · NAVAJA · NIÑOS…): banda en movimiento lento que separa hero de contenido.
- Panel de filtros con **pills segmentadas** (Venta / Alquiler / Todos) arriba del listado — mismo esquema que nuestros filtros de servicios.
- Secciones alternadas `#0a0c0b` / `#0f1311` y una imagen editorial central grande con radio.
- Display serif con **una palabra en itálica** en el titular; si se quiere ese contraste, sumar una fuente serif itálica self-hosted y registrarla (hoy solo está Archivo).
- Nav con marca a la izquierda, links al centro y acción en pill translúcida a la derecha.

### [Calefones & Hornos](https://calefonesyhornos.vercel.app)

Qué tomar:

- Negro **cálido** (`#14110e`) en vez de negro puro: más barbero, menos tech.
- **Pills** en la navegación y en todos los botones; pill activa con relleno claro.
- Banda de datos bajo el hero (años, reseñas, zona, oficio) en versalitas.
- Secciones alternadas: oscuro → panel → claro; ritmo por fondo, no por color nuevo.
- Footer minimal en columnas con column-title en versalitas.

### [reactbits.dev](https://reactbits.dev) — catálogo de componentes animados

- Catálogo de 200+ componentes en cinco grupos: Text Animations, Animations, Components, Backgrounds, Micro.
- Licencia MIT + Commons Clause: se puede usar en sitios de clientes; el código copiado pasa a ser propio.
- Elegir siempre la variante **JS + CSS** (`-JS-CSS`); el proyecto es JavaScript sin Tailwind.
- El catálogo crece: revisarlo antes de construir un efecto a mano.

## 2. Reglas al usar React Bits

1. **Nada inventado:** copiar solo desde el registry oficial `https://reactbits.dev/r/<Componente>-JS-CSS` (fetch del JSON y escribir los archivos) o copiar el código del tab "Code" de la página del componente.
2. Los archivos viven en `src/components/reactbits/` (JSX + CSS juntos, el CSS se importa con `./`).
3. **Verificar imports** después de copiar: si el componente pide `gsap`, `motion`, `three` u `ogl`, registrar la dependencia en `docs/DECISIONES.md` antes de instalarla. Los cuatro instalados hoy no suman npm.
4. Colores: siempre retocar al tema (dorados `#c9a26a`/`#f6e8c8`, cremas `#f2ede2`, fondos `#13100e`/`#1c1815`); los defaults de la librería (violetas, blancos) no se dejan tal cual.
5. **Un fondo animado por página** como máximo; `opacity` baja y colores apagados detrás del contenido.
6. Todos deben respetar `prefers-reduced-motion` (los instalados lo hacen internamente); si uno nuevo no lo hace, condicionar el render con `matchMedia`.
7. QA obligatorio después de integrar: `npm run lint`, `npm test`, `npm run build`, Lighthouse de accesibilidad en las rutas afectadas y prueba 360/768/1280 sin desborde.

## 3. Componentes instalados (fuente propia en `src/components/reactbits/`)

| Componente | Uso actual | Detalle |
| --- | --- | --- |
| `ShinyText` | Acento dorado del h1 del inicio y del equipo | Brillo metálico en loop; `color="#c9a26a"`, `shineColor="#f6e8c8"` |
| `GradientText` | Acento del h1 de servicios | Degradado dorado→crema animado |
| `SpotlightCard` | Las tres tarjetas destacadas del inicio | Glow que sigue el mouse; superficie `--bone-soft`, borde `--line` |
| `DotGrid` | Fondo del hero del inicio | Puntos interactivos WebGL2; base `#26211c`, activo dorado, `opacity 0.55` |
| `LogoLoop` | Banda marquee bajo el hero del inicio (patrón Proyecto Inmobiliaria) | Palabras crema separadas por ✦ dorado sobre `--ink-soft`; `intro={false}`, `draggable={false}` |

Ver `docs/DECISIONES.md`, D-21 (cómo se copiaron) y D-20 (tema oscuro).

## 4. Paleta vigente (tokens de `src/styles/global.css`)

| Token | Valor | Rol |
| --- | --- | --- |
| `--bone` | `#13100e` | Fondo base |
| `--bone-soft` | `#1c1815` | Panel elevado |
| `--sand` | `#2b2620` | Neutro de panel |
| `--ink` | `#f2ede2` | Texto principal |
| `--ink-soft` | `#0a0908` | Fondo profundo (topline, footer, CTA) |
| `--brick` / `--brass` | `#c9a26a` | Acento dorado (kickers, foco, botón sólido, enlaces hover) |
| `--forest` | `#241d17` | Banda cálida alternativa |
| `--error` | `#e08a6a` | Errores y acciones destructivas |
| `--success` | `#8fbc9f` | Estados de éxito |

Tipografía: Archivo variable; `h1`/`h2` en mayúsculas, palabra clave en dorado (`.accent`, `ShinyText` o `GradientText`).

## 5. Flujo al diseñar (repasar siempre primero)

1. Leer este archivo y mirar los dos modelos si hay duda de composición.
2. Recorrer [reactbits.dev](https://reactbits.dev) para el efecto pedido antes de escribirlo a mano; si existe componente del catálogo, copiarlo (reglas de la sección 2).
3. Aplicar tokens de la sección 4; nada de colores fuera de la paleta.
4. Integrar en `src/` con CSS propio; nada de estilos inline salvo variables que el componente exige.
5. Verificar: `npm run lint`, `npm test`, `npm run build`, Lighthouse de accesibilidad en las rutas tocadas, responsive 360/768/1280 y `prefers-reduced-motion`.
6. Registrar en `docs/DECISIONES.md` si se suma un componente nuevo o una dependencia.
7. Publicar con `npm run deploy:pages`.

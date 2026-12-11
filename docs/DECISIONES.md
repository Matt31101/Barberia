# Registro de decisiones

Formato: `D-XX · fecha · estado`. Las decisiones aceptadas no se borran: si cambian, se agrega una nueva que las reemplaza.

---

## D-01 · 2026-12-10 · Aceptada

**Stack del MVP:** React 19 + Vite 6, JavaScript, CSS puro, React Router DOM y Supabase JS.

**Contexto:** se necesita una web pública rápida y un panel admin con autenticación y persistencia, sin equipo de backend dedicado.

**Alternativas descartadas:** Next.js (más superficie y despliegue distinto al solicitado), Tailwind (se pidió CSS puro), un CMS headless (más piezas móviles para un catálogo de 6 servicios), backend propio (innecesario para este alcance).

**Consecuencias:** SPA con redirects en Netlify; SEO resuelto con metadata por ruta y prerender fuera de alcance. Dependencias de producción: `react`, `react-dom`, `react-router-dom`, `@supabase/supabase-js`.

---

## D-02 · 2026-12-10 · Aceptada

**Reserva como solicitud, no agenda.** El estado inicial es `nueva` y el local confirma por WhatsApp.

**Contexto:** una agenda real exige disponibilidad por barbero, duración, bloqueos, feriados y conflictos. El MVP no tiene empleados ni horarios variables.

**Consecuencias:** `preferred_at` es una preferencia; no hay constraint de unicidad. La UI lo explica con texto ("coordinamos por WhatsApp"). Se puede evolucionar a agenda sin migrar los datos existentes.

---

## D-03 · 2026-12-10 · Aceptada

**Admin autorizado por `app_metadata.role = 'admin'`.** Función SQL `public.is_admin()` usada en todas las policies de escritura.

**Contexto:** `user_metadata` es editable por el usuario autenticado; `app_metadata` solo lo modifica el servidor o el dashboard. Las policies deben validar el rol sin confiar en el frontend.

**Consecuencias:** crear admin requiere editar `app_metadata` (Dashboard o Admin API). `profiles.role` es informativo y no participa de RLS. `ProtectedRoute` mejora la UX, no es la frontera de seguridad.

---

## D-04 · 2026-12-10 · Aceptada

**RLS obligatoria + grants mínimos.** `anon` solo puede leer servicios/barberos activos e insertar reservas/consultas; nunca leer reservas. `authenticated` sin rol admin no obtiene más que `anon`.

**Contexto:** el cliente Supabase es público por definición.

**Consecuencias:** se revocan grants por defecto y se otorgan explícitamente. `npm run check:security` verifica los casos críticos contra el proyecto real.

---

## D-05 · 2026-12-10 · Aceptada

**Storage con bucket público de lectura y escritura admin.** Bucket `barberia-images`, límite 5 MB, MIME permitidos JPEG/PNG/WebP/AVIF.

**Contexto:** las fotos se muestran en la web pública; solo el admin debe subir o borrar.

**Consecuencias:** los archivos se sirven por CDN de Supabase. El nombre se normaliza con slug + UUID para evitar colisiones. Borrar un registro no borra la imagen automáticamente (evita borrados accidentales).

---

## D-06 · 2026-12-10 · Aceptada

**Contenido de catálogo con fallback local.** Si faltan variables de entorno o Supabase falla, servicios y barberos se leen de `src/data/fallbackContent.js` y la UI informa el modo demo. Las reservas en modo demo no se envían a ningún lado.

**Contexto:** el proyecto debe poder evaluarse sin credenciales y la home no puede quedar vacía por un error de red.

**Consecuencias:** los datos pueden diferir entre fallback y base; el seed replica el fallback. El admin exige Supabase configurado y no simula escrituras. En modo demo, los formularios muestran un panel marcado como demostración con el resumen y un enlace a WhatsApp; nunca afirman que la solicitud se guardó.

---

## D-07 · 2026-12-10 · Aceptada

**Tests con `node --test`, sin framework adicional.** Cubren formato es-UY, validación y consistencia del catálogo.

**Contexto:** se pidió `npm test` y pruebas; Vitest agregaría dependencias y configuración sin aportar en módulos puros.

**Consecuencias:** los tests no renderizan React; la UI se verifica con checklist manual en `barberia-testing` y QA en navegador. Componentes con lógica compleja se extraen a `lib/` para poder testearlos.

---

## D-08 · 2026-12-10 · Aceptada

**Lint con `oxlint`.** Configuración en `.oxlintrc.json`, script `npm run lint`.

**Contexto:** se pidió lint real y sin discusión de ecosistema. Oxlint es rápido y no requiere configuración de plugins.

**Consecuencias:** reglas de correctitud y de React; no reemplaza una revisión humana.

---

## D-09 · 2026-12-10 · Aceptada

**Imágenes locales servidas desde `public/images`.** Fotografías de Pexels, descargadas y verificadas; no se enlazan en caliente.

**Contexto:** el rendimiento y la disponibilidad no deben depender de un CDN de terceros. La licencia Pexels permite uso comercial sin atribución.

**Consecuencias:** el repo pesa ~1,1 MB en imágenes. Se documentan créditos en `LICENCIA` por cortesía. Las fotos definitivas del local deben reemplazarse manteniendo nombres y proporciones (ver README).

---

## D-10 · 2026-12-10 · Pendiente de negocio

**Placeholders de marca y contacto.** Nombre "MANCEBO", dirección Av. Brasil 2745, teléfono +598 99 123 456, email hola@mancebo.uy, Instagram @mancebo.barberia, dominio https://mancebo.uy.

**Contexto:** no se recibieron datos reales.

**Consecuencias:** antes de publicar hay que reemplazarlos en `src/lib/siteConfig.js` y `VITE_SITE_URL`; el dominio de `index.html`, `robots.txt` y `sitemap.xml` sale de esa variable (D-18). Si cambia el teléfono, actualizar también el seed y la documentación. El deploy funciona igual, pero los enlaces apuntan a cuentas inexistentes.

---

## D-11 · 2026-12-10 · Aceptada

**Tipografía Archivo variable, self-hosted.** Un solo archivo WOFF2 (subset latin) en `public/fonts`.

**Contexto:** se necesita una grotesca editorial con ejes de peso y ancho; evitar requests a Google Fonts mejora privacidad y LCP.

**Consecuencias:** se declara `font-weight: 100 900; font-stretch: 62% 125%`. Si se agregan alfabetos, hay que sumar subsets.

---

## D-12 · 2026-12-10 · Aceptada

**SEO sin prerender.** `useDocumentTitle` actualiza title, description, canonical, robots y Open Graph por ruta; JSON-LD `HairSalon` en `index.html`; `robots.txt` y `sitemap.xml` generados en build (D-18).

**Contexto:** Netlify sirve la SPA; el contenido crítico está en el HTML inicial solo para la home.

**Consecuencias:** los crawlers modernos ejecutan JS, pero las previews sociales de rutas internas muestran la metadata base. Si el negocio lo requiere, el siguiente paso es prerender en build (fuera del MVP).

---

## D-13 · 2026-12-10 · Aceptada

**Consultas en archivo propio `src/lib/inquiriesApi.js`.** No estaban en la lista original de `lib/`, que sí incluía `bookingsApi.js`.

**Contexto:** el alcance pide formulario de contacto y gestión de consultas; mezclarlas con reservas habría creado una API con dos responsabilidades.

**Consecuencias:** una pieza más en `lib/`, alineada con la separación de responsabilidades de la constitución.

---

## D-14 · 2026-12-10 · Aceptada

**No se aplicaron migraciones al proyecto Supabase disponible.**

**Contexto:** la única cuenta conectada tiene un proyecto activo con tablas de una plataforma inmobiliaria (`properties`, `inquiries`). Aplicar allí el esquema de la barbería mezclaría dominios y podría afectar datos reales.

**Consecuencias:** el SQL queda versionado en `supabase/migrations` y documentado en `docs/SUPABASE.md`. Los scripts `check:*` validan el proyecto que se configure en `.env.local`. Para activar el modo Supabase hay que crear un proyecto nuevo y correr las migraciones (ver README).

---

## D-15 · 2026-12-10 · Aceptada

**Rutas con `React.lazy` y `Suspense`, salvo inicio.** El panel admin y las páginas internas se cargan bajo demanda; el inicio entra en el bundle principal.

**Contexto:** reducir el JS inicial de la home sin complicar el enrutado.

**Consecuencias:** `PagePlaceholder` se usa como fallback de Suspense. Los chunks se cachean por hash de Vite.

---

## D-16 · 2026-12-10 · Aceptada

**Proyecto Supabase nuevo para la barbería.** Se creó `mancebo-barberia` (`cyyogzoioghhqpgsbywd`, región `sa-east-1`) en la organización existente y se aplicaron las dos migraciones y el seed. Reemplaza el aplazamiento de D-14.

**Contexto:** hacía falta verificar el SQL, la RLS y el storage contra una base real sin tocar el proyecto inmobiliario. El plan gratuito permite un segundo proyecto sin costo; la confirmación de costo la resolvió el servidor de Supabase.

**Consecuencias:** `.env.local` apunta al proyecto nuevo y queda fuera de Git. Existe un usuario `admin@mancebo.com` con rol `admin` en `app_metadata`; su contraseña inicial se entregó fuera del repositorio y debe cambiarse. Los scripts `check:*` corren contra ese proyecto y pasan. El proyecto inmobiliario sigue intacto.

---

## D-17 · 2026-12-11 · Aceptada

**Panel admin con borrado físico, ocultar como acción recomendada y consultas en ruta propia.** Eliminar pide confirmación del navegador y borra la fila; la acción destacada para retirar algo de la web es ocultar (`active = false`). Reservas y consultas viven en `/admin/reservas` y `/admin/consultas` con el mismo componente. Las tablas del panel pasan a tarjetas por debajo de 900 px.

**Contexto:** el local no tiene personal técnico y necesita una operación reversible y clara; compartir el listado de reservas con el de consultas habría mezclado dos flujos con datos distintos. A 768 px la tabla de seis columnas más acciones se recortaba.

**Consecuencias:** borrar es definitivo y poco frecuente; ocultar conserva el historial y el orden. Un solo `AdminRequestsPage` parametrizado por `kind` evita duplicar la gestión de estados. La tabla deja de mostrarse como tabla antes del ancho en que las acciones se cortaban.

**Nota:** el email del admin usa `admin@mancebo.com` porque Supabase Auth rechazó `@mancebo.uy` como dominio de email inválido; es solo la cuenta de acceso al panel, no una dirección pública del local.

---

## D-18 · 2026-12-11 · Aceptada

**Dominio en un solo lugar: `VITE_SITE_URL`.** Un plugin de Vite genera `robots.txt` y `sitemap.xml` en cada build y reemplaza el token `__SITE_URL__` de `index.html` (canonical, Open Graph y JSON-LD). Ya no hay archivos estáticos con el dominio hardcodeado.

**Contexto:** el dominio placeholder aparecía en `index.html`, `public/robots.txt` y `public/sitemap.xml`. Cambiarlo exigía editar tres archivos y era fácil dejar uno viejo; la spec 08 pide que se reemplace en un solo lugar documentado.

**Consecuencias:** el dominio público se define solo en `VITE_SITE_URL` (con fallback `https://mancebo.uy` para el modo demo). El plugin también sirve ambos archivos en `npm run dev` y `npm run preview`, así que se verifican sin build. Si se agrega una ruta pública, actualizar `PUBLIC_PATHS` en `vite.config.js` y la tabla de metadata.

---

## D-19 · 2026-12-11 · Aceptada

**GitHub Pages como hosting de prueba, con Netlify como alternativa de producción.** El sitio se publica desde la rama `gh-pages` en <https://matt31101.github.io/Barberia/> con `npm run deploy:pages`. Se agregó `VITE_BASE_PATH` para servir el proyecto bajo `/Barberia/`, un `basename` en React Router, un plugin que copia `dist/index.html` a `dist/404.html` y un script que compila y empuja `dist` a `gh-pages`.

**Contexto:** el login de Netlify requería un navegador que no estaba disponible en la máquina y el CLI agotaba el tiempo de autorización. El repositorio ya estaba en GitHub y es público, así que Pages permitía publicar sin otra cuenta. Se intentó un workflow de GitHub Actions, pero el push fue rechazado porque el token OAuth almacenado no tiene el scope `workflow`; en vez de pedir otra credencial se optó por la rama `gh-pages`. Después, desde la web de GitHub se creó un workflow `static.yml` que subía el repo sin compilar y rompía el sitio; se deshabilitó por API y quedó inactivo.

**Consecuencias:** la URL pública actual es `https://matt31101.github.io/Barberia/`. El deploy es manual (`npm run deploy:pages`), no automático en cada push. GitHub Pages no permite headers HTTP personalizados y devuelve `404.html` con estado 404 en rutas profundas; para el dominio definitivo conviene Netlify, que ya tiene CSP, headers y redirect 200 en `netlify.toml`. Al pasar a Netlify o a un dominio propio hay que vaciar `VITE_BASE_PATH` y actualizar `VITE_SITE_URL`.

---

## D-20 · 2026-12-11 · Aceptada

**Paleta oscura con acento latón y botones pill.** El sitio pasa de fondo claro dominante a negro cálido (`#13100e`) con texto crema (`#f2ede2`), acento dorado (`#c9a26a`) y panel `#1c1815`. Los h1/h2 van en mayúsculas, la palabra clave del título va en dorado, la navegación usa pills (activa en dorado) y los botones son pills (sólido en latón con texto negro). El rojo ladrillo queda como `--error` y el verde como `--success`; la banda de testimonios es dorada con texto oscuro.

**Contexto:** el cliente pidió usar como modelos `barberiamontevideo.uy` (negro total, acento dorado, display en mayúsculas) y `calefonesyhornos.vercel.app` (negro cálido, pills, bandas) con una "paleta de oscuros". El tema anterior claro/oscuro se resolvía con modificadores `on-*`; se invirtió el `:root` y se reasignaron los tokens para no tocar el layout.

**Consecuencias:** `--bone/--bone-soft/--sand` son ahora fondos oscuros, `--ink` es texto crema, `--brick` y `--brass` son el mismo dorado, y `--forest` es una banda cálida alternativa. Los botones de la banda dorada invierten su esquema (panel oscuro con texto latón). Lighthouse de accesibilidad queda en 100 en las rutas públicas y en `/admin`. Si se vuelve a un tema claro hay que rehacer el mapa de tokens (D-20).

---

## D-21 · 2026-12-11 · Aceptada

**Componentes de React Bits copiados como fuente propia, sin dependencias nuevas.** Se agregaron `ShinyText` (brillo metálico en los acentos de los h1 de inicio y equipo), `GradientText` (degradado dorado en el h1 de servicios), `SpotlightCard` (resplandor que sigue el mouse en las tres tarjetas destacadas del inicio) y `DotGrid` (fondo de puntos interactivos detrás del hero). Todos viven en `src/components/reactbits/` copiados desde `https://reactbits.dev/r/<Componente>-JS-CSS` (variante JavaScript + CSS) y usan WebGL2/Canvas/rAF propio: **no suman npm**.

**Contexto:** el cliente pidió usar componentes estéticos de `reactbits.dev`. La regla del repo exige no inventar código de React Bits; se usó el registry oficial y se verificó que los cuatro componentes no importen librerías externas.

**Consecuencias:** el código es editable como propio; actualizarlo exige re-copiarlo del registry. `DotGrid` es un canvas WebGL: se usa una vez por página, con `opacity` reducida y colores del tema; respeta `prefers-reduced-motion` internamente (queda estático). Si algún componente futuro del catalogo pide `gsap`, `motion`, `three` u `ogl`, registrar la dependencia antes de instalarla.

---

## D-22 · 2026-12-11 · Aceptada

**Loader propio de tijeras.** `ScissorsLoader` (componente y CSS propios, sin dependencias): tijerita dorada que abre y cierra cortando un mechón crema, integrado al `PagePlaceholder` de todas las rutas lazy y del panel. No existe un equivalente en el catálogo React Bits, así que se escribió a mano siguiendo la paleta.

**Contexto:** el cliente pidió una animación de carga con una tijera que corte, en los colores del tema. El catálogo no ofrece ese efecto específico; el archivo queda como fuente propia editable.

**Consecuencias:** animación por CSS (sin JS), 1.7 s por ciclo, `transform-origin` en el pivote; con `prefers-reduced-motion` la regla global la congela en el cuadro de reposo (tijera abierta, mechón entero). Si se cambia la paleta, el loader sigue los tokens (`--brick`, `--ink`, `--bone-soft`) automáticamente.

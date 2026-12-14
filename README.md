# MANCEBO Barbería

![Portada de MANCEBO](docs/screenshots/home.jpg)

Web pública y panel de administración para una barbería en Pocitos, Montevideo. La web muestra servicios, equipo, galería y contacto, y permite pedir un turno como **solicitud** (no es una agenda en tiempo real). El panel privado deja mantener el catálogo, subir fotos y gestionar reservas y consultas.

**Demo online:** https://matt31101.github.io/Barberia/

> **Modo demo:** la demo pública corre sin Supabase. Muestra el catálogo de referencia, la solicitud de turno se resuelve por WhatsApp y el panel queda deshabilitado hasta configurar las variables. La demo nunca simula una reserva confirmada ni guarda datos personales.

Proyecto React + Vite con Supabase como backend. Los datos de marca, dirección, teléfono y precios son placeholders hasta que el local entregue los definitivos (ver `docs/DECISIONES.md`, D-10).

## Qué mirar

- **Home editorial:** hero a pantalla completa, servicios, equipo, galería y CTA de reserva.
- **Servicios y equipo:** precios en pesos uruguayos, duración y perfiles de barbero.
- **Reservar:** formulario con validación de nombre, teléfono, servicio, barbero y fecha. En demo muestra el resumen y ofrece confirmar por WhatsApp.
- **Panel:** `/admin/login`, reservas, consultas, servicios y barberos (requiere Supabase y rol `admin`).
- **Calidad:** Lighthouse 100/100/100 en las rutas públicas; responsive, foco visible y `prefers-reduced-motion`.

## Stack

- React 19 + Vite 6, JavaScript (sin TypeScript).
- React Router DOM 7 con rutas en español y lazy loading.
- CSS propio con tokens en `src/styles/global.css`; fuente Archivo local. Tema oscuro con acento latón (D-20) y componentes de React Bits como fuente propia (D-21).
- Supabase: Postgres + RLS, Auth y Storage.
- Deploy actual en GitHub Pages desde la rama `gh-pages`; `netlify.toml` queda listo como alternativa para dominio propio y headers.
- Tests con `node --test`; lint con oxlint.

## Puesta en marcha

Requisitos: Node 22 o superior y npm.

```bash
npm install
cp .env.example .env.local   # en PowerShell: Copy-Item .env.example .env.local
npm run dev
```

La web queda en <http://localhost:5173>. Sin variables de Supabase arranca en **modo demo**: usa `src/data/fallbackContent.js`, no envía formularios y el panel muestra las instrucciones de conexión. La demo nunca simula una reserva confirmada.

Para verificar el build de producción:

```bash
npm run build
npm run preview
```

## Variables de entorno

Se cargan desde `.env.local` (ignorado por Git). En Netlify se configuran en **Site settings → Environment variables**. Para GitHub Pages, `npm run deploy:pages` fija `VITE_SITE_URL` y `VITE_BASE_PATH` y usa las variables de Supabase de `.env.local`. Nunca se usa `service_role` en el cliente ni en scripts.

| Variable | Obligatoria | Uso |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | No* | URL del proyecto Supabase. |
| `VITE_SUPABASE_ANON_KEY` | No* | Anon key pública; sujeta a RLS. |
| `VITE_SITE_URL` | Recomendada | URL pública sin barra final. Alimenta canonical, Open Graph, JSON-LD, `robots.txt` y `sitemap.xml`. |
| `VITE_BASE_PATH` | Solo GitHub Pages | Subdirectorio del sitio (`/Barberia/`). Vacío en Netlify o dominio propio. |
| `SUPABASE_ADMIN_EMAIL` | Solo scripts | Email admin para que `check:security` pruebe el insert público y lo borre. |
| `SUPABASE_ADMIN_PASSWORD` | Solo scripts | Contraseña de ese admin. Nunca se commitea con valor real. |

\* Sin las dos primeras la app corre en modo demo. `VITE_SITE_URL` cae a `https://mancebo.uy` si falta.

El dominio se define en **`VITE_SITE_URL`** y, en GitHub Pages, el subdirectorio en **`VITE_BASE_PATH`**. Vite genera `robots.txt`, `sitemap.xml` y reemplaza el token `__SITE_URL__` de `index.html` (JSON-LD, canonical y Open Graph). No hay que editar archivos públicos a mano.

## Estructura

```
src/
  App.jsx                 rutas públicas y admin
  pages/                  una página por ruta
  components/             UI reutilizable; admin/ para el panel
  context/                sesión y rol admin
  lib/                    APIs de Supabase, validación, formato, metadata
  data/fallbackContent.js catálogo de respaldo (modo demo)
  styles/global.css       tokens, tipografía y utilidades
public/images             fotos placeholder (Pexels)
public/fonts              Archivo WOFF2
supabase/migrations       esquema, RLS y bucket de storage
supabase/seed.sql         6 servicios y 3 barberos iniciales
scripts/                  checks de Supabase, base y seguridad
docs/                     constitución, producto, decisiones y Supabase
specs/                    spec, plan y tareas por etapa
```

## Backend Supabase

1. Crear un proyecto en Supabase.
2. En el SQL Editor, ejecutar en orden `supabase/migrations/20261210000000_initial_schema.sql`, `20261210010000_storage.sql` y `supabase/seed.sql`.
3. Copiar URL y anon key a `.env.local`.
4. Crear el usuario admin en **Authentication → Users**, asignarle `app_metadata.role = "admin"` y correr los `check:*`.

El detalle paso a paso, las políticas RLS, el bucket `barberia-images`, la creación del admin y la verificación están en [`docs/SUPABASE.md`](docs/SUPABASE.md).

## Panel de administración

Rutas: `/admin/login`, `/admin/reservas`, `/admin/consultas`, `/admin/servicios` y `/admin/barberos`. La sesión se restaura al recargar y se cierra con **Salir**. El acceso exige `app_metadata.role = "admin"`: una cuenta sin ese rol ve un aviso y no puede leer datos.

- **Servicios y barberos:** crear, editar, publicar/ocultar, destacar y eliminar. Ocultar es la acción recomendada; eliminar borra la fila y pide confirmación.
- **Imágenes:** JPEG, PNG, WebP o AVIF hasta 5 MB, al bucket público `barberia-images`.
- **Reservas y consultas:** listado con detalle, filtros por estado y cambio `nueva → contactada → cerrada`. Nunca se leen desde el cliente público.
- **Modo demo:** el panel no simula datos; indica qué variables faltan.

Antes de publicar, la contraseña inicial del admin se reemplazó por una definida por el cliente (no está en el repositorio); guárdala en el gestor de claves del local y cámbiala periódicamente.

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo. |
| `npm run build` | Build de producción en `dist/`. |
| `npm run preview` | Sirve `dist/` para probar el build. |
| `npm run lint` | oxlint sobre `src` y `tests`. |
| `npm test` | 26 pruebas de formato, validación y catálogo. |
| `npm run check:supabase` | Conectividad y lectura pública. |
| `npm run check:database` | Columnas, slugs, precios y duraciones del catálogo. |
| `npm run check:security` | RLS con anon: lecturas bloqueadas, escritura de catálogo denegada, insert público de una reserva y limpieza. |
| `npm run deploy:pages` | Build para GitHub Pages y push a la rama `gh-pages`. |

Los `check:*` requieren `.env.local`. Sin él informan `SKIP` y salen 0; con entorno configurado cualquier fallo sale 1.

## Calidad

- `npm run lint`, `npm test` y `npm run build` pasan.
- Paleta oscura con acento latón y tipografía display en mayúsculas (ver `docs/DECISIONES.md`, D-20).
- Metadata por ruta (title, description, canonical, robots y Open Graph), JSON-LD `HairSalon` y `noindex` en `/admin/*`.
- Lighthouse sobre el build servido con la CSP de producción: accesibilidad 100 y SEO 100 en `/`, `/servicios`, `/reservar`, `/galeria`, `/equipo`, `/contacto`, `/admin/login` y `/admin/reservas`.
- `netlify.toml` define CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` y redirect SPA. La CSP se validó sirviendo `dist/` con los mismos headers y sin errores de consola.
- Tests manuales de responsive en 360, 768 y 1280 sin desborde horizontal.

## Deploy en GitHub Pages

El sitio se publica desde la rama `gh-pages` en <https://matt31101.github.io/Barberia/>. No usa GitHub Actions: el deploy es un script local.

```bash
npm run deploy:pages
```

El script compila con `VITE_BASE_PATH=/Barberia/` y `VITE_SITE_URL=https://matt31101.github.io/Barberia`, copia `dist` a un commit limpio en `gh-pages` y lo empuja con `--force`. Pages está configurado con **Deploy from a branch → `gh-pages` / root**. `vite.config.js` copia `dist/index.html` a `dist/404.html` para que las rutas profundas resuelvan con React Router.

Si se conecta un dominio propio, cambiar `VITE_SITE_URL`, vaciar `VITE_BASE_PATH` y volver a desplegar. El script acepta esas dos variables por entorno.

> GitHub Pages sirve `404.html` con estado 404 en las rutas profundas y no permite headers HTTP personalizados. Para producción con dominio propio, CSP y redirect 200 conviene Netlify.

## Deploy alternativo en Netlify

`netlify.toml` define `npm run build`, `publish = "dist"`, Node 22, el redirect `/* → /index.html 200` y los headers de seguridad. Para usarlo:

1. Conectar el repositorio en Netlify.
2. Cargar `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` y `VITE_SITE_URL` en las variables del sitio; dejar `VITE_BASE_PATH` vacío.
3. Desplegar y probar recargas directas en `/servicios`, `/reservar` y `/admin/login`.
4. El repositorio no incluye credenciales de Netlify, así que ese deploy queda a cargo del cliente o del equipo.

## Reemplazo de placeholders

1. **Marca y contacto:** `src/lib/siteConfig.js` (nombre, dirección, teléfono, WhatsApp, email, Instagram, horarios, políticas).
2. **Catálogo de respaldo:** `src/data/fallbackContent.js` y `supabase/seed.sql` (servicios, precios, duraciones, barberos).
3. **Dominio:** `VITE_SITE_URL` y `VITE_BASE_PATH` al desplegar (script o Netlify) y en `.env.local` para desarrollo.
4. **Fotos:** reemplazar `public/images/*` por las del local y actualizar la tabla de créditos de `LICENCIA`.
5. **Textos legales:** `LICENSE`, `LICENCIA` y datos de contacto del footer.

## Limitaciones conocidas

- La reserva es una **solicitud**: no hay agenda en tiempo real ni confirmación automática.
- No hay pagos, señas, emails automáticos, chat ni analítica.
- El deploy es manual (`npm run deploy:pages`); no hay CI. Los `check:*` contra Supabase también se corren a mano.
- Las fotos son de Pexels hasta recibir las del local.
- El proyecto no incluye dominio, DNS ni certificados.

## Créditos y licencias

- Código: MIT, ver [`LICENSE`](LICENSE).
- Marca, textos y fotografías del local: ver [`LICENCIA`](LICENCIA).
- Fotografías placeholder de [Pexels](https://www.pexels.com/license/), con la lista de originales en `LICENCIA`.
- Tipografía Archivo (Omnibus-Type) bajo SIL Open Font License 1.1.

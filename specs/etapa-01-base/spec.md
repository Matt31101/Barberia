# Spec: Etapa 01 — Base

## Objetivo

Dejar el proyecto ejecutable con React 19 + Vite, tokens visuales, layout público, enrutado completo con páginas provisionales y configuración de entorno, sin lógica de negocio todavía.

## Usuarios

- **Visitante:** debe poder navegar entre secciones sin ver pantallas rotas.
- **Equipo técnico:** debe poder crear páginas y componentes sin reinventar estructura.

## Requisitos

### REQ-01 — Proyecto ejecutable

`npm install && npm run dev` levanta la app en el puerto 5173 y `npm run build` genera `dist/` sin errores.

**Hecho cuando:** ambos comandos terminan con código 0 y la home renderiza el layout.

### REQ-02 — Configuración centralizada

La marca, contacto, horarios y URL del sitio viven en `src/lib/siteConfig.js`. Las variables de entorno se documentan en `.env.example` y no hay secretos en el repo.

**Hecho cuando:** `grep -r "service_role" src` no devuelve nada y `.env.local` está ignorado.

### REQ-03 — Layout público

Header con navegación y CTA, `<main id="contenido">`, footer y botón de WhatsApp. El header se mantiene visible al hacer scroll.

**Hecho cuando:** en mobile el menú abre, cierra con Escape y devuelve el foco; el skip link aparece con Tab.

### REQ-04 — Rutas

Existen `/`, `/servicios`, `/reservar`, `/galeria`, `/equipo`, `/contacto` y 404. Cada ruta actualiza el título del documento.

**Hecho cuando:** navegar directo a una URL y recargar muestra la página correcta (redirect de Netlify en etapa 08).

### REQ-05 — Sistema visual base

Tokens de color, tipografía Archivo local, escala tipográfica, botones, foco visible y `prefers-reduced-motion` en `src/styles/global.css`.

**Hecho cuando:** no hay estilos inline y el foco se ve en todos los interactivos.

## Diseño

Paleta: bone `#EFEAE0`, ink `#131211`, brick `#A03A2C`, forest `#22352B`, brass `#C8A46B`. Bordes rectos, foto protagonista, sin sombras difusas.

Estados: `PagePlaceholder` como fallback de Suspense; `DataError` para fallos de datos.

## Casos límite

- Sin variables de entorno: la app funciona con contenido fallback.
- Ruta desconocida: 404 con enlaces de recuperación.
- Movimiento reducido: sin animaciones de entrada.

## Fuera de alcance

Datos reales de Supabase, admin, formularios funcionales y deploy.

## Dudas abiertas

Datos de marca definitivos (D-10): se usan placeholders documentados.

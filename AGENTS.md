# AGENTS.md

Guía operativa para agentes y personas que trabajen en este repositorio.

## Qué es este proyecto

Web pública y panel admin para **MANCEBO Barbería**, Montevideo. React 19 + Vite, JavaScript, CSS puro, React Router y Supabase. Las solicitudes de turno se guardan como reservas pendientes de confirmación; no hay agenda en tiempo real.

## Comandos

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/
npm run preview
npm run lint       # oxlint
npm test           # node --test
npm run check:supabase
npm run check:database
npm run check:security
```

Los tres `check:*` requieren `.env.local`. Sin él informan `SKIP` y salen 0.

## Mapa del código

- `src/App.jsx` — rutas, lazy loading, providers.
- `src/pages/` — una página por ruta; compone, no consulta Supabase.
- `src/components/` — presentacional y reutilizable; `admin/` para el panel.
- `src/lib/*Api.js` — única puerta a Supabase.
- `src/components/reactbits/` — componentes de React Bits copiados como fuente propia (ver `docs/REFERENCIAS.md`).
- `src/lib/validation.js` — reglas de validación del cliente.
- `src/data/fallbackContent.js` — catálogo de respaldo (modo demo).
- `src/styles/global.css` + CSS por componente/página.
- `supabase/migrations/` — esquema y storage; `seed.sql` — catálogo inicial.
- `docs/` — constitución, producto, decisiones y Supabase.
- `specs/etapa-XX/` — spec, plan y tareas por etapa.

## Reglas que no se negocian

1. No usar `service_role` en el cliente, scripts, tests ni documentación con valor real.
2. Toda tabla nueva debe nacer con RLS y policies explícitas; actualizar `docs/SUPABASE.md` y `scripts/check-security.mjs`.
3. El admin se valida con `app_metadata.role`, nunca con `user_metadata` ni con estado de React.
4. No leer reservas ni consultas desde el cliente público. La inserción pública siempre fuerza `status = 'nueva'`.
5. Precios en UYU con `Intl.NumberFormat("es-UY", { currency: "UYU" })`. Textos en español de Uruguay.
6. No agregar dependencias sin registrar la decisión en `docs/DECISIONES.md`.
7. No usar estilos inline; todo va en CSS.
8. Mantener accesibilidad: labels, foco visible, Escape en overlays, `prefers-reduced-motion`.

## Convenciones

- Componentes y páginas en PascalCase; hooks y utilidades en camelCase.
- Un componente por archivo, con su CSS homónimo.
- Rutas en español, slugs en minúsculas con guiones.
- Nombres de tablas y columnas en inglés; textos de interfaz en español.
- Commits: `etapa-N: descripción breve` (una etapa = un commit funcional).
- No commitear `.env.local`, `dist/`, `node_modules/`.

## Flujo de trabajo

1. Leer `docs/constitution.md`, la spec de la etapa y `docs/DECISIONES.md`.
2. **Si la tarea toca diseño, estética o crea una página: leer `docs/REFERENCIAS.md` primero** (modelos barberiamontevideo.uy, Calefones & Hornos y catálogo React Bits, con su skill `barberia-referencias`).
3. Implementar tareas de 20–30 minutos, marcarlas en `tasks.md`.
4. Verificar con comandos reales antes de decir que está listo.
5. Actualizar documentación en el mismo commit.
6. Si falta un dato de negocio, usar placeholder en `src/lib/siteConfig.js` y registrarlo en `docs/DECISIONES.md`.

## Estado conocido

- Backend aplicado en el proyecto Supabase `mancebo-barberia` (`cyyogzoioghhqpgsbywd`); `.env.local` lo apunta y los `check:*` pasan (D-16, reemplaza a D-14).
- Panel admin operativo en `/admin` con login, CRUD de servicios y barberos, imágenes y gestión de reservas/consultas.
- Datos de marca y contacto son placeholders (D-10).
- Las fotos son de Pexels (D-09) hasta recibir las del local.

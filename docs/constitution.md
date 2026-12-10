# Constitución del proyecto

Principios no negociables. Si una tarea entra en conflicto con este documento, se cambia la tarea o se registra una enmienda en `docs/DECISIONES.md`.

## 1. Alcance definido por spec

Ninguna funcionalidad se implementa sin una spec en `specs/` con requisitos verificables y una sección "Fuera de alcance". El MVP es: web pública, solicitud de reservas, consultas de contacto, panel admin con CRUD de servicios y barberos, y gestión de reservas/consultas.

**Verificación:** cada PR o etapa referencia su carpeta de spec y marca las tareas en `tasks.md`.

## 2. Separación de responsabilidades

- `pages/` compone pantallas; no habla con Supabase directamente.
- `components/` es presentacional y reutilizable; recibe props, no consulta datos.
- `lib/*Api.js` es la única puerta a Supabase.
- `lib/validation.js` concentra las reglas de validación.
- `styles/` y los CSS por componente definen la presentación; no hay estilos inline salvo cálculos dinámicos inevitables.

**Verificación:** un componente de `components/` que importe `supabaseClient` es un error de revisión.

## 3. Simplicidad primero

React + Vite + CSS puro + React Router + Supabase. No se agregan dependencias sin justificarlo en `DECISIONES.md` (qué problema resuelve, qué alternativa se descartó, costo de mantenimiento). No se introduce TypeScript, Tailwind, estado global ni librerías de UI en el MVP.

**Verificación:** `package.json` solo contiene dependencias listadas en la decisión D-01.

## 4. Seguridad por defecto

- RLS activa en todas las tablas de `public`.
- El cliente usa exclusivamente la anon key. `service_role` nunca aparece en el repo ni en el bundle.
- El rol admin se valida contra `app_metadata.role` (no editable por el usuario) y se vuelve a validar en las policies.
- Toda entrada del usuario se valida en el cliente y se restringe con constraints y policies en la base.
- No se registran datos personales en consola ni en analytics.

**Verificación:** `npm run check:security` falla si `anon` puede leer reservas o escribir catálogo. `grep -r "service_role"` no devuelve claves.

## 5. Accesibilidad operativa

- Navegación completa por teclado, foco visible, jerarquía de encabezados correcta.
- Formularios con `<label>` asociado, errores anunciados (`role="alert"`, `aria-invalid`) y texto de ayuda cuando hace falta.
- Contraste mínimo AA para texto y controles.
- `prefers-reduced-motion` desactiva animaciones no esenciales.
- El menú móvil se cierra con Escape y devuelve el foco al botón que lo abrió.

**Verificación:** recorrido manual con Tab en cada página y viewport 360 px, 768 px y 1280 px.

## 6. Verificación real

Una tarea está hecha cuando el comando que la prueba se ejecutó y pasó, no cuando el código "parece correcto". Los comandos oficiales son:

```bash
npm run lint
npm test
npm run build
npm run check:supabase
npm run check:database
npm run check:security
```

Los checks de Supabase se ejecutan contra un proyecto configurado en `.env.local`; sin configuración informan `SKIP` y no fingen éxito.

## 7. Decisiones documentadas

Toda decisión que afecte arquitectura, modelo de datos, seguridad, diseño o deploy se registra en `docs/DECISIONES.md` con fecha, contexto, alternativas y consecuencias. Las decisiones de negocio pendientes viven como placeholders explícitos en `src/lib/siteConfig.js`.

## 8. Cambios revisables

- Un commit por etapa: `etapa-N: descripción breve`.
- Cambios chicos, con intención clara, sin archivos generados (`dist/`, `node_modules/`).
- No se borran archivos ajenos sin consultar.
- El README se mantiene verdadero: si un comando o una ruta cambia, se actualiza en el mismo commit.

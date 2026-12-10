---
description: Revisar un cambio en cinco ejes y entregar un reporte priorizado con evidencia.
---

# Revisar código

Revisá el cambio indicado en `$ARGUMENTS` (rama, commit, diff o archivos). Si no se especifica, revisá el diff contra `main`. Por defecto **no modifiques código**: entregá un reporte. Solo corregí si el usuario lo pide explícitamente.

## 1. Delimitar

- Ejecutá `git diff --stat` y `git diff` (o `git show`) para ver el alcance real.
- Leé la spec de la etapa si existe, para juzgar contra lo pedido y no contra gustos.
- Identificá qué capas toca: datos/migraciones, `*Api.js`, componentes, CSS, rutas, configuración.

## 2. Correctitud

- ¿El flujo hace lo que dice la spec? ¿Cubre error, vacío y éxito?
- ¿Hay condiciones de carrera, doble envío, `setState` tras desmontar, `useEffect` con dependencias mal puestas?
- ¿Se respetan las reglas de negocio: estados `nueva/contactada/cerrada`, fechas no pasadas, precios en UYU?
- ¿Los bordes están cubiertos: dato nulo, lista vacía, Supabase caído, sesión expirada?

## 3. Seguridad

- ¿Aparece `service_role` en cliente, `VITE_*`, logs o repo? Es bloqueante.
- ¿La RLS permite leer `bookings` o `inquiries` a anon? ¿Se puede escribir `services` sin ser admin?
- ¿El cliente puede setear `status`, `price_uyu` o `created_at`?
- ¿Se validan datos del usuario en la base y no solo en el formulario?
- ¿Hay XSS por `dangerouslySetInnerHTML`, URLs sin sanitizar o datos de Supabase renderizados como HTML?
- ¿Se filtraron secretos, `.env.local` o datos personales en el diff?

## 4. Accesibilidad

- Labels asociados, foco visible, orden de tabulación, contraste, headings sin saltos, `aria-live` en mensajes de estado.
- ¿El componente nuevo se puede usar con teclado y con lector de pantalla?
- ¿Se respeta `prefers-reduced-motion`?

## 5. Rendimiento y consistencia

- Imports pesados sin `lazy`, consultas sin límite u orden, `select *` innecesario, renders repetidos.
- ¿Se usa `src/lib/*Api.js` en vez de Supabase directo en la página?
- Convenciones: nombres, CSS por componente, tokens en `:root`, textos es-UY, formato con `format.js`.
- Duplicación: lógica repetida entre páginas o componentes que debería extraerse.
- ¿El cambio agrega dependencias sin justificar o estilos fuera del sistema?

## 6. Verificación

- Corré `npm run lint`, `npm test` y `npm run build`. Si fallan, es un hallazgo.
- Si el entorno lo permite, probá la ruta afectada en 360 y 1280.
- No asumas que un test que pasa cubre el cambio; mirá qué testea.

## 7. Reporte

Ordená los hallazgos por severidad, cada uno con archivo y línea:

- **P0 — bloqueante**: seguridad, pérdida de datos, flujo roto en producción.
- **P1 — alto**: bug funcional, accesibilidad grave, incumplimiento de la spec.
- **P2 — medio**: deuda, inconsistencia, caso borde sin cubrir.
- **P3 — bajo**: estilo, nombres, mejoras opcionales.

Para cada hallazgo: qué pasa, por qué importa, evidencia (código o comando) y fix sugerido en una línea. Cerrá con un veredicto: aprobar, aprobar con cambios o rechazar, y el resumen de lo que sí está bien.

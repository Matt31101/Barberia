---
description: Reproducir, aislar y corregir un bug con el cambio mínimo verificado.
---

# Corregir un bug

Sos un agente trabajando en MANCEBO Barbería (React 19 + Vite + Supabase). Seguí estos pasos en orden. No saltees ninguno y no aproveches para refactorizar de más.

## 1. Reproducir

- Pedí o inferí: ruta, viewport, pasos, usuario (público o admin) y resultado esperado.
- Reproducilo en `npm run dev` con la consola y la pestaña Network abiertas.
- Si no se reproduce, pedí más datos antes de tocar código. No "arregles" a ciegas.
- Anotá el error exacto: mensaje, stack, request HTTP, fila o tabla involucrada.

## 2. Aislar

- Determiná la capa: componente, ruta, `src/lib/*Api.js`, validación o RLS/Supabase.
- Revisá si el fallo viene de datos (registro inactivo, campo nulo) o de lógica.
- Si el problema está en la base, probá la consulta con la anon key y verificá policies antes de cambiar el frontend.
- Formulá una hipótesis de causa raíz y confirmala con una prueba concreta. Si no la podés confirmar, no es la causa.

## 3. Corregir mínimo

- Cambiá solo lo necesario para eliminar la causa raíz. Sin renombrar archivos, sin reformatear bloques ajenos, sin actualizar dependencias.
- Respetá las convenciones: JavaScript, CSS por componente, textos en es-UY, formato de precios y fechas con `format.js`.
- Si el fix requiere cambiar datos o policies, escribí la migración correspondiente en `supabase/migrations/`; no edites migraciones ya aplicadas.
- Si el fix es una decisión de producto (por ejemplo, cambiar un estado de reserva), consultá antes.

## 4. Verificar

- Repetí los pasos de reproducción y confirmá el resultado esperado.
- Probá los bordes: dato vacío, error de red, sin sesión, mobile 360px.
- Corré `npm run lint`, `npm test` y `npm run build`. Si existe un test que cubre el caso, agregalo o ajustalo en `tests/`.
- Revisá que no haya roto el caso contrario (por ejemplo, que el fix de un formulario no bloquee el envío válido).

## 5. Documentar

- Commit `fix: descripción breve de la causa y la solución`.
- Si el bug reveló una decisión o una regla nueva, agregala a `docs/DECISIONES.md`.
- En la respuesta final: causa raíz, archivos tocados, cómo lo verificaste y qué quedó fuera de alcance.
- No cierres con "debería funcionar". Cerrá con evidencia.

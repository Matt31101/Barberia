---
description: Ejecutar una spec existente tarea por tarea con verificación real en cada paso.
---

# Implementar una spec

Vas a ejecutar la spec indicada en `$ARGUMENTS` (carpeta dentro de `specs/` o etapa). Si no se indica, listá las specs disponibles y preguntá cuál.

## 1. Preparar

- Leé completa `spec.md`, `plan.md` y `tasks.md` antes de tocar código.
- Cargá las skills del dominio involucrado.
- Verificá el estado del repo: `git status`, rama actual y si hay cambios sin commitear. No mezcles trabajo ajeno con esta implementación.
- Confirmá que el entorno levanta: `npm install` si hace falta y `npm run dev`.

## 2. Ordenar

- Revisá que las tareas estén en orden de dependencia (datos antes que UI). Si no lo están, reordená `tasks.md` y explicá por qué.
- Detectá tareas ambiguas o que contradicen la spec. Resolvelas con el usuario antes de avanzar; no inventes alcance.
- Marcá las tareas que ya están hechas y no las rehagas.

## 3. Ejecutar

Para cada tarea:

1. Leé la tarea y su criterio de verificación.
2. Hacé el cambio mínimo que la completa.
3. Verificá en el momento: abrir la ruta, correr el test puntual o consultar la base.
4. Marcá `- [x]` en `tasks.md` solo si la verificación pasó.
5. Si algo falla, corregí o detenete y reportá; no marques la tarea como hecha "para seguir".

Reglas:

- JavaScript y CSS puro, convenciones de `barberia-maestro`.
- Migraciones nuevas en `supabase/migrations/`, nunca editar una aplicada.
- Consultas a Supabase solo desde `src/lib/*Api.js`.
- Nada de `service_role` en el cliente.

## 4. Verificación final

- Recorré los criterios de aceptación de `spec.md` y anotá evidencia de cada uno.
- Probá el flujo en 360 y 1280, con teclado, y los estados de error y vacío.
- Corré `npm run lint`, `npm test` y `npm run build`.
- Revisá que no haya quedado código muerto, `console.log` ni datos de prueba.

## 5. Cerrar

- Commit por tarea o por bloque, formato `etapa-N: descripción breve`.
- Actualizá `docs/SUPABASE.md` si cambió el esquema y `docs/DECISIONES.md` si tomaste una decisión.
- Informá: tareas completadas, tareas pendientes con motivo, comandos ejecutados y su resultado.
- No declares la spec terminada si queda alguna tarea abierta sin justificar.

---
description: Escribir spec, plan y tasks de una funcionalidad nueva y después implementarla.
---

# Nueva funcionalidad

Vas a construir la funcionalidad indicada en `$ARGUMENTS`. Primero se especifica, después se implementa. No escribas código de producción antes de tener la spec.

## 1. Entender

- Leé `barberia-maestro` y la skill del dominio que corresponda (frontend, backend, SEO, etc.).
- Revisá `specs/_plantilla/` y la etapa vigente para usar el mismo formato.
- Si la funcionalidad toca datos, revisá `docs/SUPABASE.md` y el esquema actual.
- Hacé las preguntas necesarias. Si algo no se puede decidir sin el cliente, dejalo como supuesto explícito en la spec.

## 2. Spec

Creá `specs/etapa-NN-<slug>/spec.md` (o la carpeta de la etapa actual si aplica) con:

- Problema y para quién.
- Alcance: qué incluye y qué no.
- Flujo de usuario paso a paso.
- Cambios de datos: tablas, columnas, policies, bucket.
- Criterios de aceptación verificables, uno por línea.
- Supuestos y preguntas abiertas.

## 3. Plan

En `plan.md`:

- Archivos a crear o modificar, agrupados por capa.
- Migración necesaria (nombre y orden) y si requiere seed.
- Riesgos: RLS mal configurada, estados sin cubrir, impacto en SEO.
- Estrategia de prueba: qué se verifica manualmente y qué con `node:test`.

## 4. Tasks

En `tasks.md`, lista numerada y accionable (`- [ ]`). Cada tarea debe caber en un cambio y terminar con su verificación. Incluí como mínimo: datos, API, UI, estados, accesibilidad, responsive, SEO si es pública, documentación.

Mostrá spec, plan y tasks antes de implementar. Si el usuario ya autorizó el trabajo, continuá; si no, esperá confirmación.

## 5. Implementar

- Seguí el orden de `tasks.md`: base de datos → `*Api.js` → componentes → página → estados → pruebas.
- Commits chicos por tarea o por etapa, formato `etapa-N: descripción`.
- No agregues dependencias ni cambies decisiones sin anotarlo en `docs/DECISIONES.md`.

## 6. Verificar

- Recorré los criterios de aceptación uno por uno y marcá la evidencia.
- Probá el flujo completo en 360 y 1280, con teclado y con error de red.
- Corré `npm run lint`, `npm test` y `npm run build`. Agregá tests de la lógica nueva.
- Actualizá `tasks.md` (checkboxes), `docs/SUPABASE.md` si cambió el esquema y el README si cambió el setup.

## 7. Cerrar

- Resumí qué se construyó, qué quedó pendiente y qué supuestos se tomaron.
- Enlazá la spec y el commit.

# Plan: Etapa 06 — Admin CRUD

## Archivos afectados

- `src/context/auth-context.js`, `AuthProvider.jsx`.
- `src/components/ProtectedRoute.jsx`, `admin/AdminLayout.jsx`, `AdminGate.jsx`, `AdminTable.jsx` y CSS.
- `src/pages/admin/LoginPage.jsx`, `AdminServicesPage.jsx`, `AdminBarbersPage.jsx`, `AdminBookingsPage.jsx` y CSS.
- `src/lib/adminApi.js`, `servicesApi.js`, `barbersApi.js`, `bookingsApi.js`, `inquiriesApi.js`, `validation.js`, `slug.js`.
- `src/App.jsx` — rutas anidadas.

## Arquitectura

`AuthProvider` mantiene `session`, `user`, `isAdmin`, `loading`. Se suscribe a `onAuthStateChange` y deriva el rol de `session.user.app_metadata.role`.

Rutas:

```
/admin/login            LoginPage
/admin                  AdminGate → AdminLayout
  index                 redirect a reservas
  reservas              AdminBookingsPage
  servicios             AdminServicesPage
  barberos              AdminBarbersPage
```

`adminApi` concentra escrituras y subida de archivos. Las páginas de admin llaman a `servicesApi`/`barbersApi` con `{ includeInactive: true }`, que exige sesión admin por RLS.

Cada página de CRUD maneja `mode: list | form`, `editing`, `form`, `errors`, `busy`, `feedback`. La tabla se refresca tras guardar.

`AdminTable` es presentacional: columnas, filas, estado vacío y slot de acciones.

## Decisiones

- D-03 rol en app_metadata (el gate de UI no es la seguridad).
- La eliminación es física, con confirmación; ocultar (`active = false`) es la acción recomendada.
- No hay editor de textos de la home: el alcance es catálogo.

## Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| RLS mal probada | Admin bloqueado o datos expuestos | check:security + prueba manual con usuario sin rol |
| Formularios largos en mobile | Mala operación | Una columna, labels arriba, acciones sticky |
| Estados de guardado ambiguos | Doble click | `busy` + botón deshabilitado + feedback |
| Subida de archivos sin validar | Bucket rechaza | Validar MIME/tamaño antes y mostrar error |

## Verificación

- Login válido/inválido, logout, recarga.
- Usuario sin rol admin: acceso denegado.
- Crear/editar/ocultar/eliminar servicio y barbero.
- Subir imagen y verla en el sitio público.
- Cambiar estados de reserva y consulta.
- 360 / 768 / 1280 y teclado.

## Orden

1. Auth y gate.
2. Layout admin y tabla.
3. Servicios.
4. Barberos + storage.
5. Reservas y consultas.
6. QA de permisos y mobile.

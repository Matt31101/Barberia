# Tareas: Etapa 06 — Admin CRUD

- [x] **T-01 — AuthProvider**
  - Hecho cuando: sesión, rol y logout funcionan y se restauran al recargar.
- [x] **T-02 — Login**
  - Hecho cuando: valida campos, muestra error genérico y redirige si ya hay sesión.
- [x] **T-03 — ProtectedRoute / AdminGate**
  - Hecho cuando: sin sesión redirige y sin rol muestra acceso denegado.
- [x] **T-04 — AdminLayout**
  - Hecho cuando: navegación, email del usuario y logout visibles en desktop y mobile.
- [x] **T-05 — AdminTable**
  - Hecho cuando: soporta carga, vacío, error y acciones.
- [x] **T-06 — CRUD servicios**
  - Hecho cuando: crear/editar/ocultar/destacar/eliminar funcionan con validación.
- [x] **T-07 — CRUD barberos**
  - Hecho cuando: idem, con foto.
- [x] **T-08 — Upload de imágenes**
  - Hecho cuando: valida tipo/tamaño, sube y devuelve URL pública.
- [x] **T-09 — Reservas**
  - Hecho cuando: lista con detalle y cambia estado con persistencia.
- [x] **T-10 — Consultas**
  - Hecho cuando: pestaña propia con los mismos estados.
- [x] **T-11 — QA de permisos**
  - Hecho cuando: un usuario sin rol no puede leer ni escribir.

## Cierre

- [x] lint, test, build
- [x] Commit `etapa-6: panel admin con auth y CRUD`

## Verificación registrada

- Login con credenciales inválidas: mensaje genérico; con credenciales válidas entra a `/admin/reservas` y la sesión sobrevive al recargar.
- Servicios: alta con slug automático, edición de precio, destacado, ocultar/publicar y eliminar; la web pública y la home reflejan los cambios al recargar.
- Barberos: alta con subida de foto real al bucket, edición, ocultar/publicar y eliminar; `/equipo` muestra y deja de mostrar la foto.
- Reservas y consultas: cambio de estado `nueva → contactada → cerrada` persistido tras recargar.
- Usuario sin rol admin: el panel muestra "Esta cuenta no es administradora" y solo permite cerrar sesión.
- Responsive: 390 px y 768 px sin desborde horizontal; tablas convertidas en tarjetas desde 900 px. Foco visible (borde brick; brass sobre fondo oscuro) en enlaces, navegación y acciones.
- Base limpia al cierre: 6 servicios, 3 barberos, 0 reservas, 0 consultas, 1 usuario (admin).

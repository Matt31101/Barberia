# Spec: Etapa 06 — Admin: auth, CRUD y gestión

## Objetivo

Dar al local un panel protegido para mantener servicios y barberos, subir imágenes y gestionar reservas y consultas.

## Usuarios

- **Admin:** persona del local, sin formación técnica. Necesita operar en el celular y en la compu del mostrador.
- **Visitante:** nunca accede al panel; si llega, ve login o acceso denegado.

## Requisitos

### REQ-01 — Login

`/admin/login` con email y contraseña de Supabase Auth. Errores genéricos ("Email o contraseña incorrectos"). Si ya hay sesión admin, redirige a `/admin/reservas`.

**Hecho cuando:** credenciales válidas entran al panel y el refresco de página mantiene la sesión.

### REQ-02 — Protección de rutas

`AdminGate` envuelve las rutas privadas: carga → placeholder; sin sesión → redirect a login con `from`; sesión sin rol admin → pantalla de acceso denegado con opción de cerrar sesión.

**Hecho cuando:** `/admin/servicios` sin sesión no muestra datos y vuelve al login tras autenticarse.

### REQ-03 — CRUD de servicios

Listar (incluidos inactivos), crear, editar, publicar/ocultar, marcar destacado, eliminar con confirmación. Campos de la entidad + imagen.

**Hecho cuando:** un cambio se refleja en `/servicios` y en la home tras recargar.

### REQ-04 — CRUD de barberos

Listar, crear, editar, publicar/ocultar, eliminar con confirmación, subir foto.

**Hecho cuando:** el barbero activo aparece en `/equipo` con su foto.

### REQ-05 — Gestión de reservas

Listar reservas con datos de contacto, servicio, barbero, fecha preferida y mensaje. Cambiar estado `nueva → contactada → cerrada`. Sin posibilidad de editar datos del cliente.

**Hecho cuando:** el estado persiste y se refleja al recargar; el botón muestra estado de guardado.

### REQ-06 — Gestión de consultas

Misma lógica que reservas, en pestaña separada, con el mensaje completo.

**Hecho cuando:** se puede pasar una consulta a `contactada` y `cerrada`.

### REQ-07 — Imágenes

Subida a `barberia-images` con validación de tipo y tamaño (≤ 5 MB), preview y opción de pegar URL manual. Rechazo con mensaje claro.

**Hecho cuando:** la imagen subida se ve en el formulario y en la web pública.

### REQ-08 — Estados y errores

Carga, vacío, error con reintento en cada tabla. Errores de escritura visibles y accionables. Confirmación de guardado.

**Hecho cuando:** simular un error de red muestra mensaje y no pierde el formulario.

## Diseño

Panel utilitario: barra superior ink, navegación lateral en desktop y tabs en mobile, tablas que se convierten en tarjetas. Sin efectos decorativos que estorben. Formularios en panel lateral o bloque superior, con acciones primaria/secundaria claras.

## Casos límite

- Sesión expirada a mitad de una edición: el error de RLS se muestra y se pide volver a entrar.
- Slug duplicado: error de base legible, sin perder el formulario.
- Eliminar el último servicio: permitido, la web muestra estado vacío.
- Sin Supabase configurado: el panel no finge funcionar; muestra instrucciones.
- Imagen pesada: se rechaza antes de subir.

## Fuera de alcance

Roles staff con permisos parciales, edición de la home, historial de cambios, exportar CSV.

## Dudas abiertas

Email del admin real (se documenta `admin@mancebo.uy` como ejemplo).

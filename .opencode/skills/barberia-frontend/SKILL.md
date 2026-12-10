---
name: barberia-frontend
description: Patrones de React 19, rutas, estados y acceso a datos en MANCEBO Barbería; usar al escribir o refactorizar componentes y páginas.
---

# Frontend — React 19 + Vite

## Componentes

- Función con `export default function Nombre()`, sin clases, sin HOCs. Hooks solo en el nivel superior.
- Componentes de presentación reciben props explícitas y no conocen Supabase. Páginas orquestan, `src/lib/*Api.js` habla con la base.
- Un componente = un archivo + su CSS hermano. Si necesita más de ~150 líneas o dos responsabilidades, partirlo.
- Listas siempre con `key` estable (`item.id`, nunca el índice si la lista se reordena).
- No crear estado global nuevo: el único contexto global es `AuthProvider`. Filtros y tabs son estado local de página.

```jsx
export default function ServiceCard({ service, onReserve }) {
  return (
    <article className="service-card">
      <h3 className="service-card__name">{service.name}</h3>
      <p className="service-card__price">{formatPrice(service.price_uyu)}</p>
      <button type="button" className="btn btn--ghost" onClick={() => onReserve(service.id)}>
        Reservar
      </button>
    </article>
  );
}
```

## Rutas y carga diferida

- `App.jsx` define las rutas; `Layout` envuelve las públicas con `Header` y `Footer`.
- Páginas con `React.lazy` + `Suspense` con fallback de página (no spinner suelto), salvo `HomePage` que puede ir eager.
- Admin detrás de `ProtectedRoute`: sin sesión redirige a `/admin/login` conservando `location.state.from`.
- 404 con `path="*"` y `NotFoundPage`, nunca pantalla en blanco.
- Al cambiar de ruta, scroll al top y foco en el `h1` o en el main.

## Estados de datos

Toda pantalla que lee datos cubre cuatro estados:

1. **loading**: skeleton con la forma del contenido, `aria-busy="true"`.
2. **error**: `DataError` con mensaje en es-UY y botón "Reintentar" que vuelve a llamar a la API.
3. **empty**: texto útil + CTA (por ejemplo, "Todavía no hay turnos para hoy").
4. **success**: contenido real.

Nunca renderizar `null` mientras carga ni dejar un error silencioso en consola.

## Acceso a datos

- Cada módulo `*Api.js` envuelve Supabase y devuelve `{ data, error }` normalizado; no propaga errores crudos de PostgREST a la UI.
- En `useEffect`, cancelar con flag `let active = true` o `AbortController` para evitar `setState` tras desmontar.
- Las mutaciones devuelven un resultado explícito y la página decide el mensaje. No mostrar `error.message` técnico al usuario.
- El formulario de reserva usa `src/lib/validation.js`; la validación del cliente es UX, la de la base es la que manda.

```js
const { data, error } = await listServices();
if (error) setStatus("error");
else setServices(data ?? []);
```

## CSS

- `global.css` solo tokens, reset, tipografía, utilidades y botones base. El resto va en el CSS del componente.
- Clases con prefijo del componente y BEM liviano: `.service-card`, `.service-card__price`, `.service-card--featured`.
- Sin estilos inline. Los valores dinámicos se resuelven con una clase o una variable CSS definida en el CSS del componente.
- No usar `!important` para ganar especificidad; ordenar el CSS por bloque.
- Estados `:hover`, `:focus-visible`, `:disabled` definidos en cada componente interactivo.

## Accesibilidad

- Un solo `h1` por página; jerarquía de headings sin saltos.
- Landmarks: `header`, `nav`, `main`, `footer`; link "Saltar al contenido".
- Todo input con `<label htmlFor>`; errores asociados con `aria-describedby` y `aria-invalid`.
- Botones con texto, no solo icono. Iconos decorativos con `aria-hidden="true"`.
- Mensajes de éxito y error de formularios en un contenedor `role="status"` / `aria-live="polite"`.
- Navegación completa con teclado y foco visible en ambos temas (claro y oscuro).

## Errores a evitar

- Llamar `supabase.from(...)` dentro de una página.
- Duplicar fetching en varios componentes de la misma pantalla.
- Usar `useEffect` para derivar estado que se calcula en render.
- Meter `async` en el callback de `useEffect`.
- Renderizar precios o fechas sin `format.js` / `Intl es-UY`.
- Importar páginas admin en el bundle público sin `lazy`.

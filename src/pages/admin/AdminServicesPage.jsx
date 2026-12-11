import { useCallback, useEffect, useRef, useState } from "react";
import AdminTable from "../../components/admin/AdminTable";
import ImageField from "../../components/admin/ImageField";
import {
  adminDeleteService,
  adminListServices,
  adminSaveService,
  adminSetServiceActive,
  adminSetServiceFeatured,
} from "../../lib/adminApi";
import { categoryLabel } from "../../lib/servicesApi";
import { formatDuration, formatPrice } from "../../lib/format";
import { slugify } from "../../lib/slug";
import {
  SERVICE_CATEGORY_OPTIONS,
  SERVICE_FIELD_ORDER,
  firstErrorField,
  validateService,
} from "../../lib/validation";
import { useDocumentTitle } from "../../lib/useDocumentTitle";
import "./AdminCatalog.css";

const EMPTY = {
  name: "",
  slug: "",
  description: "",
  duration_min: "45",
  price_uyu: "",
  category: "corte",
  active: true,
  featured: false,
  image_url: "",
  sort_order: "0",
};

function toForm(row) {
  return {
    name: row.name,
    slug: row.slug,
    description: row.description ?? "",
    duration_min: String(row.duration_min),
    price_uyu: String(row.price_uyu),
    category: row.category,
    active: row.active,
    featured: row.featured,
    image_url: row.image_url ?? "",
    sort_order: String(row.sort_order ?? 0),
  };
}

function focusField(field) {
  const target =
    field === "image_url" ? "service-image-url" : `service-${field}`;
  document.getElementById(target)?.focus();
}

export default function AdminServicesPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [mode, setMode] = useState("list");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [rowBusy, setRowBusy] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const formRef = useRef(null);

  useDocumentTitle({
    title: "Servicios del panel",
    path: "/admin/servicios",
    noindex: true,
  });

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    const { data, error } = await adminListServices();
    setRows(data ?? []);
    setLoadError(error);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  function startCreate() {
    setMode("create");
    setEditing(null);
    setForm(EMPTY);
    setErrors({});
    setFeedback(null);
    requestAnimationFrame(() =>
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  }

  function startEdit(row) {
    setMode("edit");
    setEditing(row.id);
    setForm(toForm(row));
    setErrors({});
    setFeedback(null);
    requestAnimationFrame(() =>
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  }

  function closeForm() {
    setMode("list");
    setEditing(null);
    setErrors({});
  }

  const update = (field) => (event) => {
    const value =
      event.target.type === "checkbox" ? event.target.checked : event.target.value;

    setForm((current) => {
      const next = { ...current, [field]: value };
      if (
        field === "name" &&
        mode === "create" &&
        (!current.slug || current.slug === slugify(current.name))
      ) {
        next.slug = slugify(value);
      }
      return next;
    });

    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy) return;

    const { valid, errors: nextErrors } = validateService(form);

    if (!valid) {
      setErrors(nextErrors);
      const field = firstErrorField(nextErrors, SERVICE_FIELD_ORDER);
      if (field) focusField(field);
      return;
    }

    setBusy(true);
    setFeedback(null);
    const { error } = await adminSaveService(form, editing);
    setBusy(false);

    if (error) {
      setFeedback({ type: "error", text: error });
      return;
    }

    setFeedback({
      type: "success",
      text: editing ? "Servicio actualizado." : "Servicio creado.",
    });
    closeForm();
    await load();
  }

  async function runAction(id, action, successText) {
    if (rowBusy) return;
    setRowBusy(id);
    setFeedback(null);
    const { error } = await action();
    setRowBusy(null);

    if (error) {
      setFeedback({ type: "error", text: error });
      return;
    }

    setFeedback({ type: "success", text: successText });
    await load();
  }

  function handleDelete(row) {
    const confirmed = window.confirm(
      `¿Eliminar "${row.name}"? Esta acción no se puede deshacer. Si solo querés sacarlo de la web, usá "Ocultar".`,
    );
    if (!confirmed) return;

    if (editing === row.id) closeForm();
    runAction(
      row.id,
      () => adminDeleteService(row.id),
      "Servicio eliminado.",
    );
  }

  const hiddenCount = rows.filter((row) => !row.active).length;

  return (
    <div className="admin-page">
      <header className="admin-page__head">
        <div>
          <p className="kicker">Catálogo</p>
          <h1 className="admin-page__title">Servicios</h1>
          <p className="admin-page__lead">
            {loading
              ? "Cargando el catálogo…"
              : `${rows.length} servicios, ${hiddenCount} ocultos. Los cambios se ven en la web al recargar.`}
          </p>
        </div>
        <button
          type="button"
          className="btn btn--solid"
          onClick={startCreate}
          disabled={mode !== "list"}
        >
          Nuevo servicio
        </button>
      </header>

      {feedback ? (
        <div
          className={`notice admin-feedback${
            feedback.type === "success" ? " notice--success" : ""
          }`}
          role={feedback.type === "error" ? "alert" : "status"}
        >
          {feedback.text}
        </div>
      ) : null}

      {mode !== "list" ? (
        <section
          className="admin-form-panel"
          ref={formRef}
          aria-labelledby="service-form-title"
        >
          <div className="admin-form-panel__head">
            <h2 id="service-form-title" className="admin-form-panel__title">
              {mode === "create" ? "Nuevo servicio" : `Editar ${form.name}`}
            </h2>
            <button type="button" className="text-link" onClick={closeForm}>
              Cerrar
            </button>
          </div>

          <form className="admin-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label className="field__label" htmlFor="service-name">
                Nombre
              </label>
              <input
                className="field__input"
                id="service-name"
                value={form.name}
                onChange={update("name")}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "service-name-error" : undefined}
                required
              />
              {errors.name ? (
                <p className="field__error" id="service-name-error" role="alert">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label className="field__label" htmlFor="service-slug">
                Slug
              </label>
              <input
                className="field__input"
                id="service-slug"
                value={form.slug}
                onChange={update("slug")}
                aria-invalid={Boolean(errors.slug)}
                aria-describedby={
                  errors.slug ? "service-slug-error" : "service-slug-hint"
                }
                required
              />
              <p className="field__hint" id="service-slug-hint">
                Aparece en la URL. Se genera desde el nombre.
              </p>
              {errors.slug ? (
                <p className="field__error" id="service-slug-error" role="alert">
                  {errors.slug}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label className="field__label" htmlFor="service-category">
                Categoría
              </label>
              <select
                className="field__select"
                id="service-category"
                value={form.category}
                onChange={update("category")}
                aria-invalid={Boolean(errors.category)}
              >
                {SERVICE_CATEGORY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.category ? (
                <p className="field__error" role="alert">
                  {errors.category}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label className="field__label" htmlFor="service-price_uyu">
                Precio en UYU
              </label>
              <input
                className="field__input"
                id="service-price_uyu"
                type="number"
                min="0"
                max="100000"
                step="50"
                inputMode="numeric"
                value={form.price_uyu}
                onChange={update("price_uyu")}
                aria-invalid={Boolean(errors.price_uyu)}
                aria-describedby={
                  errors.price_uyu ? "service-price-error" : undefined
                }
                required
              />
              {errors.price_uyu ? (
                <p className="field__error" id="service-price-error" role="alert">
                  {errors.price_uyu}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label className="field__label" htmlFor="service-duration_min">
                Duración en minutos
              </label>
              <input
                className="field__input"
                id="service-duration_min"
                type="number"
                min="15"
                max="240"
                step="5"
                inputMode="numeric"
                value={form.duration_min}
                onChange={update("duration_min")}
                aria-invalid={Boolean(errors.duration_min)}
                required
              />
              {errors.duration_min ? (
                <p className="field__error" role="alert">
                  {errors.duration_min}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label className="field__label" htmlFor="service-sort_order">
                Orden
              </label>
              <input
                className="field__input"
                id="service-sort_order"
                type="number"
                min="0"
                max="9999"
                step="10"
                inputMode="numeric"
                value={form.sort_order}
                onChange={update("sort_order")}
                aria-invalid={Boolean(errors.sort_order)}
              />
              <p className="field__hint">Menor número aparece primero.</p>
              {errors.sort_order ? (
                <p className="field__error" role="alert">
                  {errors.sort_order}
                </p>
              ) : null}
            </div>

            <div className="field admin-form__full">
              <label className="field__label" htmlFor="service-description">
                Descripción
              </label>
              <textarea
                className="field__textarea"
                id="service-description"
                value={form.description}
                onChange={update("description")}
                maxLength={500}
                aria-invalid={Boolean(errors.description)}
                aria-describedby={
                  errors.description ? "service-description-error" : undefined
                }
              />
              <p className="field__hint">{form.description.length}/500</p>
              {errors.description ? (
                <p
                  className="field__error"
                  id="service-description-error"
                  role="alert"
                >
                  {errors.description}
                </p>
              ) : null}
            </div>

            <div className="admin-form__full">
              <ImageField
                id="service-image"
                label="Imagen del servicio"
                value={form.image_url}
                onChange={(url) => {
                  setForm((current) => ({ ...current, image_url: url }));
                  setErrors((current) => {
                    if (!current.image_url) return current;
                    const next = { ...current };
                    delete next.image_url;
                    return next;
                  });
                }}
                folder="services"
                baseName={form.slug || form.name}
                error={errors.image_url}
              />
            </div>

            <div className="admin-checks admin-form__full">
              <label className="admin-check">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={update("active")}
                />
                <span>
                  <strong>Publicado</strong>
                  <small>Visible en la web pública.</small>
                </span>
              </label>
              <label className="admin-check">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={update("featured")}
                />
                <span>
                  <strong>Destacado</strong>
                  <small>Aparece en la home y en la lista principal.</small>
                </span>
              </label>
            </div>

            <div className="admin-form__actions admin-form__full">
              <button type="submit" className="btn btn--brick" disabled={busy}>
                {busy ? "Guardando…" : "Guardar servicio"}
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={closeForm}
                disabled={busy}
              >
                Cancelar
              </button>
            </div>
          </form>
        </section>
      ) : null}

      <AdminTable
        label="Servicios del catálogo"
        columns={[
          {
            key: "name",
            label: "Servicio",
            render: (row) => (
              <span className="admin-cell">
                <span className="admin-cell__title">{row.name}</span>
                <span className="admin-cell__sub">/{row.slug}</span>
              </span>
            ),
          },
          {
            key: "category",
            label: "Categoría",
            render: (row) => categoryLabel(row),
          },
          {
            key: "price_uyu",
            label: "Precio",
            render: (row) => formatPrice(row.price_uyu),
          },
          {
            key: "duration_min",
            label: "Duración",
            render: (row) => formatDuration(row.duration_min),
          },
          {
            key: "sort_order",
            label: "Orden",
            render: (row) => row.sort_order,
          },
          {
            key: "status",
            label: "Estado",
            render: (row) => (
              <span className="admin-badges">
                <span
                  className={`admin-badge${row.active ? " admin-badge--on" : ""}`}
                >
                  {row.active ? "Publicado" : "Oculto"}
                </span>
                {row.featured ? (
                  <span className="admin-badge admin-badge--brass">
                    Destacado
                  </span>
                ) : null}
              </span>
            ),
          },
        ]}
        rows={rows}
        loading={loading}
        error={loadError}
        onRetry={load}
        rowKey={(row) => row.id}
        emptyTitle="El catálogo está vacío"
        emptyText="Creá el primer servicio para que aparezca en la web."
        renderActions={(row) => (
          <>
            <button
              type="button"
              className="btn btn--ghost btn--small"
              onClick={() => startEdit(row)}
              disabled={rowBusy === row.id}
            >
              Editar
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--small"
              onClick={() =>
                runAction(
                  row.id,
                  () => adminSetServiceFeatured(row.id, !row.featured),
                  row.featured
                    ? "Servicio quitado de destacados."
                    : "Servicio destacado.",
                )
              }
              disabled={rowBusy === row.id}
            >
              {row.featured ? "Quitar destacado" : "Destacar"}
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--small"
              onClick={() =>
                runAction(
                  row.id,
                  () => adminSetServiceActive(row.id, !row.active),
                  row.active ? "Servicio oculto." : "Servicio publicado.",
                )
              }
              disabled={rowBusy === row.id}
            >
              {rowBusy === row.id
                ? "Guardando…"
                : row.active
                  ? "Ocultar"
                  : "Publicar"}
            </button>
            <button
              type="button"
              className="btn btn--danger btn--small"
              onClick={() => handleDelete(row)}
              disabled={rowBusy === row.id}
            >
              Eliminar
            </button>
          </>
        )}
      />
    </div>
  );
}

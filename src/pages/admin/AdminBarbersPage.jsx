import { useCallback, useEffect, useRef, useState } from "react";
import AdminTable from "../../components/admin/AdminTable";
import ImageField from "../../components/admin/ImageField";
import {
  adminDeleteBarber,
  adminListBarbers,
  adminSaveBarber,
  adminSetBarberActive,
} from "../../lib/adminApi";
import { slugify } from "../../lib/slug";
import {
  BARBER_FIELD_ORDER,
  firstErrorField,
  validateBarber,
} from "../../lib/validation";
import { useDocumentTitle } from "../../lib/useDocumentTitle";
import "./AdminCatalog.css";

const EMPTY = {
  name: "",
  slug: "",
  bio: "",
  specialty: "",
  photo_url: "",
  active: true,
  sort_order: "0",
};

function toForm(row) {
  return {
    name: row.name,
    slug: row.slug,
    bio: row.bio ?? "",
    specialty: row.specialty ?? "",
    photo_url: row.photo_url ?? "",
    active: row.active,
    sort_order: String(row.sort_order ?? 0),
  };
}

function focusField(field) {
  const target = field === "photo_url" ? "barber-image-url" : `barber-${field}`;
  document.getElementById(target)?.focus();
}

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function AdminBarbersPage() {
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
    title: "Barberos del panel",
    path: "/admin/barberos",
    noindex: true,
  });

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    const { data, error } = await adminListBarbers();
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

    const { valid, errors: nextErrors } = validateBarber(form);

    if (!valid) {
      setErrors(nextErrors);
      const field = firstErrorField(nextErrors, BARBER_FIELD_ORDER);
      if (field) focusField(field);
      return;
    }

    setBusy(true);
    setFeedback(null);
    const { error } = await adminSaveBarber(form, editing);
    setBusy(false);

    if (error) {
      setFeedback({ type: "error", text: error });
      return;
    }

    setFeedback({
      type: "success",
      text: editing ? "Barbero actualizado." : "Barbero creado.",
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
      `¿Eliminar a "${row.name}"? Esta acción no se puede deshacer. Si solo querés sacarlo de la web, usá "Ocultar".`,
    );
    if (!confirmed) return;

    if (editing === row.id) closeForm();
    runAction(row.id, () => adminDeleteBarber(row.id), "Barbero eliminado.");
  }

  const hiddenCount = rows.filter((row) => !row.active).length;

  return (
    <div className="admin-page">
      <header className="admin-page__head">
        <div>
          <p className="kicker">Equipo</p>
          <h1 className="admin-page__title">Barberos</h1>
          <p className="admin-page__lead">
            {loading
              ? "Cargando el equipo…"
              : `${rows.length} barberos, ${hiddenCount} ocultos. La foto y la bio se ven en /equipo.`}
          </p>
        </div>
        <button
          type="button"
          className="btn btn--solid"
          onClick={startCreate}
          disabled={mode !== "list"}
        >
          Nuevo barbero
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
          aria-labelledby="barber-form-title"
        >
          <div className="admin-form-panel__head">
            <h2 id="barber-form-title" className="admin-form-panel__title">
              {mode === "create" ? "Nuevo barbero" : `Editar ${form.name}`}
            </h2>
            <button type="button" className="text-link" onClick={closeForm}>
              Cerrar
            </button>
          </div>

          <form className="admin-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label className="field__label" htmlFor="barber-name">
                Nombre
              </label>
              <input
                className="field__input"
                id="barber-name"
                value={form.name}
                onChange={update("name")}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "barber-name-error" : undefined}
                required
              />
              {errors.name ? (
                <p className="field__error" id="barber-name-error" role="alert">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label className="field__label" htmlFor="barber-slug">
                Slug
              </label>
              <input
                className="field__input"
                id="barber-slug"
                value={form.slug}
                onChange={update("slug")}
                aria-invalid={Boolean(errors.slug)}
                aria-describedby={
                  errors.slug ? "barber-slug-error" : "barber-slug-hint"
                }
                required
              />
              <p className="field__hint" id="barber-slug-hint">
                Se genera desde el nombre.
              </p>
              {errors.slug ? (
                <p className="field__error" id="barber-slug-error" role="alert">
                  {errors.slug}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label className="field__label" htmlFor="barber-specialty">
                Especialidad
              </label>
              <input
                className="field__input"
                id="barber-specialty"
                value={form.specialty}
                onChange={update("specialty")}
                maxLength={120}
                aria-invalid={Boolean(errors.specialty)}
              />
              {errors.specialty ? (
                <p className="field__error" role="alert">
                  {errors.specialty}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label className="field__label" htmlFor="barber-sort_order">
                Orden
              </label>
              <input
                className="field__input"
                id="barber-sort_order"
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
              <label className="field__label" htmlFor="barber-bio">
                Biografía
              </label>
              <textarea
                className="field__textarea"
                id="barber-bio"
                value={form.bio}
                onChange={update("bio")}
                maxLength={600}
                aria-invalid={Boolean(errors.bio)}
              />
              <p className="field__hint">{form.bio.length}/600</p>
              {errors.bio ? (
                <p className="field__error" role="alert">
                  {errors.bio}
                </p>
              ) : null}
            </div>

            <div className="admin-form__full">
              <ImageField
                id="barber-image"
                label="Foto del barbero"
                value={form.photo_url}
                onChange={(url) => {
                  setForm((current) => ({ ...current, photo_url: url }));
                  setErrors((current) => {
                    if (!current.photo_url) return current;
                    const next = { ...current };
                    delete next.photo_url;
                    return next;
                  });
                }}
                folder="barbers"
                baseName={form.slug || form.name}
                error={errors.photo_url}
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
                  <small>Visible en /equipo y en la reserva.</small>
                </span>
              </label>
            </div>

            <div className="admin-form__actions admin-form__full">
              <button type="submit" className="btn btn--brick" disabled={busy}>
                {busy ? "Guardando…" : "Guardar barbero"}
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
        label="Barberos del equipo"
        columns={[
          {
            key: "name",
            label: "Barbero",
            render: (row) => (
              <span className="admin-cell admin-cell--person">
                {row.photo_url ? (
                  <img
                    className="admin-cell__avatar"
                    src={row.photo_url}
                    alt=""
                    loading="lazy"
                  />
                ) : (
                  <span className="admin-cell__initials" aria-hidden="true">
                    {initials(row.name)}
                  </span>
                )}
                <span>
                  <span className="admin-cell__title">{row.name}</span>
                  <span className="admin-cell__sub">/{row.slug}</span>
                </span>
              </span>
            ),
          },
          {
            key: "specialty",
            label: "Especialidad",
            render: (row) => row.specialty || "—",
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
              <span
                className={`admin-badge${row.active ? " admin-badge--on" : ""}`}
              >
                {row.active ? "Publicado" : "Oculto"}
              </span>
            ),
          },
        ]}
        rows={rows}
        loading={loading}
        error={loadError}
        onRetry={load}
        rowKey={(row) => row.id}
        emptyTitle="Todavía no hay barberos"
        emptyText="Agregá al menos uno para que aparezca en el equipo y en la reserva."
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
                  () => adminSetBarberActive(row.id, !row.active),
                  row.active ? "Barbero oculto." : "Barbero publicado.",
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

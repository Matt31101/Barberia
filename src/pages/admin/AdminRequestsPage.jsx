import { useCallback, useEffect, useMemo, useState } from "react";
import AdminEmpty from "../../components/admin/AdminEmpty";
import DataError from "../../components/DataError";
import PagePlaceholder from "../../components/PagePlaceholder";
import {
  adminListBookings,
  adminListInquiries,
  adminSetBookingStatus,
  adminSetInquiryStatus,
} from "../../lib/adminApi";
import { formatDateTime } from "../../lib/format";
import { useDocumentTitle } from "../../lib/useDocumentTitle";
import "./AdminRequests.css";

const STATUSES = [
  { value: "nueva", label: "Nueva" },
  { value: "contactada", label: "Contactada" },
  { value: "cerrada", label: "Cerrada" },
];

const CONFIG = {
  bookings: {
    kicker: "Turnos",
    title: "Reservas",
    path: "/admin/reservas",
    lead: "Solicitudes de turno sin confirmar. Cambiá el estado a medida que las coordinás.",
    emptyTitle: "No hay reservas todavía",
    emptyText:
      "Cuando alguien envíe el formulario de reserva, la solicitud aparece acá.",
    filterEmpty: "No hay reservas con este estado.",
    noun: "reserva",
    list: adminListBookings,
    setStatus: adminSetBookingStatus,
  },
  inquiries: {
    kicker: "Mensajes",
    title: "Consultas",
    path: "/admin/consultas",
    lead: "Consultas del formulario de contacto. El mensaje completo queda a la vista.",
    emptyTitle: "No hay consultas todavía",
    emptyText:
      "Las consultas enviadas desde /contacto aparecen acá, con el mensaje completo.",
    filterEmpty: "No hay consultas con este estado.",
    noun: "consulta",
    list: adminListInquiries,
    setStatus: adminSetInquiryStatus,
  },
};

function statusLabel(status) {
  return STATUSES.find((item) => item.value === status)?.label ?? status;
}

function whatsappHref(phone, name) {
  const digits = String(phone ?? "").replace(/\D/g, "");
  const international = digits.startsWith("598")
    ? digits
    : digits.startsWith("0")
      ? `598${digits.slice(1)}`
      : `598${digits}`;
  const text = `Hola ${name}, te escribimos de MANCEBO por tu solicitud.`;
  return `https://wa.me/${international}?text=${encodeURIComponent(text)}`;
}

export default function AdminRequestsPage({ kind }) {
  const config = CONFIG[kind];
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [filter, setFilter] = useState("todas");
  const [busyId, setBusyId] = useState(null);
  const [pendingStatus, setPendingStatus] = useState(null);
  const [feedback, setFeedback] = useState(null);

  useDocumentTitle({
    title: `${config.title} del panel`,
    path: config.path,
    noindex: true,
  });

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    const { data, error } = await config.list();
    setRows(data ?? []);
    setLoadError(error);
    setLoading(false);
  }, [config]);

  useEffect(() => {
    load();
  }, [load]);

  const counts = useMemo(() => {
    const base = { todas: rows.length, nueva: 0, contactada: 0, cerrada: 0 };
    rows.forEach((row) => {
      if (base[row.status] !== undefined) base[row.status] += 1;
    });
    return base;
  }, [rows]);

  const visible = useMemo(
    () => (filter === "todas" ? rows : rows.filter((row) => row.status === filter)),
    [rows, filter],
  );

  async function changeStatus(row, status) {
    if (busyId || row.status === status) return;

    setBusyId(row.id);
    setPendingStatus(status);
    setFeedback(null);

    const { error } = await config.setStatus(row.id, status);
    setBusyId(null);
    setPendingStatus(null);

    if (error) {
      setFeedback({ type: "error", text: error });
      return;
    }

    setRows((current) =>
      current.map((item) => (item.id === row.id ? { ...item, status } : item)),
    );
    setFeedback({
      type: "success",
      text: `${config.noun === "reserva" ? "Reserva" : "Consulta"} marcada como ${statusLabel(status).toLowerCase()}.`,
    });
  }

  return (
    <div className="admin-page">
      <header className="admin-page__head">
        <div>
          <p className="kicker">{config.kicker}</p>
          <h1 className="admin-page__title">{config.title}</h1>
          <p className="admin-page__lead">{config.lead}</p>
        </div>
        <button
          type="button"
          className="btn btn--ghost btn--small"
          onClick={load}
          disabled={loading}
        >
          Actualizar
        </button>
      </header>

      <div className="admin-filters" role="group" aria-label="Filtrar por estado">
        {[{ value: "todas", label: "Todas" }, ...STATUSES].map((item) => (
          <button
            key={item.value}
            type="button"
            className={`admin-filter${filter === item.value ? " is-active" : ""}`}
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
          >
            {item.label}
            <span className="admin-filter__count">{counts[item.value] ?? 0}</span>
          </button>
        ))}
      </div>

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

      {loading ? (
        <PagePlaceholder label={`Cargando ${config.title}`} />
      ) : loadError ? (
        <DataError
          title={`No pudimos cargar ${config.title.toLowerCase()}`}
          message={loadError}
          onRetry={load}
        />
      ) : visible.length === 0 ? (
        <AdminEmpty
          title={rows.length === 0 ? config.emptyTitle : "Sin resultados"}
          text={rows.length === 0 ? config.emptyText : config.filterEmpty}
        >
          {rows.length > 0 ? (
            <button
              type="button"
              className="btn btn--ghost btn--small"
              onClick={() => setFilter("todas")}
            >
              Ver todas
            </button>
          ) : null}
        </AdminEmpty>
      ) : (
        <ul className="requests">
          {visible.map((row) => {
            const isBusy = busyId === row.id;
            return (
              <li key={row.id}>
                <article className={`request request--${row.status}`}>
                  <header className="request__head">
                    <div>
                      <h2 className="request__name">{row.customer_name}</h2>
                      <p className="request__meta">
                        Recibida el {formatDateTime(row.created_at)}
                      </p>
                    </div>
                    <span
                      className={`admin-badge request__status request__status--${row.status}`}
                    >
                      {statusLabel(row.status)}
                    </span>
                  </header>

                  <div className="request__contact">
                    <a href={`tel:${String(row.phone).replace(/[^\d+]/g, "")}`}>
                      {row.phone}
                    </a>
                    {row.email ? (
                      <a href={`mailto:${row.email}`}>{row.email}</a>
                    ) : null}
                    <a
                      href={whatsappHref(row.phone, row.customer_name)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Abrir WhatsApp <span aria-hidden="true">↗</span>
                    </a>
                  </div>

                  {kind === "bookings" ? (
                    <dl className="request__data">
                      <div>
                        <dt>Turno preferido</dt>
                        <dd>{formatDateTime(row.preferred_at)}</dd>
                      </div>
                      <div>
                        <dt>Servicio</dt>
                        <dd>{row.service?.name ?? "Servicio no disponible"}</dd>
                      </div>
                      <div>
                        <dt>Barbero</dt>
                        <dd>{row.barber?.name ?? "Sin preferencia"}</dd>
                      </div>
                    </dl>
                  ) : null}

                  {row.message ? (
                    <div className="request__message">
                      <p className="request__message-label">Mensaje</p>
                      <p>{row.message}</p>
                    </div>
                  ) : null}

                  <footer className="request__actions">
                    <span className="request__actions-label">Estado</span>
                    <div className="request__statuses">
                      {STATUSES.map((item) => (
                        <button
                          key={item.value}
                          type="button"
                          className={`status-btn${
                            row.status === item.value ? " is-active" : ""
                          }`}
                          aria-pressed={row.status === item.value}
                          onClick={() => changeStatus(row, item.value)}
                          disabled={Boolean(busyId)}
                        >
                          {isBusy && pendingStatus === item.value
                            ? "Guardando…"
                            : item.label}
                        </button>
                      ))}
                    </div>
                  </footer>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

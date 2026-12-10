import { useEffect, useRef, useState } from "react";
import { siteConfig, whatsappLink } from "../lib/siteConfig";
import { formatDateTime, maxBookingValue, minBookingValue } from "../lib/format";
import { bookingReference, createBooking } from "../lib/bookingsApi";
import { firstErrorField, trim, validateBooking } from "../lib/validation";
import "./BookingForm.css";

const INITIAL = {
  customer_name: "",
  phone: "",
  email: "",
  service_id: "",
  barber_id: "",
  preferred_at: "",
  message: "",
};

function serviceName(services, id) {
  return services.find((service) => service.id === id)?.name ?? "Servicio";
}

function barberName(barbers, id) {
  if (!id) return "Sin preferencia";
  return barbers.find((barber) => barber.id === id)?.name ?? "Sin preferencia";
}

export default function BookingForm({ services, barbers, defaultServiceId, defaultBarberId }) {
  const [values, setValues] = useState({
    ...INITIAL,
    service_id: defaultServiceId ?? "",
    barber_id: defaultBarberId ?? "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);
  const [result, setResult] = useState(null);
  const headingRef = useRef(null);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (result) headingRef.current?.focus();
  }, [result]);

  const update = (field) => (event) => {
    const { value } = event.target;
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const describe = (field) => (errors[field] ? `booking-${field}-error` : undefined);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submittingRef.current) return;

    setServerError(null);
    const { valid, errors: nextErrors } = validateBooking(values);

    if (!valid) {
      setErrors(nextErrors);
      const field = firstErrorField(nextErrors);
      if (field) document.getElementById(`booking-${field}`)?.focus();
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    const response = await createBooking(values);
    submittingRef.current = false;
    setSubmitting(false);

    if (response.demo) {
      setResult({ demo: true, values, reference: null });
      return;
    }

    if (!response.ok) {
      setServerError(
        "No pudimos guardar la solicitud. Revisá la conexión e intentá de nuevo, o escribinos por WhatsApp.",
      );
      return;
    }

    setResult({ demo: false, values, reference: bookingReference() });
  }

  function resetForm() {
    setResult(null);
    setServerError(null);
    setErrors({});
    setValues({
      ...INITIAL,
      service_id: defaultServiceId ?? "",
      barber_id: defaultBarberId ?? "",
    });
  }

  if (result) {
    const chosenService = serviceName(services, result.values.service_id);
    const chosenBarber = barberName(barbers, result.values.barber_id);
    const chosenDate = formatDateTime(result.values.preferred_at);
    const message = result.demo
      ? `Hola MANCEBO, quería consultar por un turno de ${chosenService} para el ${chosenDate}. Mi nombre es ${trim(result.values.customer_name)}.`
      : `Hola MANCEBO, envié una solicitud de turno para ${chosenService} el ${chosenDate}. Mi nombre es ${trim(result.values.customer_name)}. Código ${result.reference}.`;

    return (
      <div className={`receipt${result.demo ? " receipt--demo" : ""}`}>
        <p className="kicker">{result.demo ? "Modo demostración" : "Solicitud recibida"}</p>
        <h2 className="receipt__title" tabIndex={-1} ref={headingRef}>
          {result.demo ? "No se envió la solicitud." : "Quedó anotada tu solicitud."}
        </h2>
        <p className="receipt__lead">
          {result.demo
            ? "El sitio todavía no está conectado a la base de datos, así que no se guardó nada. Revisá el resumen y escribinos por WhatsApp para coordinar el turno."
            : `Te vamos a escribir a ${trim(result.values.phone)} para confirmar el horario. La solicitud no es una reserva confirmada hasta que te respondamos.`}
        </p>

        {result.reference ? (
          <p className="receipt__code">
            <span>Referencia</span>
            <strong>{result.reference}</strong>
          </p>
        ) : null}

        <dl className="receipt__details">
          <div>
            <dt>Servicio</dt>
            <dd>{chosenService}</dd>
          </div>
          <div>
            <dt>Barbero</dt>
            <dd>{chosenBarber}</dd>
          </div>
          <div>
            <dt>Fecha y hora preferida</dt>
            <dd>{chosenDate}</dd>
          </div>
          <div>
            <dt>Nombre</dt>
            <dd>{trim(result.values.customer_name)}</dd>
          </div>
          <div>
            <dt>Teléfono</dt>
            <dd>{trim(result.values.phone)}</dd>
          </div>
          {trim(result.values.email) ? (
            <div>
              <dt>Email</dt>
              <dd>{trim(result.values.email)}</dd>
            </div>
          ) : null}
        </dl>

        {trim(result.values.message) ? (
          <div className="receipt__note">
            <p className="receipt__note-label">Mensaje</p>
            <p>{trim(result.values.message)}</p>
          </div>
        ) : null}

        <div className="receipt__actions">
          <a
            className="btn btn--brick"
            href={whatsappLink(message)}
            target="_blank"
            rel="noreferrer"
          >
            Confirmar por WhatsApp
          </a>
          <button type="button" className="btn btn--ghost" onClick={resetForm}>
            Enviar otra solicitud
          </button>
        </div>

        <p className="receipt__fine">
          {siteConfig.policies.booking}
        </p>
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate aria-busy={submitting}>
      <header className="booking-form__head">
        <p className="kicker">Solicitud de turno</p>
        <h2 className="booking-form__title">Reservá tu silla.</h2>
        <p className="booking-form__lead">
          Completá los datos y elegí cuándo te queda cómodo. Te confirmamos por
          WhatsApp o teléfono. No pedimos seña.
        </p>
      </header>

      <div className="booking-form__grid">
        <div className="field">
          <label className="field__label" htmlFor="booking-customer_name">
            Nombre y apellido
          </label>
          <input
            className="field__input"
            id="booking-customer_name"
            name="customer_name"
            type="text"
            autoComplete="name"
            value={values.customer_name}
            onChange={update("customer_name")}
            aria-invalid={Boolean(errors.customer_name)}
            aria-describedby={describe("customer_name")}
            required
          />
          {errors.customer_name ? (
            <p className="field__error" id="booking-customer_name-error" role="alert">
              {errors.customer_name}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="booking-phone">
            Teléfono
          </label>
          <input
            className="field__input"
            id="booking-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="099 123 456"
            value={values.phone}
            onChange={update("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describe("phone")}
            required
          />
          {errors.phone ? (
            <p className="field__error" id="booking-phone-error" role="alert">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="booking-email">
            Email <span className="field__optional">(opcional)</span>
          </label>
          <input
            className="field__input"
            id="booking-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describe("email")}
          />
          {errors.email ? (
            <p className="field__error" id="booking-email-error" role="alert">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="booking-service_id">
            Servicio
          </label>
          <select
            className="field__select"
            id="booking-service_id"
            name="service_id"
            value={values.service_id}
            onChange={update("service_id")}
            aria-invalid={Boolean(errors.service_id)}
            aria-describedby={describe("service_id")}
            required
          >
            <option value="">Elegí un servicio</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name}
              </option>
            ))}
          </select>
          {errors.service_id ? (
            <p className="field__error" id="booking-service_id-error" role="alert">
              {errors.service_id}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="booking-barber_id">
            Barbero <span className="field__optional">(opcional)</span>
          </label>
          <select
            className="field__select"
            id="booking-barber_id"
            name="barber_id"
            value={values.barber_id}
            onChange={update("barber_id")}
          >
            <option value="">Sin preferencia</option>
            {barbers.map((barber) => (
              <option key={barber.id} value={barber.id}>
                {barber.name}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="booking-preferred_at">
            Fecha y hora preferida
          </label>
          <input
            className="field__input"
            id="booking-preferred_at"
            name="preferred_at"
            type="datetime-local"
            value={values.preferred_at}
            onChange={update("preferred_at")}
            min={minBookingValue()}
            max={maxBookingValue()}
            aria-invalid={Boolean(errors.preferred_at)}
            aria-describedby={describe("preferred_at")}
            required
          />
          {errors.preferred_at ? (
            <p className="field__error" id="booking-preferred_at-error" role="alert">
              {errors.preferred_at}
            </p>
          ) : null}
        </div>

        <div className="field field--full">
          <label className="field__label" htmlFor="booking-message">
            Mensaje <span className="field__optional">(opcional)</span>
          </label>
          <textarea
            className="field__textarea"
            id="booking-message"
            name="message"
            value={values.message}
            onChange={update("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={describe("message")}
            maxLength={600}
            placeholder="Contanos si venís por primera vez, si tenés una referencia o algo que tengamos que saber."
          />
          <p className="field__hint">Hasta 600 caracteres.</p>
          {errors.message ? (
            <p className="field__error" id="booking-message-error" role="alert">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      {serverError ? (
        <div className="notice booking-form__server" role="alert">
          <p>{serverError}</p>
          <a href={whatsappLink()} target="_blank" rel="noreferrer">
            Escribir por WhatsApp
          </a>
        </div>
      ) : null}

      <div className="booking-form__foot">
        <button type="submit" className="btn btn--brick booking-form__submit" disabled={submitting}>
          {submitting ? "Enviando…" : "Enviar solicitud"}
        </button>
        <p className="booking-form__policy">{siteConfig.policies.booking}</p>
      </div>
    </form>
  );
}

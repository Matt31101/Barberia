import { useEffect, useRef, useState } from "react";
import { siteConfig, whatsappLink } from "../lib/siteConfig";
import { createInquiry } from "../lib/inquiriesApi";
import { firstErrorField, trim, validateInquiry } from "../lib/validation";
import "./ContactForm.css";

const INITIAL = {
  customer_name: "",
  phone: "",
  email: "",
  message: "",
};

const FIELD_ORDER = ["customer_name", "phone", "email", "message"];

export default function ContactForm() {
  const [values, setValues] = useState(INITIAL);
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

  const describe = (field) => (errors[field] ? `contact-${field}-error` : undefined);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submittingRef.current) return;

    setServerError(null);
    const { valid, errors: nextErrors } = validateInquiry(values);

    if (!valid) {
      setErrors(nextErrors);
      const field = firstErrorField(nextErrors, FIELD_ORDER);
      if (field) document.getElementById(`contact-${field}`)?.focus();
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    const response = await createInquiry(values);
    submittingRef.current = false;
    setSubmitting(false);

    if (response.demo) {
      setResult({ demo: true });
      return;
    }

    if (!response.ok) {
      setServerError(
        "No pudimos enviar la consulta. Revisá la conexión e intentá de nuevo, o escribinos por WhatsApp.",
      );
      return;
    }

    setResult({ demo: false });
  }

  function resetForm() {
    setResult(null);
    setServerError(null);
    setErrors({});
    setValues(INITIAL);
  }

  if (result) {
    const demoMessage =
      "El sitio todavía no está conectado a la base de datos, así que la consulta no se guardó. Escribinos por WhatsApp y te respondemos igual.";

    return (
      <div className="contact-done" role="status">
        <p className="kicker">{result.demo ? "Modo demostración" : "Consulta enviada"}</p>
        <h2 className="contact-done__title" tabIndex={-1} ref={headingRef}>
          {result.demo ? "No se envió la consulta." : "Gracias, ya la recibimos."}
        </h2>
        <p className="contact-done__lead">
          {result.demo
            ? demoMessage
            : `Te vamos a responder a ${trim(values.phone)} dentro del horario del local. Si es urgente, escribinos por WhatsApp.`}
        </p>

        <div className="contact-done__actions">
          <a
            className="btn btn--brick"
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
          >
            Abrir WhatsApp
          </a>
          <button type="button" className="btn btn--ghost" onClick={resetForm}>
            Enviar otra consulta
          </button>
        </div>

        <p className="contact-done__fine">{siteConfig.policies.booking}</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate aria-busy={submitting}>
      <div className="contact-form__grid">
        <div className="field">
          <label className="field__label" htmlFor="contact-customer_name">
            Nombre y apellido
          </label>
          <input
            className="field__input"
            id="contact-customer_name"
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
            <p className="field__error" id="contact-customer_name-error" role="alert">
              {errors.customer_name}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="contact-phone">
            Teléfono
          </label>
          <input
            className="field__input"
            id="contact-phone"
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
            <p className="field__error" id="contact-phone-error" role="alert">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div className="field field--full">
          <label className="field__label" htmlFor="contact-email">
            Email <span className="field__optional">(opcional)</span>
          </label>
          <input
            className="field__input"
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describe("email")}
          />
          {errors.email ? (
            <p className="field__error" id="contact-email-error" role="alert">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="field field--full">
          <label className="field__label" htmlFor="contact-message">
            Mensaje
          </label>
          <textarea
            className="field__textarea"
            id="contact-message"
            name="message"
            value={values.message}
            onChange={update("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={describe("message")}
            maxLength={1000}
            required
            placeholder="Contanos qué necesitás: un turno, una consulta por un servicio, un evento."
          />
          <p className="field__hint">Entre 5 y 1000 caracteres.</p>
          {errors.message ? (
            <p className="field__error" id="contact-message-error" role="alert">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      {serverError ? (
        <div className="notice contact-form__server" role="alert">
          <p>{serverError}</p>
          <a href={whatsappLink()} target="_blank" rel="noreferrer">
            Escribir por WhatsApp
          </a>
        </div>
      ) : null}

      <div className="contact-form__foot">
        <button type="submit" className="btn btn--brick" disabled={submitting}>
          {submitting ? "Enviando…" : "Enviar consulta"}
        </button>
        <p>
          Respondemos dentro del horario del local. No compartimos tus datos con
          terceros.
        </p>
      </div>
    </form>
  );
}

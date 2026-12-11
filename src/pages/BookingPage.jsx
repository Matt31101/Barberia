import { Link, useSearchParams } from "react-router-dom";
import BookingForm from "../components/BookingForm";
import DataError from "../components/DataError";
import PagePlaceholder from "../components/PagePlaceholder";
import { useCatalog } from "../lib/useCatalog";
import { siteConfig, whatsappLink } from "../lib/siteConfig";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import "./BookingPage.css";

const STEPS = [
  {
    title: "Elegí servicio y horario",
    text: "Contanos qué te querés hacer y cuándo te queda cómodo. Si no tenés preferencia de barbero, lo asignamos nosotros.",
  },
  {
    title: "Enviá la solicitud",
    text: "Nos llega al panel del local. No se paga nada por adelantado ni se pide tarjeta.",
  },
  {
    title: "Te confirmamos",
    text: "Te escribimos por WhatsApp o llamamos para confirmar el horario. Ahí queda el turno.",
  },
];

export default function BookingPage() {
  const { services, barbers, status, error, reload } = useCatalog();
  const [searchParams] = useSearchParams();

  useDocumentTitle({
    title: "Reservar turno",
    description:
      "Solicitá un turno en MANCEBO Barbería, Pocitos. Elegí servicio, barbero y horario preferido; te confirmamos por WhatsApp.",
    path: "/reservar",
  });

  const serviceSlug = searchParams.get("servicio");
  const barberSlug = searchParams.get("barbero");
  const defaultService =
    services.find((service) => service.slug === serviceSlug) ?? services[0] ?? null;
  const defaultBarber =
    barbers.find((barber) => barber.slug === barberSlug) ?? null;

  return (
    <>
      <section className="booking on-forest">
        <div className="container booking__grid">
          <div className="booking__intro">
            <p className="kicker">Turnos</p>
            <h1 className="display booking__title">Reservá tu <span className="accent">silla.</span></h1>
            <p className="booking__lede">
              Una solicitud, no una agenda automática. Elegí el horario que te
              sirve y te confirmamos por WhatsApp o teléfono dentro del horario
              del local.
            </p>

            <ol className="booking__steps">
              {STEPS.map((step, index) => (
                <li key={step.title}>
                  <span className="booking__step-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="booking__step-title">{step.title}</h2>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <dl className="booking__info">
              <div>
                <dt>Dirección</dt>
                <dd>
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.neighborhood}, {siteConfig.address.city}
                </dd>
              </div>
              <div>
                <dt>Horarios</dt>
                {siteConfig.hours.map((item) => (
                  <dd key={item.days} className="booking__hours">
                    <span>{item.days}</span>
                    <span>{item.time}</span>
                  </dd>
                ))}
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={whatsappLink()} target="_blank" rel="noreferrer">
                    {siteConfig.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="booking__card on-bone">
            {status === "loading" ? (
              <PagePlaceholder label="Cargando el formulario" />
            ) : services.length ? (
              <>
                {error ? (
                  <div className="booking__error">
                    <DataError
                      title="No pudimos cargar el catálogo en línea"
                      message="El formulario usa el catálogo de referencia. Podés intentar de nuevo."
                      onRetry={reload}
                    />
                  </div>
                ) : null}
                <BookingForm
                  services={services}
                  barbers={barbers}
                  defaultServiceId={defaultService?.id}
                  defaultBarberId={defaultBarber?.id}
                />
              </>
            ) : (
              <div className="booking__empty">
                <p className="kicker">Sin servicios</p>
                <h2 className="booking__empty-title">
                  El catálogo no está disponible.
                </h2>
                <p>
                  Escribinos por WhatsApp y te tomamos el turno a mano mientras
                  tanto.
                </p>
                <a
                  className="btn btn--brick"
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                >
                  Pedir turno por WhatsApp
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section booking-policies" aria-labelledby="antes-de-reservar">
        <div className="container">
          <div className="booking-policies__head">
            <p className="kicker">Antes de reservar</p>
            <h2 id="antes-de-reservar" className="booking-policies__title">
              Tres cosas para tener claras.
            </h2>
          </div>

          <dl className="booking-policies__grid">
            <div>
              <dt>El turno no queda confirmado solo</dt>
              <dd>{siteConfig.policies.booking}</dd>
            </div>
            <div>
              <dt>Si no podés venir, avisá</dt>
              <dd>{siteConfig.policies.cancel}</dd>
            </div>
            <div>
              <dt>Se paga en el local</dt>
              <dd>{siteConfig.policies.payment}</dd>
            </div>
          </dl>

          <p className="booking-policies__links">
            ¿Preferís hablar directo?{" "}
            <a href={whatsappLink()} target="_blank" rel="noreferrer">
              Escribinos por WhatsApp
            </a>{" "}
            o mirá los <Link to="/servicios">servicios y precios</Link>.
          </p>
        </div>
      </section>
    </>
  );
}

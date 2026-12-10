import ContactForm from "../components/ContactForm";
import { siteConfig, whatsappLink } from "../lib/siteConfig";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import "./ContactPage.css";

export default function ContactPage() {
  useDocumentTitle({
    title: "Contacto",
    description:
      "Escribinos para pedir un turno o hacer una consulta. MANCEBO Barbería, Av. Brasil 2745, Pocitos, Montevideo. WhatsApp y horarios.",
    path: "/contacto",
  });

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__grid">
          <div>
            <p className="kicker">Contacto</p>
            <h1 className="display">Escribinos.</h1>
          </div>
          <div className="page-hero__aside">
            <p>
              Para reservar un turno, la vía más rápida es el formulario de
              reserva. Para todo lo demás —consultas, eventos, trabajo— usá el
              formulario de acá abajo o WhatsApp.
            </p>
            <a
              className="btn btn--solid"
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
            >
              Abrir WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section contact" aria-labelledby="contacto-form">
        <div className="container contact__grid">
          <div className="contact__aside">
            <h2 className="contact__aside-title">El local</h2>

            <address className="contact__address">
              <p>{siteConfig.address.street}</p>
              <p>
                {siteConfig.address.neighborhood}, {siteConfig.address.city}
              </p>
              <p>
                {siteConfig.address.region}, {siteConfig.address.country}
              </p>
              <a
                href={siteConfig.address.mapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Ver en Google Maps <span aria-hidden="true">↗</span>
              </a>
            </address>

            <dl className="contact__hours">
              <dt>Horarios</dt>
              {siteConfig.hours.map((item) => (
                <dd key={item.days}>
                  <span>{item.days}</span>
                  <span>{item.time}</span>
                </dd>
              ))}
            </dl>

            <ul className="contact__links">
              <li>
                <span>WhatsApp</span>
                <a href={whatsappLink()} target="_blank" rel="noreferrer">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <span>Email</span>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
              <li>
                <span>Instagram</span>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {siteConfig.instagram}
                </a>
              </li>
            </ul>

            <p className="contact__note">
              Respondemos dentro del horario del local. Si escribís fuera de
              horario, te contestamos al día siguiente.
            </p>
          </div>

          <div className="contact__card" id="contacto-form">
            <header className="contact__card-head">
              <p className="kicker">Consulta</p>
              <h2 className="contact__card-title">Mandanos un mensaje.</h2>
              <p>
                Contanos qué necesitás y te respondemos por WhatsApp o email. Los
                datos se guardan solo para responderte.
              </p>
            </header>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

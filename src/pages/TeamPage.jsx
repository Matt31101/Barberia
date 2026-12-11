import { Link } from "react-router-dom";
import BarberCard from "../components/BarberCard";
import ShinyText from "../components/reactbits/ShinyText";
import DataError from "../components/DataError";
import PagePlaceholder from "../components/PagePlaceholder";
import { useCatalog } from "../lib/useCatalog";
import { whatsappLink } from "../lib/siteConfig";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import "./TeamPage.css";

export default function TeamPage() {
  const { barbers, status, error, source, reload } = useCatalog();

  useDocumentTitle({
    title: "El equipo",
    description:
      "Conocé a los barberos de MANCEBO en Pocitos: especialidades, oficio y cómo reservar con cada uno.",
    path: "/equipo",
  });

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__grid">
          <div>
            <p className="kicker">Equipo</p>
            <h1 className="display">
            Tres sillas,{" "}
            <ShinyText
              text="tres formas de cortar."
              color="#c9a26a"
              shineColor="#f6e8c8"
              speed={3.2}
              delay={1.5}
              className="page-hero__accent"
            />
          </h1>
          </div>
          <div className="page-hero__aside">
            <p>
              Cada barbero tiene su especialidad y su manera de trabajar. Podés
              elegir con quién sentarte o dejarnos elegir por vos según el
              servicio.
            </p>
            <Link className="btn btn--solid" to="/reservar">
              Reservar turno
            </Link>
          </div>
        </div>
      </section>

      <section className="section team" aria-labelledby="equipo-lista">
        <div className="container">
          <div className="team__head">
            <h2 id="equipo-lista" className="team__heading">
              Las manos
            </h2>
            <p className="team__note">
              Todos con más de diez años de oficio. Los turnos se asignan por
              orden de llegada de la solicitud.
            </p>
          </div>

          {status === "loading" ? (
            <PagePlaceholder label="Cargando equipo" />
          ) : (
            <>
              {error ? (
                <DataError
                  title="No pudimos cargar los perfiles en línea"
                  message="Estás viendo el equipo de referencia. Podés intentar de nuevo."
                  onRetry={reload}
                />
              ) : null}

              {barbers.length ? (
                <ul className="team__grid">
                  {barbers.map((barber) => (
                    <li key={barber.id}>
                      <BarberCard barber={barber} />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="team__empty">
                  <p className="team__empty-title">
                    El equipo no está disponible en este momento.
                  </p>
                  <p>
                    Escribinos por WhatsApp y te contamos quién está atendiendo
                    esta semana.
                  </p>
                  <a
                    className="btn btn--brick"
                    href={whatsappLink()}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Escribir por WhatsApp
                  </a>
                </div>
              )}

              <p className="team__rule">
                ¿No sabés con quién reservar? Elegí el servicio y te asignamos el
                primer turno libre. Siempre avisamos quién te va a atender.
              </p>

              {source === "fallback" && !error ? (
                <p className="team__demo">
                  Perfiles de demostración. El equipo real se administra desde el
                  panel.
                </p>
              ) : null}
            </>
          )}
        </div>
      </section>

      <section className="team__quote on-forest">
        <div className="container team__quote-inner">
          <p className="kicker">Oficio</p>
          <blockquote>
            <p>
              “Un buen corte no se trata de la máquina. Se trata de mirar la cabeza,
              preguntar dos veces y no tener apuro.”
            </p>
            <footer>Rodrigo Silva, fundador</footer>
          </blockquote>
        </div>
      </section>
    </>
  );
}

import { Link } from "react-router-dom";
import BarberCard from "../components/BarberCard";
import DotGrid from "../components/reactbits/DotGrid";
import LogoLoop from "../components/reactbits/LogoLoop";
import ShinyText from "../components/reactbits/ShinyText";
import SpotlightCard from "../components/reactbits/SpotlightCard";
import DataError from "../components/DataError";
import GalleryGrid from "../components/GalleryGrid";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import {
  fallbackGallery,
  fallbackTestimonials,
} from "../data/fallbackContent";
import { siteConfig, whatsappLink } from "../lib/siteConfig";
import { assetUrl } from "../lib/assets.js";
import { useCatalog } from "../lib/useCatalog";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import "./HomePage.css";

const HERO_FACTS = [
  { label: "El local", value: `${siteConfig.address.street}, ${siteConfig.address.neighborhood}` },
  { label: "Horarios", value: "Lunes a viernes, 10 a 20" },
  { label: "Turnos", value: "Por la web o WhatsApp" },
];

const MARQUEE = [
  "Corte",
  "Barba",
  "Fade",
  "Afeitado a navaja",
  "Combos",
  "Niños",
  "Lavado y peinado",
  "Turnos sin seña",
];

export default function HomePage() {
  const { services, barbers, status, error, source, reload } = useCatalog();
  const [mainQuote, ...otherQuotes] = fallbackTestimonials;

  useDocumentTitle({
    title: "Barbería en Pocitos, Montevideo",
    description: siteConfig.description,
    path: "/",
  });

  const featured = services.filter((service) => service.featured);
  const highlighted = (featured.length ? featured : services).slice(0, 3);
  const team = barbers.slice(0, 3);

  return (
    <>
      <section className="home-hero">
        <div className="home-hero__backdrop" aria-hidden="true">
          <DotGrid
            dotSize={2.6}
            gap={26}
            baseColor="#26211c"
            activeColor="#c9a26a"
            proximity={150}
            strength={0.8}
            glow={0.35}
            opacity={0.55}
            clickShock={false}
          />
        </div>
        <div className="container home-hero__grid">
          <div className="home-hero__copy">
            <p className="kicker">
              {siteConfig.address.neighborhood}, Montevideo
            </p>
            <h1 className="display home-hero__title">
              Buen corte,
              <br />
              <ShinyText
                text="buena charla."
                color="#c9a26a"
                shineColor="#f6e8c8"
                speed={3.2}
                delay={1.2}
                className="home-hero__accent"
              />
            </h1>
            <p className="lead home-hero__lede">
              Tres barberos, tres sillas y el tiempo justo para hacer las cosas
              bien. Clásicos, fades y navaja en el corazón de Pocitos.
            </p>
            <div className="home-hero__actions">
              <Link className="btn btn--solid" to="/reservar">
                Reservar turno
              </Link>
              <Link className="link-arrow" to="/servicios">
                Ver precios y servicios
              </Link>
            </div>

            <dl className="home-hero__facts">
              {HERO_FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="home-hero__media">
            <span className="home-hero__rule" aria-hidden="true" />
            <figure className="home-hero__figure">
              <div className="home-hero__image">
                <img
                  src={assetUrl("/images/hero.jpg")}
                  alt="Interior de MANCEBO: sillas de barbero antiguas, espejos y piso de damero bajo luz cálida."
                  width="1600"
                  height="1067"
                  fetchPriority="high"
                />
              </div>
              <figcaption className="home-hero__caption">
                El local, un martes antes de abrir.
              </figcaption>

              <Link className="home-hero__ticket" to="/reservar">
                <span className="home-hero__ticket-label">Turnos</span>
                <strong>Reservá tu silla</strong>
                <span className="home-hero__ticket-foot">
                  Te confirmamos por WhatsApp <span aria-hidden="true">→</span>
                </span>
              </Link>
            </figure>
          </div>
        </div>
      </section>

      <div className="marquee-band">
        <LogoLoop
          ariaLabel="Servicios de la barbería en loop"
          logos={MARQUEE.map((word) => ({
            node: (
              <span className="marquee-band__word">
                {word}
                <span className="marquee-band__dot" aria-hidden="true">
                  ✦
                </span>
              </span>
            ),
            title: word,
          }))}
          speed={90}
          gap={48}
          logoHeight={20}
          pauseOnHover
          draggable={false}
          intro={false}
          className="marquee-band__loop"
        />
      </div>

      <section className="section home-services" aria-labelledby="home-servicios">
        <div className="container">
          <SectionHeading
            id="home-servicios"
            kicker="Servicios"
            title="Corte, barba y navaja."
            lead="Precios finales en pesos uruguayos. Todos los cortes incluyen lavado y peinado; los trabajos de barba, toalla caliente."
            action={{ to: "/servicios", label: "Ver todos los servicios" }}
          />

          {status === "loading" ? (
            <div className="home-services__grid" aria-hidden="true">
              <div className="service-skeleton" />
              <div className="service-skeleton" />
              <div className="service-skeleton" />
            </div>
          ) : (
            <div className="home-services__grid">
              {highlighted.map((service) => (
                <SpotlightCard
                  key={service.id}
                  className="home-services__spot"
                  spotlightColor="#c9a26a"
                  intensity={0.35}
                  style={{
                    "--spotlight-card-surface": "var(--bone-soft)",
                    "--spotlight-card-border": "var(--line)",
                    "--spotlight-card-shadow": "none",
                    borderRadius: "var(--radius)",
                  }}
                >
                  <ServiceCard service={service} />
                </SpotlightCard>
              ))}
            </div>
          )}

          {error ? (
            <div className="home-services__error">
              <DataError
                title="No pudimos conectar con el catálogo en línea"
                message="Estás viendo el contenido de referencia. Podés intentar de nuevo."
                onRetry={reload}
              />
            </div>
          ) : null}

          {source === "fallback" && !error ? (
            <p className="home-services__demo">
              Contenido de demostración. El catálogo real se administra desde el panel.
            </p>
          ) : null}
        </div>
      </section>

      <section className="home-house on-forest" aria-labelledby="home-casa">
        <div className="container home-house__grid">
          <figure className="home-house__media">
            <img
              src={assetUrl("/images/corte-1.jpg")}
              alt="Un barbero corta el pelo de un cliente junto a la ventana del local."
              width="1100"
              height="1650"
              loading="lazy"
            />
            <figcaption>La silla de la ventana se pide con tiempo.</figcaption>
          </figure>

          <div className="home-house__copy">
            <p className="kicker">La casa</p>
            <h2 className="display home-house__title">
              Un lugar para quedarse un rato.
            </h2>
            <p>
              Abrimos en {siteConfig.since} con dos sillas prestadas y un espejo
              comprado en una feria. Seguimos en la misma cuadra, con tres sillas,
              café de la esquina y el diario sobre la mesa.
            </p>
            <p>
              No hay pantallas ni música alta. Hay tijeras afiladas, toalla
              caliente y tiempo para escucharte. Si tenés una idea, traela; si no,
              la pensamos juntos.
            </p>

            <dl className="home-house__facts">
              <div>
                <dt>Oficio</dt>
                <dd>Desde {siteConfig.since}</dd>
              </div>
              <div>
                <dt>Sillas</dt>
                <dd>Tres, sin apuro</dd>
              </div>
              <div>
                <dt>Café</dt>
                <dd>De la esquina</dd>
              </div>
            </dl>

            <Link className="link-arrow" to="/galeria">
              Conocer la casa
            </Link>
          </div>
        </div>
      </section>

      <section className="section home-team" aria-labelledby="home-equipo">
        <div className="container">
          <SectionHeading
            id="home-equipo"
            kicker="Equipo"
            title="Las manos."
            lead="Cada barbero tiene su especialidad. Elegí con quién querés sentarte o dejá que te asignemos el primer turno libre."
            action={{ to: "/equipo", label: "Ver perfiles" }}
          />

          <ul className="home-team__grid">
            {team.map((barber) => (
              <li key={barber.id}>
                <BarberCard barber={barber} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section home-gallery" aria-labelledby="home-galeria">
        <div className="container">
          <SectionHeading
            id="home-galeria"
            kicker="Galería"
            title="Trabajos recientes."
            lead="Cortes del mes, herramientas y el local. Sin retoques de más: lo que ves es lo que hacemos."
            action={{ to: "/galeria", label: "Ver galería completa" }}
          />
          <GalleryGrid items={fallbackGallery.slice(0, 3)} preview />
        </div>
      </section>

      <section className="home-quote on-brick" aria-label="Testimonios de clientes">
        <div className="container home-quote__grid">
          <blockquote className="home-quote__main">
            <p>“{mainQuote.quote}”</p>
            <footer>
              {mainQuote.author}, {mainQuote.detail}
            </footer>
          </blockquote>

          <div className="home-quote__side">
            {otherQuotes.map((item) => (
              <blockquote key={item.id}>
                <p>“{item.quote}”</p>
                <footer>
                  {item.author}, {item.detail}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta on-dark" aria-labelledby="home-cta">
        <div className="container home-cta__grid">
          <div className="home-cta__copy">
            <p className="kicker">Turnos</p>
            <h2 className="display home-cta__title">Reservá tu silla.</h2>
            <p className="home-cta__lede">
              Elegí servicio, barbero y horario preferido. Te confirmamos por
              WhatsApp. No pedimos seña.
            </p>
            <div className="home-cta__actions">
              <Link className="btn btn--brick" to="/reservar">
                Reservar turno
              </Link>
              <a
                className="btn btn--ghost-light"
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
              >
                Escribir por WhatsApp
              </a>
            </div>
          </div>

          <dl className="home-cta__info">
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
                <dd key={item.days} className="home-cta__hours">
                  <span>{item.days}</span>
                  <span>{item.time}</span>
                </dd>
              ))}
            </div>
            <div>
              <dt>Teléfono</dt>
              <dd>
                <a href={whatsappLink()} target="_blank" rel="noreferrer">
                  {siteConfig.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}

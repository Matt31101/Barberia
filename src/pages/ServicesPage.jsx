import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import DataError from "../components/DataError";
import GradientText from "../components/reactbits/GradientText";
import PagePlaceholder from "../components/PagePlaceholder";
import { CATEGORY_LABELS } from "../data/fallbackContent";
import { formatDuration, formatPrice } from "../lib/format";
import { useCatalog } from "../lib/useCatalog";
import { siteConfig, whatsappLink } from "../lib/siteConfig";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import "./ServicesPage.css";

const FILTERS = [
  { value: "todos", label: "Todos" },
  { value: "corte", label: "Corte" },
  { value: "barba", label: "Barba" },
  { value: "combo", label: "Combos" },
  { value: "nino", label: "Niños" },
];

export default function ServicesPage() {
  const { services, status, error, source, reload } = useCatalog();
  const [filter, setFilter] = useState("todos");

  useDocumentTitle({
    title: "Servicios y precios",
    description:
      "Cortes, fades, barba y afeitado a navaja en Pocitos. Precios finales en pesos uruguayos, con duración estimada de cada servicio.",
    path: "/servicios",
  });

  const filtered = useMemo(() => {
    if (filter === "todos") return services;
    return services.filter((service) => service.category === filter);
  }, [services, filter]);

  const countLabel =
    filtered.length === 1 ? "1 servicio" : `${filtered.length} servicios`;

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__grid">
          <div>
            <p className="kicker">Servicios</p>
            <h1 className="display">
            Precios claros,{" "}
            <GradientText
              colors={["#c9a26a", "#f2ede2", "#b08a52", "#c9a26a"]}
              animationSpeed={6}
              className="page-hero__accent"
            >
              sin sorpresas.
            </GradientText>
          </h1>
          </div>
          <div className="page-hero__aside">
            <p>
              Todo lo que hacemos, con duración estimada y precio final en pesos
              uruguayos. Los cortes incluyen lavado y peinado; los trabajos de
              barba, toalla caliente.
            </p>
            <Link className="btn btn--solid" to="/reservar">
              Reservar turno
            </Link>
          </div>
        </div>
      </section>

      <section className="section services" aria-labelledby="lista-servicios">
        <div className="container">
          <div className="services__bar">
            <h2 id="lista-servicios" className="services__heading">
              La carta
            </h2>
            <div className="services__filters" role="group" aria-label="Filtrar por categoría">
              {FILTERS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`services__filter${filter === item.value ? " is-active" : ""}`}
                  aria-pressed={filter === item.value}
                  onClick={() => setFilter(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <p className="services__count" aria-live="polite">
            {status === "ready" ? countLabel : "\u00a0"}
          </p>

          {status === "loading" ? (
            <PagePlaceholder label="Cargando servicios" />
          ) : (
            <>
              {error ? (
                <DataError
                  title="No pudimos cargar el catálogo en línea"
                  message="Mostramos los servicios de referencia. Podés intentar de nuevo."
                  onRetry={reload}
                />
              ) : null}

              {filtered.length ? (
                <ol className="services__list">
                  {filtered.map((service, index) => (
                    <li key={service.id} className="service-row">
                      <span className="service-row__index" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="service-row__main">
                        <h3 className="service-row__name">{service.name}</h3>
                        <p className="service-row__desc">{service.description}</p>
                      </div>

                      <dl className="service-row__meta">
                        <div>
                          <dt>Categoría</dt>
                          <dd>{CATEGORY_LABELS[service.category] ?? "Servicio"}</dd>
                        </div>
                        <div>
                          <dt>Duración</dt>
                          <dd>{formatDuration(service.duration_min)}</dd>
                        </div>
                      </dl>

                      <p className="service-row__price">{formatPrice(service.price_uyu)}</p>

                      <Link
                        className="service-row__cta"
                        to={`/reservar?servicio=${encodeURIComponent(service.slug)}`}
                        aria-label={`Reservar ${service.name}`}
                      >
                        Reservar
                        <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="services__empty">
                  <p className="services__empty-title">
                    No hay servicios en esta categoría por ahora.
                  </p>
                  <p>
                    Escribinos y te contamos qué podemos hacer o cuándo vuelve a
                    estar disponible.
                  </p>
                  <div className="services__empty-actions">
                    <a
                      className="btn btn--brick"
                      href={whatsappLink()}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Preguntar por WhatsApp
                    </a>
                    <button
                      type="button"
                      className="btn btn--ghost"
                      onClick={() => setFilter("todos")}
                    >
                      Ver todos
                    </button>
                  </div>
                </div>
              )}

              {source === "fallback" && !error ? (
                <p className="services__demo">
                  Contenido de demostración. El catálogo definitivo se administra
                  desde el panel.
                </p>
              ) : null}
            </>
          )}
        </div>
      </section>

      <section className="services__note on-forest">
        <div className="container services__note-grid">
          <div>
            <p className="kicker">Antes de venir</p>
            <h2 className="display services__note-title">
              Si no sabés qué pedir, lo vemos juntos.
            </h2>
          </div>
          <div className="services__note-body">
            <p>
              Traé una foto o contanos cómo te peinás. Ajustamos el corte a tu
              pelo, tu rutina y el tiempo que tenés para dedicarle a la mañana.
            </p>
            <p className="services__note-fine">
              Precios vigentes desde enero de 2025. Pueden actualizarse sin aviso;
              el valor del turno se confirma al reservar.
            </p>
            <a
              className="btn btn--ghost-light"
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
            >
              Escribir a {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

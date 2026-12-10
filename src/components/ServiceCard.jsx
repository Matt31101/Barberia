import { Link } from "react-router-dom";
import { CATEGORY_LABELS } from "../data/fallbackContent";
import { formatDuration, formatPrice } from "../lib/format";
import "./ServiceCard.css";

export default function ServiceCard({ service, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;

  return (
    <article className="service-card">
      <div className="service-card__meta">
        <span>{CATEGORY_LABELS[service.category] ?? "Servicio"}</span>
        <span>{formatDuration(service.duration_min)}</span>
      </div>

      <Heading className="service-card__name">{service.name}</Heading>
      <p className="service-card__desc">{service.description}</p>

      <div className="service-card__foot">
        <p className="service-card__price">{formatPrice(service.price_uyu)}</p>
        <Link
          className="service-card__cta"
          to={`/reservar?servicio=${encodeURIComponent(service.slug)}`}
          aria-label={`Reservar ${service.name}`}
        >
          Reservar
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

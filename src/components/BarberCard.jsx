import { Link } from "react-router-dom";
import { assetUrl } from "../lib/assets.js";
import { firstName, initials } from "../lib/text";
import "./BarberCard.css";

export default function BarberCard({ barber, showBio = true }) {
  return (
    <article className="barber-card">
      <Link
        className="barber-card__media"
        to={`/reservar?barbero=${encodeURIComponent(barber.slug)}`}
        tabIndex={-1}
      >
        {barber.photo_url ? (
          <img
            src={assetUrl(barber.photo_url)}
            alt={`Retrato de ${barber.name} en la barbería.`}
            width="900"
            height="1350"
            loading="lazy"
          />
        ) : (
          <span className="barber-card__initials" aria-hidden="true">
            {initials(barber.name)}
          </span>
        )}
        <span className="sr-only">Reservar un turno con {barber.name}</span>
      </Link>

      <div className="barber-card__body">
        <p className="barber-card__specialty">{barber.specialty}</p>
        <h3 className="barber-card__name">{barber.name}</h3>
        {showBio ? <p className="barber-card__bio">{barber.bio}</p> : null}
        <Link
          className="barber-card__cta"
          to={`/reservar?barbero=${encodeURIComponent(barber.slug)}`}
        >
          Reservar con {firstName(barber.name)}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

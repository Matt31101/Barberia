import { Link } from "react-router-dom";
import { navLinks, siteConfig, whatsappLink } from "../lib/siteConfig";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <p className="footer__name">{siteConfig.name}</p>
          <p className="footer__tagline">
            Barbería de oficio en {siteConfig.address.neighborhood}, Montevideo.
            <br />
            Desde {siteConfig.since}.
          </p>
          <a
            className="footer__map"
            href={siteConfig.address.mapsUrl}
            target="_blank"
            rel="noreferrer"
          >
            {siteConfig.address.street}
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <nav className="footer__col" aria-label="Secciones">
          <h2 className="footer__col-title">Secciones</h2>
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
          <Link to="/reservar">Reservar turno</Link>
        </nav>

        <div className="footer__col">
          <h2 className="footer__col-title">Contacto</h2>
          <a href={whatsappLink()} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href={`tel:${siteConfig.phoneDisplay.replace(/\s/g, "")}`}>
            {siteConfig.phoneDisplay}
          </a>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>

        <div className="footer__col footer__hours">
          <h2 className="footer__col-title">Horarios</h2>
          {siteConfig.hours.map((item) => (
            <p key={item.days}>
              <span>{item.days}</span>
              <span>{item.time}</span>
            </p>
          ))}
        </div>
      </div>

      <p className="footer__word" aria-hidden="true">
        {siteConfig.name}
      </p>

      <div className="container footer__bottom">
        <p>
          © {year} {siteConfig.legalName}. Hecho en Pocitos.
        </p>
        <p className="footer__credits">
          Fotografías de Pexels y del local. Datos de demostración.
        </p>
        <Link className="footer__admin" to="/admin">
          Panel del local
        </Link>
        <a href="#contenido">Volver arriba ↑</a>
      </div>
    </footer>
  );
}

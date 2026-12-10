import { Link } from "react-router-dom";
import { siteConfig, whatsappLink } from "../lib/siteConfig";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import "./HomePage.css";

export default function HomePage() {
  useDocumentTitle({
    title: "Barbería en Pocitos, Montevideo",
    description: siteConfig.description,
    path: "/",
  });

  return (
    <section className="page-hero">
      <div className="container page-hero__grid">
        <div>
          <p className="kicker">Pocitos, Montevideo</p>
          <h1 className="display">Corte y navaja, sin apuro.</h1>
        </div>
        <div className="page-hero__aside">
          <p>
            Barbería de oficio desde {siteConfig.since}. Tres barberos, precios
            claros y turnos sin seña.
          </p>
          <div className="home-hero__actions">
            <Link className="btn btn--solid" to="/reservar">
              Reservar turno
            </Link>
            <a
              className="btn btn--ghost"
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import { useDocumentTitle } from "../lib/useDocumentTitle";

export default function PendingPage({ title }) {
  useDocumentTitle({ title });

  return (
    <section className="page-hero">
      <div className="container page-hero__grid">
        <div>
          <p className="kicker">Mancebo Barbería</p>
          <h1 className="display">{title}</h1>
        </div>
        <div className="page-hero__aside">
          <p>Estamos terminando esta sección. Mientras tanto, podés reservar.</p>
          <Link className="btn btn--solid" to="/reservar">
            Reservar turno
          </Link>
        </div>
      </div>
    </section>
  );
}

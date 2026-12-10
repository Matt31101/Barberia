import { Link } from "react-router-dom";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import "./NotFoundPage.css";

export default function NotFoundPage() {
  useDocumentTitle({
    title: "Página no encontrada",
    description: "La página que buscás no existe o cambió de lugar.",
    noindex: true,
  });

  return (
    <section className="not-found">
      <div className="container not-found__inner">
        <p className="not-found__code" aria-hidden="true">
          404
        </p>
        <div className="not-found__body">
          <p className="kicker">Página no encontrada</p>
          <h1 className="display">Acá no hay nada, pero allá sí.</h1>
          <p className="lead">
            El enlace puede estar viejo o mal escrito. Probá desde el inicio, mirá
            los servicios o escribinos y te orientamos.
          </p>
          <div className="not-found__actions">
            <Link className="btn btn--solid" to="/">
              Ir al inicio
            </Link>
            <Link className="btn btn--ghost" to="/servicios">
              Ver servicios
            </Link>
            <Link className="btn btn--ghost" to="/contacto">
              Contacto
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import GalleryGrid from "../components/GalleryGrid";
import { fallbackGallery } from "../data/fallbackContent";
import { siteConfig, whatsappLink } from "../lib/siteConfig";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import "./GalleryPage.css";

export default function GalleryPage() {
  useDocumentTitle({
    title: "Galería",
    description:
      "Cortes, barbas y el local de MANCEBO en Pocitos, Montevideo. Trabajos recientes y rincones de la barbería.",
    path: "/galeria",
  });

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__grid">
          <div>
            <p className="kicker">Galería</p>
            <h1 className="display">Lo que sale <span className="accent">de las sillas.</span></h1>
          </div>
          <div className="page-hero__aside">
            <p>
              Cortes del mes, herramientas y el local. Sin retoques de más: lo que
              ves es lo que hacemos, con la luz que entra por la ventana de {siteConfig.address.street}.
            </p>
          </div>
        </div>
      </section>

      <section className="section gallery-page" aria-labelledby="galeria-trabajos">
        <div className="container">
          <div className="gallery-page__head">
            <h2 id="galeria-trabajos" className="gallery-page__heading">
              Trabajos y rincones
            </h2>
            <p className="gallery-page__hint">
              Tocá una imagen para verla en grande. Con teclado: Enter para abrir,
              Escape para cerrar.
            </p>
          </div>

          <GalleryGrid items={fallbackGallery} />

          <div className="gallery-page__foot">
            <p>
              Las fotos son de referencia hasta que tengamos el archivo propio del
              local. Si querés ver más trabajos, en Instagram publicamos cortes
              todas las semanas.
            </p>
            <div className="gallery-page__actions">
              <a
                className="btn btn--ghost"
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
              >
                Ver Instagram
              </a>
              <Link className="btn btn--solid" to="/reservar">
                Reservar turno
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="gallery-page__cta on-brick">
        <div className="container gallery-page__cta-inner">
          <div>
            <p className="kicker">Tu turno</p>
            <h2 className="display gallery-page__cta-title">
              La próxima foto puede ser tuya.
            </h2>
          </div>
          <div className="gallery-page__cta-actions">
            <Link className="btn btn--light" to="/reservar">
              Reservar turno
            </Link>
            <a
              className="btn btn--ghost-light"
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

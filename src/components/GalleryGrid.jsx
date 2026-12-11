import { useEffect, useRef, useState } from "react";
import { assetUrl } from "../lib/assets.js";
import "./GalleryGrid.css";

export default function GalleryGrid({ items, preview = false }) {
  const [active, setActive] = useState(null);
  const triggerRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (active && !dialog.open) {
      dialog.showModal();
    } else if (!active && dialog.open) {
      dialog.close();
    }
  }, [active]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      setActive(null);
      triggerRef.current?.focus();
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  const openImage = (event, item) => {
    triggerRef.current = event.currentTarget;
    setActive(item);
  };

  const className = preview ? "gallery-grid gallery-grid--preview" : "gallery-grid";

  return (
    <>
      <ul className={className}>
        {items.map((item, index) => (
          <li key={item.id ?? `${item.src}-${index}`} className="gallery-grid__item">
            <button
              type="button"
              className="gallery-grid__button"
              onClick={(event) => openImage(event, item)}
              aria-label={`Ampliar imagen: ${item.caption ?? item.alt ?? "trabajo de la barbería"}`}
            >
              <img
                src={assetUrl(item.src)}
                alt={item.alt}
                width={item.width ?? 900}
                height={item.height ?? 1200}
                loading="lazy"
              />
              {item.caption ? (
                <span className="gallery-grid__caption">{item.caption}</span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Vista ampliada de la galería"
        onClick={(event) => {
          if (event.target === dialogRef.current) setActive(null);
        }}
      >
        {active ? (
          <div className="lightbox__inner">
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setActive(null)}
              autoFocus
            >
              Cerrar
              <span aria-hidden="true">×</span>
            </button>
            <img src={assetUrl(active.src)} alt={active.alt} />
            {active.caption ? <p className="lightbox__caption">{active.caption}</p> : null}
          </div>
        ) : null}
      </dialog>
    </>
  );
}

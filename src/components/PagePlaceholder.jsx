import ScissorsLoader from "./ScissorsLoader";
import "./PagePlaceholder.css";

/**
 * Pantalla de carga: tijerita animada centrada en el medio de la página.
 */
export default function PagePlaceholder({ label = "Cargando contenido" }) {
  return (
    <div className="page-placeholder" role="status" aria-live="polite">
      <div className="page-placeholder__inner">
        <ScissorsLoader label={label} />
        <p className="page-placeholder__label">{label}</p>
      </div>
    </div>
  );
}

import ScissorsLoader from "./ScissorsLoader";
import "./PagePlaceholder.css";

export default function PagePlaceholder({ label = "Cargando contenido" }) {
  return (
    <div className="page-placeholder" role="status" aria-live="polite">
      <span className="sr-only">{label}</span>
      <div className="page-placeholder__inner" aria-hidden="true">
        <ScissorsLoader label={label} />
        <span className="page-placeholder__line page-placeholder__line--short" />
        <span className="page-placeholder__line page-placeholder__line--title" />
        <span className="page-placeholder__line" />
        <span className="page-placeholder__line page-placeholder__line--medium" />
        <div className="page-placeholder__grid">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

import "./AdminEmpty.css";

/**
 * Estado vacío del panel: mismo tratamiento visual para tablas y listados.
 */
export default function AdminEmpty({ title, text, children }) {
  return (
    <div className="admin-empty">
      <p className="admin-empty__title">{title}</p>
      <p className="admin-empty__text">{text}</p>
      {children}
    </div>
  );
}

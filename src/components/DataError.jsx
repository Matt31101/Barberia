import "./DataError.css";

export default function DataError({
  title = "No pudimos cargar el contenido",
  message = "Revisá la conexión e intentá de nuevo. Si el problema sigue, escribinos por WhatsApp.",
  onRetry,
  retryLabel = "Reintentar",
}) {
  return (
    <div className="data-error" role="alert">
      <div className="data-error__body">
        <p className="data-error__title">{title}</p>
        <p className="data-error__message">{message}</p>
      </div>
      {onRetry ? (
        <button type="button" className="btn btn--ghost btn--small" onClick={onRetry}>
          {retryLabel}
        </button>
      ) : null}
    </div>
  );
}

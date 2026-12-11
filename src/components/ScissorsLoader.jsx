import "./ScissorsLoader.css";

/**
 * Loader propio: círculo oscuro con una tijerita dorada que abre y cierra
 * cortando un mechón. Colores del tema. Respeta prefers-reduced-motion
 * a través de la regla global (queda estático, sin animación).
 */
export default function ScissorsLoader({ label = "Cargando" }) {
  return (
    <span className="scissors-loader" role="status" aria-label={label}>
      <span className="scissors-loader__disc">
        <svg
          className="scissors-loader__icon"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <g className="scissors-loader__blade scissors-loader__blade--a">
            <path d="M24 23 L39 9" stroke-linecap="round" />
            <path d="M24 23 L16.5 33.5" stroke-linecap="round" />
            <circle cx="13.5" cy="37.5" r="4.2" />
          </g>
          <g className="scissors-loader__blade scissors-loader__blade--b">
            <path d="M24 23 L9 9" stroke-linecap="round" />
            <path d="M24 23 L31.5 33.5" stroke-linecap="round" />
            <circle cx="34.5" cy="37.5" r="4.2" />
          </g>
          <circle className="scissors-loader__pivot" cx="24" cy="23" r="2.2" />
        </svg>
        <span className="scissors-loader__hair" aria-hidden="true">
          <span className="scissors-loader__strand scissors-loader__strand--a" />
          <span className="scissors-loader__strand scissors-loader__strand--b" />
        </span>
      </span>
    </span>
  );
}

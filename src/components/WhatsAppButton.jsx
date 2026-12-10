import { siteConfig, whatsappLink } from "../lib/siteConfig";
import "./WhatsAppButton.css";

export default function WhatsAppButton() {
  return (
    <a
      className="wa-button"
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label={`Escribinos por WhatsApp al ${siteConfig.phoneDisplay}`}
    >
      <span className="wa-button__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path
            d="M21 11.6a8.6 8.6 0 0 1-12.7 7.5L3 20.4l1.3-5.2A8.6 8.6 0 1 1 21 11.6Z"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8.1c.2-.5.5-.5.8-.5h.4c.2 0 .4 0 .6.4l.6 1.5c.1.2 0 .4-.1.6l-.5.5c-.1.2-.2.4 0 .7.4.7 1.2 1.5 2 1.9.3.1.5.1.7 0l.5-.5c.2-.2.4-.2.6-.1l1.4.7c.3.2.4.3.4.6 0 .5-.2 1.2-.6 1.5-.4.4-1 .6-1.7.5-1.5-.2-3-1-4.2-2.2-1.1-1.1-1.9-2.4-2-3.8-.1-.7.1-1.4.5-1.8Z"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="wa-button__text">WhatsApp</span>
    </a>
  );
}

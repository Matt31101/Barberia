import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navLinks, siteConfig, whatsappLink } from "../lib/siteConfig";
import "./Header.css";

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const closeRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      toggleRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <div className="topline">
        <div className="container topline__inner">
          <p className="topline__address">
            {siteConfig.address.street}, {siteConfig.address.neighborhood}
          </p>
          <div className="topline__right">
            <p className="topline__hours">Lunes a sábado</p>
            <a href={whatsappLink()} target="_blank" rel="noreferrer">
              WhatsApp {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <Link className="brand" to="/" aria-label={`${siteConfig.legalName}, ir al inicio`}>
            <span className="brand__mark" aria-hidden="true" />
            <span className="brand__text">
              <span className="brand__name">{siteConfig.name}</span>
              <span className="brand__tag">Barbería de oficio</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Navegación principal">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `nav__link${isActive ? " is-active" : ""}`}
              >
                {link.label}
              </NavLink>
            ))}
            <Link className="btn btn--solid btn--small nav__cta" to="/reservar">
              Reservar turno
            </Link>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen(true)}
          >
            <span className="menu-toggle__icon" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="menu-toggle__label">Menú</span>
          </button>
        </div>
      </header>

      {open ? (
        <div
          className="mobile-menu"
          id="menu-movil"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
        >
          <div className="container mobile-menu__top">
            <Link className="brand brand--light" to="/" onClick={() => setOpen(false)}>
              <span className="brand__mark" aria-hidden="true" />
              <span className="brand__text">
                <span className="brand__name">{siteConfig.name}</span>
                <span className="brand__tag">Barbería de oficio</span>
              </span>
            </Link>
            <button
              ref={closeRef}
              type="button"
              className="menu-close"
              onClick={() => setOpen(false)}
            >
              Cerrar
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <nav className="container mobile-menu__nav" aria-label="Navegación móvil">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `mobile-menu__link${isActive ? " is-active" : ""}`}
                onClick={() => setOpen(false)}
              >
                {link.label}
                <span className="mobile-menu__arrow" aria-hidden="true">
                  →
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="container mobile-menu__foot">
            <Link className="btn btn--brick btn--block" to="/reservar" onClick={() => setOpen(false)}>
              Reservar turno
            </Link>
            <a
              className="mobile-menu__phone"
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
            >
              {siteConfig.phoneDisplay}
            </a>
            <p className="mobile-menu__address">
              {siteConfig.address.street}, {siteConfig.address.neighborhood}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}

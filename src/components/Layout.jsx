import { Suspense, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import PagePlaceholder from "./PagePlaceholder";
import "./Layout.css";

export default function Layout() {
  const { pathname, hash } = useLocation();
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return (
    <div className="layout">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" className="layout__main">
        <Suspense fallback={<PagePlaceholder label="Cargando la página" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      {pathname === "/reservar" || pathname === "/contacto" ? null : (
        <WhatsAppButton />
      )}
    </div>
  );
}

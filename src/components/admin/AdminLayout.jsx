import { Suspense } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/auth-context";
import PagePlaceholder from "../PagePlaceholder";
import "./AdminLayout.css";

const LINKS = [
  { to: "/admin/reservas", label: "Reservas" },
  { to: "/admin/consultas", label: "Consultas" },
  { to: "/admin/servicios", label: "Servicios" },
  { to: "/admin/barberos", label: "Barberos" },
];

export default function AdminLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate("/admin/login", { replace: true });
  }

  return (
    <div className="admin-shell">
      <a className="skip-link" href="#admin-content">
        Saltar al contenido
      </a>

      <header className="admin-top on-dark">
        <Link className="admin-top__brand" to="/admin/reservas">
          <span className="admin-top__mark" aria-hidden="true">
            M
          </span>
          <span>
            <span className="admin-top__word">MANCEBO</span>
            <span className="admin-top__tag">Panel del local</span>
          </span>
        </Link>

        <div className="admin-top__actions">
          <Link className="admin-top__site" to="/" target="_blank" rel="noreferrer">
            Ver sitio <span aria-hidden="true">↗</span>
          </Link>
          <span className="admin-top__user" title={user?.email ?? ""}>
            {user?.email}
          </span>
          <button
            type="button"
            className="btn btn--ghost-light btn--small"
            onClick={handleSignOut}
          >
            Salir
          </button>
        </div>
      </header>

      <div className="admin-body">
        <nav className="admin-nav" aria-label="Secciones del panel">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `admin-nav__link${isActive ? " is-active" : ""}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <main className="admin-main" id="admin-content" tabIndex={-1}>
          <Suspense fallback={<PagePlaceholder label="Cargando el panel" />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}

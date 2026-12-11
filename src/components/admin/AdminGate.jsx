import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/auth-context";
import PagePlaceholder from "../PagePlaceholder";
import "./AdminGate.css";

function GateMessage({ kicker, title, children }) {
  return (
    <div className="admin-gate on-dark">
      <div className="admin-gate__card">
        <p className="kicker">{kicker}</p>
        <h1 className="admin-gate__title">{title}</h1>
        <div className="admin-gate__body">{children}</div>
        <p className="admin-gate__back">
          <Link to="/">Volver al sitio</Link>
        </p>
      </div>
    </div>
  );
}

export default function AdminGate({ children }) {
  const { loading, session, isAdmin, configured, signOut } = useAuth();
  const location = useLocation();

  if (!configured) {
    return (
      <GateMessage kicker="Panel" title="Falta conectar Supabase.">
        <p>
          El panel no simula datos: necesita una base real. Copiá{" "}
          <code>.env.example</code> a <code>.env.local</code>, completá{" "}
          <code>VITE_SUPABASE_URL</code> y <code>VITE_SUPABASE_ANON_KEY</code>, y
          reiniciá el servidor.
        </p>
        <p className="admin-gate__hint">
          Las instrucciones completas están en <code>docs/SUPABASE.md</code>.
        </p>
      </GateMessage>
    );
  }

  if (loading) {
    return (
      <div className="admin-gate admin-gate--loading on-dark">
        <PagePlaceholder label="Verificando la sesión" />
      </div>
    );
  }

  if (!session) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }

  if (!isAdmin) {
    return (
      <GateMessage
        kicker="Acceso restringido"
        title="Esta cuenta no es administradora."
      >
        <p>
          Iniciaste sesión como <strong>{session.user?.email}</strong>, pero tu
          usuario no tiene el rol <code>admin</code>. Pedile al responsable del
          local que habilite el rol en Supabase.
        </p>
        <button
          type="button"
          className="btn btn--ghost-light btn--small"
          onClick={signOut}
        >
          Cerrar sesión
        </button>
      </GateMessage>
    );
  }

  return children;
}

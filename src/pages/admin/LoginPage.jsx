import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import PagePlaceholder from "../../components/PagePlaceholder";
import { useAuth } from "../../context/auth-context";
import { firstErrorField, trim, validateLogin } from "../../lib/validation";
import { useDocumentTitle } from "../../lib/useDocumentTitle";
import "./LoginPage.css";

const INITIAL = { email: "", password: "" };
const ORDER = ["email", "password"];

export default function LoginPage() {
  const { loading, session, isAdmin, configured, signIn, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [busy, setBusy] = useState(false);
  const mounted = useRef(true);

  useDocumentTitle({
    title: "Ingresar al panel",
    path: "/admin/login",
    noindex: true,
  });

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const from = location.state?.from || "/admin/reservas";

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy) return;

    setServerError(null);
    const { valid, errors: nextErrors } = validateLogin(values);

    if (!valid) {
      setErrors(nextErrors);
      const field = firstErrorField(nextErrors, ORDER);
      if (field) document.getElementById(`login-${field}`)?.focus();
      return;
    }

    setBusy(true);
    const result = await signIn(trim(values.email), values.password);
    if (!mounted.current) return;
    setBusy(false);

    if (!result.ok) {
      setServerError("Email o contraseña incorrectos.");
      return;
    }

    navigate(from, { replace: true });
  }

  if (!configured) {
    return (
      <div className="login on-dark">
        <main className="login__panel">
          <p className="kicker">Panel</p>
          <h1 className="login__title">Falta conectar Supabase.</h1>
          <p className="login__lead">
            El panel no funciona en modo demostración. Copiá{" "}
            <code>.env.example</code> a <code>.env.local</code>, completá la URL y
            la anon key del proyecto, y reiniciá el servidor.
          </p>
          <p className="login__lead">
            Las migraciones, la creación del usuario admin y la verificación están
            en <code>docs/SUPABASE.md</code>.
          </p>
          <Link className="btn btn--ghost-light btn--small" to="/">
            Volver al sitio
          </Link>
        </main>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="login on-dark login--loading">
        <main>
          <PagePlaceholder label="Verificando la sesión" />
        </main>
      </div>
    );
  }

  if (session && isAdmin) {
    return <Navigate to={from} replace />;
  }

  return (
    <div className="login on-dark">
      <div className="login__brand">
        <Link className="login__wordmark" to="/">
          MANCEBO
        </Link>
        <p className="login__claim">
          Panel del local
          <br />
          Reservas, consultas y catálogo.
        </p>
        <p className="login__address">
          Av. Brasil 2745 · Pocitos
          <br />
          Montevideo
        </p>
      </div>

      <main className="login__card">
        <p className="kicker">Acceso privado</p>
        <h1 className="login__title">Entrá al panel.</h1>

        {session && !isAdmin ? (
          <div className="login__denied" role="alert">
            <p>
              La cuenta <strong>{session.user?.email}</strong> no tiene rol de
              administrador. Pedile al responsable que lo habilite o probá con otra
              cuenta.
            </p>
            <button
              type="button"
              className="btn btn--ghost btn--small"
              onClick={signOut}
            >
              Cerrar sesión
            </button>
          </div>
        ) : (
          <form className="login__form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label className="field__label" htmlFor="login-email">
                Email
              </label>
              <input
                className="field__input"
                id="login-email"
                name="email"
                type="email"
                autoComplete="username"
                value={values.email}
                onChange={update("email")}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "login-email-error" : undefined}
                required
              />
              {errors.email ? (
                <p className="field__error" id="login-email-error" role="alert">
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label className="field__label" htmlFor="login-password">
                Contraseña
              </label>
              <input
                className="field__input"
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={values.password}
                onChange={update("password")}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? "login-password-error" : undefined
                }
                required
              />
              {errors.password ? (
                <p className="field__error" id="login-password-error" role="alert">
                  {errors.password}
                </p>
              ) : null}
            </div>

            {serverError ? (
              <div className="notice login__error" role="alert">
                {serverError} Revisá los datos e intentá de nuevo.
              </div>
            ) : null}

            <button
              type="submit"
              className="btn btn--brick btn--block login__submit"
              disabled={busy}
            >
              {busy ? "Entrando…" : "Entrar"}
            </button>
          </form>
        )}

        <p className="login__back">
          <Link to="/">Volver al sitio</Link>
        </p>
      </main>
    </div>
  );
}

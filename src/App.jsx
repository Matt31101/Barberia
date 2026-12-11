import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import PagePlaceholder from "./components/PagePlaceholder";
import AdminGate from "./components/admin/AdminGate";
import AdminLayout from "./components/admin/AdminLayout";
import { AuthProvider } from "./context/AuthProvider";

const HomePage = lazy(() => import("./pages/HomePage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const BookingPage = lazy(() => import("./pages/BookingPage"));
const TeamPage = lazy(() => import("./pages/TeamPage"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

const LoginPage = lazy(() => import("./pages/admin/LoginPage"));
const AdminRequestsPage = lazy(() => import("./pages/admin/AdminRequestsPage"));
const AdminServicesPage = lazy(() => import("./pages/admin/AdminServicesPage"));
const AdminBarbersPage = lazy(() => import("./pages/admin/AdminBarbersPage"));

export default function App() {
  const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

  return (
    <AuthProvider>
      <BrowserRouter basename={routerBasename}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="servicios" element={<ServicesPage />} />
            <Route path="reservar" element={<BookingPage />} />
            <Route path="galeria" element={<GalleryPage />} />
            <Route path="equipo" element={<TeamPage />} />
            <Route path="contacto" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          <Route
            path="admin/login"
            element={
              <Suspense fallback={<PagePlaceholder label="Cargando el acceso" />}>
                <LoginPage />
              </Suspense>
            }
          />

          <Route
            path="admin"
            element={
              <AdminGate>
                <AdminLayout />
              </AdminGate>
            }
          >
            <Route index element={<Navigate to="reservas" replace />} />
            <Route
              path="reservas"
              element={<AdminRequestsPage kind="bookings" />}
            />
            <Route
              path="consultas"
              element={<AdminRequestsPage kind="inquiries" />}
            />
            <Route path="servicios" element={<AdminServicesPage />} />
            <Route path="barberos" element={<AdminBarbersPage />} />
            <Route path="*" element={<Navigate to="/admin/reservas" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

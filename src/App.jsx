import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import PendingPage from "./pages/PendingPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="servicios" element={<PendingPage title="Servicios" />} />
          <Route path="reservar" element={<PendingPage title="Reservar" />} />
          <Route path="galeria" element={<PendingPage title="Galería" />} />
          <Route path="equipo" element={<PendingPage title="Equipo" />} />
          <Route path="contacto" element={<PendingPage title="Contacto" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

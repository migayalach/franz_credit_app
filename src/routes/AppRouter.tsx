import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Clients, Percentages, States } from "../pages";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Acceso público */}
        <Route path="/clientes" element={<Clients />} />
        <Route path="/porcentajes" element={<Percentages />} />
        <Route path="/estados" element={<States />} />
      </Routes>
    </BrowserRouter>
  );
}

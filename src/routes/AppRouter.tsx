import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Clients } from "../pages";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Acceso público */}
        <Route path="/clients" element={<Clients />} />
      </Routes>
    </BrowserRouter>
  );
}

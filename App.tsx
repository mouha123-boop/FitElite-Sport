import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Accueil from "./pages/accueil";
import Accompagnements from "./pages/accompagnement";
import Blog from "./pages/blog";
import { Dashboard } from "./pages/Dashboard";
import Coach from "./pages/coach";
import Contact from "./pages/contact";

import { ThemeProvider } from "./contexts/ThemeContext";




export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/programme"
          element={
              <Accueil />
          }
        />
        <Route
          path="/accompagnements"
          element={
              <Accompagnements />
          }
        />
            <Route
          path="/Blog"
          element={
              <Blog />
          }
        />
          <Route
          path="/Dashboard"
          element={
              <Dashboard />
          }
        />
      <Route path="/coach" element={<Coach />} />
      <Route path="/contact" element={<Contact />} />

        <Route path="*" element={<Login />} />

      </Routes>
    </BrowserRouter>
    </ThemeProvider>
  );
}
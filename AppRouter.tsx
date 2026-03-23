import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "../contexts/ThemeContext"
import Home from "../components/Home"
import Login from "../components/login"
import Registre from "../components/registre"
import Dashboard from "../pages/Dashboard"
import Accompagnements from "../pages/accompagnement"
import AdminLogin from "../pages/admin-login"



export default function AppRouter() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Registre />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/accompagnement" element={<Accompagnements />} />
          <Route path="/admin-login" element={<AdminLogin />} />

        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X, Shield, Sun, Moon } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import Logo from "../assets/logo.png";

export default function Header() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Accompagnements", path: "/accompagnements" },
    { label: "Blog", path: "/blog" },
    { label: "Dashboard", path: "/Dashboard" },
    { label: "Nos Coachs", path: "/coach" },
    { label: "Nous contacter", path: "/contact" },
  ];

  const go = (path: string) => {
    navigate(path);
    setOpen(false);
  };

  return (
    <>
      {/* Top navbar — fixed */}
      <nav className={`fixed top-0 left-0 right-0 z-50 ${theme === 'light' ? 'bg-white/95 border-gray-200' : 'bg-gray-900/95'} backdrop-blur-sm border-b transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <img
            src={Logo}
            alt="Logo"
            className="w-15 h-15 md:w-16 md:h-16 rounded-full cursor-pointer"
            onClick={() => go("/programme")}
          />

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-3">
            {links.map((l) => (
              <button
                key={l.path}
                onClick={() => go(l.path)}
                className={`px-4 py-2 rounded-lg ${theme === 'light' ? 'bg-gray-100 text-gray-900 hover:bg-gray-200' : 'bg-gradient-to-r from-gray-800 to-gray-800 text-white hover:from-gray-700 hover:to-gray-700'} font-semibold shadow-md text-sm transition`}
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg ${theme === 'light' ? 'bg-gray-100 text-gray-900 hover:bg-gray-200' : 'bg-gradient-to-r from-gray-800 to-gray-800 text-white hover:from-gray-700 hover:to-gray-700'} font-semibold shadow-md transition`}
              title={`Passer en mode ${theme === 'light' ? 'sombre' : 'clair'}`}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <button
              onClick={() => go("/admin-login")}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold shadow-md shadow-red-500/30 text-sm hover:from-red-700 hover:to-red-800 transition flex items-center gap-2"
            >
              <Shield size={16} />
              Admin
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white p-2"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile dropdown */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${theme === 'light' ? 'bg-white border-gray-200' : 'bg-gray-900'} ${
            open ? "max-h-96 border-t" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-2 p-4">
            {links.map((l) => (
              <button
                key={l.path}
                onClick={() => go(l.path)}
                className={`w-full py-3 rounded-lg ${theme === 'light' ? 'bg-gray-100 text-gray-900' : 'bg-gradient-to-r from-gray-800 to-gray-800 text-white'} font-semibold shadow-md text-center text-sm`}
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={toggleTheme}
              className={`w-full py-3 rounded-lg ${theme === 'light' ? 'bg-gray-100 text-gray-900' : 'bg-gradient-to-r from-gray-800 to-gray-800 text-white'} font-semibold shadow-md text-center text-sm flex items-center justify-center gap-2`}
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              Mode {theme === 'light' ? 'Sombre' : 'Clair'}
            </button>
            <button
              onClick={() => go("/admin-login")}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold shadow-md shadow-red-500/30 text-center text-sm flex items-center justify-center gap-2"
            >
              <Shield size={16} />
              Admin Login
            </button>
          </div>
        </div>
      </nav>

      {/* Spacer to push content below fixed navbar */}
      <div className="h-16 md:h-[72px]" />
    </>
  );
}
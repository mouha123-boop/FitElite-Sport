import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Mail, Lock, AlertCircle, Eye, EyeOff, LogIn } from "lucide-react";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simple validation
    if (!email || !password) {
      setError("Veuillez remplir tous les champs");
      setLoading(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Email invalide");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      setLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      if (email === "admin@fitelite.com" && password === "admin123") {
        localStorage.setItem("adminToken", "token_" + Date.now());
        navigate("/admin-dashboard");
      } else {
        setError("Email ou mot de passe incorrect");
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full bg-black flex items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Admin-themed background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-900/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gray-900/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-md z-10">
        {/* Admin Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-red-900/50 to-gray-900/50 border border-red-500/30">
              <Shield size={40} className="text-red-500" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Administration
          </h1>
          <p className="text-sm text-gray-400">
            Accès réservé aux administrateurs FitElite
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-gradient-to-b from-gray-900/90 to-black/90 backdrop-blur-xl border border-red-500/20 rounded-2xl p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Alert */}
            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3">
                <AlertCircle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-red-300">{error}</span>
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-200">
                Email administrateur
              </label>
              <div className="relative group">
                <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 group-focus-within:text-red-400 transition" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@fitelite.com"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/5 border border-gray-700 text-white placeholder-gray-600 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 transition"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-200">
                Mot de passe
              </label>
              <div className="relative group">
                <Lock size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 group-focus-within:text-red-400 transition" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-11 py-3 rounded-lg bg-white/5 border border-gray-700 text-white placeholder-gray-600 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-300 transition"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold shadow-lg shadow-red-500/25 hover:from-red-700 hover:to-red-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Connexion en cours...</span>
                </>
              ) : (
                <>
                  <LogIn size={18} className="group-hover:translate-x-0.5 transition" />
                  <span>Accéder à l'administration</span>
                </>
              )}
            </button>
          </form>

          {/* Security Notice */}
          <div className="mt-6 p-4 rounded-lg bg-gray-800/50 border border-gray-700/50">
            <p className="text-xs text-gray-400">
              🔐 <span className="font-semibold text-gray-300">Zone sécurisée</span> - Accès réservé aux administrateurs autorisés uniquement. Toutes les tentatives de connexion sont enregistrées.
            </p>
          </div>

          {/* Test Credentials (Remove in production) */}
          <div className="mt-4 p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
            <p className="text-xs font-semibold text-yellow-400 mb-2">⚙️ Identifiants de démonstration :</p>
            <div className="space-y-1 text-xs text-yellow-300/80 font-mono">
              <p>Email : admin@fitelite.com</p>
              <p>Mdp : admin123</p>
            </div>
          </div>
        </div>

        {/* Footer Link */}
        <div className="mt-6 text-center">
          <button
            onClick={() => navigate("/")}
            className="text-sm text-gray-400 hover:text-gray-300 transition inline-flex items-center gap-2"
          >
            ← Retour à l'accueil
          </button>
        </div>

        {/* Admin Badge */}
        <div className="mt-4 text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs text-red-400 font-semibold">
            Admin Panel v1.0
          </span>
        </div>
      </div>
    </div>
  );
}


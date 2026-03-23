import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight } from "lucide-react";

type Mode = "login" | "register";

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
}

export default function Login() {
  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const navigate = useNavigate();

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (mode === "register" && !name.trim()) {
      newErrors.name = "Le nom est requis";
    }

    if (!email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!isValidEmail(email)) {
      newErrors.email = "Format d'email invalide";
    }

    if (!password) {
      newErrors.password = "Le mot de passe est requis";
    } else if (password.length < 6) {
      newErrors.password = "Minimum 6 caractères";
    }

    if (mode === "register") {
      if (!confirm) {
        newErrors.confirm = "Confirmez le mot de passe";
      } else if (password !== confirm) {
        newErrors.confirm = "Les mots de passe ne correspondent pas";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const users = JSON.parse(localStorage.getItem("fitelite_users") || "[]");

    if (mode === "register") {
      const exists = users.find((u: any) => u.email === email);
      if (exists) {
        showToast("Un compte avec cet email existe déjà", "error");
        return;
      }

      users.push({ name: name.trim(), email: email.trim(), password });
      localStorage.setItem("fitelite_users", JSON.stringify(users));

      showToast("Compte créé avec succès ! Connectez-vous.", "success");
      resetForm();
      setMode("login");
    } else {
      const user = users.find(
        (u: any) => u.email === email && u.password === password
      );

      if (!user) {
        showToast("Email ou mot de passe incorrect", "error");
        return;
      }

      localStorage.setItem("fitelite_auth", "true");
      localStorage.setItem("fitelite_user", JSON.stringify({ name: user.name, email: user.email }));

      showToast("Connexion réussie !", "success");
      setTimeout(() => navigate("/programme"), 600);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setConfirm("");
    setErrors({});
  };

  const switchMode = (newMode: Mode) => {
    setMode(newMode);
    resetForm();
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden">
      {/* Full-page fitness background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80')",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />

      {/* Toast notification */}
      {toast && (
        <div
          className={`fixed top-6 right-6 z-50 px-6 py-3 rounded-2xl shadow-2xl text-white text-sm font-medium transition-all duration-300 ${
            toast.type === "success"
              ? "bg-gradient-to-r from-emerald-500 to-emerald-600"
              : "bg-gradient-to-r from-red-500 to-red-600"
          }`}
          style={{ animation: "slideIn 0.3s ease-out" }}
        >
          {toast.message}
        </div>
      )}

      {/* Card */}
      <div className="relative z-10 w-full max-w-md mx-4">
        {/* Logo / Branding */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            FitElite
          </h1>
          <p className="text-gray-400 mt-2 text-sm">
            Transforme ton corps, transforme ta vie
          </p>
        </div>

        <div className="bg-gray-900/80 backdrop-blur-xl rounded-3xl border border-gray-800 shadow-2xl p-8">
          {/* Tabs */}
          <div className="flex bg-gray-800/60 rounded-2xl p-1 mb-8">
            <button
              type="button"
              onClick={() => switchMode("login")}
              className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                mode === "login"
                  ? "bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg shadow-purple-500/25"
                  : "text-gray-400 hover:text-gray-200"
              }`}
            >
              Connexion
            </button>
            <button
              type="button"
              onClick={() => switchMode("register")}
              className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                mode === "register"
                  ? "bg-gradient-to-r from-cyan-600 to-cyan-700 text-white shadow-lg shadow-cyan-500/25"
                  : "text-gray-400 hover:text-gray-200"
              }`}
            >
              Inscription
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name (register only) */}
            {mode === "register" && (
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1.5 ml-1">
                  Nom complet
                </label>
                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom"
                    className={`w-full pl-11 pr-4 py-3 bg-gray-800/60 border rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 transition-all ${
                      errors.name
                        ? "border-red-500 focus:ring-red-500/30"
                        : "border-gray-700 focus:ring-purple-500/30 focus:border-purple-500"
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="text-red-400 text-xs mt-1 ml-1">{errors.name}</p>
                )}
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5 ml-1">
                Adresse email
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@email.com"
                  className={`w-full pl-11 pr-4 py-3 bg-gray-800/60 border rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.email
                      ? "border-red-500 focus:ring-red-500/30"
                      : "border-gray-700 focus:ring-purple-500/30 focus:border-purple-500"
                  }`}
                />
              </div>
              {errors.email && (
                <p className="text-red-400 text-xs mt-1 ml-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5 ml-1">
                Mot de passe
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full pl-11 pr-12 py-3 bg-gray-800/60 border rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.password
                      ? "border-red-500 focus:ring-red-500/30"
                      : "border-gray-700 focus:ring-purple-500/30 focus:border-purple-500"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-400 text-xs mt-1 ml-1">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password (register only) */}
            {mode === "register" && (
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1.5 ml-1">
                  Confirmer le mot de passe
                </label>
                <div className="relative">
                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  />
                  <input
                    type={showConfirm ? "text" : "password"}
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="••••••••"
                    className={`w-full pl-11 pr-12 py-3 bg-gray-800/60 border rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 transition-all ${
                      errors.confirm
                        ? "border-red-500 focus:ring-red-500/30"
                        : "border-gray-700 focus:ring-purple-500/30 focus:border-purple-500"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition"
                  >
                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.confirm && (
                  <p className="text-red-400 text-xs mt-1 ml-1">{errors.confirm}</p>
                )}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className={`w-full py-3.5 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg ${
                mode === "login"
                  ? "bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 shadow-purple-500/25"
                  : "bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-500 hover:to-cyan-600 shadow-cyan-500/25"
              }`}
            >
              {mode === "login" ? "Se connecter" : "Créer mon compte"}
              <ArrowRight size={16} />
            </button>
          </form>

          {/* Switch link */}
          <p className="text-center text-gray-500 text-sm mt-6">
            {mode === "login" ? (
              <>
                Pas encore de compte ?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("register")}
                  className="text-purple-400 hover:text-purple-300 font-medium transition"
                >
                  S'inscrire
                </button>
              </>
            ) : (
              <>
                Déjà un compte ?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("login")}
                  className="text-cyan-400 hover:text-cyan-300 font-medium transition"
                >
                  Se connecter
                </button>
              </>
            )}
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-600 text-xs mt-6">
          © FitElite 2026 — Wellness by Adama
        </p>
      </div>

      {/* Animations CSS */}
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
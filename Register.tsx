import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleRegister = () => {
    if (!isValidEmail(email)) {
      alert("Email invalide");
      return;
    }

    if (!password) {
      alert("Mot de passe requis");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const userExists = users.find((u: any) => u.email === email);
    if (userExists) {
      alert("Compte déjà existant");
      return;
    }

    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Compte créé avec succès !");
    navigate("/login"); // redirection vers login
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-gray-900 p-10 rounded-xl shadow w-80">
        <h2 className="text-xl font-bold mb-4 text-white">
          Créer un compte
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-2 border"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Mot de passe"
          className="w-full mb-3 p-2 border"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-white py-2 text-black font-semibold rounded"
        >
          S'inscrire
        </button>

        <p
          onClick={() => navigate("/login")}
          className="text-sm text-gray-300 mt-4 cursor-pointer text-center"
        >
          Déjà un compte ? Se connecter
        </p>
      </div>
    </div>
  );
}
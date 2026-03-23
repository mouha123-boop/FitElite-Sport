import Header from "../components/Header";
import { Link } from "react-router-dom";
import { Dumbbell, Heart, Brain, Flame, Star, Users, Trophy, ArrowRight } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";

export default function Accueil() {
  const { theme } = useTheme();

  return (
    <div className={`w-full ${theme === 'light' ? 'bg-white' : ''}`}>

      <Header />

        <section
          className="relative h-screen flex items-center justify-center bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1470&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>

         
          <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto pt-16 md:pt-0">
            <p className="text-sm md:text-base tracking-widest uppercase text-purple-300 mb-4 font-medium">
              Wellness by Racky
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Transformer votre corps <br />
                Transformer votre vie
            </h1>
            <p className="max-w-2xl mx-auto text-base md:text-xl text-gray-200 mb-10">
              Programmes personnalisés avec suivi temps réel de ta progression
              et accompagnement par des coachs experts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/accompagnements"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold rounded-2xl shadow-lg shadow-purple-500/25 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Découvrir nos offres <ArrowRight size={18} />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-2xl border border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-300"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section className={`py-16 md:py-24 px-4 ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-950'}`}>
          <div className="max-w-6xl mx-auto">
            <p className={`text-center text-sm tracking-widest uppercase ${theme === 'light' ? 'text-purple-600' : 'text-purple-400'} mb-2 font-medium`}>
              Nos services
            </p>
            <h2 className={`text-2xl md:text-4xl font-bold text-center ${theme === 'light' ? 'text-gray-900' : 'text-white'} mb-4`}>
              Un accompagnement complet
            </h2>
            <p className={`text-center ${theme === 'light' ? 'text-gray-600' : 'text-gray-400'} max-w-2xl mx-auto mb-12 md:mb-16 text-sm md:text-base`}>
              Que tu cherches à te remettre en forme, perdre du poids ou retrouver un équilibre intérieur, nous avons la formule adaptée.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <Dumbbell size={28} />,
                  title: "Fitness & Renforcement",
                  desc: "Programmes sur-mesure pour sculpter ton corps, brûler les graisses et gagner en force.",
                  color: "from-purple-500/20 to-purple-900/10",
                  iconColor: "text-purple-400",
                },
                {
                  icon: <Heart size={28} />,
                  title: "Pilates",
                  desc: "Séances de Pilates Mat pour améliorer ta posture, ta souplesse et ton bien-être général.",
                  color: "from-pink-500/20 to-pink-900/10",
                  iconColor: "text-pink-400",
                },
                {
                  icon: <Brain size={28} />,
                  title: "Coaching de vie",
                  desc: "Accompagnement personnalisé pour retrouver confiance, clarté et équilibre intérieur.",
                  color: "from-cyan-500/20 to-cyan-900/10",
                  iconColor: "text-cyan-400",
                },
                {
                  icon: <Flame size={28} />,
                  title: "Perte de poids",
                  desc: "Un suivi complet alliant sport, nutrition et mental pour des résultats durables.",
                  color: "from-amber-500/20 to-amber-900/10",
                  iconColor: "text-amber-400",
                },
              ].map((s, i) => (
                <div
                  key={i}
                  className={`bg-gradient-to-br ${s.color} border ${theme === 'light' ? 'border-gray-200' : 'border-white/10'} rounded-3xl p-6 md:p-8 hover:scale-105 transition-all duration-300 ${theme === 'light' ? 'hover:border-gray-300' : 'hover:border-white/20'}`}
                >
                  <div className={`${s.iconColor} mb-4`}>{s.icon}</div>
                  <h3 className={`text-lg font-bold ${theme === 'light' ? 'text-gray-900' : 'text-white'} mb-2`}>{s.title}</h3>
                  <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-gray-400'} leading-relaxed`}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── STATS ── */}
        <section className={`py-16 md:py-20 px-4 ${theme === 'light' ? 'bg-gradient-to-r from-purple-100/50 via-gray-50 to-cyan-100/50 border-y border-gray-200' : 'bg-gradient-to-r from-purple-900/30 via-gray-900 to-cyan-900/30 border-y border-white/5'}`}>
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: <Users size={24} />, value: "150+", label: "Clients accompagnés" },
              { icon: <Trophy size={24} />, value: "500+", label: "Séances réalisées" },
              { icon: <Star size={24} />, value: "4.9", label: "Note satisfaction" },
              { icon: <Flame size={24} />, value: "3", label: "Coachs experts" },
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className={`${theme === 'light' ? 'text-purple-600' : 'text-purple-400'} flex justify-center`}>{stat.icon}</div>
                <p className={`text-3xl md:text-4xl font-bold ${theme === 'light' ? 'text-gray-900' : 'text-white'}`}>{stat.value}</p>
                <p className={`text-xs md:text-sm ${theme === 'light' ? 'text-gray-600' : 'text-gray-400'}`}>{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── APERÇU DASHBOARD ── */}
        <section className={`py-16 md:py-24 px-4 ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-950'}`}>
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-6">
              <p className={`text-sm tracking-widest uppercase ${theme === 'light' ? 'text-cyan-600' : 'text-cyan-400'} font-medium`}>
                Ton espace personnel
              </p>
              <h2 className={`text-2xl md:text-4xl font-bold ${theme === 'light' ? 'text-gray-900' : 'text-white'} leading-tight`}>
                Suis ta progression <br />en temps réel
              </h2>
              <p className={`${theme === 'light' ? 'text-gray-600' : 'text-gray-400'} text-sm md:text-base leading-relaxed`}>
                Accède à ton dashboard personnel pour suivre tes séances,
                visualiser ta progression et rester motivé chaque jour.
              </p>
              <ul className="space-y-3">
                {[
                  "Programme d'entraînement personnalisé",
                  "Suivi de tes objectifs et performances",
                  "Barres de progression (régularité, intensité, récupération)",
                  "Ajout de séances et objectifs personnels",
                ].map((item, i) => (
                  <li key={i} className={`flex items-start gap-3 text-sm ${theme === 'light' ? 'text-gray-700' : 'text-gray-300'}`}>
                    <span className={`mt-0.5 w-5 h-5 rounded-full ${theme === 'light' ? 'bg-cyan-100' : 'bg-cyan-500/20'} flex items-center justify-center shrink-0`}>
                      <span className={`w-2 h-2 rounded-full ${theme === 'light' ? 'bg-cyan-600' : 'bg-cyan-400'}`}></span>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/Dashboard"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-cyan-700 text-white font-semibold rounded-2xl shadow-lg shadow-cyan-500/20 hover:scale-105 transition-all duration-300 text-sm"
              >
                Accéder au Dashboard <ArrowRight size={16} />
              </Link>
            </div>

            {/* Preview card */}
            <div className={`${theme === 'light' ? 'bg-white shadow-lg' : 'bg-white/5 backdrop-blur-sm'} rounded-3xl ${theme === 'light' ? 'border border-gray-200' : 'border border-white/10'} p-6 md:p-8 space-y-6`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-gray-400'}`}>Bonjour</p>
                  <p className={`text-lg font-bold ${theme === 'light' ? 'text-gray-900' : 'text-white'}`}>Bienvenue 👋</p>
                </div>
                <span className={`px-3 py-1 ${theme === 'light' ? 'bg-emerald-100 text-emerald-700' : 'bg-emerald-500/20 text-emerald-300'} text-xs font-semibold rounded-full`}>
                  Perte de poids
                </span>
              </div>

              <div className={`rounded-2xl ${theme === 'light' ? 'bg-gray-50 border border-gray-200' : 'bg-gradient-to-r from-purple-900/20 to-cyan-900/20 border border-white/10'} p-4 md:p-6`}>
                <p className={`text-sm font-medium ${theme === 'light' ? 'text-gray-600' : 'text-gray-400'} mb-1`}>Prochaine séance</p>
                <p className={`text-lg font-bold ${theme === 'light' ? 'text-gray-900' : 'text-white'}`}>Aujourd'hui 18h00</p>
                <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-gray-400'}`}>Full Body • 45 min</p>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { label: "Série", value: "21", sub: "jours", color: theme === 'light' ? "text-purple-600" : "text-purple-400" },
                  { label: "Calories", value: "650", sub: "/séance", color: theme === 'light' ? "text-amber-600" : "text-amber-400" },
                  { label: "Séances", value: "12", sub: "ce mois", color: theme === 'light' ? "text-cyan-600" : "text-cyan-400" },
                ].map((s, i) => (
                  <div key={i} className={`p-3 rounded-2xl ${theme === 'light' ? 'bg-gray-50 border border-gray-200' : 'bg-white/5 border border-white/10'}`}>
                    <p className={`text-xs ${theme === 'light' ? 'text-gray-600' : 'text-gray-400'}`}>{s.label}</p>
                    <p className={`text-xl md:text-2xl font-bold ${s.color}`}>{s.value}</p>
                    <p className={`text-xs ${theme === 'light' ? 'text-gray-600' : 'text-gray-400'}`}>{s.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── TÉMOIGNAGES ── */}
        <section className={`py-16 md:py-24 px-4 ${theme === 'light' ? 'bg-gray-100' : 'bg-gray-900'}`}>
          <div className="max-w-6xl mx-auto">
            <p className={`text-center text-sm tracking-widest uppercase ${theme === 'light' ? 'text-purple-600' : 'text-purple-400'} mb-2 font-medium`}>
              Témoignages
            </p>
            <h2 className={`text-2xl md:text-4xl font-bold text-center ${theme === 'light' ? 'text-gray-900' : 'text-white'} mb-12 md:mb-16`}>
              Ce qu'ils disent de nous
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: "Aminata D.",
                  text: "Grâce à FitElite, j'ai perdu 8 kg en 3 mois tout en retrouvant confiance en moi. Les coachs sont incroyables !",
                  role: "Programme Perte de poids",
                },
                {
                  name: "Ibrahima S.",
                  text: "Le coaching de vie m'a aidé à retrouver un vrai équilibre. Je me sens plus serein et plus productif au quotidien.",
                  role: "Coaching de vie",
                },
                {
                  name: "Fatou N.",
                  text: "Les séances de Pilates sont top ! Coach Racky est patiente et vraiment experte. Je recommande à 100%.",
                  role: "Pilates & Bien-être",
                },
              ].map((t, i) => (
                <div
                  key={i}
                  className={`${theme === 'light' ? 'bg-white shadow-lg' : 'bg-gray-800/60 backdrop-blur-sm'} border ${theme === 'light' ? 'border-gray-200' : 'border-white/10'} rounded-3xl p-6 md:p-8 ${theme === 'light' ? 'hover:border-purple-300' : 'hover:border-purple-500/30'} transition-all duration-300`}
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={16} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className={`${theme === 'light' ? 'text-gray-700' : 'text-gray-300'} text-sm leading-relaxed mb-6 italic`}>
                    "{t.text}"
                  </p>
                  <div>
                    <p className={`${theme === 'light' ? 'text-gray-900' : 'text-white'} font-semibold text-sm`}>{t.name}</p>
                    <p className={`text-xs ${theme === 'light' ? 'text-gray-600' : 'text-gray-500'}`}>{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA FINAL ── */}
        <section className={`py-16 md:py-24 px-4 ${theme === 'light' ? 'bg-gradient-to-br from-purple-100/60 via-gray-50 to-cyan-100/60' : 'bg-gradient-to-br from-purple-900/40 via-gray-950 to-cyan-900/40'} text-center`}>
          <div className="max-w-2xl mx-auto">
            <h2 className={`text-2xl md:text-4xl font-bold ${theme === 'light' ? 'text-gray-900' : 'text-white'} mb-4`}>
              Prêt à commencer ta transformation ?
            </h2>
            <p className={`${theme === 'light' ? 'text-gray-600' : 'text-gray-400'} mb-8 text-sm md:text-base`}>
              Rejoins FitElite aujourd'hui et découvre un accompagnement sur-mesure pour atteindre tes objectifs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/accompagnements"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold rounded-2xl shadow-lg shadow-purple-500/25 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Voir les formules <ArrowRight size={18} />
              </Link>
              <Link
                to="/coach"
                className={`px-8 py-4 ${theme === 'light' ? 'bg-white border border-gray-300 text-gray-900 hover:bg-gray-50' : 'bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20'} font-semibold rounded-2xl hover:scale-105 transition-all duration-300`}
              >
                Rencontrer nos coachs
              </Link>
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className={`py-6 px-4 ${theme === 'light' ? 'bg-gray-200 border-t border-gray-300' : 'bg-gray-950 border-t border-white/5'} text-center`}>
          <p className={`${theme === 'light' ? 'text-gray-700' : 'text-gray-600'} text-xs`}>
            © 2026 FitElite — Wellness by RackyFit. Tous droits réservés.
          </p>
        </footer>

    </div>
  );
}
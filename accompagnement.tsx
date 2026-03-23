import { Check } from "lucide-react";
import Monlogo from "../assets/logo.png"; 


type Pack = {
  title: string;
  description: string;
  price: string;
};

type Plan = {
  name: string;
  price: string;
  features: string[];
};

const packs: Pack[] = [
  {
    title: "Séance Individuelle",
    description:
      "Comprendre ce que tu vis, ton histoire, tes émotions et poser les bases du changement.",
    price: "30 000 FCFA",
  },
  {
    title: "Pack Clarté",
    description:
      "3 séances pour identifier les blocages et retrouver une direction claire.",
    price: "75 000 FCFA",
  },
  {
    title: "Pack Transformation",
    description:
      "7 séances avec accompagnement pour installer un vrai changement intérieur.",
    price: "175 000 FCFA",
  },
  {
    title: "Pack Sérénité",
    description:
      "Un parcours pour retrouver calme, équilibre et stabilité émotionnelle.",
    price: "130 000 FCFA",
  },
  {
    title: "Pack Premium Wellness Mindset",
    description:
      "Programme complet pour transformer ta vie en profondeur.",
    price: "240 000 FCFA",
  },
];

const plans: Plan[] = [
  {
    name: "Standard",
    price: "57 000 FCFA / mois",
    features: [
      "4 séances de Pilates débutant (Mat) par mois",
      "1 séance de fitness douce ou d'étirements bien-être",
      "Conseils pour une alimentation simple et équilibrée",
      "Suivi de progression léger et motivant",
      "Accès au groupe WhatsApp de motivation et partage",
    ],
  },
  {
    name: "Gold",
    price: "105 000 FCFA / mois",
    features: [
      "4 séances de Pilates débutant (Mat) par mois",
      "2 séances de fitness ou de mobilité ciblée",
      "2 séances de coaching de vie par mois",
      "Conseils personnalisés pour une meilleure hygiène de vie et alimentation",
      "Journal de progression & suivi bien-être",
    ],
  },
  {
    name: "Premium",
    price: "168 350 FCFA / mois",
    features: [
      "Séances illimitées de Pilates débutant (Mat)",
      "4 séances de fitness ou renforcement ciblé par mois",
      "2 séances de coaching de vie approfondies",
      "Conseils d'alimentation saine et rituels bien-être personnalisés",
      "Suivi individuel complet & accompagnement continu",
      "Accès prioritaire au support WellnessByAdama",
      "Contenus exclusifs : vidéos, audios, routines et outils de développement personnel",
    ],
  },
];

const waveLinks: Record<string, string> = {
  "Séance Individuelle": "https://pay.wave.com/m/M_sn_Q2quJca4_usc/c/sn/?amount=25000",
  "Pack Clarté": "https://pay.wave.com/m/M_sn_Q2quJca4_usc/c/sn/?amount=25000",
  "Pack Transformation": "https://pay.wave.com/m/M_sn_Q2quJca4_usc/c/sn/?amount=25000",
  "Pack Sérénité":"https://pay.wave.com/m/M_sn_Q2quJca4_usc/c/sn/?amount=25000",
  "Pack Premium Wellness Mindset": "https://pay.wave.com/m/M_sn_Q2quJca4_usc/c/sn/?amount=25000",

  Standard: "https://pay.wave.com/m/M_sn_Q2quJca4_usc/c/sn/?amount=25000",
  Gold:"https://pay.wave.com/m/M_sn_Q2quJca4_usc/c/sn/?amount=25000",
  Premium: "https://pay.wave.com/m/M_sn_Q2quJca4_usc/c/sn/?amount=25000",
};

const handleWavePayment = (name: string) => {
  const link = waveLinks[name];
  if (link) {
    window.open(link, "_blank");
  } else {
    alert("Lien de paiement non disponible.");
  }
};

export default function Accompagnements() {
  return (
    <div className="w-full min-h-screen bg-gray-900">

      {/* Logo centré */}
      <div className="flex justify-center py-12">
        <img src={Monlogo} alt="Logo Sportif" className="w-40 h-40 rounded-full" />
      </div>

      {/* Header */}
      <section className="bg-gradient-to-b from-black to-gray-800 text-white py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-wide">
          FORMULES ACCOMPAGNEMENTS
        </h1>
      </section>

      {/* Introduction */}
      <section className="text-center py-16 px-6 text-amber-50">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Tarifs Coaching de Vie en Ligne
        </h2>
        <p className="max-w-2xl mx-auto text-amber-50">
          Retrouve confiance, clarté et équilibre intérieur grâce à un accompagnement doux, humain et inspirant.
        </p>
      </section>

      {/* Packs */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6 md:px-10 pb-20 text-white justify-items-center">
        {packs.map((pack, i) => (
          <div
            key={i}
            className="bg-gray-700 p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 w-full max-w-sm"
          >
            <h3 className="text-xl font-semibold mb-4">{pack.title}</h3>
            <p className="mb-6">{pack.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">{pack.price}</span>
              <button
                onClick={() => handleWavePayment(pack.title)}
                className="bg-gray-900 text-black px-5 py-2 rounded-full hover:bg-gray-800 transition"
              >
                Réserver
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Plans */}
      <section className="bg-gray-900 py-20 px-6 md:px-10 text-black">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 text-white">
          NOS FORFAITS
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center">
          {plans.map((plan, i) => (
            <div
              key={i}
              className="bg-gray-700 text-white rounded-xl p-8 md:p-10 shadow-lg hover:scale-105 transition w-full max-w-sm"
            >
              <h3 className="text-xl font-bold mb-3">{plan.name}</h3>
              <p className="text-2xl md:text-3xl font-semibold mb-6">{plan.price}</p>
              <ul className="space-y-3 text-white">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <Check className="text-white" size={18} />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleWavePayment(plan.name)}
                className="mt-8 w-full text-black py-3 rounded-full hover:bg-gray-800 transition"
              >
                Réserver
              </button>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
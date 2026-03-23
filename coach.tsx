import { useState } from "react";

interface Coach {
  name: string;
  image: string;
  experience: number;
  speciality: string;
  description: string;
}

const coaches: Coach[] = [
  {
    name: "Coach Ibrahim",
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e",
    experience: 5,
    speciality: "Musculation",
    description: `Coach Ibrahim est un expert en musculation et en transformation physique. 
    Il a aidé de nombreux clients à atteindre leurs objectifs de prise de masse et de définition musculaire. 
    Sa méthode combine des exercices de force avancés, une nutrition adaptée et un suivi personnalisé pour garantir des résultats durables.`
  },
  {
    name: "Coach Mouhamed",
    image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1",
    experience: 3,
    speciality: "Cardio & Fitness",
    description: `Coach Mouhamed se spécialise dans le cardio, la remise en forme et l'endurance. 
    Il accompagne ses clients pour améliorer leur condition physique générale, brûler les graisses et renforcer leur cœur et leurs poumons. 
    Ses séances incluent du HIIT, du circuit training et des conseils nutritionnels adaptés à chaque profil.`
  },
  {
    name: "Coach Marie",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883",
    experience: 4,
    speciality: "Squat & Bas du corps",
    description: `Coach Marie est une experte en squat et renforcement du bas du corps. 
    Elle aide ses clients à sculpter leurs jambes et fessiers, à améliorer leur posture et à prévenir les blessures. 
    Ses programmes incluent des exercices ciblés pour les quadriceps, ischio-jambiers, fessiers et abducteurs, avec des conseils sur la technique et la progressivité.`
  }
];

export default function Coachs() {
  const [showDescription, setShowDescription] = useState<boolean[]>(
    new Array(coaches.length).fill(false)
  );

  const toggleDescription = (index: number) => {
    const updated = [...showDescription];
    updated[index] = !updated[index];
    setShowDescription(updated);
  };

  return (
    <div className="min-h-screen w-full bg-gray-900 px-4 md:px-10 py-12">
      
      <h1 className="text-2xl md:text-4xl font-bold text-center text-white mb-4">
        Nos Coachs
      </h1>

      <p className="text-center text-white text-base md:text-xl font-bold mb-10 md:mb-20">
        Les meilleurs de leur génération
      </p>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
        
        {coaches.map((coach, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-3xl shadow-xl overflow-hidden hover:scale-105 transition w-full"
          >
            
            <img
              src={coach.image}
              alt={coach.name}
              className="w-full h-48 md:h-56 object-cover"
            />

            <div className="p-4 md:p-6 text-white space-y-3">
              
              <h2 className="text-lg md:text-xl font-bold">
                {coach.name}
              </h2>

              <p className="text-xs md:text-sm text-gray-300">
                Spécialité : {coach.speciality}
              </p>

              <p className="text-xs md:text-sm text-gray-300">
                Expérience : {coach.experience} ans
              </p>

              {showDescription[index] && (
                <p className="text-xs text-gray-400 whitespace-pre-line">
                  {coach.description}
                </p>
              )}

              <button
                className="text-black w-full mt-4 py-2 rounded-xl bg-primary-500 hover:bg-primary-600 transition text-sm md:text-base"
                onClick={() => toggleDescription(index)}
              >
                {showDescription[index] ? "Voir moins" : "Voir plus"}
              </button>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
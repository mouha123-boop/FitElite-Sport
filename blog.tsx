import { User, Folder, Calendar } from "lucide-react";
import Biss from "../assets/Bissap.jpeg"; 
import Coc from "../assets/Coco.jpeg"; 
import Tam from "../assets/tamarin.jpeg"; 
import poi from "../assets/poids.jpeg"; 

const blogs = [
  {
    title: "COCO",
    image: Coc,
    description:
      "Le jus de coco : l'hydratation consciente et revitalisante..."
  },
  {
    title: "TAMARIN",
    image: Tam,
    description:
      "Le jus de tamarin : l'équilibre digestif..."
  },
  {
    title: "BISSAP",
    image: Biss,
    description:
      "Le jus d'hibiscus : tradition africaine..."
  },
];

export default function Blog() {
  return (
    <div className="bg-gray-900 w-full">

      {/* Hero */}
      <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center text-center text-white">
        <img
          src={poi}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative max-w-3xl px-4 md:px-6">
          <p className="text-sm mb-4 italic">
            Ensemble vers le mieux-être
          </p>
          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            INSPIRATION & CONSEILS <br /> POUR TON BIEN-ÊTRE
          </h1>
          <p className="mb-8 text-gray-200 text-sm md:text-base">
            Découvrez des articles pratiques sur le sport,
            le mental et l'équilibre de vie.
          </p>
        </div>
      </section>

      {/* Article principal + grille */}
      <section className="py-12 md:py-20 px-4 md:px-6 bg-gray-900">

        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 md:mb-16 text-white">
          Article de blog
        </h2>

        {/* Featured article */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 mb-12 md:mb-20 max-w-5xl mx-auto">
          <img
            src={Coc}
            className="rounded-xl shadow-lg w-full h-64 md:h-96 object-cover"
          />
          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap gap-4 text-gray-300 text-sm mb-4">
              <span className="flex items-center gap-1">
                <User size={16} /> Coach Racky
              </span>
              <span className="flex items-center gap-1">
                <Folder size={16} /> Coach sports
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={16} /> 22 Mars 2026
              </span>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">COCO</h3>
            <p className="text-gray-300 leading-relaxed text-sm md:text-base">
              Le jus de coco : l'hydratation consciente et revitalisante.
              L'eau de coco, un cadeau de la nature Pure, légère,
              naturellement équilibrée.
            </p>
          </div>
        </div>

        {/* Blog cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 max-w-5xl mx-auto mb-12 md:mb-20">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-xl shadow hover:shadow-xl transition border border-gray-700"
            >
              <img
                src={blog.image}
                className="w-full h-48 md:h-60 object-cover rounded-t-xl"
              />
              <div className="p-4 md:p-6">
                <h3 className="text-xl font-bold mb-3 text-white">
                  {blog.title}
                </h3>
                <div className="flex flex-wrap gap-4 text-gray-300 text-sm mb-3">
                  <span className="flex items-center gap-1">
                    <User size={16} /> Coach Racky
                  </span>
                  <span className="flex items-center gap-1">
                    <Folder size={16} /> Coach sports
                  </span>
                </div>
                <p className="text-gray-300 text-sm mb-4">
                  {blog.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* CTA bottom */}
      <section className="relative py-16 md:py-24 flex items-center justify-center text-center text-white">
        <img
          src={poi}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative max-w-2xl px-4 md:px-6">
          <h2 className="text-2xl md:text-4xl font-bold mb-6">
            REJOINS NOTRE CERCLE BIEN-ÊTRE
          </h2>
          <p className="text-gray-200 mb-8 leading-relaxed text-sm md:text-base">
            Chaque semaine, je t'envoie une inspiration, une respiration,
            un petit pas pour prendre soin de toi et cultiver ton équilibre.
          </p>
        </div>
      </section>

    </div>
  );
}
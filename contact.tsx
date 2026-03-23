const Contact = () => {
  return (
    <div className="min-h-screen w-full bg-gray-900">

      <section className="text-white py-16 px-4 md:px-6 text-center max-w-2xl mx-auto">

        <h2 className="text-2xl md:text-4xl font-light mb-4">
          Rejoins notre cercle de bien-être
        </h2>

        <p className="max-w-xl mx-auto mb-10 text-gray-100 text-sm md:text-base">
          Recevez des conseils, de la motivation et des ressources exclusives
          pour prendre soin de toi, à ton rythme.
        </p>

        <div className="max-w-md mx-auto flex flex-col gap-4">
          <input
            type="text"
            placeholder="Prénom"
            className="p-4 rounded bg-gray-200 text-black w-full"
          />
          <input
            type="text"
            placeholder="Nom"
            className="p-4 rounded bg-gray-200 text-black w-full"
          />
          <input
            type="email"
            placeholder="Adresse e-mail"
            className="p-4 rounded bg-gray-200 text-black w-full"
          />
          <input
            type="text"
            placeholder="Telephone"
            className="p-4 rounded bg-gray-200 text-black w-full"
          />
          <select
            name="subject"
            required
            className="w-full p-3 rounded border bg-gray-200 text-black"
          >
            <option value="">Sélectionnez un sujet</option>
            <option value="Service de fitness">Service de fitness</option>
            <option value="Pilate">Pilate</option>
            <option value="Coaching de vie">Coaching de vie</option>
            <option value="Bien être">Bien être</option>
            <option value="Perte de poids">Perte de poids</option>
          </select>

          <button className="bg-[#1F1F1F] border border-pink-400 text-white py-3 px-6 rounded w-fit mx-auto hover:bg-black transition">
            Je m'inscris
          </button>
        </div>

        <div className="mt-10 text-white">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Contactez-nous
          </h2>
          <p className="text-gray-300 mb-2">E-mail : fitelite@gmail.com</p>
        </div>

        <div className="mb-10 text-pink-500 text-lg font-semibold mt-4">
          +221 77 000 77 77
        </div>

        <h3 className="text-xl md:text-2xl font-semibold mb-4">
          Heures d'ouvertures
        </h3>

        <p className="text-gray-300 mb-2">
          Lundi - Vendredi 09h-19h
        </p>

      </section>

    </div>
  );
};

export default Contact;
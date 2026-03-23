import { useState } from "react";
import monlogo from "../assets/logo.png";

const initialWeekProgram = [
  { day: "Lundi", focus: "Bas du corps", exercises: ["Squat", "Fentes"], done: true },
  { day: "Mardi", focus: "Haut du corps", exercises: ["Pompes", "Rowing"], done: true },
  { day: "Mercredi", focus: "Cardio", exercises: ["HIIT", "Planche"], done: false },
  { day: "Jeudi", focus: "Full Body", exercises: ["Squat", "Pompes"], done: false }
];

interface ProgressBarProps {
  label: string;
  value: number;
}

function ProgressBar({ label, value }: ProgressBarProps) {
  const getColor = () => {
    if (value < 30) return "from-red-500 to-red-700";
    if (value < 60) return "from-yellow-400 to-yellow-600";
    if (value < 80) return "from-blue-500 to-blue-700";
    return "from-green-400 to-green-600";
  };

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-white">
        <span>{label}</span>
        <span>{value}%</span>
      </div>

      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${getColor()} rounded-full transition-all duration-500`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

interface Session {
  day: string;
  focus: string;
  exercises: string[];
  done: boolean;
}

interface Goal {
  title: string;
  current: number;
  target: number;
  endDate: string;
}

export function Dashboard() {
  const [weekProgram, setWeekProgram] = useState<Session[]>(initialWeekProgram);
  const [addedSessions, setAddedSessions] = useState<Session[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);

  const [progress, setProgress] = useState({
    regularite: 0,
    intensite: 0,
    recuperation: 0
  });

  const toggleDone = (index: number) => {
    const updated = [...weekProgram];
    updated[index].done = !updated[index].done;
    setWeekProgram(updated);

    if (updated[index].done) {
      setProgress(prev => ({
        regularite: Math.min(100, prev.regularite + 2),
        intensite: Math.min(100, prev.intensite + 5),
        recuperation: Math.min(100, prev.recuperation + 2)
      }));
    }
  };

  const toggleAddedDone = (index: number) => {
    const updated = [...addedSessions];
    updated[index].done = !updated[index].done;
    setAddedSessions(updated);

    if (updated[index].done) {
      setProgress(prev => ({
        regularite: Math.min(100, prev.regularite + 2),
        intensite: Math.min(100, prev.intensite + 5),
        recuperation: Math.min(100, prev.recuperation + 2)
      }));
    }
  };

  const addSession = () => {
    const day = prompt("Jour de la séance ?");
    const focus = prompt("Focus (ex : Full Body) ?");
    const exercises = prompt("Exercices (séparés par virgule)");

    if (!day || !focus || !exercises) return;

    const newSession: Session = {
      day,
      focus,
      exercises: exercises.split(",").map(e => e.trim()),
      done: false
    };

    setAddedSessions([...addedSessions, newSession]);
  };

  const addGoal = () => {
    const title = prompt("Nom de l'objectif ?");
    const target = Number(prompt("Objectif ?"));
    const current = Number(prompt("Progression actuelle ?"));

    if (!title || !target) return;

    setGoals([
      ...goals,
      {
        title,
        current: current || 1,
        target,
        endDate: "A définir"
      }
    ]);
  };

  const deleteAddedSession = (index: number) => {
    const updated = [...addedSessions];
    updated.splice(index, 1);
    setAddedSessions(updated);
  };

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="mx-auto max-w-6xl px-4 py-8 md:py-12 space-y-8 md:space-y-12">

        {/* Logo */}
        <div className="flex justify-center">
          <img src={monlogo} alt="Logo" className="w-20 h-20 md:w-28 md:h-28 rounded-full" />
        </div>

        {/* Header */}
        <section className="bg-gray-700 p-4 md:p-8 rounded-3xl shadow-xl">
          <p className="text-sm font-semibold uppercase text-gray-300 mb-2">
            Dashboard
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">
            Bienvenue
          </h1>
          <p className="text-gray-200 text-sm md:text-base">
            Dans votre espace privé, ajoutez vos objectifs et vos séances
          </p>
        </section>

        {/* Grid */}
        <section className="grid md:grid-cols-2 gap-6">

          {/* Sessions */}
          <div className="bg-gray-700 p-4 md:p-8 rounded-3xl shadow-xl">
            <div className="flex justify-between items-center mb-6 text-white">
              <h3 className="text-lg font-bold">Programme</h3>

              <button
                onClick={addSession}
                className="px-3 py-2 bg-blue-500 hover:bg-blue-600 rounded-xl text-sm text-black  cursor-pointer  "
              >
                + Ajouter une séance  
              </button>
            </div>

            {addedSessions.map((session, i) => (
              <div key={i} className="p-4 mb-3 bg-gray-800 text-black  rounded-xl ">
                <p className="font-semibold">{session.day}</p>
                <p className="text-sm text-blue-600">{session.focus}</p>

                <p className="text-xs text-gray-600 break-words">
                  {session.exercises.join(" · ")}
                </p>

                <div className="flex gap-2 mt-2 flex-wrap">
                  <button
                    onClick={() => toggleAddedDone(i)}
                    className="text-xs bg-green-500 text-white px-2 py-1 rounded text-black cursor-pointer    "
                  >
                    <span className="text-black"> Valider</span>
                    {session.done ? "✓ Terminé" : "Valider"}
                  </button> 

                  <button
                    onClick={() => deleteAddedSession(i)}
                    className="text-xs bg-red-500 text-white px-2 py-1 rounded text-black cursor-pointer  "
                  >
                    <span className="text-black"> Supprimer</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Progress */}
          <div className="bg-gray-700 p-4 md:p-8 rounded-3xl shadow-xl">
            <h3 className="text-lg font-bold mb-6 text-white">Progression</h3>

            <div className="space-y-4">
              <ProgressBar label="Régularité" value={progress.regularite} />
              <ProgressBar label="Intensité" value={progress.intensite} />
              <ProgressBar label="Récupération" value={progress.recuperation} />
            </div>
          </div>
        </section>

        {/* Goals */}
        <section className="bg-gray-700 p-4 md:p-8 rounded-3xl shadow-xl">
          <div className="flex justify-between items-center mb-6 text-white">
            <h3 className="text-lg font-bold">Objectifs</h3>

            <button
              onClick={addGoal}
              className="px-3 py-2 bg-blue-500 hover:bg-blue-600 rounded-xl text-sm text-black cursor-pointer "
            >
              + Ajouter un objectif 
            </button>
          </div>

          {goals.length === 0 && (
            <p className="text-gray-400">Aucun objectif pour le moment</p>
          )}

          {goals.map((g, i) => {
            const pct = Math.min(100, Math.round((g.current / g.target) * 100));

            return (
              <div key={i} className="p-4 mb-3 bg-white rounded-xl text-black">
                <p className="font-semibold">{g.title}</p>

                <div className="h-2 bg-gray-200 rounded-full mt-2 mb-2">
                  <div
                    className="h-full bg-green-500 rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <p className="text-xs text-gray-600">
                  {g.current}/{g.target} • {pct}%
                </p>
              </div>
            );
          })}
        </section>

      </div>
    </main>
  );
}
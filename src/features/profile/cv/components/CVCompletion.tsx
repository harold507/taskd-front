"use client";


import ExperienceSection from "./ExperienceSection";
import CompetenceSection from "./CompetenceSection";
import BiographySection from "./BiographySection";

export default function CVCompletion() {
  return (
    <main className="min-h-screen bg-[#F8F9FA] px-5 py-8 md:px-10 md:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="mb-6 flex items-center gap-2 text-sm text-black"
          >
            <span aria-hidden="true">←</span>
            Retour
          </button>

          <h1 className="mb-3 text-3xl font-bold text-black md:text-4xl">
            Créer votre CV
          </h1>

          <p className="max-w-xl text-sm leading-7 text-black">
            Completer votre CV vous permettra de vous positionner auprès d’un
            délégueur de tâche
          </p>
        </div>

        {/* Petit champ pour entrer la fonction */}
        <div className="mb-8 flex justify-center">
          <input
            type="text"
            placeholder="Entrer votre fonction"
            className="h-11 w-full max-w-[350px] rounded-lg border border-[#D9D9D9] bg-white px-4 text-sm text-black outline-none placeholder:text-black focus:border-[#0092E4]"
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-6">
            <ExperienceSection />
            <CompetenceSection />
          </div>

          <div>
            <BiographySection />
          </div>
        </div>
      </div>
    </main>
  );
}

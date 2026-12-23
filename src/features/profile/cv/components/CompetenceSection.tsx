
"use client";

import { useState } from "react";
import type { Competence } from "../types";

export default function CompetenceSection() {
  const [competences, setCompetences] = useState<Competence[]>([
    {
      id: 1,
      name: "",
      function: "",
    },
  ]);

  const handleAddCompetence = () => {
    setCompetences((current) => [
      ...current,
      {
        id: Date.now(),
        name: "",
        function: "",
      },
    ]);
  };

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-semibold text-black">
        Competence
      </h2>

      <div className="rounded-lg border border-[#D9D9D9] p-5">
        {competences.map((competence) => (
          <div key={competence.id} className="mb-5">
            <div className="mb-5">
              <label className="mb-2 block text-sm font-medium text-black">
                Nom de la compétence
              </label>

              <input
                type="text"
                placeholder="Conception de site web"
                className="w-full rounded-lg border border-[#D9D9D9] px-4 py-3 text-sm text-black outline-none placeholder:text-gray-400 focus:border-[#0092E4]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-black">
                Fonction
              </label>

              <textarea
                placeholder="Conception de site web"
                rows={4}
                className="w-full resize-none rounded-lg border border-[#D9D9D9] px-4 py-3 text-sm text-black outline-none placeholder:text-gray-400 focus:border-[#0092E4]"
              />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={handleAddCompetence}
          className="flex h-[34px] w-fit items-center gap-2 rounded-md border border-[#0092E4] px-3 text-xs font-medium text-[#0092E4] hover:bg-[#F0F9FF]"
        >
          <span className="flex h-3 w-3 items-center justify-center border border-[#0092E4] text-[10px] leading-none">
            +
          </span>
          Ajouter une Expérience
        </button>
      </div>
    </section>
  );
}



"use client";

import { useState } from "react";
import type { Experience } from "../types";

const months = [
  "Janvier", "Février", "Mars", "Avril",
  "Mai", "Juin", "Juillet", "Août",
  "Septembre", "Octobre", "Novembre", "Décembre",
];

const years = ["2022", "2023", "2024", "2025", "2026"];

interface DateSelectProps {
  value: string;
  options: string[];
}

function DateSelect({ value, options }: DateSelectProps) {
  return (
    <div className="relative w-full">
      <select
        defaultValue={value}
        className="h-[37px] w-full appearance-none rounded-md border border-[#D9D9D9] bg-white pl-4 pr-9 text-xs text-black outline-none focus:border-[#0092E4]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <span
        className="pointer-events-none absolute right-2 top-1/2 flex h-[15px] w-[15px] -translate-y-1/2 items-center justify-center rounded-[5px] border border-[#555555] text-[10px] leading-none text-black"
        aria-hidden="true"
      >
        ⌄
      </span>
    </div>
  );
}

export default function ExperienceSection() {
  const [experiences, setExperiences] = useState<Experience[]>([
    {
      id: 1,
      name: "",
      startMonth: "Décembre",
      startYear: "2022",
      endMonth: "Novembre",
      endYear: "2023",
      activity: "",
    },
  ]);

  const handleAddExperience = () => {
    setExperiences((current) => [
      ...current,
      {
        id: Math.max(0, ...current.map((experience) => experience.id)) + 1,
        name: "",
        startMonth: "Janvier",
        startYear: "2022",
        endMonth: "Janvier",
        endYear: "2022",
        activity: "",
      },
    ]);
  };

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold text-[#171717]">
        Expérience
      </h2>

      <div className="flex flex-col gap-5">
        {experiences.map((experience) => (
          <div
            key={experience.id}
            className="rounded-lg border border-[#D9D9D9] p-4"
          >
            <div className="mb-5">
              <label className="mb-2 block text-sm font-bold text-[#17243A]">
                Nom de l’expérience
              </label>

              <input
                type="text"
                placeholder="Conception de site web"
                className="h-[38px] w-full rounded-md border border-[#D9D9D9] px-4 text-xs text-black outline-none placeholder:text-gray-400 focus:border-[#0092E4]"
              />
            </div>

            <div className="mb-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-bold text-[#17243A]">
                  Date
                </label>

                <div className="grid grid-cols-[1.2fr_0.9fr] gap-3">
                  <DateSelect value={experience.startMonth} options={months} />
                  <DateSelect value={experience.startYear} options={years} />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#17243A]">
                  Date
                </label>

                <div className="grid grid-cols-[1.2fr_0.9fr] gap-3">
                  <DateSelect value={experience.endMonth} options={months} />
                  <DateSelect value={experience.endYear} options={years} />
                </div>
              </div>
            </div>

            <div className="mb-5">
              <label className="mb-2 block text-sm font-bold text-[#17243A]">
                Activité
              </label>

              <textarea
                placeholder="Conception de site web"
                rows={4}
                className="h-[114px] w-full resize-none rounded-md border border-[#D9D9D9] px-4 py-3 text-xs text-black outline-none placeholder:text-gray-400 focus:border-[#0092E4]"
              />
            </div>
          </div>
        ))}

        
<button
  type="button"
  onClick={handleAddExperience}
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

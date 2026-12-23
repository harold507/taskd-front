
import type { Experience, Education } from "../types";
import ExperienceList from "./ExperienceList";
import EducationList from "./EducationList";

interface PortfolioProps {
  experiences: Experience[];
  education: Education[];
}

export default function Portfolio({
  experiences,
  education,
}: PortfolioProps) {
  return (
    <section className="max-h-[630px] overflow-y-auto rounded-xl bg-white p-5 shadow-sm">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
        <h2 className="text-lg font-bold text-gray-900">
          Portfolio
        </h2>

        <button className="rounded-md border border-sky-500 px-4 py-2 text-xs font-semibold text-sky-600">
          Télécharger CV
        </button>
      </div>

      <ExperienceList experiences={experiences} />

      <EducationList education={education} />
    </section>
  );
}

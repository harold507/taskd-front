
import type { Experience } from "../types";

interface ExperienceListProps {
  experiences: Experience[];
}

export default function ExperienceList({
  experiences,
}: ExperienceListProps) {
  return (
    <section>
      <h3 className="mb-4 text-xs font-bold uppercase text-sky-600">
        Experiences professionnelle
      </h3>

      <div className="ml-1 space-y-5 border-l-2 border-gray-300 pl-3">
        {experiences.map((experience) => (
          <article key={experience.id}>
            <h4 className="text-xs font-bold text-gray-900">
              {experience.company}
            </h4>

            <p className="mt-1 text-[11px] text-gray-700">
              {experience.position}
            </p>

            <p className="mt-1 text-[10px] text-gray-400">
              {experience.period}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

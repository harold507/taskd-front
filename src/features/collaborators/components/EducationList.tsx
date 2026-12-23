
import type { Education } from "../types";

interface EducationListProps {
  education: Education[];
}

export default function EducationList({ education }: EducationListProps) {
  return (
    <section className="mt-8">
      <h3 className="mb-4 text-xs font-bold uppercase text-sky-600">
        Formation academique
      </h3>

      <div className="ml-1 space-y-5 border-l-2 border-gray-300 pl-3">
        {education.map((item) => (
          <article key={item.id}>
            <h4 className="text-xs font-bold text-gray-900">
              {item.institution}
            </h4>

            <p className="mt-1 text-[11px] text-gray-700">
              {item.degree}
            </p>

            <p className="mt-1 text-[10px] text-gray-400">
              {item.period}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

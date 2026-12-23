
import Link from "next/link";
import type { OfferDetail } from "../types";

interface OfferDetailCardProps {
  offer: OfferDetail;
}

export default function OfferDetailCard({
  offer,
}: OfferDetailCardProps) {
  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      {/* Présentation de l'offre */}
      <div className="flex flex-col gap-6 md:flex-row">
        {offer.image ? (
          <img
            src={offer.image}
            alt={offer.title}
            className="h-40 w-full rounded-lg object-cover md:w-56"
          />
        ) : (
          <div className="h-40 w-full rounded-lg bg-gray-100 md:w-56" />
        )}

        <div className="flex-1">
          <h1 className="text-xl font-bold text-gray-900">
            {offer.title}
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            {offer.description}
          </p>
        </div>
      </div>

      {/* Compétences voulues */}
      <div className="mt-6">
        <h2 className="mb-3 text-base font-semibold text-gray-900">
          Compétences voulues
        </h2>

        <div className="flex flex-wrap gap-3">
          {offer.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md bg-[#F5F5F5] px-4 py-2 text-sm text-gray-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Informations de l'offre */}
      <div className="mt-8 grid grid-cols-1 gap-6 border-t border-gray-100 pt-6 md:grid-cols-3">
        <div>
          <p className="text-sm text-gray-500">
            Délégueur de tâche
          </p>
          <p className="mt-2 font-semibold text-gray-900">
            {offer.delegatorName}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Budget</p>
          <p className="mt-2 font-semibold text-gray-900">
            {offer.budget}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">
            Deadline de tâche
          </p>
          <p className="mt-2 font-semibold text-gray-900">
            {offer.deadline}
          </p>
        </div>
      </div>

      {/* Bouton Postuler */}
      <div className="mt-6">
        <Link
          href="/quiz"
          className="inline-flex items-center justify-center rounded-lg bg-[#0092E4] px-10 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0081ca]"
        >
          Postuler
        </Link>
      </div>
    </section>
  );
}

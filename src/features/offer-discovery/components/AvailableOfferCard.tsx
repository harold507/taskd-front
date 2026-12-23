
import Image from "next/image";
import Link from "next/link";
import type { AvailableOffer } from "../types";

interface AvailableOfferCardProps {
  offer: AvailableOffer;
}

export default function AvailableOfferCard({
  offer,
}: AvailableOfferCardProps) {
  return (
    <article className="grid grid-cols-1 gap-5 rounded-xl bg-white p-5 md:grid-cols-[64px_minmax(0,1fr)_185px] md:gap-4">
      {/* Image de l'offre */}
      <div className="relative h-16 w-16 overflow-hidden rounded-lg bg-[#F1F1F1]">
        {offer.image && (
          <Image
            src={offer.image}
            alt={offer.title}
            fill
            sizes="64px"
            className="object-cover"
          />
        )}
      </div>

      {/* Informations principales */}
      <div className="min-w-0">
        <h2 className="mb-2 text-sm font-bold text-black">
          {offer.title}
        </h2>

        <p className="mb-3 line-clamp-3 text-xs leading-[17px] text-[#777777]">
          {offer.description}
        </p>

        {/* Compétences */}
        <div className="mb-5 flex flex-wrap gap-2">
          {offer.skills.map((skill, index) => (
            <span
              key={`${skill}-${index}`}
              className="rounded-full bg-[#F1F1F1] px-3 py-1 text-[10px] text-[#333333]"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/discover-offers/${offer.id}`}
            className="flex h-[35px] w-[125px] items-center justify-center rounded-md border border-[#0092E4] text-xs font-medium text-[#0092E4] hover:bg-[#F0F9FF]"
          >
            Voir plus
          </Link>

          <Link
            href="/quiz"
            className="flex h-[35px] w-[125px] items-center justify-center rounded-md bg-[#0092E4] text-xs font-medium text-white hover:bg-[#0081CA]"
          >
            Postuler
          </Link>
        </div>
      </div>

      {/* Informations complémentaires */}
      <div className="flex flex-col gap-5 md:pl-2">
        <div className="flex items-center gap-2">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#333333"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M6 3h12a2 2 0 0 1 2 2v16l-8-4-8 4V5a2 2 0 0 1 2-2Z" />
          </svg>

          <span className="text-sm font-bold text-black">
            {offer.price}
          </span>
        </div>

        <div>
          <div className="mb-1 flex items-center gap-2 text-xs text-[#888888]">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            Deadline de tâche
          </div>

          <p className="pl-5 text-xs font-semibold text-black">
            {offer.deadline}
          </p>
        </div>

        <div>
          <div className="mb-1 flex items-center gap-2 text-xs text-[#888888]">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
            </svg>
            Délégueur de tâche
          </div>

          <p className="pl-5 text-xs font-semibold text-black">
            {offer.companyName}
          </p>
        </div>
      </div>
    </article>
  );
}

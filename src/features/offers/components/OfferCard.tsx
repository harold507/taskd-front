
import type { Offer } from "../types";
import { Badge } from "ui/Badge";
import Image from "next/image";

interface OfferCardProps {
  offer: Offer;
}

export default function OfferCard({ offer }: OfferCardProps) {
  return (
    <article className="relative flex min-h-[173px] w-full gap-[15px] rounded-[12px] bg-white px-[21px] py-[21px]">

      {/* Image de l'offre */}
      <div className="relative h-[60px] w-[68px] shrink-0 overflow-hidden rounded-[7px]">
        <Image
          src={offer.image || "/images/offre1.png"}
          alt={offer.title || "Offre"}
          fill
          className="object-cover"
        />
      </div>

      {/* Description de l'offre */}
      <div className="min-w-0 flex-1">
        <h2 className="mb-[7px] text-[13px] font-bold leading-[16px] text-[#171717]">
          {offer.title}
        </h2>

        <p className="mb-[13px] max-w-[375px] text-[11px] leading-[17px] text-[#777777]">
          {offer.description}
        </p>

        {/* Compétences */}
        <div className="flex flex-wrap items-center gap-[8px]">
          {(offer.skills ?? []).map((skill) => (
            <Badge
              key={skill}
              className="px-[11px] py-[5px] text-[9px] leading-[12px]"
            >
              {skill}
            </Badge>
          ))}
        </div>
      </div>

      {/* Budget, deadline et tâches */}
      <div className="w-[172px] shrink-0 pt-[1px]">

        {/* Budget */}
        <div className="mb-[26px] flex items-center gap-[7px]">
          <svg
            width="13"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#555555"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 3h12v18l-6-4-6 4z" />
          </svg>

          <span className="whitespace-nowrap text-[13px] font-bold text-[#292929]">
            XOF {offer.minBudget ?? 0} - {offer.maxBudget ?? 0}
          </span>
        </div>

        {/* Deadline */}
        <div className="mb-[25px] flex items-start gap-[7px]">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#555555"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>

          <div>
            <p className="text-[10px] leading-[14px] text-[#777777]">
              Deadline de tâche
            </p>

            <p className="text-[10px] font-bold leading-[15px] text-[#292929]">
              {offer.deadline || "Non définie"}
            </p>
          </div>
        </div>

        {/* Tâches disponibles */}
        <div className="flex items-start gap-[7px]">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#279D4C"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="7" width="18" height="14" rx="2" />
            <path d="M8 7V4h8v3M3 12h18" />
          </svg>

          <div>
            <p className="text-[10px] leading-[14px] text-[#279D4C]">
              tâches disponibles:
            </p>

            <p className="text-[10px] font-bold leading-[15px] text-[#292929]">
              {String(offer.availableTasks ?? 0).padStart(2, "0")}
            </p>
          </div>
        </div>
      </div>

      {/* Menu trois points */}
      <button
        type="button"
        aria-label="Plus d'options"
        className="absolute right-[19px] top-[17px] flex h-[17px] w-[17px] items-center justify-center rounded-[5px] border border-[#555555] text-[#444444]"
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <circle cx="5" cy="12" r="1.5" />
          <circle cx="12" cy="12" r="1.5" />
          <circle cx="19" cy="12" r="1.5" />
        </svg>
      </button>
    </article>
  );
}

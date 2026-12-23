
import Image from "next/image";
import type { Applicant } from "../types";

interface ApplicantCardProps {
  applicant: Applicant;
}

export default function ApplicantCard({
  applicant,
}: ApplicantCardProps) {
  const scoreColor =
    applicant.score >= 60
      ? "#269C48"
      : applicant.score >= 40
        ? "#E7B62E"
        : "#E56B75";

  return (
    <article className="rounded-[12px] bg-white p-[18px]">
      {/* Profil */}
      <div className="flex items-start gap-3">
        {/* Photo du postulant */}
        <div className="relative h-[52px] w-[57px] shrink-0 overflow-hidden rounded-md">
          <Image
            src={applicant.image}
            alt={applicant.name}
            fill
            className="object-cover"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="mb-1 text-[11px] font-bold text-[#222222]">
            {applicant.name}
          </h3>

          <p className="mb-1 text-[10px] text-[#333333]">
            ♙ {applicant.expertise}
          </p>

          <div className="flex items-center gap-2 text-[10px]">
            <span className="text-[#F4BE32]">★</span>
            <span className="font-bold text-[#222222]">
              {applicant.rating.toFixed(1)}
            </span>
            <span className="text-[#777777]">
              ({applicant.reviews} avis)
            </span>
          </div>
        </div>

        {/* Score */}
        <div
          className="flex h-[23px] w-[23px] shrink-0 items-center justify-center rounded-full border-[2px] text-[8px] font-bold"
          style={{
            borderColor: scoreColor,
            color: scoreColor,
          }}
        >
          {applicant.score}
        </div>
      </div>

      {/* Description */}
      <p className="my-3 pl-[70px] text-[10px] leading-[16px] text-[#777777]">
        {applicant.description}
      </p>

      {/* Bouton */}
      <button
        type="button"
        className="h-[31px] w-full rounded-[5px] border border-[#0798DC] text-[10px] font-medium text-[#0798DC] transition hover:bg-[#0798DC] hover:text-white"
      >
        Voir plus
      </button>
    </article>
  );
}


import type { Review } from "../types";

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="border-b border-gray-100 py-4 last:border-b-0">
      {/* Auteur et métier */}
      <div className="flex items-center gap-3">
        {/* Placeholder de photo */}
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs font-semibold text-sky-700">
          {review.author
            .split(" ")
            .map((part) => part.charAt(0))
            .join("")
            .slice(0, 2)}
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2">
            <h3 className="text-xs font-bold text-gray-900">
              {review.author}
            </h3>

            <span className="text-gray-400">|</span>

            <p className="text-[11px] text-gray-700">
              {review.role}
            </p>
          </div>

          {/* Étoiles et date */}
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <div className="flex text-xs leading-none">
              {Array.from({ length: 5 }, (_, index) => (
                <span
                  key={index}
                  className={
                    index < review.rating
                      ? "text-amber-400"
                      : "text-gray-300"
                  }
                >
                  ★
                </span>
              ))}
            </div>

            <span className="text-[9px] text-gray-400">
              {review.date}
            </span>
          </div>
        </div>
      </div>

      {/* Commentaire */}
      <p className="mt-2 text-[10px] leading-[1.5] text-gray-500">
        {review.comment}
      </p>
    </article>
  );
}


import type { CollaborationReview } from "../types";

interface ReviewCardProps {
  review: CollaborationReview;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="flex gap-3 border-b border-gray-100 py-5 last:border-b-0">
      {/* Photo de profil */}
      {review.avatar ? (
        <img
          src={review.avatar}
          alt={review.authorName}
          className="h-11 w-11 shrink-0 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-200 text-sm font-semibold text-gray-600">
          {review.authorName.charAt(0)}
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-sm font-semibold text-gray-900">
            {review.authorName}
          </h3>

          <span className="text-gray-300">|</span>

          <p className="text-xs text-gray-500">
            {review.authorRole}
          </p>
        </div>

        <div className="mt-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1 text-yellow-400">
            {Array.from({ length: 5 }).map((_, index) => (
              <span key={index}>
                {index < review.rating ? "★" : "☆"}
              </span>
            ))}
          </div>

          <span className="text-xs text-gray-400">
            {review.date}
          </span>
        </div>

        <p className="mt-3 text-sm leading-6 text-gray-600">
          {review.comment}
        </p>
      </div>
    </article>
  );
}

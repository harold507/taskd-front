
import type { Review } from "../types";
import ReviewCard from "./ReviewCard";

interface ReviewsListProps {
  reviews: Review[];
}

export default function ReviewsList({ reviews }: ReviewsListProps) {
  return (
    <section className="rounded-xl bg-white p-5 shadow-sm">
      {/* En-tête des avis */}
      <div className="flex flex-wrap items-center gap-3 border-b border-gray-200 pb-4">
        <h2 className="text-lg font-bold text-gray-900">
          Notes et avis
        </h2>

        <span className="text-[11px] text-gray-700">
          (54 avis)
        </span>

        <div className="flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1">
          <span className="text-sm text-amber-400">★</span>
          <span className="text-xs font-semibold text-gray-800">4.0</span>
        </div>
      </div>

      {/* Liste défilante des avis */}
      <div className="mt-3 max-h-[420px] overflow-y-auto pr-2">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </section>
  );
}

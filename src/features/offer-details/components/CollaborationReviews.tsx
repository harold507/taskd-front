
import type { CollaborationReview } from "../types";
import ReviewCard from "./ReviewCard";

interface CollaborationReviewsProps {
  reviews: CollaborationReview[];
}

export default function CollaborationReviews({
  reviews,
}: CollaborationReviewsProps) {
  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((total, review) => total + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : "0.0";

  return (
    <section className="rounded-xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-gray-900">
          Notes et avis de collaboration
        </h2>

        <div className="flex shrink-0 items-center gap-2">
          <span className="text-sm text-gray-500">
            ({reviews.length} avis)
          </span>

          <span className="text-yellow-400">★</span>

          <span className="text-sm font-semibold text-gray-900">
            {averageRating}
          </span>
        </div>
      </div>

      <div className="mt-4 max-h-[600px] divide-y divide-gray-100 overflow-y-auto">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </section>
  );
}

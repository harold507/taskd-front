
import type { Offer } from "../types";
import OfferCard from "./OfferCard";

interface OfferListProps {
  offers: Offer[];
}

export default function OfferList({ offers }: OfferListProps) {
  if (offers.length === 0) {
    return (
      <p className="py-8 text-center text-[12px] text-[#777777]">
        Aucune offre trouvée.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-[14px]">
      {offers.map((offer) => (
        <OfferCard key={offer.id} offer={offer} />
      ))}
    </div>
  );
}


import { offers } from "features/offers/data";
import OffersClient from "./OffersClient";

export default function OffersPage() {
  return <OffersClient offers={offers} />;
}

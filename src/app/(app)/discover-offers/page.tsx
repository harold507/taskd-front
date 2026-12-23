
import AppNavbar from "../../../components/AppNavbar/AppNavbar";
import Footer from "../../../components/Footer/Footer";

import OfferSearch from "features/offer-discovery/components/OfferSearch";
import CategoryFilter from "features/offer-discovery/components/CategoryFilter";
import AvailableOfferList from "features/offer-discovery/components/AvailableOfferList";

export default function DiscoverOffersPage() {
  return (
    <>
      <AppNavbar />

      <main className="min-h-screen bg-[#FAFAFA] px-5 pb-16 pt-12 md:px-[10.5%]">
        <h1 className="mb-10 max-w-[650px] text-3xl font-bold leading-tight text-[#202020] md:text-[28px]">
          Faites vous remarquer dès le premier instant et prenez le devant
        </h1>

        <div className="mb-5">
          <OfferSearch />
        </div>

        <div className="mb-8">
          <CategoryFilter />
        </div>

        <AvailableOfferList />
      </main>

      <Footer />
    </>
  );
}

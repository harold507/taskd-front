
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import AppNavbar from "../../../components/AppNavbar/AppNavbar";
import Footer from "../../../components/Footer/Footer";

import {
  OfferSearch,
  OfferList,
} from "features/offers";

import type { Offer } from "features/offers";

interface OffersClientProps {
  offers: Offer[];
  error?: string;
}

export default function OffersClient({
  offers,
  error,
}: OffersClientProps) {
  const [search, setSearch] = useState("");

  const filteredOffers = useMemo(() => {
    return offers.filter((offer) =>
      offer.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [offers, search]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <AppNavbar />

      <main className="mx-auto w-full max-w-[785px] flex-1 pt-[54px]">
        <div className="mb-[42px] flex items-center justify-between">
          <h1 className="max-w-[410px] text-[25px] font-bold leading-[1.12] text-[#292929]">
            Ajoutez encore plus d’offres et optimisez vos projets
          </h1>

          <Link
            href="/offers/new"
            className="flex h-[35px] w-[152px] shrink-0 items-center justify-center rounded-[5px] bg-[#0798DC] text-[11px] font-medium text-white transition hover:bg-[#0785C1]"
          >
            Poster une offre
          </Link> 
        </div>

        <div className="mb-[41px]">
          <OfferSearch
            value={search}
            onChange={setSearch}
          />
        </div>

        {error ? (
          <p className="py-8 text-center text-[12px] text-red-500">
            {error}
          </p>
        ) : (
          <OfferList offers={filteredOffers} />
        )}

        <div className="py-[19px] text-center">
          <Link
            href="/offers/1"
            className="text-[13px] font-bold text-[#111111] underline underline-offset-2"
          >
            Voir plus ...
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}

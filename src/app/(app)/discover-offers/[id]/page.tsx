
import Link from "next/link";
import AppNavbar from "../../../../components/AppNavbar/AppNavbar";
import Footer from "../../../../components/Footer/Footer";

import {
  OfferDetailCard,
  CollaborationReviews,
  OfferAttachments,
} from "features/offer-details";

import type {
  OfferDetail,
  CollaborationReview,
  OfferAttachment,
} from "features/offer-details";

// Informations de l'offre
const offer: OfferDetail = {
  id: 1,
  title: "Conception de site web",
  description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum.",
  skills: [
    "Web Design",
    "Java",
    "Marketing",
    "DevOps",
    "Developpement mobile",
  ],
  delegatorName: "JAGOU Karis",
  budget: "XOF 30000 - 60000",
  deadline: "15 Janvier 2023",
};

// Avis de collaboration
const reviews: CollaborationReview[] = [
  {
    id: 1,
    authorName: "GADO Renée",
    authorRole: "Expert en cybersécurité",
    date: "Aujourd'hui, 09:27",
    rating: 4,
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar.",
  },
  {
    id: 2,
    authorName: "ADAMA Traoré",
    authorRole: "DG de la banque TANG",
    date: "Aujourd'hui, 09:27",
    rating: 4,
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar.",
  },
  {
    id: 3,
    authorName: "AISSATOU Tama",
    authorRole: "Assistante clientèle",
    date: "Aujourd'hui, 09:27",
    rating: 4,
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar.",
  },
  {
    id: 4,
    authorName: "ADAMA Traoré",
    authorRole: "DG de la banque TANG",
    date: "Aujourd'hui, 09:27",
    rating: 4,
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar.",
  },
];

// Pièces jointes
const attachments: OfferAttachment[] = [
  {
    id: 1,
    fileName: "Fichier_de_l’avenir.jpg",
  },
  {
    id: 2,
    fileName: "affiche _moi.jpg",
  },
  {
    id: 3,
    fileName: "project_brief.jpg",
  },
];

export default function DiscoverOfferDetailPage() {
  return (
    <>
      <AppNavbar />

      <main className="min-h-screen bg-[#FAFAFA] px-5 py-8 md:px-[5.2%]">
        <div className="mx-auto max-w-7xl">
          {/* Retour */}
          <Link
            href="/discover-offers"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-[#0092E4]"
          >
            <span>←</span>
            Retour
          </Link>

          {/* Informations de l'offre */}
          <OfferDetailCard offer={offer} />

          {/* Avis et pièces jointes */}
          <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
            <CollaborationReviews reviews={reviews} />

            <OfferAttachments attachments={attachments} />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

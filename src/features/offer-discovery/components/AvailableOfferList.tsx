
import type { AvailableOffer } from "../types";
import AvailableOfferCard from "./AvailableOfferCard";

const offers: AvailableOffer[] = [
  {
    id: 1,
    title: "Conception de site web",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum...",
    skills: [
      "Web Design",
      "Java",
      "Marketing",
      "DevOps",
      "Développement mobile",
    ],
    price: "XOF 30000 - 60000",
    deadline: "15 Janvier 2023",
    companyName: "15 Janvier 2023",
  },
  {
    id: 2,
    title: "Conception de site web",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum...",
    skills: [
      "Web Design",
      "Java",
      "Marketing",
      "DevOps",
      "Développement mobile",
    ],
    price: "XOF 30000 - 60000",
    deadline: "15 Janvier 2023",
    companyName: "15 Janvier 2023",
  },
  {
    id: 3,
    title: "Conception de site web",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum...",
    skills: [
      "Web Design",
      "Java",
      "Marketing",
      "DevOps",
      "Développement mobile",
    ],
    price: "XOF 30000 - 60000",
    deadline: "15 Janvier 2023",
    companyName: "15 Janvier 2023",
  },

{
  id: 4,
  title: "Conception de site web",
  description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum...",
  skills: [
    "Web Design",
    "Java",
    "Marketing",
    "DevOps",
    "Développement mobile",
  ],
  price: "XOF 30000 - 60000",
  deadline: "15 Janvier 2023",
  companyName: "15 Janvier 2023",
},

];


export default function AvailableOfferList() {
  return (
    <div>
      <div className="relative">
        <div className="flex flex-col gap-4">
          {offers.map((offer) => (
            <AvailableOfferCard key={offer.id} offer={offer} />
          ))}
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[#FAFAFA]" />
      </div>

      <div className="mt-8 text-center">
        <button
          type="button"
          className="text-sm font-bold text-black underline"
        >
          Voir plus ...
        </button>
      </div>
    </div>
  );
}


"use client";

import { Suspense, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import AppNavbar from "../../../../components/AppNavbar/AppNavbar";
import Footer from "../../../../components/Footer/Footer";

import {
  offers,
  applicantTabs,
  OfferSearch,
  OfferSummary,
  TaskTabs,
  TaskCard,
  ApplicantsList,
} from "features/offers";

export default function OfferDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FAFAFA]">
          <p className="text-sm text-[#777777]">Chargement...</p>
        </div>
      }
    >
      <OfferDetailsContent />
    </Suspense>
  );
}

function OfferDetailsContent() {
  const params = useParams();
  const offerId = Number(params.id);

  const offer = offers.find((item) => item.id === offerId);

  const [activeTab, setActiveTab] = useState("backend");
  const [search, setSearch] = useState("");

  const selectedTab =
    applicantTabs.find((tab) => tab.id === activeTab) ??
    applicantTabs[0];

  const filteredApplicants = useMemo(() => {
    if (!selectedTab) return [];

    return selectedTab.applicants.filter((applicant) =>
      `${applicant.name} ${applicant.expertise}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [selectedTab, search]);

  if (!offer || !selectedTab) {
    return (
      <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
        <AppNavbar />

        <main className="flex flex-1 items-center justify-center px-6">
          <p className="text-sm text-[#777777]">
            Cette offre n&apos;existe pas.
          </p>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <AppNavbar />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-6 py-10">
        {/* Barre de recherche et bouton */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <OfferSearch
            value={search}
            onChange={setSearch}
            placeholder="Recherche un postulant"
          />

          <Link
            href="/tasks/new"
            className="flex h-[36px] shrink-0 items-center justify-center rounded-[5px] bg-[#0798DC] px-6 text-[11px] font-medium text-white transition hover:bg-[#0785C1]"
          >
            Ajouter une tâche
          </Link>
        </div>

        {/* Présentation de l'offre */}
        <section className="mb-8">
          <OfferSummary
            title={offer.title}
            description={offer.description}
            image={offer.image}
            skills={offer.skills}
            minBudget={offer.minBudget}
            maxBudget={offer.maxBudget}
            deadline={offer.deadline}
            availableTasks={offer.availableTasks}
          />
        </section>

        {/* Onglets des spécialités */}
        <section className="mb-6">
          <TaskTabs
            activeTab={activeTab}
            onChange={(tab) => {
              setActiveTab(tab);
              setSearch("");
            }}
          />
        </section>

        {/* Tâche sélectionnée */}
        <section className="mb-8">
          <TaskCard task={selectedTab.task} />
        </section>

        {/* Liste des postulants */}
        <section className="pb-10">
          <ApplicantsList applicants={filteredApplicants} />
        </section>
      </main>

      <Footer />
    </div>
  );
}

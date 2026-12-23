
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { Profile } from "../types";
import ProfileList from "./ProfileList";
import { Button } from "ui/Button";

export default function ProfileCompletion() {
  const router = useRouter();

  const [profiles, setProfiles] = useState<Profile[]>([
    {
      id: 1,
      title: "Expert en sécurité informatique",
    },
    {
      id: 2,
      title: "Informaticien réseau",
    },
  ]);

  const handleAddProfile = () => {
    const newProfile: Profile = {
      id: profiles.length + 1,
      title: "Nouveau profil",
    };

    setProfiles((currentProfiles) => [...currentProfiles, newProfile]);
  };

  return (
    <main className="min-h-screen bg-[#F8F9FA] px-5 py-8 md:px-16 md:py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">

        {/* Partie gauche */}
        <section className="flex flex-col">
          <button
            type="button"
            onClick={() => router.push("/register")}
            className="mb-8 flex w-fit items-center gap-2 text-sm text-[#333333]"
          >
            <span aria-hidden="true">←</span>
            Retour
          </button>

          <h1 className="mb-4 text-3xl font-bold text-[#171717] md:text-4xl">
            Complétez votre profil
          </h1>

          <p className="max-w-lg text-sm leading-7 text-[#666666]">
            Completer votre profil vous permettra de vous positionner auprès
            d’un délégueur de tâche.
          </p>

         {/* Illustration du profil */}
<div className="mt-8 hidden min-h-[280px] items-center justify-center lg:flex">
  <Image
    src="/images/profile-illustration.png"
    alt="Illustration pour compléter son profil"
    width={400}
    height={280}
    className="h-auto w-full max-w-[400px] object-contain"
    priority
  />
</div>
        </section>

        {/* Partie droite */}
        <section className="rounded-2xl bg-white p-6 shadow-sm md:p-10">
          <ProfileList profiles={profiles} />

          <button
            type="button"
            onClick={handleAddProfile}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg border border-[#0092E4] py-3 text-sm font-medium text-[#0092E4] transition-colors hover:bg-[#F0F9FF]"
          >
            <span className="text-xl" aria-hidden="true">+</span>
            Ajouter un profil
          </button>

          <div className="mt-10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => router.push("/register")}
              className="rounded-lg border border-[#0092E4] px-6 py-3 text-sm font-medium text-[#0092E4] hover:bg-[#F0F9FF]"
            >
              Précédent
            </button>

            <Button
              className="w-auto px-8"
              onClick={() => router.push("/profile/cv/create")}
            >
              Suivant
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}

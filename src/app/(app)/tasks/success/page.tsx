
import Image from "next/image";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-white px-3">
      <section className="mx-auto flex min-h-screen w-full max-w-[380px] flex-col items-center bg-white px-3 pb-6 pt-5 text-center">

        {/* Médaille */}
        <div className="relative h-[125px] w-[125px]">
          <Image
            src="/images/medaille-felicitation.png"
            alt="Médaille de félicitation numéro 1"
            fill
            priority
            sizes="125px"
            className="object-contain"
          />
        </div>

        {/* Titre */}
        <h1 className="mt-2 text-[23px] font-bold leading-tight text-black">
          Félicitation
        </h1>

        {/* Description */}
        <p className="mt-3 text-[13px] font-normal leading-[1.5] text-[#858585]">
          Vous venez de créer une tâche.
          <br />
          Continuer à optimiser votre travail en
          <br />
          créant encore plus de tâche
        </p>

        {/* Boutons */}
        <div className="mt-6 flex w-full flex-col gap-3">

          <Link
            href="/tasks/new"
            className="flex min-h-[42px] w-full items-center justify-center rounded-[8px] bg-[#0798dc] px-2 text-[14px] font-medium text-white"
          >
            Ajouter une tâche
          </Link>

          <Link
            href="/offers/new"
            className="flex min-h-[42px] w-full items-center justify-center rounded-[8px] bg-[#24617f] px-2 text-[14px] font-medium text-white"
          >
            Ajouter une offre
          </Link>

          <Link
            href="/"
            className="flex min-h-[42px] w-full items-center justify-center rounded-[8px] border border-[#0798dc] bg-white px-2 text-[14px] font-medium text-[#0798dc]"
          >
            Plus tard
          </Link>

        </div>
      </section>
    </main>
  );
}

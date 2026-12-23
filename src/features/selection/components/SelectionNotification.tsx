

"use client";

import type { SelectionNotificationProps } from "../types";

export default function SelectionNotification({
  imageSrc,
  onAccept,
  onCancel,
}: SelectionNotificationProps) {
  return (
    <main className="flex min-h-screen w-full justify-center bg-[#F7F7F7]">
      <section className="flex min-h-[590px] w-full max-w-[555px] flex-col items-center rounded-[14px] bg-white px-6 pb-12 pt-12">

        {/* Image de la médaille */}
        <div className="flex h-[190px] w-[190px] shrink-0 items-center justify-center rounded-full bg-[#FAFAFA]">
          <img
            src={imageSrc}
            alt="Médaille de félicitation"
            className="h-[165px] w-[165px] object-contain"
          />
        </div>

        {/* Titre */}
        <h1 className="mt-[25px] text-center text-[34px] font-bold leading-tight text-black">
          Félicitation
        </h1>

        {/* Message */}
        <div className="mt-[8px] text-center text-[20px] leading-[25px] text-[#858585]">
          <p>Vous venez d’être selectionner par</p>

          <p>
            <span className="font-bold text-black">KAKPA Karis</span>
            {" "}pour l’offre
          </p>

          <p className="font-bold text-[#0796DC]">
            Conception de site Web
          </p>
        </div>

        {/* Boutons */}
        <div className="mt-[39px] flex w-full max-w-[347px] flex-col gap-[14px]">
          <button
            type="button"
            onClick={onAccept}
            className="h-[51px] w-full rounded-[8px] bg-[#0796DC] text-[16px] font-medium text-white"
          >
            Accepter
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="h-[51px] w-full rounded-[8px] border border-[#0796DC] bg-white text-[16px] font-medium text-[#0796DC]"
          >
            Annuler
          </button>
        </div>

      </section>
    </main>
  );
}

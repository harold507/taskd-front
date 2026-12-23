
"use client";

import type { QuizIntroductionProps } from "../types";

export default function QuizIntroduction({
  imageSrc,
  onStart,
}: QuizIntroductionProps) {
  return (
    <main className="flex min-h-screen flex-col items-center bg-white px-5 py-10">
      <div className="flex w-full flex-1 flex-col items-center justify-center">
        {/* Illustration */}
        {imageSrc && (
          <img
            src={imageSrc}
            alt="Illustration du quiz"
            className="h-auto w-full max-w-[180px] object-contain"
          />
        )}

        {/* Titre */}
        <h1 className="mt-5 text-center text-2xl font-bold text-black">
          Quiz test
        </h1>

        {/* Description */}
        <p className="mt-3 max-w-md text-center text-sm leading-6 text-[#808080]">
          Vous serez soumis à un petit test pour affirmer vos compétences
        </p>

        {/* Bouton */}
        <button
          type="button"
          onClick={onStart}
          className="mt-10 h-12 w-full max-w-[320px] rounded-lg bg-[#0092E4] text-base font-medium text-white transition-colors hover:bg-[#0081ca]"
        >
          Okay
        </button>
      </div>
    </main>
  );
}

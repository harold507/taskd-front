
"use client";

interface QuizResultProps {
  imageSrc: string;
  onHome: () => void;
  onOffers: () => void;
}

export default function QuizResult({
  imageSrc,
  onHome,
  onOffers,
}: QuizResultProps) {
  return (
    <main className="flex min-h-[774px] w-full flex-col items-center bg-white px-5 pb-14 pt-[88px]">
      {/* Illustration */}
      <img
        src={imageSrc}
        alt="Médaille de réussite"
        className="h-auto w-full max-w-[340px] object-contain"
      />

      {/* Titre */}
      <h1 className="mt-[40px] text-center text-[32px] font-bold leading-tight text-black">
        Votre score:
      </h1>

      {/* Score */}
      <p className="mt-1 flex items-baseline justify-center">
        <span className="text-[32px] font-bold leading-none text-[#0796DC]">
          65
        </span>
        <span className="text-[22px] font-bold leading-none text-black">
          /100
        </span>
      </p>

      {/* Explication du score */}
      <div className="mt-[18px] max-w-[520px] text-center text-[18px] font-normal leading-[24px] text-[#808080]">
        <p>Le score est en pourcentage.</p>
        <p>
          Si votre score dépasse 50% des résultats vous avez de forte chances
          d’être recruté. L’offreur vous fera un retour si il vous sélection
          dans tout les cas.
        </p>
      </div>

      {/* Boutons */}
      <div className="mt-[39px] flex w-full max-w-[652px] flex-col gap-5 sm:flex-row">
        <button
          type="button"
          onClick={onHome}
          className="h-[48px] flex-1 rounded-[8px] border border-[#0796DC] bg-white text-[16px] font-medium text-[#0796DC] hover:bg-[#F0F9FF]"
        >
          Retour à l’accueil
        </button>

        <button
          type="button"
          onClick={onOffers}
          className="h-[48px] flex-1 rounded-[8px] bg-[#0796DC] text-[16px] font-medium text-white hover:bg-[#0084C7]"
        >
          Retour aux offres
        </button>
      </div>
    </main>
  );
}

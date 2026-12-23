
export default function OfferSearch() {
  return (
    <div className="relative w-full max-w-[312px]">
      <label htmlFor="offer-search" className="sr-only">
        Recherche votre offre
      </label>

      <input
        id="offer-search"
        type="search"
        placeholder="Recherche votre offre"
        className="h-[36px] w-full rounded-md border border-[#D9D9D9] bg-white pl-9 pr-3 text-[11px] text-black outline-none placeholder:text-[#888888] focus:border-[#0092E4]"
      />

      <svg
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#555555"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </svg>
    </div>
  );
}

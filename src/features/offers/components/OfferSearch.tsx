
interface OfferSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function OfferSearch({
  value,
  onChange,
  placeholder = "Recherche votre offre",
}: OfferSearchProps) {
  return (
    <div className="flex h-[36px] w-full max-w-[312px] items-center gap-3 rounded-[7px] border border-[#D8D8D8] bg-white px-[11px]">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#555555"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>

      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-[10px] text-[#333333] outline-none placeholder:text-[#999999]"
      />
    </div>
  );
}

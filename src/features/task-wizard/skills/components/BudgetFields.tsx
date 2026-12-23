
interface BudgetFieldsProps {
  minBudget: string;
  maxBudget: string;
  onMinChange: (value: string) => void;
  onMaxChange: (value: string) => void;
}

export default function BudgetFields({
  minBudget,
  maxBudget,
  onMinChange,
  onMaxChange,
}: BudgetFieldsProps) {
  return (
    <div>
      <label className="mb-3 block text-[14px] font-bold text-[#071326]">
        Budget alloué
      </label>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex h-[42px] items-center rounded-[7px] bg-[#454545] px-3 text-[14px] font-semibold text-white">
          XOF
          <span className="ml-3">⌄</span>
        </div>

        <input
          type="number"
          value={minBudget}
          onChange={(event) => onMinChange(event.target.value)}
          aria-label="Budget minimum"
          className="h-[42px] min-w-0 flex-1 rounded-[7px] border border-[#d5d5d5] px-4 text-[14px] text-[#222] outline-none focus:border-[#159bd8]"
        />

        <span className="px-1 text-[14px] font-semibold text-[#222]">
          à
        </span>

        <input
          type="number"
          value={maxBudget}
          onChange={(event) => onMaxChange(event.target.value)}
          aria-label="Budget maximum"
          className="h-[42px] min-w-0 flex-1 rounded-[7px] border border-[#d5d5d5] px-4 text-[14px] text-[#222] outline-none focus:border-[#159bd8]"
        />
      </div>
    </div>
  );
}

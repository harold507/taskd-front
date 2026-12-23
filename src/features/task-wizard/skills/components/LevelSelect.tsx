
interface LevelSelectProps {
  level: string;
  onChange: (level: string) => void;
}

export default function LevelSelect({
  level,
  onChange,
}: LevelSelectProps) {
  return (
    <div>
      <label
        htmlFor="level"
        className="mb-3 block text-[14px] font-bold text-[#071326]"
      >
        Niveau
      </label>

      <select
        id="level"
        value={level}
        onChange={(event) => onChange(event.target.value)}
        className="h-[42px] w-full rounded-[7px] border border-[#d5d5d5] bg-white px-4 text-[15px] text-[#222] outline-none focus:border-[#159bd8]"
      >
        <option value="Débutant">Débutant</option>
        <option value="Intermédiaire">Intermédiaire</option>
        <option value="Avancé">Avancé</option>
        <option value="Expert">Expert</option>
      </select>
    </div>
  );
}

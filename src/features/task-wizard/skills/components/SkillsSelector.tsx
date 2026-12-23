
"use client";

interface SkillsSelectorProps {
  selectedSkills: string[];
  onChange: (skills: string[]) => void;
}

const suggestedSkills = [
  "Web Design",
  "Java",
  "Marketing",
  "DevOps",
  "Arduino",
  "IA",
  "Développement mobile",
];

export default function SkillsSelector({
  selectedSkills,
  onChange,
}: SkillsSelectorProps) {
  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      onChange(selectedSkills.filter((item) => item !== skill));
    } else {
      onChange([...selectedSkills, skill]);
    }
  };

  return (
    <div>
      <label className="mb-3 block text-[14px] font-bold text-[#071326]">
        Compétences recherchées
      </label>

      <div className="flex min-h-[42px] flex-wrap items-center gap-2 rounded-[7px] border-2 border-[#159bd8] px-3 py-2">
        {selectedSkills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center gap-3 rounded-md bg-[#f3f8fb] px-2 py-1 text-[12px] text-[#666]"
          >
            {skill}

            <button
              type="button"
              onClick={() => toggleSkill(skill)}
              aria-label={`Retirer ${skill}`}
              className="text-[#555] hover:text-red-500"
            >
              ×
            </button>
          </span>
        ))}
      </div>

      <div className="mt-[18px] flex flex-wrap gap-[10px]">
        {suggestedSkills.map((skill) => (
          <button
            key={skill}
            type="button"
            onClick={() => toggleSkill(skill)}
            className={`rounded-full px-[13px] py-[7px] text-[11px] transition ${
              selectedSkills.includes(skill)
                ? "bg-[#e4f3fb] text-[#168fc7]"
                : "bg-[#f2f2f2] text-[#292929] hover:bg-[#e5e5e5]"
            }`}
          >
            {skill}
          </button>
        ))}
      </div>
    </div>
  );
}

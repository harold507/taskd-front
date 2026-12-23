
"use client";

interface AnswerOptionProps {
  answer: {
    id: number;
    text: string;
    correct: boolean;
  };
  index: number;
  onTextChange: (id: number, value: string) => void;
  onToggleCorrect: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function AnswerOption({
  answer,
  index,
  onTextChange,
  onToggleCorrect,
  onDelete,
}: AnswerOptionProps) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => onToggleCorrect(answer.id)}
        aria-label={
          answer.correct
            ? "Retirer cette bonne réponse"
            : "Marquer comme bonne réponse"
        }
        aria-pressed={answer.correct}
        className={`flex h-[27px] w-[27px] shrink-0 items-center justify-center rounded-[9px] text-[17px] font-bold text-white transition ${
          answer.correct
            ? "bg-[#0798dc]"
            : "bg-[#f0f0f0] text-white"
        }`}
      >
        ✓
      </button>

      <input
        type="text"
        value={answer.text}
        onChange={(event) => onTextChange(answer.id, event.target.value)}
        placeholder={`Reponse ${index + 1}`}
        aria-label={`Réponse ${index + 1}`}
        className="h-[42px] min-w-0 flex-1 rounded-[7px] border border-[#d4d4d4] bg-white px-4 text-[13px] text-[#333] outline-none placeholder:text-[#aaa] focus:border-[#0798dc]"
      />

      <button
        type="button"
        onClick={() => onDelete(answer.id)}
        aria-label={`Supprimer la réponse ${index + 1}`}
        className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[9px] border border-[#e87870] text-[19px] font-light text-[#e87870] hover:bg-red-50"
      >
        ×
      </button>
    </div>
  );
}

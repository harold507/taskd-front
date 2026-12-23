
"use client";

interface Question {
  id: number;
  title: string;
}

interface QuestionsListProps {
  questions: Question[];
  activeQuestionId: number;
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function QuestionsList({
  questions,
  activeQuestionId,
  onSelect,
  onDelete,
}: QuestionsListProps) {
  return (
    <aside className="min-h-[400px] w-full rounded-[7px] bg-[#fafafa] p-3 md:min-h-[404px]">
      {questions.map((question, index) => {
        const isActive = question.id === activeQuestionId;

        return (
          <div
            key={question.id}
            className={`mb-1 flex h-[48px] items-center justify-between rounded-[6px] px-3 ${
              isActive ? "bg-[#eef5f9]" : "bg-transparent"
            }`}
          >
            <button
              type="button"
              onClick={() => onSelect(question.id)}
              className={`flex min-w-0 flex-1 items-center gap-3 text-left text-[15px] ${
                isActive
                  ? "font-semibold text-[#0798dc]"
                  : "font-medium text-[#111]"
              }`}
            >
              {isActive && (
                <span className="h-[34px] w-[5px] shrink-0 rounded-full bg-[#0798dc]" />
              )}

              <span className="truncate">
                {question.title || `Question ${index + 1}`}
              </span>
            </button>

            {isActive && (
              <button
                type="button"
                onClick={() => onDelete(question.id)}
                aria-label={`Supprimer ${question.title}`}
                className="ml-2 shrink-0 text-[21px] font-light text-[#52606b] hover:text-red-500"
              >
                ×
              </button>
            )}
          </div>
        );
      })}
    </aside>
  );
}


"use client";

import AnswerOption from "./AnswerOption";

interface Answer {
  id: number;
  text: string;
  correct: boolean;
}

interface Question {
  id: number;
  title: string;
  answers: Answer[];
}

interface QuestionEditorProps {
  question: Question;
  onTitleChange: (id: number, value: string) => void;
  onAddAnswer: (questionId: number) => void;
  onAnswerTextChange: (
    questionId: number,
    answerId: number,
    value: string
  ) => void;
  onToggleCorrect: (questionId: number, answerId: number) => void;
  onDeleteAnswer: (questionId: number, answerId: number) => void;
}

export default function QuestionEditor({
  question,
  onTitleChange,
  onAddAnswer,
  onAnswerTextChange,
  onToggleCorrect,
  onDeleteAnswer,
}: QuestionEditorProps) {
  return (
    <div className="min-h-[404px] rounded-[16px] bg-[#fafafa] p-5 md:p-[22px]">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={question.title}
          onChange={(event) =>
            onTitleChange(question.id, event.target.value)
          }
          placeholder="Mettez votre question"
          aria-label="Intitulé de la question"
          className="h-[42px] min-w-0 flex-1 rounded-[7px] border border-[#d4d4d4] bg-white px-4 text-[13px] text-[#333] outline-none placeholder:text-[#aaa] focus:border-[#0798dc]"
        />

        <button
          type="button"
          onClick={() => onAddAnswer(question.id)}
          className="flex h-[42px] shrink-0 items-center justify-center gap-2 rounded-[8px] bg-[#23617f] px-5 text-[13px] font-medium text-white transition hover:bg-[#194d67]"
        >
          <span className="text-[17px]">⊕</span>
          Option
        </button>
      </div>

      <p className="mb-[7px] mt-[28px] text-[12px] font-bold text-[#071326]">
        Correct
      </p>

      <div className="space-y-[14px]">
        {question.answers.map((answer, index) => (
          <AnswerOption
            key={answer.id}
            answer={answer}
            index={index}
            onTextChange={(answerId, value) =>
              onAnswerTextChange(question.id, answerId, value)
            }
            onToggleCorrect={(answerId) =>
              onToggleCorrect(question.id, answerId)
            }
            onDelete={(answerId) =>
              onDeleteAnswer(question.id, answerId)
            }
          />
        ))}
      </div>
    </div>
  );
}

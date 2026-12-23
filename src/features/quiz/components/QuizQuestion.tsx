
"use client";

import type { QuizQuestionProps } from "../types";

export default function QuizQuestion({
  currentQuestion,
  totalQuestions,
  question,
  options,
  selectedOption,
  onSelectOption,
  onNext,
}: QuizQuestionProps) {
  const progress = (currentQuestion / totalQuestions) * 360;

  return (
    <main className="w-full bg-[#F8F8F8] px-4 py-[75px] sm:px-8">
      <div className="mx-auto min-h-[566px] w-full max-w-[1040px] rounded-2xl bg-white px-6 py-10 sm:px-11 sm:py-12">

        {/* En-tête */}
        <div className="mb-[42px] flex items-center justify-between">
          <h1 className="text-[22px] font-normal text-[#222222]">
            Quiz <span className="font-bold">{currentQuestion}/{totalQuestions}</span>
          </h1>

          {/* Cercle de progression */}
          <div
            className="relative flex h-10 w-10 items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(#0092E4 0deg ${progress}deg, #E9EEF2 ${progress}deg 360deg)`,
            }}
          >
            <div className="absolute inset-[3px] flex items-center justify-center rounded-full bg-white">
              <span className="text-sm font-semibold text-[#222222]">
                {currentQuestion}
              </span>
            </div>
          </div>
        </div>

        {/* Question et réponses */}
        <div className="mx-auto w-full max-w-[640px]">
          <h2 className="mb-6 text-[15px] font-normal leading-[23px] text-[#252535]">
            {question}
          </h2>

          {/* Liste des réponses */}
          <div className="flex flex-col gap-4">
            {options.map((option) => {
              const isSelected = selectedOption === option;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => onSelectOption(option)}
                  className="flex w-full items-center gap-5 text-left"
                >
                  <span
                    className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[9px] text-[18px] font-bold text-white ${
                      isSelected ? "bg-[#0092E4]" : "bg-[#F0F1F2]"
                    }`}
                  >
                    ✓
                  </span>

                  <span className="flex h-[46px] flex-1 items-center rounded-[8px] border border-[#D2D2D2] bg-white px-5 text-[14px] text-[#333333]">
                    {option}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bouton suivant */}
          <div className="mt-[66px]">
            <button
              type="button"
              onClick={onNext}
              disabled={!selectedOption}
              className="h-[46px] w-[236px] rounded-[8px] bg-[#0796DC] text-[15px] font-medium text-white transition-colors hover:bg-[#0084C7] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Suivant
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

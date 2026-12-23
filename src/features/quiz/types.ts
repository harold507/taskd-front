
export interface QuizIntroductionProps {
  imageSrc: string;
  onStart: () => void;
}

export interface QuizQuestionProps {
  currentQuestion: number;
  totalQuestions: number;
  question: string;
  options: string[];
  selectedOption: string;
  onSelectOption: (option: string) => void;
  onNext: () => void;
}

export interface QuizResultProps {
  imageSrc: string;
  onHome: () => void;
  onOffers: () => void;
}

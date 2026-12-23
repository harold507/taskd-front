
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { QuizQuestion } from "features/quiz";
import AppNavbar from "../../../../components/AppNavbar/AppNavbar";
import Footer from "../../../../components/Footer/Footer";

export default function QuizQuestionPage() {
  const router = useRouter();
  const [selectedOption, setSelectedOption] = useState("Port");

  const handleNext = () => {
    if (!selectedOption) return;

    router.push("/quiz/result");
  };

  return (
    <>
      <AppNavbar />
      <QuizQuestion
        currentQuestion={9}
        totalQuestions={15}
        question="Quel est le terme de réseautage utilisé à la fois pour désigner les répéteurs multiports et un dispositif au centre d'un réseau à topologie en étoile ?"
        options={["Pont", "Port", "Concentrateur"]}
        selectedOption={selectedOption}
        onSelectOption={setSelectedOption}
        onNext={handleNext}
      />
      <Footer />
    </>
  );
}

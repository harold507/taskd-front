"use client";

import { useRouter } from "next/navigation";
import { QuizIntroduction } from "features/quiz";


export default function QuizPage() {
  const router = useRouter();

  return (
    <QuizIntroduction
      imageSrc=""
      onStart={() => router.push("/quiz/question")}
    />
  );
}
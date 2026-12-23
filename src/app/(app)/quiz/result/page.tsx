
"use client";

import { useRouter } from "next/navigation";
import AppNavbar from "../../../../components/AppNavbar/AppNavbar";
import Footer from "../../../../components/Footer/Footer";
import { QuizResult } from "features/quiz";

export default function QuizResultPage() {
  const router = useRouter();

  return (
    <>
      <AppNavbar />

      <QuizResult
        imageSrc="/images/medaille-felicitation.png"
        onHome={() => router.push("/")}
        onOffers={() => router.push("/offers")}
      />

      <Footer />
    </>
  );
}

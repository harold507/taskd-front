
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import Navbar from "../../../../components/Navbar/Navbar";
import Footer from "../../../../components/Footer/Footer";

import {
  QuestionsList,
  QuestionEditor,
} from "features/task-wizard/tests";

import { useOfferCreation } from "features/offer-creation/OfferCreationContext";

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

const createAnswers = (startId: number): Answer[] => [
  { id: startId, text: "", correct: false },
  { id: startId + 1, text: "", correct: true },
  { id: startId + 2, text: "", correct: false },
  { id: startId + 3, text: "", correct: true },
];

const initialQuestions: Question[] = [
  {
    id: 1,
    title: "",
    answers: createAnswers(1),
  },
  {
    id: 2,
    title: "",
    answers: createAnswers(5),
  },
  {
    id: 3,
    title: "",
    answers: createAnswers(9),
  },
];

export default function TestsPage() {
  const { draft, updateTask } = useOfferCreation();

  const task = draft.tasks[0];

  const questions: Question[] =
    task.questions.length > 0
      ? task.questions
      : initialQuestions;

  const [activeQuestionId, setActiveQuestionId] = useState<number | null>(1);

  useEffect(() => {
    if (task.questions.length === 0) {
      updateTask(task.id, {
        questions: initialQuestions,
      });
    }
  }, [task.id, task.questions.length, updateTask]);

  const activeQuestion = questions.find(
    (question) => question.id === activeQuestionId
  );

  // Ajouter une question
  const addQuestion = () => {
    const nextId =
      Math.max(0, ...questions.map((question) => question.id)) + 1;

    const nextAnswerId =
      Math.max(
        0,
        ...questions.flatMap((question) =>
          question.answers.map((answer) => answer.id)
        )
      ) + 1;

    const newQuestion: Question = {
      id: nextId,
      title: "",
      answers: createAnswers(nextAnswerId),
    };

    updateTask(task.id, {
      questions: [...questions, newQuestion],
    });

    setActiveQuestionId(newQuestion.id);
  };

  // Supprimer une question
  const deleteQuestion = (id: number) => {
    const updatedQuestions = questions.filter(
      (question) => question.id !== id
    );

    updateTask(task.id, {
      questions: updatedQuestions,
    });

    if (activeQuestionId === id) {
      setActiveQuestionId(
        updatedQuestions.length > 0
          ? updatedQuestions[0].id
          : null
      );
    }
  };

  // Modifier le titre d'une question
  const updateQuestionTitle = (id: number, value: string) => {
    updateTask(task.id, {
      questions: questions.map((question) =>
        question.id === id
          ? { ...question, title: value }
          : question
      ),
    });
  };

  // Ajouter une réponse
  const addAnswer = (questionId: number) => {
    const nextAnswerId =
      Math.max(
        0,
        ...questions.flatMap((question) =>
          question.answers.map((answer) => answer.id)
        )
      ) + 1;

    updateTask(task.id, {
      questions: questions.map((question) =>
        question.id === questionId
          ? {
              ...question,
              answers: [
                ...question.answers,
                {
                  id: nextAnswerId,
                  text: "",
                  correct: false,
                },
              ],
            }
          : question
      ),
    });
  };

  // Modifier le texte d'une réponse
  const updateAnswerText = (
    questionId: number,
    answerId: number,
    value: string
  ) => {
    updateTask(task.id, {
      questions: questions.map((question) =>
        question.id === questionId
          ? {
              ...question,
              answers: question.answers.map((answer) =>
                answer.id === answerId
                  ? { ...answer, text: value }
                  : answer
              ),
            }
          : question
      ),
    });
  };

  // Sélectionner ou désélectionner une bonne réponse
  const toggleCorrectAnswer = (
    questionId: number,
    answerId: number
  ) => {
    updateTask(task.id, {
      questions: questions.map((question) =>
        question.id === questionId
          ? {
              ...question,
              answers: question.answers.map((answer) =>
                answer.id === answerId
                  ? { ...answer, correct: !answer.correct }
                  : answer
              ),
            }
          : question
      ),
    });
  };

  // Supprimer une réponse
  const deleteAnswer = (questionId: number, answerId: number) => {
    updateTask(task.id, {
      questions: questions.map((question) =>
        question.id === questionId
          ? {
              ...question,
              answers: question.answers.filter(
                (answer) => answer.id !== answerId
              ),
            }
          : question
      ),
    });
  };

  // Validation avant de terminer
  const handleFinish = (
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    // Vérifier qu'il existe au moins une question
    if (questions.length === 0) {
      e.preventDefault();
      alert("Veuillez ajouter au moins une question.");
      return;
    }

    // Vérifier que toutes les questions ont un intitulé
    const emptyQuestion = questions.find(
      (question) => !question.title.trim()
    );

    if (emptyQuestion) {
      e.preventDefault();
      setActiveQuestionId(emptyQuestion.id);
      alert("Veuillez renseigner toutes les questions avant de terminer.");
      return;
    }

    // Vérifier qu'au moins deux réponses sont renseignées par question
    const incompleteQuestion = questions.find(
      (question) =>
        question.answers.filter(
          (answer) => answer.text.trim() !== ""
        ).length < 2
    );

    if (incompleteQuestion) {
      e.preventDefault();
      setActiveQuestionId(incompleteQuestion.id);
      alert("Chaque question doit avoir au moins deux réponses renseignées.");
      return;
    }

    // Vérifier qu'au moins une réponse remplie est correcte
    const questionWithoutCorrectAnswer = questions.find(
      (question) =>
        !question.answers.some(
          (answer) => answer.text.trim() !== "" && answer.correct
        )
    );

    if (questionWithoutCorrectAnswer) {
      e.preventDefault();
      setActiveQuestionId(questionWithoutCorrectAnswer.id);
      alert("Veuillez sélectionner au moins une bonne réponse par question.");
      return;
    }
  };

  return (
    <main className="min-h-screen bg-[#fafafa]">
      <Navbar />

      <section className="mx-auto w-full max-w-[1175px] px-5 pb-[60px] pt-10">
        <h1 className="max-w-[530px] text-[30px] font-bold leading-[1.06] text-[#292929] md:text-[32px]">
          Jauger le niveau de vos futurs
          <br />
          collaborateurs pour faire le bon
          <br />
          choix !
        </h1>

        {/* Barre de progression */}
        <nav
          aria-label="Progression de création de tâche"
          className="mb-[42px] mt-[48px] flex flex-wrap items-center gap-7"
        >
          <Link
            href="/tasks/new"
            className="border-b-2 border-[#5bb66b] pb-2 text-[16px] font-semibold text-[#5bb66b]"
          >
            <span className="mr-2">☑</span>
            Tâches
          </Link>

          <Link
            href="/tasks/attachments"
            className="border-b-2 border-[#5bb66b] pb-2 text-[16px] font-semibold text-[#5bb66b]"
          >
            <span className="mr-2">☑</span>
            Pièces jointes
          </Link>

          <Link
            href="/tasks/skills"
            className="border-b-2 border-[#5bb66b] pb-2 text-[16px] font-semibold text-[#5bb66b]"
          >
            <span className="mr-2">☑</span>
            Compétences
          </Link>

          <Link
            href="/tasks/tests"
            aria-current="step"
            className="border-b-2 border-[#b9d9bd] pb-2 text-[16px] font-semibold text-[#b9d9bd]"
          >
            <span className="mr-2 inline-block h-[17px] w-[17px] rounded-[5px] bg-[#b9d9bd] align-middle" />
            Tests
          </Link>
        </nav>

        {/* Carte des questions */}
        <div className="rounded-[16px] bg-white px-5 py-8 md:px-[70px] md:py-[43px]">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-[170px_minmax(0,680px)] md:gap-[68px]">

            {/* Liste des questions */}
            <div className="order-2 mt-0 md:order-1 md:mt-[53px]">
              <QuestionsList
                questions={questions}
                activeQuestionId={activeQuestionId ?? 0}
                onSelect={setActiveQuestionId}
                onDelete={deleteQuestion}
              />
            </div>

            {/* Éditeur */}
            <div className="order-1 min-w-0 md:order-2">
              <div className="mb-[18px]">
                <button
                  type="button"
                  onClick={addQuestion}
                  className="flex h-[36px] items-center justify-center gap-2 rounded-[7px] border border-[#0798dc] px-[18px] text-[13px] font-medium text-[#0798dc] transition hover:bg-[#eef8fd]"
                >
                  <span className="text-[17px]">⊕</span>
                  Ajouter une Question
                </button>
              </div>

              {activeQuestion ? (
                <QuestionEditor
                  question={activeQuestion}
                  onTitleChange={updateQuestionTitle}
                  onAddAnswer={addAnswer}
                  onAnswerTextChange={updateAnswerText}
                  onToggleCorrect={toggleCorrectAnswer}
                  onDeleteAnswer={deleteAnswer}
                />
              ) : (
                <div className="flex min-h-[404px] items-center justify-center rounded-[16px] bg-[#fafafa] text-center text-sm text-[#777]">
                  Aucune question. Ajoutez une question pour commencer.
                </div>
              )}

              <div className="mt-[24px]">
                <Link
                  href="/tasks/success"
                  onClick={handleFinish}
                  className="flex h-[42px] w-full max-w-[213px] items-center justify-center rounded-[7px] bg-[#0798dc] text-[14px] font-medium text-white transition hover:bg-[#0786c2]"
                >
                  Terminer
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

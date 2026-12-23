
"use client";

import Image from "next/image";
import Link from "next/link";
import { useOfferCreation } from "features/offer-creation/OfferCreationContext";
import Navbar from "../../../../components/Navbar/Navbar";
import Footer from "../../../../components/Footer/Footer";

export default function CreateTaskPage() {
  const { draft, updateTask } = useOfferCreation();
  const task = draft.tasks[0];

  const handleContinue = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!task.title.trim()) {
      alert("Veuillez donner un nom à la tâche.");
      return;
    }

    if (!task.description.trim()) {
      alert("Veuillez décrire la tâche.");
      return;
    }

    if (!task.deadline) {
      alert("Veuillez renseigner la date limite.");
      return;
    }

    window.location.href = "/tasks/attachments";
  };

  return (
    <>
      <Navbar />

      <main className="bg-[#FAFAFA] px-5 pb-[60px] pt-10 md:px-[5.2%]">
        <div className="mx-auto max-w-[1055px]">
          <h1 className="max-w-[650px] text-[27px] font-bold leading-[1.15] text-[#292929] md:text-[30px]">
            Déchargez vous de vos tâches et
            <br />
            confier les à des collaborateurs
          </h1>

          <div className="mt-[70px] flex flex-wrap items-center gap-7 text-sm md:gap-8">
            <Link
              href="/tasks/new"
              className="flex items-center gap-1.5 border-b-2 border-[#B5D9BD] pb-2 font-semibold text-[#B5D9BD]"
            >
              <span className="h-4 w-4 rounded-md bg-[#B5D9BD]" />
              Tâches
            </Link>

            <Link
              href="/tasks/attachments"
              className="border-b-2 border-transparent pb-2 text-[#D2D2D2] transition-colors hover:text-[#078ED0]"
            >
              Pièces jointes
            </Link>

            <Link
              href="/tasks/skills"
              className="border-b-2 border-transparent pb-2 text-[#D2D2D2] transition-colors hover:text-[#078ED0]"
            >
              Compétences
            </Link>

            <Link
              href="/tasks/tests"
              className="border-b-2 border-transparent pb-2 text-[#D2D2D2] transition-colors hover:text-[#078ED0]"
            >
              Tests
            </Link>
          </div>

          <section className="mt-[42px] grid overflow-hidden rounded-[15px] bg-white md:min-h-[596px] md:grid-cols-2">
            <div className="relative min-h-[400px] md:min-h-[596px]">
              <Image
                src="/images/task-homme-femme.png"
                alt="Deux collaborateurs consultant une tablette"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-center px-6 py-10 md:px-[13%]">
              <form onSubmit={handleContinue}>
                <div>
                  <label
                    htmlFor="taskName"
                    className="mb-3 block text-sm font-bold text-[#07152D]"
                  >
                    Donnez un nom à la tâche
                  </label>

                  <input
                    id="taskName"
                    type="text"
                    placeholder="Conception de site web"
                    value={task.title}
                    onChange={(e) =>
                      updateTask(task.id, { title: e.target.value })
                    }
                    className="h-[41px] w-full rounded-md border border-[#078ED0] px-4 text-xs text-[#333] outline-none focus:ring-2 focus:ring-[#078ED0]/20"
                  />
                </div>

                <div className="mt-7">
                  <label
                    htmlFor="taskDescription"
                    className="mb-3 block text-sm font-bold text-[#07152D]"
                  >
                    Décrivez un peu plus la tâche à faire
                  </label>

                  <textarea
                    id="taskDescription"
                    rows={8}
                    placeholder="Décrivez la tâche à réaliser..."
                    value={task.description}
                    onChange={(e) =>
                      updateTask(task.id, { description: e.target.value })
                    }
                    className="h-[192px] w-full resize-none rounded-md border border-[#D5D5D5] px-4 py-3 text-xs leading-[18px] text-[#333] outline-none focus:border-[#078ED0]"
                  />
                </div>

                <div className="mt-7">
                  <label
                    htmlFor="deadline"
                    className="mb-3 block text-sm font-bold text-[#07152D]"
                  >
                    Deadline
                  </label>

                  <input
                    id="deadline"
                    type="date"
                    value={task.deadline}
                    onChange={(e) =>
                      updateTask(task.id, { deadline: e.target.value })
                    }
                    className="h-[42px] w-full rounded-md border border-[#D5D5D5] px-4 text-xs text-[#333] outline-none focus:border-[#078ED0]"
                  />
                </div>

                <div className="mt-[72px]">
                  <button
                    type="submit"
                    className="flex h-[42px] w-[212px] items-center justify-center rounded-md bg-[#078ED0] text-sm font-medium text-white transition hover:bg-[#067DB8]"
                  >
                    Suivant
                  </button>
                </div>
              </form>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

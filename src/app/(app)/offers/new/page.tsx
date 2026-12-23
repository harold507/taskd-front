
"use client";

import Image from "next/image";
import { useOfferCreation } from "features/offer-creation/OfferCreationContext";
import Navbar from "../../../../components/Navbar/Navbar";
import Footer from "../../../../components/Footer/Footer";

export default function CreateOfferPage() {
  const { draft, setOfferDetails } = useOfferCreation();

  const handleContinue = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!draft.title.trim()) {
      alert("Veuillez renseigner le nom de l’offre.");
      return;
    }

    if (
      !draft.minBudget ||
      !draft.maxBudget ||
      Number(draft.minBudget) <= 0 ||
      Number(draft.maxBudget) < Number(draft.minBudget)
    ) {
      alert("Veuillez renseigner un budget valide.");
      return;
    }

    window.location.href = "/tasks/new";
  };

  return (
    <>
      <Navbar />

      <main className="w-full bg-white">
        <section className="px-5 pt-20 text-center md:pt-28">
          <h1 className="text-2xl font-bold text-[#292929] md:text-3xl">
            Associez une ou plusieurs tâches
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm text-[#858585] md:text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Adipiscing at convallis justo, pellentesque aliquet.
          </p>
        </section>

        <section className="mx-auto grid max-w-[1060px] grid-cols-1 items-center gap-10 px-6 pb-20 pt-16 md:grid-cols-2 md:gap-8 md:pt-20">
          <div className="w-full max-w-[440px]">
            <form className="w-full" onSubmit={handleContinue}>
              <div>
                <label
                  htmlFor="offerName"
                  className="mb-3 block text-sm font-bold text-[#07152D]"
                >
                  Nom de l’offre
                </label>

                <input
                  type="text"
                  id="offerName"
                  placeholder="Conception de site Web"
                  value={draft.title}
                  onChange={(e) =>
                    setOfferDetails({ title: e.target.value })
                  }
                  className="h-[42px] w-full rounded-md border border-[#078ED0] px-4 text-sm text-[#252525] outline-none focus:ring-2 focus:ring-[#078ED0]/20"
                />
              </div>

              <div className="mt-8">
                <label className="mb-3 block text-sm font-bold text-[#07152D]">
                  Budget général
                </label>

                <div className="flex items-center gap-2">
                  <select
                    aria-label="Devise"
                    className="h-[41px] w-[80px] rounded-md border border-[#444444] bg-[#444444] px-2 text-sm font-bold text-white outline-none"
                    defaultValue="XOF"
                  >
                    <option value="XOF">XOF</option>
                  </select>

                  <input
                    type="number"
                    placeholder="30000"
                    value={draft.minBudget}
                    onChange={(e) =>
                      setOfferDetails({ minBudget: e.target.value })
                    }
                    className="h-[41px] min-w-0 flex-1 rounded-md border border-[#D5D5D5] px-4 text-sm text-[#252525] outline-none focus:border-[#078ED0]"
                  />
                </div>

                <div className="mt-3 pl-[88px]">
                  <input
                    type="number"
                    placeholder="60000"
                    value={draft.maxBudget}
                    onChange={(e) =>
                      setOfferDetails({ maxBudget: e.target.value })
                    }
                    className="h-[41px] w-full rounded-md border border-[#D5D5D5] px-4 text-sm text-[#252525] outline-none focus:border-[#078ED0]"
                  />
                </div>
              </div>

              <div className="mt-10 flex justify-end">
                <button
                  type="submit"
                  className="flex h-[42px] w-[174px] items-center justify-center rounded-md bg-[#078ED0] text-sm font-medium text-white transition hover:bg-[#067DB8]"
                >
                  Ajouter une tâche
                </button>
              </div>
            </form>
          </div>

          <div className="flex w-full items-center justify-center">
            <Image
              src="/images/ajout de tâche.png"
              alt="Personnage travaillant sur un ordinateur"
              width={626}
              height={634}
              priority
              className="h-auto w-full max-w-[510px] object-contain"
            />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

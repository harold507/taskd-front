
import Image from "next/image";
import Link from "next/link";

import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";

export default function DeleguerUneTachePage() {
  return (
    <>
      <Navbar />

      <main className="w-full bg-white">
        <section className="flex min-h-[884px] flex-col items-center px-5 pt-[100px] text-center">

          {/* Titre */}
          <h1 className="text-[30px] font-extrabold leading-tight text-[#292929]">
            Déléguez vos tâches, restez productif
          </h1>

          {/* Description */}
          <p className="mt-3 max-w-[650px] text-[17px] leading-[20px] text-[#888888]">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Adipiscing at convallis justo, pellentesque aliquet.
          </p>

          {/* Bouton */}
          <Link
            href="/offers/new"
            className="mt-[62px] flex h-[50px] w-full max-w-[400px] items-center justify-center rounded-[8px] bg-[#0795E5] text-[14px] font-semibold text-white transition-colors hover:bg-[#0784CC]"
          >
            Créer une offre
          </Link>

          {/* Illustration */}
          <div className="mt-[65px] w-full max-w-[765px]">
            <Image
              src="/images/creation d'offre.png"
              alt="Illustration de la délégation de tâches"
              width={765}
              height={500}
              priority
              className="h-auto w-full object-contain"
            />
          </div>

        </section>
      </main>

      <Footer />
    </>
  );
}

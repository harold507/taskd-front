
import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main className="w-full overflow-hidden bg-white">
        {/* 1. HERO */}
        <section className="mx-auto max-w-7xl px-5 pt-5">
          <div className="relative flex min-h-[420px] items-center overflow-hidden rounded-xl bg-slate-800 md:min-h-[500px]">
            <Image
              src="/images/image-délégué.jpg"
              alt="Une professionnelle travaillant dans son bureau"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/45 to-transparent" />

            <div className="relative z-10 max-w-2xl px-7 py-16 text-white md:px-14">
              <h1 className="text-3xl font-bold leading-tight md:text-5xl">
                Déléguez facilement les tâches n’importe quand et n’importe où
              </h1>

              <p className="mt-4 text-sm text-white/90 md:text-base">
                Soyez moins acculés par vos tâches !
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/deleguer-une-tache"
                  className="rounded-md bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600"
                >
                  Déléguer une tâche
                </Link>

                <Link
                  href="/offers"
                  className="rounded-md border border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-slate-900"
                >
                  Trouver une tâche
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. PARTENAIRES */}
        <section className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-7 px-5 py-12 md:gap-12">
          <p className="text-xs font-semibold text-gray-700">
            Accompagné par
          </p>

          <Image
            src="/images/image-sèmè.png"
            alt="Sèmè City"
            width={110}
            height={45}
            className="h-9 w-auto object-contain"
          />

          <Image
            src="/images/google.png"
            alt="Google"
            width={85}
            height={45}
            className="h-8 w-auto object-contain"
          />

          <Image
            src="/images/image-amazon.png"
            alt="Amazon"
            width={90}
            height={45}
            className="h-8 w-auto object-contain"
          />

          <Image
            src="/images/mtn.png"
            alt="MTN"
            width={75}
            height={45}
            className="h-9 w-auto object-contain"
          />

          <Image
            src="/images/image-bénin.png"
            alt="Partenaire institutionnel"
            width={110}
            height={45}
            className="h-9 w-auto object-contain"
          />
        </section>

        {/* 3. AVANTAGES TASKD */}
        <section
          id="benefits"
          className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:gap-16"
        >
          <div className="rounded-xl bg-sky-50 px-7 py-10 md:px-12">
            <h2 className="mb-8 text-2xl font-bold leading-tight text-gray-900 md:text-3xl">
              Pourquoi TaskD vous sera-t-il bénéfique ?
            </h2>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-500 text-sm font-bold text-white">
                  ✓
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Qualité de travail
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Adipiscing at convallis justo, pellentesque aliquet.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-yellow-400 text-sm font-bold text-white">
                  ✓
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Optimiser vos tâches
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Adipiscing at convallis justo, pellentesque aliquet.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-500 text-sm font-bold text-white">
                  ✓
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Transaction sécurisée
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Adipiscing at convallis justo, pellentesque aliquet.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mx-auto h-[350px] w-full max-w-lg md:h-[460px]">
            <Image
              src="/images/image-3D.jpg"
              alt="Illustration d'une personne travaillant sur un ordinateur"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain"
            />
          </div>
        </section>

        {/* 4. BANNIÈRE DE DÉLÉGATION */}
        <section className="mx-auto max-w-7xl px-5 py-12">
          <div className="relative flex min-h-[300px] items-center overflow-hidden rounded-xl bg-blue-900">
            <Image
              src="/images/image-tâche.jpg"
              alt="Bannière illustrant le travail et la productivité"
              fill
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-blue-950/35" />

            <div className="relative z-10 max-w-xl px-7 py-12 text-white md:px-14">
              <h2 className="text-2xl font-bold leading-tight md:text-4xl">
                Donnez des tâches et gagnez en temps et en productivité
              </h2>

              <Link
                href="/deleguer-une-tache"
                className="mt-7 inline-flex rounded-md bg-sky-500 px-8 py-3 text-sm font-semibold text-white transition hover:bg-sky-600"
              >
                Déléguer une tâche
              </Link>
            </div>
          </div>
        </section>

        {/* 5. SECTION COLLABORATEURS */}
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:gap-16">
          <div className="relative h-[320px] overflow-hidden rounded-tr-xl rounded-br-[100px] md:h-[400px]">
            <Image
              src="/images/image-pc.jpg"
              alt="Un professionnel heureux devant son ordinateur"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <h2 className="text-2xl font-bold leading-tight text-gray-900 md:text-3xl">
              Faites partie des professionnels les plus sollicités
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              Recevez des tâches rapides à réaliser et gagnez en ressources
              financières autant que vous voulez.
            </p>

            <ul className="mt-7 space-y-5">
              {[
                "Trouvez des collaborateurs facilement",
                "Gagnez en expérience et en réflexe sur les tâches qui vous sont confiées",
                "Restez productif",
                "Économisez votre énergie et gagnez en finance comme vous voulez",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-lg font-bold text-green-600">✓</span>
                  <span className="text-sm leading-relaxed text-gray-700">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. BANDEAU CTA */}
        <section className="mx-auto max-w-7xl px-5 py-8">
          <div className="flex flex-col items-center justify-between gap-5 rounded-xl border border-sky-300 bg-sky-50 px-7 py-8 md:flex-row md:px-12">
            <h2 className="max-w-lg text-xl font-bold text-gray-900">
              Relevez les défis et surpasser vous en compétences
            </h2>

            <Link
              href="/offers"
              className="w-full rounded-md bg-sky-500 px-8 py-3 text-center text-sm font-semibold text-white transition hover:bg-sky-600 md:w-auto"
            >
              Trouver une tâche
            </Link>
          </div>
        </section>

        {/* 7. TÉMOIGNAGES */}
        <section className="mx-auto max-w-7xl px-5 py-16">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">
              Nos utilisateurs disent
            </h2>

            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Témoignages précédents"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 text-gray-700"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Témoignages suivants"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 text-gray-700"
              >
                ›
              </button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <article className="flex items-center gap-5 rounded-2xl bg-gray-100 p-4">
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl">
                <Image
                  src="/images/image-tayson.jpg"
                  alt="Portrait de Marc Tayson"
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>

              <div>
                <h3 className="font-bold text-gray-900">Marc Tayson</h3>
                <p className="text-xs text-gray-600">
                  Ingénieur en informatique
                </p>
                <p className="mt-3 text-xs leading-relaxed text-gray-600">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Adipiscing at convallis justo.
                </p>
              </div>
            </article>

            <article className="flex items-center gap-5 rounded-2xl bg-gray-100 p-4">
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl">
                <Image
                  src="/images/image-Elia.jpg"
                  alt="Portrait de Ella TOKO"
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>

              <div>
                <h3 className="font-bold text-gray-900">Ella TOKO</h3>
                <p className="text-xs text-gray-600">
                  Gestionnaire d&apos;entreprises
                </p>
                <p className="mt-3 text-xs leading-relaxed text-gray-600">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Adipiscing at convallis justo.
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

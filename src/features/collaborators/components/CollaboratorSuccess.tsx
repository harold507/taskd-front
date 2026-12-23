
import Link from "next/link";

export default function CollaboratorSuccess() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <section className="flex w-full max-w-[480px] flex-col items-center rounded-2xl bg-white px-8 py-12 text-center shadow-sm">
        <div className="relative mb-8 flex h-36 w-36 items-center justify-center rounded-full bg-gray-100">
          {/* Étoiles */}
          <svg
            className="absolute left-5 top-5 h-5 w-5 text-yellow-400"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5L12 2z" />
          </svg>

          <svg
            className="absolute right-5 top-8 h-4 w-4 text-yellow-400"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5L12 2z" />
          </svg>

          <svg
            className="absolute bottom-5 right-7 h-5 w-5 text-yellow-400"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5L12 2z" />
          </svg>

          {/* Coche verte */}
          <svg
            className="h-16 w-16 text-green-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12.5l4.5 4.5L19 7" />
          </svg>
        </div>

        <h1 className="mb-4 text-2xl font-bold text-black">
          Félicitation
        </h1>

        <p className="mb-8 max-w-[340px] text-sm leading-6 text-gray-600">
          Vous venez d’ajouter un collaborateur à votre niche de travail
        </p>

        <Link
          href="/offers"
          className="flex min-h-11 w-full max-w-[220px] items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Okay
        </Link>
      </section>
    </main>
  );
}

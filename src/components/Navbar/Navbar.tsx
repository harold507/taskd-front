
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full bg-white">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src="/images/image-taskD.png"
            alt="Logo TaskD"
            width={90}
            height={40}
            className="h-auto w-[65px] object-contain"
            priority
          />
        </Link>

        {/* Liens de navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/offers"
            className="text-xs font-medium text-gray-800 transition hover:text-blue-600"
          >
            Chercher une tâche
          </Link>

          <Link
            href="/deleguer-une-tache"
            className="text-xs font-medium text-gray-800 transition hover:text-blue-600"
          >
            Déléguer une tâche
          </Link>

          <Link
            href="/#benefits"
            className="text-xs font-medium text-gray-800 transition hover:text-blue-600"
          >
            Pourquoi TaskD
          </Link>
        </div>

        {/* Boutons */}
        <div className="flex items-center gap-3">
          <Link
            href="/register"
            className="rounded-md border border-gray-300 px-4 py-2 text-xs font-medium text-gray-800 transition hover:bg-gray-100"
          >
            S&apos;inscrire
          </Link>

          <Link
            href="/login"
            className="rounded-md bg-sky-500 px-4 py-2 text-xs font-medium text-white transition hover:bg-sky-600"
          >
            Se Connecter
          </Link>
        </div>

      </nav>
    </header>
  );
}

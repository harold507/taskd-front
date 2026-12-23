
import Image from "next/image";
import Link from "next/link";

export default function AppNavbar() {
  return (
    <header className="w-full bg-white">
      <nav className="mx-auto flex h-[52px] w-full items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src="/images/image-taskD.png"
            alt="TaskD"
            width={90}
            height={40}
            className="h-auto w-[55px] object-contain"
            priority
          />
        </Link>

        {/* Navigation */}
        <div className="hidden items-center gap-7 md:flex">
          <Link
            href="/offers"
            className="text-[11px] font-medium text-[#0798dc]"
          >
            Mes offres
          </Link>

          <Link
            href="/applicants"
            className="text-[11px] font-medium text-[#222222] hover:text-[#0798dc]"
          >
            Trouver un postulant
          </Link>

          <Link
            href="/tasks"
            className="text-[11px] font-medium text-[#222222] hover:text-[#0798dc]"
          >
            Suivi de tâches
          </Link>

          <Link
            href="/history"
            className="text-[11px] font-medium text-[#222222] hover:text-[#0798dc]"
          >
            Historiques
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-5">
          {/* Messagerie */}
          <button type="button" aria-label="Messagerie">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-[17px] w-[17px] text-[#333333]"
            >
              <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v9a2.5 2.5 0 0 1-2.5 2.5H10l-5 4v-4.5A2.5 2.5 0 0 1 4 14z" />
              <path d="M8 8h8M8 12h5" />
            </svg>
          </button>

          {/* Notifications */}
          <button type="button" aria-label="Notifications">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-[18px] w-[18px] text-[#333333]"
            >
              <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
              <path d="M10 21h4" />
            </svg>
          </button>

          {/* Avatar */}
          <button
            type="button"
            aria-label="Profil utilisateur"
            className="h-[25px] w-[25px] rounded-full bg-[#c8c8c8]"
          />
        </div>

      </nav>
    </header>
  );
}

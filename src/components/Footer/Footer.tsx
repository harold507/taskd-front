
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#101B3F] text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4">

          {/* Logo et réseaux sociaux */}
          <div>
            <Link href="/" className="inline-block">
              <Image
                src="/images/image-task.png"
                alt="Logo TaskD"
                width={100}
                height={45}
                className="h-auto w-[90px] object-contain"
              />
            </Link>

            <div className="mt-6 flex items-center gap-4">
              <a href="#" aria-label="Facebook">
                <Image
                  src="/images/logo-facebook.png"
                  alt="Facebook"
                  width={24}
                  height={24}
                  className="h-6 w-6 object-contain"
                />
              </a>

              <a href="#" aria-label="LinkedIn">
                <Image
                  src="/images/logolinkedin.png"
                  alt="Twitter"
                  width={24}
                  height={24}
                  className="h-6 w-6 object-contain"
                />
              </a>

              <a href="#" aria-label="Twitter">
                <Image
                  src="/images/logo-twitter.png"
                  alt="Twitter"
                  width={24}
                  height={24}
                  className="h-6 w-6 object-contain"
                />
              </a>
            </div>
          </div>

          {/* À propos */}
          <div>
            <h3 className="mb-5 text-sm font-bold">A propos</h3>
            <ul className="space-y-3 text-xs text-gray-300">
              <li><Link href="/#about">Qui sommes nous</Link></li>
              <li><Link href="/#services">Ce que nous proposons</Link></li>
              <li><Link href="/#fonctionnement">Fonctionnement</Link></li>
              <li><Link href="/#nouveaute">Nouveauté</Link></li>
            </ul>
          </div>

          {/* Termes */}
          <div>
            <h3 className="mb-5 text-sm font-bold">Termes</h3>
            <ul className="space-y-3 text-xs text-gray-300">
              <li><Link href="/confidentialite">Confidentialité et sécurité</Link></li>
              <li><Link href="/conditions">Conditions d&apos;utilisation</Link></li>
              <li><Link href="/informations">Informations supplémentaires</Link></li>
              <li><Link href="/devis">Devis d&apos;échange</Link></li>
            </ul>
          </div>

         
{/* Partenaires */}
<div>
  <h3 className="mb-5 text-sm font-bold">Partenaires</h3>

  <ul className="space-y-3 text-xs text-gray-300">
    <li>
      <a
        href="https://www.mtn.bj/"
        target="_blank"
        rel="noopener noreferrer"
        className="transition hover:text-sky-400"
      >
        MTN
      </a>
    </li>

    <li>
      <a
        href="https://www.google.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="transition hover:text-sky-400"
      >
        Google
      </a>
    </li>

    <li>
      <a
        href="https://www.alibaba.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="transition hover:text-sky-400"
      >
        Alibaba
      </a>
    </li>

    <li>
      <a
        href="https://www.amazon.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="transition hover:text-sky-400"
      >
        Amazone
      </a>
    </li>
  </ul>
</div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-white/20 pt-6 text-center">
          <p className="text-xs text-gray-300">
            Student, Copyright 2022 - Tout droits réservés
          </p>
        </div>
      </div>
    </footer>
  );
}

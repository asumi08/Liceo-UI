import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gold-500/10 bg-ink-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div className="flex items-start gap-4">
          <Image
            src="/Main Logo B&W.png"
            alt="Liceo Esports Cavite monochrome crest"
            width={56}
            height={44}
            className="h-12 w-auto opacity-80"
          />
          <div>
            <p className="font-display text-lg tracking-[0.18em] text-bone-100">
              LICEO ESPORTS CAVITE
            </p>
            <p className="mt-1 text-sm text-bone-100/50">
              Collegiate competitive gaming, built on discipline and school
              pride.
            </p>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-500">
            Navigate
          </p>
          <ul className="mt-4 space-y-2 text-sm text-bone-100/60">
            <li>
              <Link href="/#about" className="transition-colors hover:text-gold-400">
                About the Org
              </Link>
            </li>
            <li>
              <Link href="/shop" className="transition-colors hover:text-gold-400">
                Official Shop
              </Link>
            </li>
            <li>
              <Link href="/portal" className="transition-colors hover:text-gold-400">
                Member Portal
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-500">
            Campus
          </p>
          <p className="mt-4 text-sm leading-relaxed text-bone-100/60">
            Lyceum of the Philippines University - Cavite
            <br />
            General Trias, Cavite, Philippines
          </p>
        </div>
      </div>

      <div className="border-t border-bone-100/5 py-5 text-center text-xs uppercase tracking-[0.25em] text-bone-100/30">
        © 2026 Liceo Esports Cavite. All rights reserved.
      </div>
    </footer>
  );
}

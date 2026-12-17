import Image from "next/image";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="border-t border-bone-100/8 bg-ink-950">
      <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image
              src="/Main Logo B&W.png"
              alt="Liceo Esports Cavite crest"
              width={32}
              height={25}
              className="h-7 w-auto opacity-80"
            />
            <span className="font-display text-base tracking-[0.2em] text-bone-100">
              LICEO <span className="text-gold-500">ESPORTS</span>
            </span>
          </Link>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-6 text-xs font-medium uppercase tracking-[0.2em] text-bone-100/55"
          >
            <Link href="/#about" className="transition-colors hover:text-bone-100">
              Divisions
            </Link>
            <Link href="/#events" className="transition-colors hover:text-bone-100">
              Events
            </Link>
            <Link href="/shop" className="transition-colors hover:text-bone-100">
              Shop
            </Link>
            <Link href="/portal" className="transition-colors hover:text-bone-100">
              Portal
            </Link>
          </nav>
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col justify-between gap-2 text-[11px] text-bone-100/35 sm:flex-row">
          <p>© 2026 Liceo Esports Cavite</p>
          <p>LPU – Cavite</p>
        </div>
      </div>
    </footer>
  );
}

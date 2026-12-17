import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="border-t border-bone-100/8 bg-ink-950">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/Main Logo B&W.png"
                alt="Liceo Esports Cavite monochrome crest"
                width={44}
                height={35}
                className="h-9 w-auto opacity-85"
              />
              <span className="font-display text-lg tracking-[0.2em] text-bone-100">
                LICEO <span className="text-gold-500">ESPORTS</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-bone-100/50">
              Collegiate competitive gaming at LPU Cavite—built on discipline,
              community, and school pride.
            </p>
            <div className="mt-6">
              <Button variant="outline" size="sm" asChild>
                <Link href="/portal">
                  <ShieldCheck className="h-3.5 w-3.5" weight="duotone" aria-hidden />
                  Member Portal
                  <ArrowUpRight className="h-3.5 w-3.5" weight="bold" aria-hidden />
                </Link>
              </Button>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-500/80">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-bone-100/60">
              <li>
                <Link
                  href="/#about"
                  className="transition-colors hover:text-bone-100"
                >
                  Program &amp; Divisions
                </Link>
              </li>
              <li>
                <Link
                  href="/#events"
                  className="transition-colors hover:text-bone-100"
                >
                  Campus Events
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="transition-colors hover:text-bone-100"
                >
                  Official Shop
                </Link>
              </li>
              <li>
                <Link
                  href="/portal"
                  className="transition-colors hover:text-bone-100"
                >
                  Member Portal
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-500/80">
              Campus
            </p>
            <div className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-bone-100/60">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-500/80"
                weight="duotone"
                aria-hidden
              />
              <p>
                Lyceum of the Philippines University – Cavite
                <br />
                General Trias, Cavite, Philippines
              </p>
            </div>
          </div>
        </div>

        <Separator className="my-12" />

        <div className="flex flex-col items-start justify-between gap-3 text-xs text-bone-100/35 sm:flex-row sm:items-center">
          <p>© 2026 Liceo Esports Cavite. All rights reserved.</p>
          <p className="uppercase tracking-[0.22em]">LPU – Cavite</p>
        </div>
      </div>
    </footer>
  );
}

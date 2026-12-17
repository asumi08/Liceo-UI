import type { Metadata } from "next";
import { Sparkle } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import BentoGrid from "@/components/shop/BentoGrid";
import { Badge } from "@/components/ui/badge";
import { products } from "@/lib/data";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Official Liceo Esports Cavite merchandise: jerseys, apparel, gear, and collectibles.",
};

export default function ShopPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-ink-900 pb-24 pt-28 md:pt-32">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Badge variant="gold" className="mb-4 w-fit">
            <Sparkle className="h-3 w-3" weight="fill" aria-hidden />
            Liceo Esports Cavite
          </Badge>
          <h1 className="font-display text-5xl tracking-wide text-bone-100 md:text-6xl">
            THE <span className="text-gold-500">SHOP</span>
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-bone-100/60 sm:text-base">
            Every purchase funds tournament fees, jerseys, and travel for the
            varsity rosters. Pickup at the org office or at any LAN event.
          </p>

          <div className="mt-10">
            <BentoGrid items={products} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

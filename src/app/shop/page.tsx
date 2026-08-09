import type { Metadata } from "next";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import BentoGrid from "@/components/shop/BentoGrid";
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
      <main className="flex-1 bg-ink-900 pb-24 pt-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.3em] text-gold-400">
            Liceo Esports Cavite
          </p>
          <h1 className="font-display text-6xl tracking-wide text-bone-100 md:text-7xl">
            THE <span className="text-gold-500">SHOP</span>
          </h1>
          <p className="mt-4 max-w-lg text-bone-100/60">
            Every purchase funds tournament fees, jerseys, and travel for the
            varsity rosters. Pickup at the org office or at any LAN event.
          </p>

          <div className="mt-12">
            <BentoGrid items={products} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

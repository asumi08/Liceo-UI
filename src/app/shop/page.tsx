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
      <main className="flex-1 bg-ink-900 pb-24 pt-28 md:pt-32">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h1 className="font-display text-5xl tracking-wide text-bone-100 md:text-6xl">
            SHOP
          </h1>

          <div className="mt-8">
            <BentoGrid items={products} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

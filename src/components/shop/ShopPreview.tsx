import Link from "next/link";
import BentoGrid from "./BentoGrid";
import { products } from "@/lib/data";

export default function ShopPreview() {
  return (
    <section className="relative bg-ink-900 py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.3em] text-gold-400">
              Official Merch
            </p>
            <h2 className="font-display text-5xl tracking-wide text-bone-100 md:text-6xl">
              WEAR THE <span className="text-crimson-500">CREST</span>
            </h2>
          </div>
          <Link
            href="/shop"
            className="rounded-full border border-gold-500/40 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-400 transition-colors hover:border-gold-400 hover:bg-gold-500/10"
          >
            View Full Shop
          </Link>
        </div>

        <BentoGrid items={products} />
      </div>
    </section>
  );
}

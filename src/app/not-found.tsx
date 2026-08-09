import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-ink-950 px-5 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-500">
        404
      </p>
      <h1 className="mt-3 font-display text-5xl tracking-wide text-bone-100 md:text-6xl">
        PAGE NOT FOUND
      </h1>
      <p className="mt-3 max-w-md text-sm text-bone-100/55">
        That route does not exist on {siteConfig.name}.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-gold-500 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-ink-900 transition-colors hover:bg-champagne-400"
      >
        Back Home
      </Link>
    </main>
  );
}

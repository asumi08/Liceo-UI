"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-ink-950 px-5 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-crimson-400">
        Error
      </p>
      <h1 className="mt-3 font-display text-5xl tracking-wide text-bone-100">
        SOMETHING WENT WRONG
      </h1>
      <p className="mt-3 max-w-md text-sm text-bone-100/55">
        An unexpected error interrupted this page. Try again, or return home.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-crimson-600 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-bone-100 transition-colors hover:bg-crimson-500"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-full border border-gold-500/40 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-gold-400 transition-colors hover:bg-gold-500/10"
        >
          Back Home
        </Link>
      </div>
    </main>
  );
}

"use client";

import { Archivo, Bebas_Neue } from "next/font/google";

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className={`${bebas.variable} ${archivo.variable} h-full`}>
      <body className="flex min-h-full flex-col items-center justify-center bg-[#190000] px-5 text-center text-[#fffdf8]">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#e03340]">
          Critical Error
        </p>
        <h1
          className="mt-3 text-5xl tracking-wide"
          style={{ fontFamily: "var(--font-bebas), sans-serif" }}
        >
          APP FAILURE
        </h1>
        <p
          className="mt-3 max-w-md text-sm text-[#fffdf8]/70"
          style={{ fontFamily: "var(--font-archivo), sans-serif" }}
        >
          {error.message || "The application hit a fatal rendering error."}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 rounded-full bg-[#ad0009] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#fffdf8]"
        >
          Reload
        </button>
      </body>
    </html>
  );
}

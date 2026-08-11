"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#events", label: "Events" },
  { href: "/shop", label: "Shop" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "border-b border-gold-500/15 bg-ink-950/85 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/Main Logo Colored.png"
            alt="Liceo Esports Cavite crest"
            width={40}
            height={32}
            className="h-9 w-auto"
            priority
          />
          <span className="font-display text-xl tracking-[0.18em] text-bone-100">
            LICEO <span className="text-gold-500">ESPORTS</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium uppercase tracking-[0.22em] text-bone-100/70 transition-colors hover:text-gold-400"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/portal"
            className="rounded-full bg-gold-500 px-5 py-2 text-[13px] font-bold uppercase tracking-[0.18em] text-ink-900 transition-colors hover:bg-champagne-400"
          >
            Member Portal
          </Link>
        </div>

        <Link
          href="/portal"
          className="rounded-full bg-gold-500 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-ink-900 md:hidden"
        >
          Portal
        </Link>
      </nav>
    </motion.header>
  );
}

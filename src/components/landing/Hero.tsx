"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } },
};

const riseIn: Variants = {
  hidden: { opacity: 0, y: 48 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax layers: backdrop drifts slower, giant word drifts faster
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.22]);
  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const crestY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-svh items-center overflow-hidden bg-ink-950"
    >
      {/* Parallax backdrop */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
        <Image
          src="/Main 2.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/40 to-ink-900" />
        <div className="absolute inset-0 bg-grain" />
      </motion.div>

      {/* Oversized outlined word drifting behind the content */}
      <motion.span
        aria-hidden
        style={{ y: wordY }}
        className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[26vw] leading-none text-outline-faint"
      >
        CAVITE
      </motion.span>

      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-5 pb-28 pt-32 md:grid-cols-[1.4fr_1fr] md:items-center md:px-8"
      >
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={riseIn}
            className="mb-5 flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.3em] text-gold-400"
          >
            <span className="h-px w-10 bg-gold-500" />
            Lyceum of the Philippines University - Cavite
          </motion.p>

          <h1 className="font-display leading-[0.9] tracking-wide">
            <motion.span
              variants={riseIn}
              className="block text-[17vw] text-bone-100 md:text-[7.5rem]"
            >
              LICEO
            </motion.span>
            <motion.span
              variants={riseIn}
              className="block text-[17vw] text-gold-500 md:text-[7.5rem]"
            >
              ESPORTS
            </motion.span>
          </h1>

          <motion.p
            variants={riseIn}
            className="mt-6 max-w-md text-base leading-relaxed text-bone-100/70 md:text-lg"
          >
            The varsity home of competitive gaming in Cavite. We field rosters,
            run LANs, and turn students into champions on stage and off it.
          </motion.p>

          <motion.div variants={riseIn} className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/portal"
              className="animate-pulse-gold rounded-full bg-crimson-600 px-8 py-3.5 text-sm font-bold uppercase tracking-[0.18em] text-bone-100 transition-colors hover:bg-crimson-500"
            >
              Join the Roster
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-gold-500/40 px-8 py-3.5 text-sm font-bold uppercase tracking-[0.18em] text-gold-400 transition-colors hover:border-gold-400 hover:bg-gold-500/10"
            >
              Shop Merch
            </Link>
          </motion.div>
        </motion.div>

        {/* Floating crest */}
        <motion.div
          style={{ y: crestY }}
          initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.6 }}
          className="relative mx-auto hidden w-72 md:block lg:w-96"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/Main Logo Colored.png"
              alt="Liceo Esports Cavite official crest"
              width={768}
              height={608}
              priority
              className="drop-shadow-[0_24px_60px_rgb(173_0_9/0.35)]"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        style={{ opacity: fade }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-12 w-7 items-start justify-center rounded-full border border-bone-100/25 p-2"
        >
          <span className="h-2.5 w-1 rounded-full bg-gold-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import type { Product } from "@/lib/types";

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const cell: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function peso(value: number) {
  return `₱${value.toLocaleString("en-PH")}`;
}

export default function BentoGrid({ items }: { items: Product[] }) {
  return (
    <motion.div
      variants={grid}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="grid auto-rows-[190px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4 md:gap-5"
    >
      {items.map((product) => (
        <motion.article
          key={product.id}
          variants={cell}
          className={`group relative overflow-hidden rounded-3xl border border-bone-100/8 bg-ink-800 ${product.span}`}
        >
          {product.image ? (
            <>
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/20 to-transparent" />
            </>
          ) : (
            <div className="absolute inset-0 bg-stripes-gold opacity-40" />
          )}

          {product.tag && (
            <span className="absolute left-4 top-4 rounded-full bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-900">
              {product.tag}
            </span>
          )}

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-400">
                {product.category}
              </p>
              <h3 className="mt-1 font-display text-xl leading-tight tracking-wider text-bone-100 md:text-2xl">
                {product.name}
              </h3>
            </div>
            <span className="shrink-0 rounded-full border border-gold-500/30 bg-ink-950/70 px-3.5 py-1.5 text-sm font-bold text-champagne-400 backdrop-blur-sm">
              {peso(product.price)}
            </span>
          </div>

          <button
            type="button"
            className="absolute inset-0 cursor-pointer"
            aria-label={`Add ${product.name} to cart`}
          />
        </motion.article>
      ))}
    </motion.div>
  );
}

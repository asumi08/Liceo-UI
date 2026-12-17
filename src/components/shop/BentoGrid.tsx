"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Product } from "@/lib/types";

function peso(value: number) {
  return `₱${value.toLocaleString("en-PH")}`;
}

export default function BentoGrid({ items }: { items: Product[] }) {
  const [category, setCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((item) => item.category)))],
    [items],
  );

  const visible = useMemo(
    () =>
      category === "All"
        ? items
        : items.filter((item) => item.category === category),
    [category, items],
  );

  return (
    <div className="space-y-8">
      <Tabs value={category} onValueChange={setCategory}>
        <TabsList className="flex-wrap">
          {categories.map((cat) => (
            <TabsTrigger key={cat} value={cat}>
              {cat}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((product) => (
          <Card
            key={product.id}
            className="group relative overflow-hidden bg-ink-950/75 transition-colors hover:border-gold-500/35"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink-800">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-ink-800">
                  <Image
                    src="/Main Logo B&W.png"
                    alt=""
                    width={64}
                    height={51}
                    className="h-10 w-auto opacity-20"
                  />
                </div>
              )}

              {product.tag && (
                <Badge className="absolute left-3 top-3">{product.tag}</Badge>
              )}
            </div>

            <div className="flex items-baseline justify-between gap-3 p-4">
              <h3 className="font-display text-xl tracking-wider text-bone-100">
                {product.name}
              </h3>
              <span className="shrink-0 text-sm font-semibold text-champagne-400">
                {peso(product.price)}
              </span>
            </div>

            <button
              type="button"
              className="absolute inset-0 cursor-pointer"
              aria-label={`Add ${product.name} to cart`}
            />
          </Card>
        ))}
      </div>
    </div>
  );
}

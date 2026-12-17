"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ShoppingBag, Tag } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Card, CardFooter } from "@/components/ui/card";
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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Tabs value={category} onValueChange={setCategory}>
          <TabsList className="flex-wrap">
            {categories.map((cat) => (
              <TabsTrigger key={cat} value={cat}>
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-bone-100/45">
          <ShoppingBag className="h-3.5 w-3.5 text-gold-500/80" weight="duotone" aria-hidden />
          {visible.length} {visible.length === 1 ? "Item" : "Items"}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((product) => (
          <Card
            key={product.id}
            className="group relative flex flex-col overflow-hidden bg-ink-950/75 transition-colors hover:border-gold-500/35"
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
                    width={72}
                    height={57}
                    className="h-12 w-auto opacity-20"
                  />
                </div>
              )}

              {product.tag && (
                <Badge className="absolute left-3.5 top-3.5">
                  {product.tag}
                </Badge>
              )}
            </div>

            <CardFooter className="mt-auto flex items-end justify-between gap-3 p-5">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-bone-100/45">
                  <Tag className="h-3 w-3 text-gold-500/70" weight="duotone" aria-hidden />
                  {product.category}
                </p>
                <h3 className="mt-1 font-display text-2xl leading-tight tracking-wider text-bone-100">
                  {product.name}
                </h3>
              </div>
              <span className="shrink-0 text-sm font-semibold text-champagne-400">
                {peso(product.price)}
              </span>
            </CardFooter>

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

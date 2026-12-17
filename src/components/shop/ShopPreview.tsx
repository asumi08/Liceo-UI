"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { products } from "@/lib/data";

function peso(value: number) {
  return `₱${value.toLocaleString("en-PH")}`;
}

export default function ShopPreview() {
  return (
    <section className="border-t border-bone-100/8 bg-ink-950 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Carousel opts={{ align: "start", loop: true }} className="w-full">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-400">
                Merch
              </p>
              <h2 className="mt-2 font-display text-4xl tracking-wide text-bone-100 md:text-5xl">
                SHOP
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <CarouselPrevious className="h-9 w-9" />
              <CarouselNext className="h-9 w-9" />
              <Button variant="outline" size="sm" className="ml-1" asChild>
                <Link href="/shop">
                  All
                  <ArrowUpRight className="h-3.5 w-3.5" weight="bold" aria-hidden />
                </Link>
              </Button>
            </div>
          </div>

          <CarouselContent>
            {products.map((product) => (
              <CarouselItem
                key={product.id}
                className="basis-[80%] sm:basis-1/2 lg:basis-1/3"
              >
                <Card className="group relative overflow-hidden bg-ink-900 transition-colors hover:border-gold-500/35">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink-800">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 33vw"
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
                      <Badge className="absolute left-3 top-3">
                        {product.tag}
                      </Badge>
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

                  <Link
                    href="/shop"
                    className="absolute inset-0"
                    aria-label={product.name}
                  />
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}

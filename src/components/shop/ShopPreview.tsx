"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShoppingBag, Tag } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardFooter } from "@/components/ui/card";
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
    <section className="border-t border-bone-100/8 bg-ink-950 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Carousel opts={{ align: "start", loop: true }} className="w-full">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-400">
                Official Merch
              </p>
              <h2 className="font-display text-4xl tracking-wide text-bone-100 md:text-5xl">
                WEAR THE <span className="text-gold-500">CREST</span>
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <CarouselPrevious />
              <CarouselNext />
              <Button variant="outline" size="default" className="ml-1" asChild>
                <Link href="/shop">
                  <ShoppingBag className="h-4 w-4" weight="duotone" aria-hidden />
                  Full Shop
                  <ArrowUpRight className="h-3.5 w-3.5" weight="bold" aria-hidden />
                </Link>
              </Button>
            </div>
          </div>

          <CarouselContent>
            {products.map((product) => (
              <CarouselItem
                key={product.id}
                className="basis-[82%] sm:basis-1/2 lg:basis-1/3"
              >
                <Card className="group relative flex h-full flex-col overflow-hidden bg-ink-900 transition-colors hover:border-gold-500/35">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink-800">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 82vw, (max-width: 1024px) 50vw, 33vw"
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

                  <Link
                    href="/shop"
                    className="absolute inset-0"
                    aria-label={`View ${product.name} in shop`}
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

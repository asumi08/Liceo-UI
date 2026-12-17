"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

const SLIDES = [
  {
    id: "varsity",
    title: "Varsity",
    image: "/Main 2.png",
    alt: "Liceo Esports Cavite varsity banner",
  },
  {
    id: "lans",
    title: "Campus LANs",
    image: "/480304376_505084812638380_8770975711524132360_n.jpg",
    alt: "On-campus LAN event at LPU Cavite",
  },
  {
    id: "community",
    title: "Community",
    image: "/566215730_701182783028581_2337247794977393009_n.jpg",
    alt: "Liceo Esports community gathering",
  },
  {
    id: "merch",
    title: "2026 Merch",
    image: "/2.png",
    alt: "2026 Official Pro Jersey",
  },
];

export default function Hero() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!api) return;
    const sync = () => setCurrent(api.selectedScrollSnap());
    sync();
    api.on("select", sync);
    api.on("reInit", sync);
    return () => {
      api.off("select", sync);
      api.off("reInit", sync);
    };
  }, [api]);

  useEffect(() => {
    if (!api || paused) return;
    const timer = window.setInterval(() => api.scrollNext(), 5500);
    return () => window.clearInterval(timer);
  }, [api, paused]);

  return (
    <section className="bg-ink-950 pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left column */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-400">
              LPU Cavite
            </p>

            <h1 className="mt-4 font-display text-7xl leading-[0.88] tracking-wide text-bone-100 sm:text-8xl">
              LICEO
              <span className="block text-gold-500">ESPORTS</span>
            </h1>

            <p className="mt-5 text-sm text-bone-100/55 sm:text-base">
              Collegiate esports. Built to win.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <Button variant="crimson" size="lg" asChild>
                <Link href="/portal">
                  Join
                  <ArrowRight className="h-4 w-4" weight="bold" aria-hidden />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/shop">Shop</Link>
              </Button>
            </div>
          </div>

          {/* Right carousel */}
          <div
            className="lg:col-span-7"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <Carousel setApi={setApi} opts={{ loop: true }} className="w-full">
              <div className="overflow-hidden rounded-2xl border border-bone-100/10 bg-ink-900">
                <CarouselContent className="-ml-0">
                  {SLIDES.map((slide, idx) => (
                    <CarouselItem key={slide.id} className="pl-0">
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <Image
                          src={slide.image}
                          alt={slide.alt}
                          fill
                          priority={idx === 0}
                          sizes="(max-width: 1024px) 100vw, 660px"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-transparent to-transparent" />
                        <p className="absolute bottom-5 left-6 font-display text-3xl tracking-wider text-bone-100">
                          {slide.title}
                        </p>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5" role="tablist">
                  {SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === current}
                      aria-label={slide.title}
                      onClick={() => api?.scrollTo(idx)}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === current
                          ? "w-7 bg-gold-500"
                          : "w-2 bg-bone-100/20 hover:bg-bone-100/40"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <CarouselPrevious className="h-9 w-9" />
                  <CarouselNext className="h-9 w-9" />
                </div>
              </div>
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
}

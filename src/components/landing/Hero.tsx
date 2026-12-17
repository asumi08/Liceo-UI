"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Broadcast,
  GameController,
  Sparkle,
  Storefront,
  Trophy,
} from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Separator } from "@/components/ui/separator";

interface HeroSlide {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
  cta: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: "varsity",
    label: "Varsity Program",
    title: "Built for the Stage",
    description:
      "Structured tryouts, coached scrims, and collegiate rosters competing across Valorant, Mobile Legends, and League of Legends.",
    image: "/Main 2.png",
    alt: "Liceo Esports Cavite varsity showcase banner",
    href: "/portal",
    cta: "Join the Roster",
  },
  {
    id: "lans",
    label: "On-Campus LANs",
    title: "Live at LPU Cavite",
    description:
      "Gymnasium takeovers, stage brackets, and student-run broadcasts bringing collegiate esports to campus.",
    image: "/480304376_505084812638380_8770975711524132360_n.jpg",
    alt: "Liceo Esports Cavite members at an on-campus LAN event",
    href: "/#events",
    cta: "View Events",
  },
  {
    id: "community",
    label: "The Community",
    title: "Every Semester Stronger",
    description:
      "Watch parties, rookie bootcamps, and a welcoming home for players, casters, and organizers.",
    image: "/566215730_701182783028581_2337247794977393009_n.jpg",
    alt: "Liceo Esports Cavite community gathered for a viewing party",
    href: "/#about",
    cta: "Explore Program",
  },
  {
    id: "merch",
    label: "2026 Collection",
    title: "Wear the Crest",
    description:
      "Official pro jerseys, varsity hoodies, and desk gear. Every drop directly funds our student rosters.",
    image: "/2.png",
    alt: "2026 Official Liceo Esports Pro Jersey",
    href: "/shop",
    cta: "Browse Merch",
  },
];

const QUICK_PILLARS = [
  { icon: GameController, label: "3 Varsity Titles" },
  { icon: Broadcast, label: "Live Campus LANs" },
  { icon: Trophy, label: "Open Tryouts" },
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
    const timer = window.setInterval(() => {
      api.scrollNext();
    }, 6000);
    return () => window.clearInterval(timer);
  }, [api, paused]);

  const activeSlide = SLIDES[current] ?? SLIDES[0];

  return (
    <section className="relative overflow-hidden bg-ink-950 pb-16 pt-28 md:pb-24 md:pt-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[520px] rounded-full bg-crimson-700/15 blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[420px] rounded-full bg-gold-500/8 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left editorial column */}
          <div className="flex flex-col lg:col-span-5">
            <Badge variant="gold" className="w-fit">
              <Sparkle className="h-3 w-3" weight="fill" aria-hidden />
              LPU Cavite · Season 2026
            </Badge>

            <h1 className="mt-5 font-display text-6xl leading-[0.9] tracking-wide text-bone-100 sm:text-7xl xl:text-[5.25rem]">
              LICEO
              <span className="block text-gold-500">ESPORTS</span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-bone-100/65 sm:text-base">
              The varsity home of competitive gaming in Cavite. Structured
              rosters, student-run LANs, and a culture built on discipline.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button variant="crimson" size="lg" asChild>
                <Link href="/portal">
                  Join the Roster
                  <ArrowRight className="h-4 w-4" weight="bold" aria-hidden />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/shop">
                  <Storefront className="h-4 w-4" weight="duotone" aria-hidden />
                  Shop Merch
                </Link>
              </Button>
            </div>

            <Separator className="my-8" />

            <div className="grid grid-cols-3 gap-3">
              {QUICK_PILLARS.map(({ icon: Icon, label }) => (
                <div key={label} className="space-y-1.5">
                  <Icon
                    className="h-4 w-4 text-gold-500"
                    weight="duotone"
                    aria-hidden
                  />
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bone-100/60">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right showcase carousel column */}
          <div
            className="lg:col-span-7"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <Carousel
              setApi={setApi}
              opts={{ loop: true, align: "start" }}
              className="w-full"
            >
              <div className="overflow-hidden rounded-2xl border border-bone-100/10 bg-ink-900">
                <CarouselContent className="-ml-0">
                  {SLIDES.map((slide, idx) => (
                    <CarouselItem key={slide.id} className="pl-0">
                      <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/11]">
                        <Image
                          src={slide.image}
                          alt={slide.alt}
                          fill
                          priority={idx === 0}
                          sizes="(max-width: 1024px) 100vw, 660px"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/35 to-ink-950/10" />

                        <div className="absolute left-4 top-4 flex items-center gap-2">
                          <Badge variant="outline" className="backdrop-blur-md">
                            {slide.label}
                          </Badge>
                        </div>

                        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                          <h2 className="font-display text-3xl tracking-wide text-bone-100 sm:text-4xl">
                            {slide.title}
                          </h2>
                          <p className="mt-1.5 max-w-lg text-xs leading-relaxed text-bone-100/70 sm:text-sm">
                            {slide.description}
                          </p>
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </div>

              {/* Minimalist carousel control bar */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs tracking-[0.18em] text-bone-100/50">
                    0{current + 1} / 0{SLIDES.length}
                  </span>

                  <div className="flex items-center gap-1.5" role="tablist">
                    {SLIDES.map((slide, idx) => {
                      const isActive = idx === current;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`Go to ${slide.label}`}
                          onClick={() => api?.scrollTo(idx)}
                          className={`h-1.5 rounded-full transition-all ${
                            isActive
                              ? "w-7 bg-gold-500"
                              : "w-2 bg-bone-100/20 hover:bg-bone-100/40"
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="secondary" size="sm" asChild>
                    <Link href={activeSlide.href}>
                      {activeSlide.cta}
                      <ArrowUpRight className="h-3.5 w-3.5" weight="bold" aria-hidden />
                    </Link>
                  </Button>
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

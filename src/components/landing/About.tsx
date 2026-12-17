"use client";

import Image from "next/image";
import { Crosshair, Crown, Sword } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { events, stats } from "@/lib/data";

const divisions = [
  {
    id: "valorant",
    name: "Valorant",
    icon: Crosshair,
    meta: "5v5 FPS · 3x Weekly Scrims",
    line: "Coached rosters, VOD reviews, and collegiate qualifiers.",
  },
  {
    id: "mlbb",
    name: "MLBB",
    icon: Sword,
    meta: "5v5 Mobile MOBA · Weekly Bootcamps",
    line: "Draft discipline and campus-wide rookie development.",
  },
  {
    id: "lol",
    name: "League",
    icon: Crown,
    meta: "5v5 PC MOBA · Weekly Review",
    line: "Varsity five-stacks competing for Founders Cup titles.",
  },
];

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-PH", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso));
}

export default function About() {
  return (
    <section id="about" className="bg-ink-900">
      {/* Divisions */}
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-400">
              Divisions
            </p>
            <h2 className="mt-2 font-display text-5xl tracking-wide text-bone-100">
              VARSITY <span className="text-gold-500">ROSTERS</span>
            </h2>
          </div>

          <Tabs defaultValue="valorant" className="w-full md:w-auto">
            <TabsList>
              {divisions.map(({ id, name, icon: Icon }) => (
                <TabsTrigger key={id} value={id}>
                  <Icon className="h-3.5 w-3.5" weight="bold" aria-hidden />
                  {name}
                </TabsTrigger>
              ))}
            </TabsList>

            {divisions.map((div) => (
              <TabsContent key={div.id} value={div.id} className="mt-4 md:w-[440px]">
                <Card className="bg-ink-950/70 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                    {div.meta}
                  </p>
                  <p className="mt-2 text-sm text-bone-100/70">{div.line}</p>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>

      {/* Stats */}
      <div className="border-y border-bone-100/8 bg-wine-900/20">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-bone-100/8 md:grid-cols-4 md:divide-y-0">
          {stats.map((stat) => (
            <div key={stat.label} className="px-6 py-8 text-center">
              <p className="font-display text-5xl tracking-wide text-gold-500">
                {stat.value}
                {stat.suffix}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-bone-100/45">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Events Carousel */}
      <div id="events" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <Carousel opts={{ align: "start" }} className="w-full">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-400">
                Schedule
              </p>
              <h2 className="mt-2 font-display text-4xl tracking-wide text-bone-100 md:text-5xl">
                EVENTS
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <CarouselPrevious className="h-9 w-9" />
              <CarouselNext className="h-9 w-9" />
            </div>
          </div>

          <CarouselContent>
            {events.map((event) => (
              <CarouselItem
                key={event.id}
                className="sm:basis-1/2 lg:basis-1/3"
              >
                <Card className="group overflow-hidden bg-ink-950/70 transition-colors hover:border-gold-500/35">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-800">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <Badge
                      variant={
                        event.status === "upcoming" ? "crimson" : "outline"
                      }
                      className="absolute left-3 top-3 backdrop-blur-sm"
                    >
                      {event.status}
                    </Badge>
                  </div>

                  <div className="p-5">
                    <h3 className="font-display text-2xl tracking-wider text-bone-100">
                      {event.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-bone-100/50">
                      {formatDate(event.date)} · {event.venue}
                    </p>
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}

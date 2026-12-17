"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Broadcast,
  CalendarBlank,
  CheckCircle,
  Crosshair,
  Crown,
  GameController,
  MapPin,
  Sword,
  Trophy,
  UsersThree,
} from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { events, stats } from "@/lib/data";

const divisions = [
  {
    id: "valorant",
    name: "Valorant",
    shortName: "Valorant",
    icon: Crosshair,
    format: "5v5 Tactical FPS",
    cadence: "3x Weekly Coached Scrims",
    summary:
      "Disciplined playbook execution, VOD reviews, and collegiate bracket preparation led by student IGLs and coaches.",
    highlights: [
      "Structured semester tryouts & academy track",
      "Map-pool strategy & match-day prep",
      "On-campus Intramurals & collegiate qualifiers",
    ],
  },
  {
    id: "mlbb",
    name: "Mobile Legends",
    shortName: "MLBB",
    icon: Sword,
    format: "5v5 Mobile MOBA",
    cadence: "Weekly Scrims & Bootcamps",
    summary:
      "Draft discipline, macro rotations, and rookie bootcamps designed to build cohesive five-stacks from campus talent.",
    highlights: [
      "Rookie Bootcamp onboarding every term",
      "Draft review & role specialization",
      "Campus LANs & inter-school invitationals",
    ],
  },
  {
    id: "lol",
    name: "League of Legends",
    shortName: "League",
    icon: Crown,
    format: "5v5 PC MOBA",
    cadence: "Weekly Scrims & Review",
    summary:
      "Long-term roster synergy, objective control, and stage composure for flagship collegiate tournaments like the Founders Cup.",
    highlights: [
      "Structured five-man comms & macro review",
      "Founders Cup LAN main-stage contention",
      "Mentorship from senior varsity captains",
    ],
  },
];

const pillars = [
  {
    icon: Trophy,
    title: "Varsity Standards",
    description:
      "Structured tryouts, attendance tracking, and coached scrims built around student-athlete schedules.",
  },
  {
    icon: Broadcast,
    title: "Campus Production",
    description:
      "Live student-run broadcasts, observer setups, and gymnasium LANs right inside LPU Cavite.",
  },
  {
    icon: UsersThree,
    title: "Open Community",
    description:
      "Watch parties, rookie bootcamps, and volunteer roles for casters, designers, and organizers.",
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
      {/* Program & Divisions */}
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-400">
              The Program
            </p>
            <h2 className="font-display text-5xl leading-[0.95] tracking-wide text-bone-100 md:text-6xl">
              MORE THAN A CLUB.{" "}
              <span className="text-gold-500">A VARSITY SYSTEM.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-bone-100/65 sm:text-base">
              Liceo Esports Cavite pairs collegiate competition with student-led
              production—giving players a clear path from casual play to the
              main stage.
            </p>

            <div className="mt-7 flex items-center gap-4 rounded-2xl border border-bone-100/10 bg-ink-950/70 p-4">
              <Image
                src="/Main Logo Colored Outline.png"
                alt="Liceo Esports Cavite crest"
                width={44}
                height={35}
                className="h-9 w-auto shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bone-100">
                  Built to Win
                </p>
                <p className="truncate text-xs text-bone-100/50">
                  Official Collegiate Org · LPU Cavite
                </p>
              </div>
              <Button variant="ghost" size="sm" className="ml-auto shrink-0" asChild>
                <Link href="/portal">
                  Apply
                  <ArrowUpRight className="h-3.5 w-3.5" weight="bold" aria-hidden />
                </Link>
              </Button>
            </div>
          </div>

          {/* Interactive shadcn Tabs for Varsity Divisions */}
          <div className="lg:col-span-7">
            <Tabs defaultValue="valorant" className="w-full">
              <TabsList className="w-full justify-start overflow-x-auto no-scrollbar sm:w-fit">
                {divisions.map(({ id, shortName, icon: Icon }) => (
                  <TabsTrigger key={id} value={id}>
                    <Icon className="h-3.5 w-3.5" weight="bold" aria-hidden />
                    {shortName}
                  </TabsTrigger>
                ))}
              </TabsList>

              {divisions.map((division) => {
                const Icon = division.icon;
                return (
                  <TabsContent key={division.id} value={division.id}>
                    <Card className="bg-ink-950/75">
                      <CardHeader className="pb-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge variant="gold">
                            <Icon className="h-3 w-3" weight="bold" aria-hidden />
                            {division.format}
                          </Badge>
                          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-bone-100/45">
                            {division.cadence}
                          </span>
                        </div>
                        <CardTitle className="pt-2 text-3xl">
                          {division.name} Division
                        </CardTitle>
                        <CardDescription>{division.summary}</CardDescription>
                      </CardHeader>

                      <CardContent className="space-y-3">
                        <Separator />
                        <ul className="space-y-2.5 pt-2">
                          {division.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-bone-100/75"
                            >
                              <CheckCircle
                                className="mt-0.5 h-4 w-4 shrink-0 text-gold-500"
                                weight="duotone"
                                aria-hidden
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </TabsContent>
                );
              })}
            </Tabs>
          </div>
        </div>

        {/* 3 Minimalist Pillar Cards */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, description }) => (
            <Card
              key={title}
              className="bg-ink-950/50 transition-colors hover:border-gold-500/30"
            >
              <CardHeader className="space-y-2.5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-gold-500/25 bg-gold-500/10 text-gold-400">
                  <Icon className="h-4 w-4" weight="duotone" aria-hidden />
                </div>
                <CardTitle className="text-xl">{title}</CardTitle>
                <CardDescription className="text-xs leading-relaxed sm:text-sm">
                  {description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>

      {/* Hairline Stats Strip */}
      <div className="border-y border-bone-100/8 bg-wine-900/25">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-bone-100/8 md:grid-cols-4 md:divide-y-0">
          {stats.map((stat) => (
            <div key={stat.label} className="px-6 py-9 text-center">
              <p className="font-display text-5xl tracking-wide text-gold-500 md:text-6xl">
                {stat.value}
                {stat.suffix}
              </p>
              <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-bone-100/50">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Campus Events Carousel */}
      <div
        id="events"
        className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28"
      >
        <Carousel opts={{ align: "start" }} className="w-full">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-400">
                Schedule &amp; Recaps
              </p>
              <h2 className="font-display text-4xl tracking-wide text-bone-100 md:text-5xl">
                CAMPUS <span className="text-crimson-500">EVENTS</span>
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <CarouselPrevious />
              <CarouselNext />
            </div>
          </div>

          <CarouselContent>
            {events.map((event) => (
              <CarouselItem
                key={event.id}
                className="sm:basis-1/2 lg:basis-1/3"
              >
                <Card className="group h-full overflow-hidden bg-ink-950/70 transition-colors hover:border-gold-500/35">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-800">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
                    <Badge
                      variant={
                        event.status === "upcoming" ? "crimson" : "outline"
                      }
                      className="absolute left-3.5 top-3.5 backdrop-blur-sm"
                    >
                      {event.status}
                    </Badge>
                  </div>

                  <CardHeader className="pb-4">
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                      <GameController
                        className="h-3.5 w-3.5"
                        weight="duotone"
                        aria-hidden
                      />
                      {event.game}
                    </p>
                    <CardTitle className="pt-1 text-2xl">
                      {event.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-2 text-xs text-bone-100/55">
                    <Separator className="mb-3" />
                    <p className="flex items-center gap-2">
                      <CalendarBlank
                        className="h-3.5 w-3.5 text-gold-500/80"
                        weight="duotone"
                        aria-hidden
                      />
                      {formatDate(event.date)}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin
                        className="h-3.5 w-3.5 text-gold-500/80"
                        weight="duotone"
                        aria-hidden
                      />
                      {event.venue}
                    </p>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}

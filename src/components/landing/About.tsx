"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { stats } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function About() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Pinned manifesto: each line wipes in as the user scrolls
      const lines = gsap.utils.toArray<HTMLElement>(".manifesto-line");
      gsap.set(lines, { clipPath: "inset(0 100% 0 0)", y: 24 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".manifesto-pin",
            start: "top top",
            end: "+=180%",
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
          },
        })
        .to(lines, {
          clipPath: "inset(0 0% 0 0)",
          y: 0,
          stagger: 0.35,
          ease: "power3.out",
        })
        .fromTo(
          ".manifesto-crest",
          { rotate: -8, scale: 0.85, opacity: 0.25 },
          { rotate: 0, scale: 1, opacity: 1, ease: "power2.out" },
          0,
        );

      // Stat counters fire once when the strip enters the viewport
      gsap.utils.toArray<HTMLElement>(".stat-value").forEach((el) => {
        const target = Number(el.dataset.value ?? 0);
        const counter = { n: 0 };
        gsap.to(counter, {
          n: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.n)}${el.dataset.suffix ?? ""}`;
          },
        });
      });

      // Photos drift at different speeds for a layered parallax feel
      gsap.utils.toArray<HTMLElement>(".about-photo").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: i % 2 === 0 ? 70 : -40 },
          {
            y: i % 2 === 0 ? -50 : 40,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    },
    { scope: section },
  );

  return (
    <section id="about" ref={section} className="relative bg-ink-900">
      {/* Pinned manifesto */}
      <div className="manifesto-pin relative flex min-h-svh items-center overflow-hidden">
        <div className="absolute inset-0 bg-stripes-gold opacity-40" />
        <div className="absolute inset-0 bg-grain" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 md:grid-cols-[1.5fr_1fr] md:px-8">
          <div>
            <p className="mb-6 text-[13px] font-semibold uppercase tracking-[0.3em] text-gold-400">
              The Org
            </p>
            <h2 className="font-display text-5xl leading-[1.02] tracking-wide text-bone-100 md:text-7xl">
              <span className="manifesto-line block">
                MORE THAN <span className="text-crimson-500">A CLUB.</span>
              </span>
              <span className="manifesto-line block">
                A VARSITY <span className="text-gold-500">PROGRAM.</span>
              </span>
              <span className="manifesto-line block text-outline-gold">
                BUILT TO WIN.
              </span>
            </h2>
            <p className="manifesto-line mt-8 max-w-lg text-base leading-relaxed text-bone-100/65">
              Liceo Esports Cavite fields competitive rosters across Valorant,
              Mobile Legends, and League of Legends, backed by structured
              tryouts, coached scrims, and a community that shows up to every
              LAN.
            </p>
          </div>

          <div className="manifesto-crest mx-auto w-56 md:w-80">
            <Image
              src="/Main Logo Colored Outline.png"
              alt="Outlined Liceo Esports crest"
              width={640}
              height={506}
              className="drop-shadow-[0_0_50px_rgb(217_158_50/0.2)]"
            />
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="relative border-y border-gold-500/15 bg-wine-900/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-gold-500/10 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="px-6 py-10 text-center">
              <p
                className="stat-value font-display text-5xl tracking-wide text-gold-500 md:text-6xl"
                data-value={stat.value}
                data-suffix={stat.suffix}
              >
                0
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-bone-100/50">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Photo band */}
      <div id="events" className="mx-auto grid max-w-7xl gap-6 px-5 py-24 md:grid-cols-2 md:px-8">
        <figure className="about-photo relative overflow-hidden rounded-3xl border border-gold-500/10">
          <Image
            src="/480304376_505084812638380_8770975711524132360_n.jpg"
            alt="Liceo Esports Cavite members at an on-campus event"
            width={1638}
            height={2048}
            className="aspect-[4/5] w-full object-cover"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 to-transparent p-6">
            <p className="font-display text-2xl tracking-wider text-bone-100">
              ON-CAMPUS LANs
            </p>
            <p className="text-sm text-bone-100/60">
              Gymnasium takeovers, broadcast live.
            </p>
          </figcaption>
        </figure>

        <figure className="about-photo relative overflow-hidden rounded-3xl border border-gold-500/10 md:mt-16">
          <Image
            src="/566215730_701182783028581_2337247794977393009_n.jpg"
            alt="The community gathered for a tournament viewing party"
            width={2048}
            height={1366}
            className="aspect-[4/5] w-full object-cover md:aspect-[3/3.4]"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 to-transparent p-6">
            <p className="font-display text-2xl tracking-wider text-bone-100">
              THE COMMUNITY
            </p>
            <p className="text-sm text-bone-100/60">
              Building the roster. More coming every semester.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarBlank,
  Info,
  List,
  ShieldCheck,
  Storefront,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { href: "/#about", label: "Program", icon: Info },
  { href: "/#events", label: "Events", icon: CalendarBlank },
  { href: "/shop", label: "Shop", icon: Storefront },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 md:px-6">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-bone-100/10 bg-ink-950/80 px-4 shadow-[0_8px_32px_rgb(0_0_0/0.45)] backdrop-blur-xl md:px-5"
      >
        <Link href="/" className="group flex items-center gap-2.5">
          <Image
            src="/Main Logo Colored.png"
            alt="Liceo Esports Cavite crest"
            width={34}
            height={27}
            className="h-7 w-auto transition-transform duration-300 group-hover:scale-105"
            priority
          />
          <span className="font-display text-lg tracking-[0.2em] text-bone-100">
            LICEO <span className="text-gold-500">ESPORTS</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Button key={link.href} variant="ghost" size="sm" asChild>
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button size="sm" asChild>
            <Link href="/portal">
              <ShieldCheck className="h-3.5 w-3.5" weight="bold" aria-hidden />
              Member Portal
              <ArrowUpRight className="h-3.5 w-3.5" weight="bold" aria-hidden />
            </Link>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="h-9 w-9 md:hidden"
              aria-label="Open navigation menu"
            >
              <List className="h-4 w-4" weight="bold" />
            </Button>
          </SheetTrigger>

          <SheetContent>
            <SheetHeader>
              <SheetTitle>
                LICEO <span className="text-gold-500">ESPORTS</span>
              </SheetTitle>
              <SheetDescription>
                LPU Cavite Official Collegiate Esports
              </SheetDescription>
            </SheetHeader>

            <Separator className="my-5" />

            <div className="flex flex-col gap-2">
              {navLinks.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-bone-100/75 transition-colors hover:bg-bone-100/5 hover:text-gold-400"
                >
                  <Icon className="h-4 w-4 text-gold-500/80" weight="duotone" />
                  {label}
                </Link>
              ))}
            </div>

            <div className="mt-auto pt-6">
              <Button className="w-full" asChild>
                <Link href="/portal" onClick={() => setOpen(false)}>
                  <ShieldCheck className="h-4 w-4" weight="bold" aria-hidden />
                  Member Portal
                  <ArrowUpRight className="h-4 w-4" weight="bold" aria-hidden />
                </Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}

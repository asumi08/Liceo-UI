"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  UserRound,
  ScanLine,
  Shield,
  LogOut,
  ArrowLeft,
  type LucideIcon,
} from "lucide-react";
import { useMemberStore } from "@/lib/store";
import {
  hasPermission,
  ROLE_LABELS,
  type Permission,
} from "@/lib/security/rbac";
import LoginForm from "./LoginForm";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  permission: Permission;
}

const nav: NavItem[] = [
  {
    href: "/portal",
    label: "Dashboard",
    icon: LayoutDashboard,
    permission: "portal:dashboard:view",
  },
  {
    href: "/portal/profile",
    label: "Profile",
    icon: UserRound,
    permission: "portal:profile:view",
  },
  {
    href: "/portal/card",
    label: "Member Card",
    icon: ScanLine,
    permission: "portal:card:view",
  },
  {
    href: "/portal/admin",
    label: "Admin",
    icon: Shield,
    permission: "admin:cms:access",
  },
];

function useStoreHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => useMemberStore.persist.onFinishHydration(onStoreChange),
    () => useMemberStore.persist.hasHydrated(),
    () => false,
  );
}

export default function PortalShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { isAuthenticated, member, logout } = useMemberStore();
  const hydrated = useStoreHydrated();

  if (!hydrated) {
    return (
      <div className="min-h-svh bg-ink-950" aria-busy="true" aria-live="polite" />
    );
  }

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  const visibleNav = nav.filter((item) =>
    hasPermission(member.role, item.permission),
  );

  const isAdmin = pathname.startsWith("/portal/admin");

  return (
    <div className="flex min-h-svh bg-ink-950">
      <aside className="fixed inset-y-0 left-0 z-40 flex w-16 flex-col border-r border-bone-100/8 bg-ink-900 md:w-60">
        <Link
          href="/"
          className="flex h-16 items-center justify-center gap-3 border-b border-bone-100/8 md:justify-start md:px-5"
        >
          <Image
            src="/Main Logo Colored.png"
            alt="Liceo Esports Cavite crest"
            width={40}
            height={32}
            className="h-9 w-auto"
          />
          <span className="hidden font-display text-lg tracking-[0.15em] text-bone-100 md:block">
            LEC <span className="text-gold-500">PORTAL</span>
          </span>
        </Link>

        <nav className="flex flex-1 flex-col gap-1 p-2 md:p-3" aria-label="Portal">
          {visibleNav.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/portal"
                ? pathname === "/portal"
                : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-crimson-600/20 text-gold-400"
                    : "text-bone-100/55 hover:bg-bone-100/5 hover:text-bone-100"
                }`}
              >
                <Icon size={18} strokeWidth={2.2} className="shrink-0" />
                <span className="hidden md:block">{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-bone-100/8 p-2 md:p-3">
          <div className="mb-2 hidden items-center gap-3 rounded-xl px-3 py-2 md:flex">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-sm text-ink-900"
              style={{ backgroundColor: member.accentColor }}
            >
              {member.displayName.slice(0, 1)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-bone-100">
                {member.displayName}
              </p>
              <p className="truncate text-xs text-gold-400/80">
                {ROLE_LABELS[member.role]}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center justify-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-bone-100/55 transition-colors hover:bg-crimson-600/15 hover:text-crimson-400 md:justify-start"
          >
            <LogOut size={18} strokeWidth={2.2} />
            <span className="hidden md:block">Sign Out</span>
          </button>
          <Link
            href="/"
            className="mt-1 flex w-full items-center justify-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-bone-100/35 transition-colors hover:text-bone-100 md:justify-start"
          >
            <ArrowLeft size={18} strokeWidth={2.2} />
            <span className="hidden md:block">Back to Site</span>
          </Link>
        </div>
      </aside>

      <main className="ml-16 flex-1 md:ml-60">
        <div
          className={`mx-auto px-5 py-10 md:px-10 ${isAdmin ? "max-w-7xl" : "max-w-5xl"}`}
        >
          {children}
        </div>
      </main>
    </div>
  );
}

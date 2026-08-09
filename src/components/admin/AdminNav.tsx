"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/portal/admin", label: "Dashboard", exact: true },
  { href: "/portal/admin/users", label: "Users" },
  { href: "/portal/admin/events", label: "Events" },
  { href: "/portal/admin/achievements", label: "Achievements" },
  { href: "/portal/admin/categories", label: "Categories" },
  { href: "/portal/admin/products", label: "Products" },
  { href: "/portal/admin/orders", label: "Orders" },
  { href: "/portal/admin/attendance", label: "Attendance" },
  { href: "/portal/admin/logs", label: "Audit Logs" },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav
      className="mb-8 flex flex-wrap gap-2 border-b border-bone-100/10 pb-4"
      aria-label="Admin sections"
    >
      {links.map(({ href, label, exact }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
              active
                ? "bg-crimson-600/25 text-gold-400"
                : "text-bone-100/50 hover:bg-bone-100/5 hover:text-bone-100"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

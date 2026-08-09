"use client";

import Link from "next/link";
import { getAdminStats } from "@/lib/api/admin";
import { AdminQueryStatus, useAdminQuery } from "@/components/admin/useAdminQuery";

const sections = [
  { href: "/portal/admin/users", label: "Users", key: "users" as const },
  { href: "/portal/admin/events", label: "Events", key: "events" as const },
  {
    href: "/portal/admin/attendance",
    label: "Attendance",
    key: "attendance_records" as const,
  },
  {
    href: "/portal/admin/achievements",
    label: "Achievements",
    key: "achievements" as const,
  },
  { href: "/portal/admin/products", label: "Products", key: "products" as const },
  { href: "/portal/admin/orders", label: "Orders", key: "orders" as const },
  { href: "/portal/admin/logs", label: "Audit Logs", key: "audit_logs" as const },
];

export default function AdminDashboardClient() {
  const { data, loading, error, reload } = useAdminQuery(getAdminStats, "stats");

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-500">
          Restricted
        </p>
        <h1 className="mt-1 font-display text-5xl tracking-wide text-bone-100">
          ADMIN <span className="text-gold-500">CMS</span>
        </h1>
        <p className="mt-2 text-sm text-bone-100/50">
          Manage members, events, shop inventory, and audit history.
        </p>
      </header>

      <AdminQueryStatus loading={loading} error={error} onRetry={() => void reload()} />

      {data ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total Users" value={data.users} sub={`${data.active_users} active`} />
            <StatCard label="Pending Orders" value={data.pending_orders} sub={`${data.orders} total`} />
            <StatCard label="Events" value={data.events} sub={`${data.attendance_records} attendance`} />
            <StatCard label="Products" value={data.products} sub={`${data.achievements} achievements`} />
          </div>

          <section>
            <h2 className="mb-4 font-display text-2xl tracking-wider text-bone-100">
              SECTIONS
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sections.map((section) => (
                <Link
                  key={section.href}
                  href={section.href}
                  className="rounded-2xl border border-bone-100/10 bg-ink-800 px-5 py-4 transition-colors hover:border-gold-500/25 hover:bg-ink-800/80"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-500">
                    {section.label}
                  </p>
                  <p className="mt-2 font-display text-3xl text-bone-100">
                    {data[section.key]}
                  </p>
                </Link>
              ))}
              <Link
                href="/portal/admin/categories"
                className="rounded-2xl border border-bone-100/10 bg-ink-800 px-5 py-4 transition-colors hover:border-gold-500/25 hover:bg-ink-800/80"
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-500">
                  Categories
                </p>
                <p className="mt-2 text-sm text-bone-100/55">Shop taxonomy</p>
              </Link>
            </div>
          </section>
        </>
      ) : null}
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: number;
  sub: string;
}) {
  return (
    <div className="rounded-2xl border border-bone-100/10 bg-ink-800 px-5 py-4">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-bone-100/45">
        {label}
      </p>
      <p className="mt-2 font-display text-4xl text-bone-100">{value}</p>
      <p className="mt-1 text-xs text-bone-100/40">{sub}</p>
    </div>
  );
}

"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import {
  hasPermission,
  type Permission,
} from "@/lib/security/rbac";
import { useMemberStore } from "@/lib/store";

function Denied({ permission }: { permission: Permission }) {
  return (
    <div className="rounded-3xl border border-crimson-600/30 bg-ink-800 px-6 py-12 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-crimson-400">
        Access Denied
      </p>
      <h1 className="mt-3 font-display text-4xl tracking-wide text-bone-100">
        INSUFFICIENT PERMISSIONS
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-bone-100/55">
        Your account cannot open this view (
        <span className="font-mono text-bone-100/70">{permission}</span>
        ). Contact an officer if you believe this is a mistake.
      </p>
      <Link
        href="/portal"
        className="mt-8 inline-block rounded-full bg-gold-500 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-ink-900 transition-colors hover:bg-champagne-400"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}

export default function RequirePermission({
  permission,
  children,
  fallback,
}: {
  permission: Permission;
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const role = useMemberStore((s) => s.member.role);
  if (!hasPermission(role, permission)) {
    return <>{fallback ?? <Denied permission={permission} />}</>;
  }
  return <>{children}</>;
}

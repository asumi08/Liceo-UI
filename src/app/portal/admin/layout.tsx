"use client";

import type { ReactNode } from "react";
import RequirePermission from "@/components/auth/RequirePermission";
import AdminNav from "@/components/admin/AdminNav";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <RequirePermission permission="admin:cms:access">
      <AdminNav />
      {children}
    </RequirePermission>
  );
}

import type { Metadata } from "next";
import LogsAdminClient from "./LogsAdminClient";

export const metadata: Metadata = {
  title: "Admin Audit Logs",
  robots: { index: false, follow: false },
};

export default function AdminLogsPage() {
  return <LogsAdminClient />;
}

import type { Metadata } from "next";
import EventsAdminClient from "./EventsAdminClient";

export const metadata: Metadata = {
  title: "Admin Events",
  robots: { index: false, follow: false },
};

export default function AdminEventsPage() {
  return <EventsAdminClient />;
}

import type { Metadata } from "next";
import AchievementsAdminClient from "./AchievementsAdminClient";

export const metadata: Metadata = {
  title: "Admin Achievements",
  robots: { index: false, follow: false },
};

export default function AdminAchievementsPage() {
  return <AchievementsAdminClient />;
}

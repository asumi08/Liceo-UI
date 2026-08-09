import type { Metadata } from "next";
import ProfileEditor from "@/components/portal/ProfileEditor";

export const metadata: Metadata = {
  title: "Profile Settings",
};

export default function ProfilePage() {
  return <ProfileEditor />;
}

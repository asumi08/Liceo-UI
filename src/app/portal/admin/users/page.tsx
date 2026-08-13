import type { Metadata } from "next";
import UsersAdminClient from "./UsersAdminClient";

export const metadata: Metadata = {
  title: "Admin Users",
  robots: { index: false, follow: false },
};

export default function AdminUsersPage() {
  return <UsersAdminClient />;
}

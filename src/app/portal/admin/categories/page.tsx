import type { Metadata } from "next";
import CategoriesAdminClient from "./CategoriesAdminClient";

export const metadata: Metadata = {
  title: "Admin Categories",
  robots: { index: false, follow: false },
};

export default function AdminCategoriesPage() {
  return <CategoriesAdminClient />;
}

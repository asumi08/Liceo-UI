import type { Metadata } from "next";
import OrdersAdminClient from "./OrdersAdminClient";

export const metadata: Metadata = {
  title: "Admin Orders",
  robots: { index: false, follow: false },
};

export default function AdminOrdersPage() {
  return <OrdersAdminClient />;
}

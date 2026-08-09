import type { Metadata } from "next";
import ProductsAdminClient from "./ProductsAdminClient";

export const metadata: Metadata = {
  title: "Admin Products",
  robots: { index: false, follow: false },
};

export default function AdminProductsPage() {
  return <ProductsAdminClient />;
}

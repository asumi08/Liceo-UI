import type { Metadata } from "next";
import MemberCard from "@/components/portal/MemberCard";

export const metadata: Metadata = {
  title: "Member Card",
};

export default function CardPage() {
  return <MemberCard />;
}

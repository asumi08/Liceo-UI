import type { Role } from "./security/rbac";

export interface Product {
  id: string;
  name: string;
  category: "Apparel" | "Gear" | "Collectibles";
  price: number;
  image?: string;
  tag?: string;
  /** Bento grid span classes */
  span: string;
}

export interface OrgEvent {
  id: string;
  title: string;
  date: string;
  venue: string;
  game: string;
  image: string;
  status: "upcoming" | "completed";
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlockedAt: string | null;
  rarity: "common" | "rare" | "epic" | "legendary";
}

export interface AttendanceRecord {
  id: string;
  eventTitle: string;
  date: string;
  method: "rfid" | "qr" | "manual";
  status: "present" | "late" | "absent";
}

export interface MemberProfile {
  id?: string;
  registrationId: string;
  displayName: string;
  username: string;
  email: string;
  course: string;
  yearLevel: string;
  bio: string;
  avatarUrl: string | null;
  bannerColor: string;
  accentColor: string;
  role: Role;
}

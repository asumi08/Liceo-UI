import type {
  Achievement,
  AttendanceRecord,
  MemberProfile,
  OrgEvent,
  Product,
} from "./types";

export const products: Product[] = [
  {
    id: "jersey-2026",
    name: "2026 Official Pro Jersey",
    category: "Apparel",
    price: 899,
    image: "/2.png",
    tag: "New Season",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: "banner-gold",
    name: "Championship Banner Tee",
    category: "Apparel",
    price: 549,
    image: "/Main 1.png",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: "hoodie-ink",
    name: "Ink Varsity Hoodie",
    category: "Apparel",
    price: 1199,
    image: "/Main 2.png",
    tag: "Best Seller",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    id: "pin-crest",
    name: "Crest Enamel Pin",
    category: "Collectibles",
    price: 199,
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: "deskmat",
    name: "Gold Rush Deskmat XL",
    category: "Gear",
    price: 749,
    image: "/2e51d699-e8e5-4a92-adae-39feb26dd9bb.png",
    span: "md:col-span-2 md:row-span-1",
  },
  {
    id: "sticker-pack",
    name: "B&W Crest Sticker Pack",
    category: "Collectibles",
    price: 99,
    image: "/Main Logo B&W.png",
    span: "md:col-span-1 md:row-span-1",
  },
];

export const events: OrgEvent[] = [
  {
    id: "ev-valo-intramurals",
    title: "Intramurals Valorant Clash",
    date: "2026-08-22",
    venue: "LPU Cavite Gymnasium",
    game: "Valorant",
    image: "/480304376_505084812638380_8770975711524132360_n.jpg",
    status: "upcoming",
  },
  {
    id: "ev-ml-bootcamp",
    title: "MLBB Rookie Bootcamp",
    date: "2026-09-05",
    venue: "Innovation Lab, Bldg. B",
    game: "Mobile Legends",
    image: "/566215730_701182783028581_2337247794977393009_n.jpg",
    status: "upcoming",
  },
  {
    id: "ev-founders-cup",
    title: "Founders Cup LAN Finals",
    date: "2026-06-14",
    venue: "LPU Cavite AVR",
    game: "League of Legends",
    image: "/Main 2.png",
    status: "completed",
  },
];

export const achievements: Achievement[] = [
  {
    id: "ach-first-blood",
    title: "First Blood",
    description: "Attended your first official org event.",
    unlockedAt: "2026-02-07",
    rarity: "common",
  },
  {
    id: "ach-lan-warrior",
    title: "LAN Warrior",
    description: "Competed in an on-site LAN tournament.",
    unlockedAt: "2026-06-14",
    rarity: "rare",
  },
  {
    id: "ach-iron-streak",
    title: "Iron Streak",
    description: "Perfect attendance for 5 consecutive events.",
    unlockedAt: "2026-07-19",
    rarity: "epic",
  },
  {
    id: "ach-champion",
    title: "Founders Cup Champion",
    description: "Won the Founders Cup grand finals.",
    unlockedAt: null,
    rarity: "legendary",
  },
  {
    id: "ach-shotcaller",
    title: "Shotcaller",
    description: "Led a team as captain in an official bracket.",
    unlockedAt: null,
    rarity: "epic",
  },
];

export const attendance: AttendanceRecord[] = [
  {
    id: "att-1",
    eventTitle: "General Assembly S2",
    date: "2026-07-19",
    method: "rfid",
    status: "present",
  },
  {
    id: "att-2",
    eventTitle: "Founders Cup LAN Finals",
    date: "2026-06-14",
    method: "rfid",
    status: "present",
  },
  {
    id: "att-3",
    eventTitle: "Valorant Tryouts",
    date: "2026-05-30",
    method: "qr",
    status: "late",
  },
  {
    id: "att-4",
    eventTitle: "Esports Orientation Week",
    date: "2026-02-07",
    method: "manual",
    status: "present",
  },
];

export const defaultMember: MemberProfile = {
  registrationId: "LEC-2026-00417",
  displayName: "Juan Dela Cruz",
  username: "jdc.diff",
  email: "juan.delacruz@lpunetwork.edu.ph",
  course: "BS Computer Science",
  yearLevel: "3rd Year",
  bio: "Initiator main. IGL for the Valorant varsity roster. Catch me at every LAN.",
  avatarUrl: null,
  bannerColor: "#ad0009",
  accentColor: "#d99e32",
  role: "member",
};

export const stats = [
  { label: "Active Members", value: 0, suffix: "+" },
  { label: "Tournaments Won", value: 0, suffix: "" },
  { label: "Events Hosted", value: 0, suffix: "" },
  { label: "University Titles", value: 0, suffix: "" },
];

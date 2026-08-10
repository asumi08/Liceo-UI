import type { Role } from "../security/rbac";

export type UserRole = Role;

export interface UserRead {
  id: string;
  registration_id: string;
  email: string;
  display_name: string;
  username: string;
  course: string;
  year_level: string;
  bio: string;
  avatar_url: string | null;
  banner_color: string;
  accent_color: string;
  profile_settings: Record<string, unknown>;
  role: UserRole;
  is_active: boolean;
}

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  user: UserRead;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
  pages: number;
}

export interface AdminStats {
  users: number;
  active_users: number;
  events: number;
  attendance_records: number;
  achievements: number;
  products: number;
  orders: number;
  pending_orders: number;
  audit_logs: number;
}

export interface AdminUserCreate {
  registration_id: string;
  email: string;
  password: string;
  display_name: string;
  username: string;
  course?: string;
  year_level?: string;
  role?: UserRole;
  is_active?: boolean;
}

export interface AdminUserUpdate {
  display_name?: string;
  username?: string;
  email?: string;
  course?: string;
  year_level?: string;
  bio?: string;
  avatar_url?: string | null;
  banner_color?: string;
  accent_color?: string;
  role?: UserRole;
  is_active?: boolean;
  password?: string;
}

export type EventStatus = "upcoming" | "completed" | "cancelled";

export interface EventRead {
  id: string;
  slug: string;
  title: string;
  event_date: string;
  venue: string;
  game: string;
  image_url: string | null;
  status: EventStatus;
  starts_at: string | null;
  late_after: string | null;
  description: string;
}

export interface EventCreate {
  slug: string;
  title: string;
  event_date: string;
  venue?: string;
  game?: string;
  image_url?: string | null;
  status?: EventStatus;
  starts_at?: string | null;
  late_after?: string | null;
  description?: string;
}

export interface EventUpdate {
  slug?: string;
  title?: string;
  event_date?: string;
  venue?: string;
  game?: string;
  image_url?: string | null;
  status?: EventStatus;
  starts_at?: string | null;
  late_after?: string | null;
  description?: string;
}

export type AchievementRarity = "common" | "rare" | "epic" | "legendary";

export interface AchievementRead {
  id: string;
  slug: string;
  title: string;
  description: string;
  rarity: AchievementRarity;
  icon_url: string | null;
}

export interface AchievementCreate {
  slug: string;
  title: string;
  description?: string;
  rarity?: AchievementRarity;
  icon_url?: string | null;
}

export interface AchievementUpdate {
  slug?: string;
  title?: string;
  description?: string;
  rarity?: AchievementRarity;
  icon_url?: string | null;
}

export interface UserAchievementRead {
  id: string;
  title: string;
  description: string;
  rarity: AchievementRarity;
  unlocked_at: string | null;
  icon_url: string | null;
}

export interface AwardAchievementRequest {
  user_id: string;
  achievement_id: string;
}

export interface CategoryRead {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface CategoryCreate {
  name: string;
  slug: string;
  description?: string;
}

export interface CategoryUpdate {
  name?: string;
  slug?: string;
  description?: string;
}

export interface ProductRead {
  id: string;
  slug: string;
  name: string;
  category_id: string;
  category_name: string | null;
  price: string | number;
  image_url: string | null;
  tag: string | null;
  span: string;
  description: string;
  stock: number;
  is_active: boolean;
  sort_order: number;
}

export interface ProductCreate {
  slug: string;
  name: string;
  category_id: string;
  price: string | number;
  image_url?: string | null;
  tag?: string | null;
  span?: string;
  description?: string;
  stock?: number;
  is_active?: boolean;
  sort_order?: number;
}

export interface ProductUpdate {
  name?: string;
  category_id?: string;
  price?: string | number;
  image_url?: string | null;
  tag?: string | null;
  span?: string;
  description?: string;
  stock?: number;
  is_active?: boolean;
  sort_order?: number;
}

export type OrderStatus = "pending" | "paid" | "fulfilled" | "cancelled";

export interface AdminOrderRead {
  id: string;
  user_id: string;
  user_registration_id: string | null;
  user_email: string | null;
  status: OrderStatus;
  total_amount: string | number;
  notes: string | null;
  created_at: string;
  updated_at: string;
  items: Record<string, unknown>[];
}

export interface AdminOrderUpdate {
  status?: OrderStatus;
  notes?: string | null;
}

export type AttendanceMethod = "rfid" | "qr" | "manual";
export type AttendanceStatus = "present" | "late" | "absent";

export interface AdminAttendanceRead {
  id: string;
  user_id: string;
  event_id: string;
  registration_id: string | null;
  display_name: string | null;
  event_title: string | null;
  method: AttendanceMethod;
  status: AttendanceStatus;
  scanned_at: string;
}

export interface AdminAttendanceCreate {
  user_id: string;
  event_id: string;
  method?: AttendanceMethod;
  status?: AttendanceStatus;
  scanned_at?: string | null;
}

export interface AdminAttendanceUpdate {
  method?: AttendanceMethod;
  status?: AttendanceStatus;
  scanned_at?: string | null;
}

export interface AuditLogRead {
  id: string;
  actor_id: string | null;
  actor_email: string | null;
  action: string;
  resource_type: string;
  resource_id: string | null;
  summary: string;
  before: Record<string, unknown> | null;
  after: Record<string, unknown> | null;
  ip_address: string | null;
  request_id: string | null;
  created_at: string;
}

export interface ListParams {
  page?: number;
  page_size?: number;
  q?: string;
}

export interface UserListParams extends ListParams {
  role?: UserRole;
  is_active?: boolean;
}

export interface LogListParams extends ListParams {
  action?: string;
  resource_type?: string;
  actor_email?: string;
  resource_id?: string;
}

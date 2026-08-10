import { apiDelete, apiGet, apiPatch, apiPost } from "./client";
import type {
  AchievementCreate,
  AchievementRead,
  AchievementUpdate,
  AdminAttendanceCreate,
  AdminAttendanceRead,
  AdminAttendanceUpdate,
  AdminOrderRead,
  AdminOrderUpdate,
  AdminStats,
  AdminUserCreate,
  AdminUserUpdate,
  AuditLogRead,
  AwardAchievementRequest,
  CategoryCreate,
  CategoryRead,
  CategoryUpdate,
  EventCreate,
  EventRead,
  EventUpdate,
  ListParams,
  LogListParams,
  Paginated,
  ProductCreate,
  ProductRead,
  ProductUpdate,
  UserAchievementRead,
  UserListParams,
  UserRead,
} from "./types";

const ADMIN = "/api/v1/admin";

function listParams(params?: ListParams | UserListParams | LogListParams) {
  return params as Record<string, string | number | boolean | undefined> | undefined;
}

export function getAdminStats() {
  return apiGet<AdminStats>(`${ADMIN}/stats`);
}

export function listUsers(params?: UserListParams) {
  return apiGet<Paginated<UserRead>>(`${ADMIN}/users`, listParams(params));
}

export function getUser(id: string) {
  return apiGet<UserRead>(`${ADMIN}/users/${id}`);
}

export function createUser(body: AdminUserCreate) {
  return apiPost<UserRead>(`${ADMIN}/users`, body);
}

export function updateUser(id: string, body: AdminUserUpdate) {
  return apiPatch<UserRead>(`${ADMIN}/users/${id}`, body);
}

export function deleteUser(id: string) {
  return apiDelete(`${ADMIN}/users/${id}`);
}

export function listEvents(params?: ListParams) {
  return apiGet<Paginated<EventRead>>(`${ADMIN}/events`, listParams(params));
}

export function getEvent(id: string) {
  return apiGet<EventRead>(`${ADMIN}/events/${id}`);
}

export function createEvent(body: EventCreate) {
  return apiPost<EventRead>(`${ADMIN}/events`, body);
}

export function updateEvent(id: string, body: EventUpdate) {
  return apiPatch<EventRead>(`${ADMIN}/events/${id}`, body);
}

export function deleteEvent(id: string) {
  return apiDelete(`${ADMIN}/events/${id}`);
}

export function listAchievements(params?: ListParams) {
  return apiGet<Paginated<AchievementRead>>(`${ADMIN}/achievements`, listParams(params));
}

export function createAchievement(body: AchievementCreate) {
  return apiPost<AchievementRead>(`${ADMIN}/achievements`, body);
}

export function updateAchievement(id: string, body: AchievementUpdate) {
  return apiPatch<AchievementRead>(`${ADMIN}/achievements/${id}`, body);
}

export function deleteAchievement(id: string) {
  return apiDelete(`${ADMIN}/achievements/${id}`);
}

export function listAwards(params?: ListParams) {
  return apiGet<Paginated<UserAchievementRead>>(`${ADMIN}/achievements/awards`, listParams(params));
}

export function awardAchievement(body: AwardAchievementRequest) {
  return apiPost<UserAchievementRead>(`${ADMIN}/achievements/award`, body);
}

export function listCategories(params?: ListParams) {
  return apiGet<Paginated<CategoryRead>>(`${ADMIN}/categories`, listParams(params));
}

export function createCategory(body: CategoryCreate) {
  return apiPost<CategoryRead>(`${ADMIN}/categories`, body);
}

export function updateCategory(id: string, body: CategoryUpdate) {
  return apiPatch<CategoryRead>(`${ADMIN}/categories/${id}`, body);
}

export function deleteCategory(id: string) {
  return apiDelete(`${ADMIN}/categories/${id}`);
}

export function listProducts(params?: ListParams) {
  return apiGet<Paginated<ProductRead>>(`${ADMIN}/products`, listParams(params));
}

export function createProduct(body: ProductCreate) {
  return apiPost<ProductRead>(`${ADMIN}/products`, body);
}

export function updateProduct(id: string, body: ProductUpdate) {
  return apiPatch<ProductRead>(`${ADMIN}/products/${id}`, body);
}

export function deleteProduct(id: string) {
  return apiDelete(`${ADMIN}/products/${id}`);
}

export function listOrders(params?: ListParams) {
  return apiGet<Paginated<AdminOrderRead>>(`${ADMIN}/orders`, listParams(params));
}

export function getOrder(id: string) {
  return apiGet<AdminOrderRead>(`${ADMIN}/orders/${id}`);
}

export function updateOrder(id: string, body: AdminOrderUpdate) {
  return apiPatch<AdminOrderRead>(`${ADMIN}/orders/${id}`, body);
}

export function deleteOrder(id: string) {
  return apiDelete(`${ADMIN}/orders/${id}`);
}

export function listAttendance(params?: ListParams) {
  return apiGet<Paginated<AdminAttendanceRead>>(`${ADMIN}/attendance`, listParams(params));
}

export function createAttendance(body: AdminAttendanceCreate) {
  return apiPost<AdminAttendanceRead>(`${ADMIN}/attendance`, body);
}

export function updateAttendance(id: string, body: AdminAttendanceUpdate) {
  return apiPatch<AdminAttendanceRead>(`${ADMIN}/attendance/${id}`, body);
}

export function deleteAttendance(id: string) {
  return apiDelete(`${ADMIN}/attendance/${id}`);
}

export function listLogs(params?: LogListParams) {
  return apiGet<Paginated<AuditLogRead>>(`${ADMIN}/logs`, listParams(params));
}

export function getLog(id: string) {
  return apiGet<AuditLogRead>(`${ADMIN}/logs/${id}`);
}

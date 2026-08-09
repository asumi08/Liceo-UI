/**
 * View-level RBAC for the member portal.
 * Server-side enforcement must still land with the real auth API;
 * this layer gates navigation and UI so unauthorized users never see protected views.
 */

export const ROLES = ["member", "officer", "admin"] as const;
export type Role = (typeof ROLES)[number];

export const PERMISSIONS = [
  "portal:dashboard:view",
  "portal:profile:view",
  "portal:profile:edit",
  "portal:card:view",
  "admin:cms:access",
  "admin:members:view",
  "admin:events:manage",
  "admin:shop:manage",
] as const;

export type Permission = (typeof PERMISSIONS)[number];

const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  member: [
    "portal:dashboard:view",
    "portal:profile:view",
    "portal:profile:edit",
    "portal:card:view",
  ],
  officer: [
    "portal:dashboard:view",
    "portal:profile:view",
    "portal:profile:edit",
    "portal:card:view",
  ],
  admin: [
    "portal:dashboard:view",
    "portal:profile:view",
    "portal:profile:edit",
    "portal:card:view",
    "admin:cms:access",
    "admin:members:view",
    "admin:events:manage",
    "admin:shop:manage",
  ],
};

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}

export function permissionsFor(role: Role): readonly Permission[] {
  return ROLE_PERMISSIONS[role];
}

export function hasPermission(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role].includes(permission);
}

export function hasAnyPermission(
  role: Role,
  permissions: readonly Permission[],
): boolean {
  return permissions.some((p) => hasPermission(role, p));
}

export function hasAllPermissions(
  role: Role,
  permissions: readonly Permission[],
): boolean {
  return permissions.every((p) => hasPermission(role, p));
}

/**
 * Fallback role for legacy persisted sessions without API role data.
 */
export function resolveRoleFromEmail(email: string): Role {
  const normalized = email.trim().toLowerCase();
  const admins = (process.env.NEXT_PUBLIC_ADMIN_EMAILS ?? "admin@lpunetwork.edu.ph")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  const officers = (
    process.env.NEXT_PUBLIC_OFFICER_EMAILS ?? "officer@lpunetwork.edu.ph"
  )
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  if (admins.includes(normalized)) return "admin";
  if (officers.includes(normalized)) return "officer";
  return "member";
}

export const ROLE_LABELS: Record<Role, string> = {
  member: "Member",
  officer: "Officer",
  admin: "Admin",
};

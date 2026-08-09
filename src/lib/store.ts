"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { login as apiLogin, refresh, userToMemberProfile } from "./api/auth";
import { configureApiClient } from "./api/client";
import { defaultMember } from "./data";
import {
  PROFILE_EDITABLE_KEYS,
  type ProfileEditableKey,
} from "./schemas";
import {
  hasPermission,
  isRole,
  resolveRoleFromEmail,
  type Permission,
  type Role,
} from "./security/rbac";
import {
  isSafeImageDataUrl,
  sanitizeEmail,
  sanitizeHexColor,
  sanitizeMultiline,
  sanitizeText,
  sanitizeUsername,
} from "./security/sanitize";
import type { MemberProfile } from "./types";

interface MemberState {
  isAuthenticated: boolean;
  member: MemberProfile;
  accessToken: string | null;
  refreshToken: string | null;
  expiresAt: number | null;
  login: (email: string) => void;
  loginWithCredentials: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setTokens: (accessToken: string, refreshToken: string, expiresIn: number) => void;
  getAccessToken: () => string | null;
  updateProfile: (patch: Partial<MemberProfile>) => void;
}

function sanitizeProfilePatch(
  patch: Partial<MemberProfile>,
): Partial<MemberProfile> {
  const allowed = new Set<ProfileEditableKey>(PROFILE_EDITABLE_KEYS);
  const next: Partial<MemberProfile> = {};

  for (const key of Object.keys(patch) as (keyof MemberProfile)[]) {
    if (!allowed.has(key as ProfileEditableKey)) continue;
    const value = patch[key];
    if (value === undefined) continue;

    switch (key) {
      case "displayName":
        next.displayName = sanitizeText(String(value), 32);
        break;
      case "username":
        next.username = sanitizeUsername(String(value));
        break;
      case "email":
        next.email = sanitizeEmail(String(value));
        break;
      case "course":
        next.course = sanitizeText(String(value), 80);
        break;
      case "yearLevel":
        next.yearLevel = sanitizeText(String(value), 32);
        break;
      case "bio":
        next.bio = sanitizeMultiline(String(value), 190);
        break;
      case "bannerColor":
        next.bannerColor = sanitizeHexColor(String(value), "#ad0009");
        break;
      case "accentColor":
        next.accentColor = sanitizeHexColor(String(value), "#d99e32");
        break;
      case "avatarUrl":
        if (value === null) {
          next.avatarUrl = null;
        } else if (typeof value === "string" && isSafeImageDataUrl(value)) {
          next.avatarUrl = value;
        }
        break;
      default:
        break;
    }
  }

  return next;
}

function migrateMember(raw: unknown): MemberProfile {
  if (!raw || typeof raw !== "object") return defaultMember;
  const data = raw as Partial<MemberProfile>;
  const role: Role = isRole(data.role)
    ? data.role
    : resolveRoleFromEmail(data.email ?? defaultMember.email);

  return {
    ...defaultMember,
    ...data,
    role,
    avatarUrl:
      typeof data.avatarUrl === "string" && isSafeImageDataUrl(data.avatarUrl)
        ? data.avatarUrl
        : data.avatarUrl === null
          ? null
          : defaultMember.avatarUrl,
  };
}

export const useMemberStore = create<MemberState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      member: defaultMember,
      accessToken: null,
      refreshToken: null,
      expiresAt: null,
      login: (email) => {
        const cleanEmail = sanitizeEmail(email);
        const role = resolveRoleFromEmail(cleanEmail);
        set((state) => ({
          isAuthenticated: true,
          member: { ...state.member, email: cleanEmail, role },
        }));
      },
      loginWithCredentials: async (email, password) => {
        const response = await apiLogin({ email, password });
        const expiresAt = Date.now() + response.expires_in * 1000;
        set({
          isAuthenticated: true,
          accessToken: response.access_token,
          refreshToken: response.refresh_token,
          expiresAt,
          member: userToMemberProfile(response.user),
        });
      },
      logout: () =>
        set({
          isAuthenticated: false,
          accessToken: null,
          refreshToken: null,
          expiresAt: null,
        }),
      setTokens: (accessToken, refreshToken, expiresIn) =>
        set({
          accessToken,
          refreshToken,
          expiresAt: Date.now() + expiresIn * 1000,
        }),
      getAccessToken: () => get().accessToken,
      updateProfile: (patch) =>
        set((state) => ({
          member: { ...state.member, ...sanitizeProfilePatch(patch) },
        })),
    }),
    {
      name: "lec-member",
      version: 3,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        member: state.member,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        expiresAt: state.expiresAt,
      }),
      migrate: (persisted, version) => {
        const state = (persisted ?? {}) as {
          isAuthenticated?: boolean;
          member?: unknown;
          accessToken?: string | null;
          refreshToken?: string | null;
          expiresAt?: number | null;
        };

        if (version < 3) {
          return {
            isAuthenticated: false,
            member: migrateMember(state.member),
            accessToken: null,
            refreshToken: null,
            expiresAt: null,
          };
        }

        return {
          isAuthenticated: Boolean(state.isAuthenticated),
          member: migrateMember(state.member),
          accessToken: state.accessToken ?? null,
          refreshToken: state.refreshToken ?? null,
          expiresAt: state.expiresAt ?? null,
        };
      },
    },
  ),
);

configureApiClient({
  getAccessToken: () => useMemberStore.getState().getAccessToken(),
  refreshSession: async () => {
    const { refreshToken, setTokens, logout } = useMemberStore.getState();
    if (!refreshToken) {
      logout();
      return false;
    }
    try {
      const response = await refresh(refreshToken);
      setTokens(response.access_token, response.refresh_token, response.expires_in);
      useMemberStore.setState({ member: userToMemberProfile(response.user) });
      return true;
    } catch {
      logout();
      return false;
    }
  },
});

export function useHasPermission(permission: Permission): boolean {
  const role = useMemberStore((s) => s.member.role);
  return hasPermission(role, permission);
}

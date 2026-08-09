import type { MemberProfile } from "../types";
import { apiGet, apiPost } from "./client";
import type { TokenResponse, UserRead } from "./types";

export interface LoginPayload {
  email: string;
  password: string;
}

export async function login(payload: LoginPayload): Promise<TokenResponse> {
  return apiPost<TokenResponse>("/api/v1/auth/login", payload, false);
}

export async function refresh(refreshToken: string): Promise<TokenResponse> {
  return apiPost<TokenResponse>(
    "/api/v1/auth/refresh",
    { refresh_token: refreshToken },
    false,
  );
}

export async function getMe(): Promise<UserRead> {
  return apiGet<UserRead>("/api/v1/profiles/me");
}

export function userToMemberProfile(user: UserRead): MemberProfile {
  return {
    id: user.id,
    registrationId: user.registration_id,
    displayName: user.display_name,
    username: user.username,
    email: user.email,
    course: user.course,
    yearLevel: user.year_level,
    bio: user.bio,
    avatarUrl: user.avatar_url,
    bannerColor: user.banner_color,
    accentColor: user.accent_color,
    role: user.role,
  };
}

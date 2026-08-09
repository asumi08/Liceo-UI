import { z } from "zod";
import { siteConfig } from "./config";

const emailDomain = siteConfig.emailDomain;

const institutionalEmail = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "Email is required")
  .max(254, "Email is too long")
  .email("Enter a valid email address")
  .refine((v) => v.endsWith(`@${emailDomain}`), {
    message: `Use your @${emailDomain} institutional email`,
  })
  .refine((v) => !/[<>`"'\\]/.test(v), {
    message: "Email contains invalid characters",
  });

const passwordComplexity = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,128}$/;

export const loginSchema = z.object({
  email: institutionalEmail,
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password is too long")
    .regex(
      passwordComplexity,
      "Password must include upper, lower, and a digit",
    ),
});

const YEAR_LEVELS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "Alumni",
] as const;

export const profileSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, "Display name must be at least 2 characters")
    .max(32, "Display name must be 32 characters or fewer")
    .regex(/^[\p{L}\p{N} .'-]+$/u, "Display name contains invalid characters"),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username must be 20 characters or fewer")
    .regex(
      /^[a-z0-9._-]+$/,
      "Lowercase letters, numbers, dots, dashes and underscores only",
    ),
  email: institutionalEmail,
  course: z
    .string()
    .trim()
    .min(2, "Course is required")
    .max(80, "Course is too long")
    .regex(/^[\p{L}\p{N} .-]+$/u, "Course contains invalid characters"),
  yearLevel: z.enum(YEAR_LEVELS, {
    errorMap: () => ({ message: "Select a valid year level" }),
  }),
  bio: z
    .string()
    .max(190, "Bio must be 190 characters or fewer")
    .refine((v) => !/<[^>]*>/.test(v), {
      message: "HTML is not allowed in your bio",
    }),
  bannerColor: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/, "Pick a valid color")
    .transform((v) => v.toLowerCase()),
  accentColor: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/, "Pick a valid color")
    .transform((v) => v.toLowerCase()),
});

/** Whitelist of profile fields clients are allowed to mutate. */
export const PROFILE_EDITABLE_KEYS = [
  "displayName",
  "username",
  "email",
  "course",
  "yearLevel",
  "bio",
  "bannerColor",
  "accentColor",
  "avatarUrl",
] as const;

export type LoginInput = z.infer<typeof loginSchema>;
export type ProfileInput = z.input<typeof profileSchema>;
export type ProfileEditableKey = (typeof PROFILE_EDITABLE_KEYS)[number];

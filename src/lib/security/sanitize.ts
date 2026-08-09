/** Input hardening helpers for form values and user-generated display content. */

const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const HTML_TAG = /<\/?[^>]+>/g;
const SCRIPTISH = /javascript:/gi;
const DATA_HTML = /data:text\/html/gi;

export function normalizeWhitespace(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function stripTags(value: string): string {
  return value.replace(HTML_TAG, "");
}

/** Remove control chars, tags, and dangerous URI schemes from free text. */
export function sanitizeText(value: string, maxLength?: number): string {
  let next = value
    .replace(CONTROL_CHARS, "")
    .replace(HTML_TAG, "")
    .replace(SCRIPTISH, "")
    .replace(DATA_HTML, "");
  next = normalizeWhitespace(next);
  if (typeof maxLength === "number") {
    next = next.slice(0, maxLength);
  }
  return next;
}

export function sanitizeMultiline(value: string, maxLength?: number): string {
  let next = value
    .replace(CONTROL_CHARS, "")
    .replace(HTML_TAG, "")
    .replace(SCRIPTISH, "")
    .replace(DATA_HTML, "")
    .replace(/\r\n/g, "\n")
    .replace(/[^\S\n]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  if (typeof maxLength === "number") {
    next = next.slice(0, maxLength);
  }
  return next;
}

export function sanitizeEmail(value: string): string {
  return value.trim().toLowerCase().replace(CONTROL_CHARS, "").slice(0, 254);
}

export function sanitizeUsername(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "").slice(0, 20);
}

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

export function sanitizeHexColor(value: string, fallback: string): string {
  const next = value.trim();
  return HEX_COLOR.test(next) ? next.toLowerCase() : fallback;
}

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

export const MAX_AVATAR_BYTES = 2 * 1024 * 1024; // 2 MB

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return "Avatar must be a JPEG, PNG, WebP, or GIF image.";
  }
  if (file.size > MAX_AVATAR_BYTES) {
    return "Avatar must be 2 MB or smaller.";
  }
  if (file.name.length > 180) {
    return "Filename is too long.";
  }
  return null;
}

export function isSafeImageDataUrl(value: string): boolean {
  return /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=\s]+$/.test(
    value,
  );
}

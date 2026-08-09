/**
 * Public runtime config. Only NEXT_PUBLIC_* values are available in the browser.
 * Secrets must never be prefixed with NEXT_PUBLIC_.
 */

function trimTrailingSlash(url: string) {
  return url.replace(/\/+$/, "");
}

export const siteConfig = {
  name: "Liceo Esports Cavite",
  shortName: "LEC",
  description:
    "The official home of Liceo Esports Cavite: collegiate competitive gaming, community events, and official merchandise.",
  url: trimTrailingSlash(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  apiUrl: trimTrailingSlash(
    process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000",
  ),
  locale: "en_PH",
  school: "Lyceum of the Philippines University - Cavite",
  facebook: "https://www.facebook.com/LiceoEsportsCaviteOfficial",
  emailDomain: "lpunetwork.edu.ph",
} as const;

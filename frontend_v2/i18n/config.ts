import type { Locale } from "./routing";

export const SITE_URL = "https://www.medvoxa.com";

// BCP 47 tags for the <html lang> attribute and hreflang (spec: en-US / es-US).
export const htmlLang: Record<Locale, string> = { en: "en-US", es: "es-US" };

// Open Graph locale values.
export const ogLocale: Record<Locale, string> = { en: "en_US", es: "es_US" };

// Locales kept out of search engines until translations are professionally
// reviewed and the release is approved (UI-18 approval: Spanish is draft content).
// Remove "es" from this list as part of the approved release.
export const noindexLocales: readonly Locale[] = ["es"];

// Routes that exist in English only (legal review pending). Spanish URLs return 404.
export const englishOnlyRoutes = ["/privacy", "/terms"] as const;

import type { Locale } from "./routing";

export const SITE_URL = "https://www.medvoxa.com";

// BCP 47 tags for the <html lang> attribute and hreflang (spec: en-US / es-US).
export const htmlLang: Record<Locale, string> = { en: "en-US", es: "es-US" };

// Open Graph locale values.
export const ogLocale: Record<Locale, string> = { en: "en_US", es: "es_US" };

// Locales kept out of search engines until their release is approved.
// Spanish was released on the owner's instruction (2026-12-07). To hold a locale back
// again, add it here: it then gets noindex, no hreflang and no sitemap entries.
export const noindexLocales: readonly Locale[] = [];

// Routes that exist in English only (legal review pending). Spanish URLs return 404.
export const englishOnlyRoutes = ["/privacy", "/terms"] as const;

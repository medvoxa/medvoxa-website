import { defineRouting } from "next-intl/routing";

// Single source of truth for supported languages.
// To add a language: add its code here, create messages/<code>/, add its labels
// in messages/*/common.json and its OG locale in i18n/config.ts.
export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const routing = defineRouting({
  locales,
  defaultLocale,
  // English keeps its existing URLs (no /en prefix); Spanish lives under /es.
  localePrefix: "as-needed",
  // No automatic redirect from Accept-Language or IP: visitors choose explicitly.
  localeDetection: false,
});

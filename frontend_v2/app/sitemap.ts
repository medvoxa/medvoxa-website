import type { MetadataRoute } from "next";
import { SITE_URL, noindexLocales } from "@/i18n/config";
import { routing } from "@/i18n/routing";
import { pageUrl } from "@/i18n/page-meta";

const PUBLIC_ROUTES = [
  "/", "/company", "/services", "/providers", "/pricing", "/solutions",
  "/solutions/intelligent-claims", "/solutions/rcm-automation", "/specialties",
  "/founding", "/contact", "/security", "/careers", "/careers/flexible-work",
  "/medical-billing-services", "/denial-management", "/claim-scrubbing",
  "/rcm-for-independent-practices", "/hipaa-and-medical-billing",
  "/rcm-for-specialty-practices", "/payment-posting-and-reconciliation", "/accounts-receivable-follow-up", "/privacy", "/terms",
] as const;

// English-only pages have no Spanish equivalent and no hreflang alternates.
const ENGLISH_ONLY = ["/privacy", "/terms"];

// Spanish URLs are listed only once Spanish is released (removed from noindexLocales in i18n/config.ts).
const indexable = routing.locales.filter((l) => !noindexLocales.includes(l));

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const route of PUBLIC_ROUTES) {
    const english = ENGLISH_ONLY.includes(route);
    for (const locale of indexable) {
      if (english && locale !== "en") continue;
      const languages = !english && indexable.length > 1
        ? Object.fromEntries(indexable.map((l) => [l === "en" ? "en-US" : "es-US", pageUrl(l, route)]))
        : undefined;
      entries.push({ url: pageUrl(locale, route), ...(languages ? { alternates: { languages } } : {}) });
    }
  }
  return entries;
}

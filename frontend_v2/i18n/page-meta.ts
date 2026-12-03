import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { SITE_URL, ogLocale, noindexLocales } from "@/i18n/config";
import type { Locale } from "@/i18n/routing";

/** Absolute URL of a page in a given language. English has no prefix; the homepage has no trailing slash. */
export function pageUrl(locale: string, route: string): string {
  const path = route === "/" ? "" : route;
  return locale === "en" ? `${SITE_URL}${path}` : `${SITE_URL}/${locale}${path}`;
}

/**
 * hreflang alternates: self-referencing canonical plus en-US, es-US and x-default (English).
 * A language that is still noindex (draft) is left out, so no page points to a noindex alternate.
 * Releasing Spanish (removing "es" from noindexLocales) adds the pair everywhere automatically.
 */
export function alternatesFor(locale: string, route: string) {
  const alternates = { canonical: pageUrl(locale, route) } as {
    canonical: string;
    languages?: Record<string, string>;
  };
  if (!noindexLocales.includes("es")) {
    alternates.languages = {
      "en-US": pageUrl("en", route),
      "es-US": pageUrl("es", route),
      "x-default": pageUrl("en", route),
    };
  }
  return alternates;
}

/** Localized metadata for a page. `key` is the entry in the "meta" message namespace. */
export async function pageMeta(locale: string, route: string, key: string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t(`${key}.title`);
  const description = t(`${key}.description`);
  const full = route === "/" ? title : `${title} | MEDVOXA`;
  return {
    title: route === "/" ? { absolute: title } : title,
    description,
    alternates: alternatesFor(locale, route),
    openGraph: { type: "website", siteName: "MEDVOXA", locale: ogLocale[locale as Locale], url: pageUrl(locale, route), title: full, description },
    twitter: { card: "summary_large_image", title: full, description },
  };
}

export const isNoindex = (locale: string) => noindexLocales.includes(locale as Locale);

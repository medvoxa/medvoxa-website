import { getRequestConfig } from "next-intl/server";
import { routing, type Locale } from "./routing";

// Namespaces are separate files so copy stays reviewable (messages/<locale>/<namespace>.json).
export const namespaces = [
  "common", "navigation", "homepage", "company", "services", "providers", "pricing",
  "solutions", "specialties", "founding", "contact", "security", "careers",
  "seoPages", "forms", "footer", "errors", "meta", "login",
] as const;

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = (routing.locales as readonly string[]).includes(requested ?? "")
    ? (requested as Locale)
    : routing.defaultLocale;

  const entries = await Promise.all(
    namespaces.map(async (ns) => [ns, (await import(`../messages/${locale}/${ns}.json`)).default] as const)
  );

  return {
    locale,
    messages: Object.fromEntries(entries),
    // A missing key must never silently fall back to English on a Spanish page.
    onError(error) {
      if (process.env.NODE_ENV !== "production") console.error("[i18n]", error.message);
    },
    getMessageFallback({ namespace, key }) {
      return `⚠ ${[namespace, key].filter(Boolean).join(".")}`;
    },
  };
});

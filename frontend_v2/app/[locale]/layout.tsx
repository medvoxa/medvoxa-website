import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import "../globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import Analytics from "@/components/site/Analytics";
import { routing, type Locale } from "@/i18n/routing";
import { SITE_URL, htmlLang, ogLocale, noindexLocales } from "@/i18n/config";

type Props = { children: React.ReactNode; params: { locale: string } };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = params.locale as Locale;
  const t = await getTranslations({ locale, namespace: "meta.site" });
  const title = t("title");
  const description = t("description");
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: "%s | MEDVOXA" },
    description,
    applicationName: "MEDVOXA",
    robots: noindexLocales.includes(locale) ? { index: false, follow: false } : { index: true, follow: true },
    icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
    openGraph: {
      type: "website",
      siteName: "MEDVOXA",
      locale: ogLocale[locale],
      title,
      description,
      images: [{ url: `${SITE_URL}/images/og-default.jpg`, width: 1200, height: 630, alt: t("ogAlt") }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE_URL}/images/og-default.jpg`] },
  };
}

function jsonLd(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "MEDVOXA",
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        description,
        email: "hello@medvoxa.com",
        sameAs: ["https://www.linkedin.com/company/medvoxa/"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "MEDVOXA",
        alternateName: ["Medvoxa", "medvoxa.com"],
        url: SITE_URL,
        inLanguage: htmlLang[locale],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = params;
  if (!(routing.locales as readonly string[]).includes(locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const description = (await getTranslations({ locale, namespace: "meta.site" }))("description");

  return (
    <html lang={htmlLang[locale as Locale]}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(locale as Locale, description)) }} />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Analytics />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

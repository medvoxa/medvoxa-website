import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import Analytics from "@/components/site/Analytics";

const SITE_URL = "https://www.medvoxa.com";
const DESCRIPTION =
  "MEDVOXA combines structured claim governance and revenue-cycle operations for independent practices and specialty groups.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MEDVOXA | Healthcare Revenue Cycle Management for Practices",
    template: "%s | MEDVOXA",
  },
  description: DESCRIPTION,
  applicationName: "MEDVOXA",
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
  openGraph: {
    type: "website",
    siteName: "MEDVOXA",
    locale: "en_US",
    title: "MEDVOXA | Healthcare Revenue Cycle Management for Practices",
    description: DESCRIPTION,
    images: [{ url: `${SITE_URL}/images/og-default.jpg`, width: 1200, height: 630, alt: "MEDVOXA revenue cycle management" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MEDVOXA | Healthcare Revenue Cycle Management for Practices",
    description: DESCRIPTION,
    images: [`${SITE_URL}/images/og-default.jpg`],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "MEDVOXA",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      description: DESCRIPTION,
      email: "hello@medvoxa.com",
      sameAs: ["https://www.linkedin.com/company/medvoxa/"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "MEDVOXA",
      alternateName: ["Medvoxa", "medvoxa.com"],
      url: SITE_URL,
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        <Analytics />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

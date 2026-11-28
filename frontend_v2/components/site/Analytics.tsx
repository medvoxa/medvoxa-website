import Script from "next/script";

// Google Analytics 4. NEXT_PUBLIC_GA_MEASUREMENT_ID (Vercel env var) overrides the default ID.
// Sends page views only: no custom events, no form data, no personal information.
export default function Analytics() {
  // Measurement IDs are public identifiers. Loads in production only, never in local development.
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-V3WK5P7RLJ";
  if (process.env.NODE_ENV !== "production" || !/^G-[A-Z0-9]+$/.test(id)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}</Script>
    </>
  );
}

import type { Metadata } from "next";
import { pageMeta } from "@/i18n/page-meta";
import { useTranslations } from "next-intl";
import ContactForm from "@/components/contact/ContactForm";
import { Eyebrow, FeatureCard } from "@/components/site/Marketing";
export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMeta(params.locale, "/contact", "contact");
}

export default function Contact() {
  const t = useTranslations("contact");
  const R = (k: string) => t.raw(k) as any[];
  return (
    <div>
      <section className="m-page-hero"><div className="m-container m-hero-grid">
        <div>
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h1 className="m-h1">{t("h1a")} <em>{t("h1b")}</em></h1>
          <p className="m-lead">{t("lead")}</p>
          <div style={{ marginTop: 26 }}><div className="m-card" style={{ padding: 18, maxWidth: 520 }}>
            <b style={{ fontSize: 12 }}>{t("next")}</b>
            <div style={{ display: "grid", gap: 10, marginTop: 12 }}>{R("steps").map((x, i) => (
              <div key={x} style={{ display: "flex", gap: 10, fontSize: 12, color: "var(--muted)" }}>
                <span style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--redwash)", color: "var(--red)", display: "grid", placeItems: "center", fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>{x}
              </div>
            ))}</div>
          </div></div>
          <div style={{ marginTop: 18, fontSize: 12, color: "var(--muted)" }}>{t("email")} <a href="mailto:hello@medvoxa.com" style={{ fontWeight: 700, color: "var(--ink)" }}>hello@medvoxa.com</a></div>
        </div>
        <ContactForm />
      </div></section>
      <section className="m-section"><div className="m-container"><div className="m-grid-3">{R("cards").map((x) => <FeatureCard key={x.t} title={x.t} text={x.d} />)}</div></div></section>
    </div>
  );
}

import type { Metadata } from "next";
import { pageMeta } from "@/i18n/page-meta";
import { useTranslations } from "next-intl";
import JourneyIllustration from "@/components/visuals/JourneyIllustration";
import { PageHero, SectionTitle, FeatureCard, CTASection } from "@/components/site/Marketing";
export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMeta(params.locale, "/pricing", "pricing");
}

export default function Pricing() {
  const t = useTranslations("pricing");
  const R = (k: string) => t.raw(k) as any[];
  return (
    <div>
      <PageHero eyebrow={t("eyebrow")} title={<>{t("h1a")} <em>{t("h1b")}</em></>} description={t("lead")} aside={<JourneyIllustration />} />
      <section className="m-section"><div className="m-container">
        <SectionTitle eyebrow={t("opt.eyebrow")} title={t("opt.title")} />
        <div className="m-grid-3">{R("opt.plans").map((x, i) => (
          <div className="m-card" style={{ padding: 26, ...(i === 1 ? { borderColor: "#efc8be" } : {}) }} key={x.t}>
            <div className="m-card-top"><span style={i === 1 ? { color: "var(--red)" } : undefined}>{x.tag}</span></div>
            <h3 style={{ fontFamily: "var(--display)", fontSize: 27, fontWeight: 500, margin: "0 0 8px" }}>{x.t}</h3>
            <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.65 }}>{x.d}</p>
            <div style={{ marginTop: 20, borderTop: "1px solid var(--line)", paddingTop: 14, fontSize: 12 }}>{x.f}</div>
          </div>
        ))}</div>
      </div></section>
      <section className="m-band"><div className="m-container">
        <SectionTitle eyebrow={t("det.eyebrow")} title={t("det.title")} />
        <div className="m-grid-3">{R("det.items").map((x) => <FeatureCard key={x.t} title={x.t} text={x.d} />)}</div>
      </div></section>
      <CTASection title={t("cta.title")} text={t("cta.text")} label={t("cta.label")} />
    </div>
  );
}

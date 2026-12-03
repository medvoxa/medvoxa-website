import type { Metadata } from "next";
import { pageMeta } from "@/i18n/page-meta";
import { useTranslations } from "next-intl";
import { PageHero, SectionTitle, FeatureCard, MiniDashboard, CTASection } from "@/components/site/Marketing";
export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMeta(params.locale, "/providers", "providers");
}

export default function Providers() {
  const t = useTranslations("providers");
  const R = (k: string) => t.raw(k) as any[];
  const n = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <div>
      <PageHero eyebrow={t("eyebrow")} title={<>{t("h1a")} <em>{t("h1b")}</em></>} description={t("lead")} aside={<MiniDashboard />} />
      <section className="m-section"><div className="m-container">
        <SectionTitle eyebrow={t("real.eyebrow")} title={t("real.title")} />
        <div className="m-grid-3">{R("real.items").map((x, i) => <FeatureCard key={i} index={n(i)} title={x.t} text={x.d} />)}</div>
      </div></section>
      <section className="m-band"><div className="m-container">
        <SectionTitle eyebrow={t("grow.eyebrow")} title={t("grow.title")} />
        <div className="m-grid-2">{R("grow.items").map((x) => (
          <div className="m-card" style={{ padding: 24 }} key={x.t}>
            <h3 style={{ fontFamily: "var(--display)", fontSize: 25, fontWeight: 500, margin: "0 0 8px" }}>{x.t}</h3>
            <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.7 }}>{x.d}</p>
          </div>
        ))}</div>
      </div></section>
      <CTASection title={t("cta.title")} text={t("cta.text")} />
    </div>
  );
}

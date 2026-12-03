import type { Metadata } from "next";
import { pageMeta } from "@/i18n/page-meta";
import { useTranslations } from "next-intl";
import { PageHero, SectionTitle, MiniDashboard, FeatureCard, CTASection } from "@/components/site/Marketing";
export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMeta(params.locale, "/solutions", "solutions");
}

export default function Solutions() {
  const t = useTranslations("solutions");
  const R = (k: string) => t.raw(k) as any[];
  const n = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <div>
      <PageHero eyebrow={t("eyebrow")} title={<>{t("h1a")} <em>{t("h1b")}</em></>} description={t("lead")} aside={<MiniDashboard />} />
      <section className="m-section"><div className="m-container">
        <SectionTitle eyebrow={t("layersEyebrow")} title={t("layersTitle")} />
        <div className="m-grid-2">{R("layers").map((x, i) => <FeatureCard key={i} index={`${t("layer")} ${n(i)}`} title={x.t} text={x.d} />)}</div>
      </div></section>
      <section className="m-band"><div className="m-container m-workflow">
        <div className="m-workflow-copy">
          <div className="m-eyebrow"><span />{t("trail.eyebrow")}</div>
          <h2>{t("trail.title")}</h2>
          <p>{t("trail.text")}</p>
          <div className="workflow-list">{R("trail.items").map((x) => <div key={x[0]}><b>{x[0]}</b><span>{x[1]}</span></div>)}</div>
        </div>
        <div className="m-workflow-panel">
          <div className="m-card" style={{ padding: 20, width: "100%" }}>
            <div className="m-card-top"><span>{t("card.tag")}</span><span className="m-arrow">●</span></div>
            <h3 style={{ fontFamily: "var(--display)", fontSize: 25, fontWeight: 500, margin: "0 0 16px" }}>{t("card.title")}</h3>
            <div className="m-grid-2"><div className="m-pill"><b>24</b><span>{t("card.passed")}</span></div><div className="m-pill"><b>0</b><span>{t("card.errors")}</span></div></div>
            <div style={{ marginTop: 12, padding: 12, border: "1px solid var(--line)", borderRadius: 9, fontSize: 12, color: "var(--muted)" }}>{t("card.result")}</div>
          </div>
        </div>
      </div></section>
      <section className="m-section"><div className="m-container">
        <SectionTitle eyebrow={t("explore.eyebrow")} title={t("explore.title")} />
        <div className="m-grid-2">
          <FeatureCard title={t("explore.claims.t")} text={t("explore.claims.d")} href="/solutions/intelligent-claims" />
          <FeatureCard title={t("explore.auto.t")} text={t("explore.auto.d")} href="/solutions/rcm-automation" />
        </div>
      </div></section>
      <CTASection title={t("cta.title")} text={t("cta.text")} />
    </div>
  );
}

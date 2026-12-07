import type { Metadata } from "next";
import { pageMeta } from "@/i18n/page-meta";
import { useTranslations } from "next-intl";
import JourneyIllustration from "@/components/visuals/JourneyIllustration";
import { PageHero, SectionTitle, FeatureCard, CTASection } from "@/components/site/Marketing";
export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMeta(params.locale, "/company", "company");
}

export default function Company() {
  const t = useTranslations("company");
  const R = (k: string) => t.raw(k) as any[];
  const n = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <div>
      <PageHero eyebrow={t("eyebrow")} title={<>{t("h1a")} <em>{t("h1b")}</em></>} description={t("lead")} aside={<JourneyIllustration />} />
      <section className="m-section"><div className="m-container m-grid-2">
        <div><SectionTitle eyebrow={t("phil.eyebrow")} title={t("phil.title")} /><p style={{ color: "var(--muted)", lineHeight: 1.75, fontSize: 14 }}>{t("phil.text")}</p></div>
        <div className="m-grid-2">{R("phil.items").map((x, i) => <FeatureCard key={i} index={n(i)} title={x.t} text={x.d} />)}</div>
      </div></section>
      <section className="m-band"><div className="m-container">
        <SectionTitle eyebrow={t("build.eyebrow")} title={t("build.title")} />
        <div className="m-grid-3">{R("build.items").map((x, i) => <FeatureCard key={i} index={n(i)} title={x.t} text={x.d} />)}</div>
      </div></section>
      <section className="m-section"><div className="m-container m-workflow">
        <div className="m-workflow-copy"><div className="m-eyebrow"><span />{t("model.eyebrow")}</div><h2>{t("model.title")}</h2><p>{t("model.text")}</p></div>
        <div className="m-workflow-panel"><div className="m-card" style={{ padding: 24, width: "100%" }}>
          <div className="m-card-top"><span>{t("model.tag")}</span></div>
          <div className="workflow-list on-light" style={{ gridTemplateColumns: "1fr" }}>{R("model.items").map((x) => <div key={x[0]}><b>{x[0]}</b><span>{x[1]}</span></div>)}</div>
        </div></div>
      </div></section>
      <CTASection title={t("cta.title")} text={t("cta.text")} />
    </div>
  );
}

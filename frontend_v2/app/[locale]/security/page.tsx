import type { Metadata } from "next";
import { pageMeta } from "@/i18n/page-meta";
import { useTranslations } from "next-intl";
import JourneyIllustration from "@/components/visuals/JourneyIllustration";
import { PageHero, SectionTitle, FeatureCard, CTASection } from "@/components/site/Marketing";
export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMeta(params.locale, "/security", "security");
}

export default function Security() {
  const t = useTranslations("security");
  const R = (k: string) => t.raw(k) as any[];
  return (
    <div>
      <PageHero eyebrow={t("eyebrow")} title={<>{t("h1a")} <em>{t("h1b")}</em></>} description={t("lead")} aside={<JourneyIllustration />} />
      <section className="m-section"><div className="m-container">
        <SectionTitle eyebrow={t("found.eyebrow")} title={t("found.title")} />
        <div className="m-grid-3">{R("found.items").map((x, i) => <FeatureCard key={i} index={String(i + 1).padStart(2, "0")} title={x.t} text={x.d} />)}</div>
      </div></section>
      <section className="m-band"><div className="m-container m-grid-2">
        <div><SectionTitle eyebrow={t("posture.eyebrow")} title={t("posture.title")} /><p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.75 }}>{t("posture.text")}</p></div>
        <div className="m-card" style={{ padding: 24 }}>
          <div className="m-card-top"><span>{t("posture.tag")}</span><span className="m-arrow">✓</span></div>
          {R("posture.areas").map((x) => <div key={x} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--line)", fontSize: 12 }}><span>{x}</span><b style={{ color: "var(--green)" }}>{t("posture.scope")}</b></div>)}
        </div>
      </div></section>
      <CTASection title={t("cta.title")} text={t("cta.text")} />
    </div>
  );
}

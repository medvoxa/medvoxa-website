import type { Metadata } from "next";
import { pageMeta } from "@/i18n/page-meta";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import JourneyIllustration from "@/components/visuals/JourneyIllustration";
import FoundingApplicationForm from "@/components/founding/FoundingApplicationForm";
import { PageHero, SectionTitle, FeatureCard, CTASection } from "@/components/site/Marketing";
export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMeta(params.locale, "/founding", "founding");
}

export default function Founding() {
  const t = useTranslations("founding");
  const R = (k: string) => t.raw(k) as any[];
  return (
    <div>
      <PageHero eyebrow={t("eyebrow")} title={<>{t("h1a")} <em>{t("h1b")}</em></>} description={t("lead")} aside={<JourneyIllustration />} />
      <section className="m-section"><div className="m-container m-grid-2">
        <div>
          <SectionTitle eyebrow={t("why.eyebrow")} title={t("why.title")} />
          <div className="m-grid-2">{R("why.items").map((x) => <FeatureCard key={x.t} title={x.t} text={x.d} />)}</div>
          <div style={{ marginTop: 18, fontSize: 12, color: "var(--muted)" }}>{t("why.direct")} <Link href="/contact" style={{ color: "var(--red)", fontWeight: 700 }}>{t("why.contact")}</Link></div>
        </div>
        <div className="m-card founding-card" style={{ padding: 24 }}>
          <div className="m-card-top"><span>{t("app.tag")}</span><span className="m-arrow">01</span></div>
          <h2 style={{ fontFamily: "var(--display)", fontSize: 30, fontWeight: 500, margin: "0 0 5px" }}>{t("app.title")}</h2>
          <p style={{ fontSize: 12, color: "var(--muted)", margin: "0 0 18px" }}>{t("app.text")}</p>
          <FoundingApplicationForm />
        </div>
      </div></section>
      <section className="m-band"><div className="m-container">
        <SectionTitle eyebrow={t("ideal.eyebrow")} title={t("ideal.title")} />
        <div className="m-grid-3">{R("ideal.items").map((x) => <FeatureCard key={x.t} title={x.t} text={x.d} />)}</div>
      </div></section>
      <CTASection title={t("cta.title")} text={t("cta.text")} label={t("cta.label")} />
    </div>
  );
}

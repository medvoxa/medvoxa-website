import type { Metadata } from "next";
import { pageMeta } from "@/i18n/page-meta";
import { useTranslations } from "next-intl";
import JourneyIllustration from "@/components/visuals/JourneyIllustration";
import { PageHero, SectionTitle, FeatureCard, CTASection } from "@/components/site/Marketing";
export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMeta(params.locale, "/specialties", "specialties");
}

export default function Specialties() {
  const t = useTranslations("specialties");
  const R = (k: string) => t.raw(k) as any[];
  return (
    <div>
      <PageHero eyebrow={t("eyebrow")} title={<>{t("h1a")} <em>{t("h1b")}</em></>} description={t("lead")} aside={<JourneyIllustration />} />
      <section className="m-section"><div className="m-container">
        <SectionTitle eyebrow={t("cov.eyebrow")} title={t("cov.title")} />
        <div className="m-grid-3">{R("cov.items").map((x, i) => <FeatureCard key={i} index={String(i + 1).padStart(2, "0")} title={x.t} text={x.d} />)}</div>
      </div></section>
      <section className="m-band"><div className="m-container">
        <SectionTitle eyebrow={t("mix.eyebrow")} title={t("mix.title")} text={t("mix.text")} />
        <div className="m-grid-3">{R("mix.items").map((x) => <div className="m-pill" key={x.t}><b>{x.t}</b><span>{x.d}</span></div>)}</div>
      </div></section>
      <CTASection title={t("cta.title")} text={t("cta.text")} />
    </div>
  );
}

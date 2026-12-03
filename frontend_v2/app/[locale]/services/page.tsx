import type { Metadata } from "next";
import { pageMeta } from "@/i18n/page-meta";
import { useTranslations } from "next-intl";
import Onboarding from "@/components/site/Onboarding";
import { PageHero, SectionTitle, FeatureCard, CTASection, MiniDashboard } from "@/components/site/Marketing";
export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMeta(params.locale, "/services", "services");
}

export default function Services() {
  const t = useTranslations("services");
  const R = (k: string) => t.raw(k) as any[];
  const n = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <div>
      <PageHero eyebrow={t("eyebrow")} title={<>{t("h1a")} <em>{t("h1b")}</em></>} description={t("lead")} aside={<MiniDashboard />} />
      <section className="m-section"><div className="m-container">
        <SectionTitle eyebrow={t("full.eyebrow")} title={t("full.title")} text={t("full.text")} />
        <div className="m-grid-3">{R("items").map((x, i) => <FeatureCard key={i} index={n(i)} title={x.t} text={x.d} href="/contact" />)}</div>
      </div></section>
      <section className="m-band"><div className="m-container">
        <SectionTitle eyebrow={t("how.eyebrow")} title={t("how.title")} />
        <div className="m-steps">{R("how.steps").map((x, i) => <div className="m-step" key={i}><div className="m-step-num">{n(i)}</div><h3>{x.t}</h3><p>{x.d}</p></div>)}</div>
      </div></section>
      <Onboarding />
      <CTASection title={t("cta.title")} text={t("cta.text")} />
    </div>
  );
}

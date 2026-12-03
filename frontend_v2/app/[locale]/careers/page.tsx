import type { Metadata } from "next";
import { pageMeta } from "@/i18n/page-meta";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PageHero, SectionTitle, FeatureCard, CTASection } from "@/components/site/Marketing";
export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMeta(params.locale, "/careers", "careers");
}

export default function Careers() {
  const t = useTranslations("careers");
  const R = (k: string) => t.raw(k) as any[];
  return (
    <div>
      <PageHero eyebrow={t("eyebrow")} title={<>{t("h1a")} <em>{t("h1b")}</em></>} description={t("lead")}
        aside={
          <div className="m-card" style={{ padding: 24 }}>
            <div className="m-card-top"><span>{t("team.tag")}</span></div>
            <h3 style={{ fontFamily: "var(--display)", fontSize: 27, fontWeight: 500, margin: "0 0 8px" }}>{t("team.title")}</h3>
            <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.7, margin: 0 }}>{t("team.text")}</p>
          </div>
        } />
      <section className="m-section"><div className="m-container">
        <SectionTitle eyebrow={t("roles.eyebrow")} title={t("roles.title")} />
        <div className="m-grid-2">{R("roles.items").map((x, i) => <FeatureCard key={i} index={String(i + 1).padStart(2, "0")} title={x.t} text={x.d} />)}</div>
      </div></section>
      <section className="m-section"><div className="m-container">
        <div className="m-card" style={{ padding: 28 }}>
          <div className="m-card-top"><span>{t("flex.tag")}</span></div>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", gap: 32, alignItems: "end" }}>
            <div>
              <h2 style={{ fontFamily: "var(--display)", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: 1.05, fontWeight: 500, margin: "0 0 12px" }}>
                {t("flex.h1")} <em style={{ color: "var(--red)" }}>{t("flex.h2")}</em>
              </h2>
              <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.75, maxWidth: 720, margin: 0 }}>{t("flex.text")}</p>
            </div>
            <Link href="/careers/flexible-work" className="m-btn m-btn-outline">{t("flex.cta")}</Link>
          </div>
        </div>
      </div></section>
      <section className="m-band"><div className="m-container">
        <SectionTitle eyebrow={t("stage.eyebrow")} title={t("stage.title")} text={t("stage.text")} />
        <Link href="/contact" className="m-btn m-btn-red">{t("stage.cta")}</Link>
      </div></section>
      <CTASection title={t("cta.title")} text={t("cta.text")} label={t("cta.label")} />
    </div>
  );
}
